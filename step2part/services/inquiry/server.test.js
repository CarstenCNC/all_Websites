const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const { tmpdir } = require("node:os");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const http = require("node:http");
const { createIntakeServer, makeScanner, purgeExpired, loadProductionConfiguration } = require("./server");
const { RequestError } = require("./submission");
const limits = require("./limits");

const origin = "https://example.invalid";
const route = "/api/anfragen";
const model = new File(["ISO-10303-21;\nHEADER;\nENDSEC;\nEND-ISO-10303-21;\n"], "fixture.step");
const drawing = new File(["%PDF-1.7\n%%EOF\n"], "fixture.pdf");

function details() {
  const part = { partName: "Part A", quantity: "3", material: "aluminium", surface: "anodizing", tolerances: "± 0.1 mm" };
  return {
    requestId: randomUUID(), language: "de", machine: "", name: "QA Müller",
    company: "Example", email: "qa@example.invalid", phone: "", deliveryDate: "2027-01-15",
    description: "Synthetic test data", parts: [part, { ...part, partName: "Part B" }]
  };
}

function body(data, files = []) {
  const form = new FormData();
  form.append("request", JSON.stringify(data));
  for (const [field, file] of files) form.append(field, file);
  return form;
}

async function setup(context, scan, maxQueued = 10) {
  const storage = await fs.mkdtemp(path.join(tmpdir(), "step2part-intake-test-"));
  const server = createIntakeServer({ origin, storage, maxQueued, retentionHours: 24 }, scan);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  context.after(async () => {
    await new Promise(resolve => server.close(resolve));
    await fs.rm(storage, { recursive: true, force: true });
  });
  return {
    storage,
    base,
    fetch: (url, options) => fetch(base + url, options),
    submit: (data, files, source = origin) => fetch(base + route, {
      method: "POST", headers: { origin: source }, body: body(data, files)
    })
  };
}

test("publishes accepted multipart requests atomically and retries idempotently", async context => {
  let scanned = 0;
  const service = await setup(context, async paths => {
    scanned++;
    assert.deepEqual(paths.map(file => path.basename(file)).sort(), ["part-1-model.step", "part-2-drawing.pdf"]);
    assert((await fs.readdir(path.dirname(path.dirname(paths[0])))).every(name => name.startsWith(".pending-")));
  }, 1);
  const get = await service.fetch(route);
  assert.deepEqual(await get.json(), { available: true });
  assert.equal(get.headers.get("cache-control"), "no-store");
  assert.match(get.headers.get("x-robots-tag"), /noindex/);
  const data = details();
  const files = [["model-0", model], ["drawing-1", drawing]];
  const response = await service.submit(data, files);
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { reference: data.requestId });
  const submitted = path.join(service.storage, data.requestId);
  const record = JSON.parse(await fs.readFile(path.join(submitted, "request.json"), "utf8"));
  assert.equal(record.parts[1].name, "Part B");
  assert.equal(record.contact.name, "QA Müller");
  assert.equal(record.parts[0].quantity, 3);
  assert.equal(record.attachments.length, 2);
  assert.match(record.attachments[0].sha256, /^[0-9a-f]{64}$/);
  assert.equal(Date.parse(record.expiresAt) - Date.parse(record.receivedAt), 24 * 60 * 60 * 1000);
  assert.equal((await service.submit(data, [...files].reverse())).status, 201);
  assert.equal((await service.submit({ ...data, name: "Different" }, files)).status, 409);
  assert.equal((await service.submit(details())).status, 503);
  assert.equal(scanned, 1);
  assert.equal((await service.fetch(route + "/" + data.requestId)).status, 404);
  assert.equal((await service.fetch("/" + data.requestId + "/part-1-model.step")).status, 404);
  await purgeExpired(service.storage, Date.parse(record.expiresAt));
  assert.deepEqual(await fs.readdir(service.storage), []);
});

test("rejects foreign origin, incomplete metadata, wrong format and files beyond limits", async context => {
  const service = await setup(context, () => assert.fail("Invalid uploads must not enter the scanner"));
  assert.equal((await service.submit(details(), [], "https://other.invalid")).status, 403);
  assert.equal((await service.fetch(route, { method: "PUT" })).status, 405);
  assert.equal((await service.fetch(route, { method: "POST", headers: { origin }, body: "test" })).status, 415);
  assert.equal((await service.submit({ ...details(), company: "" })).status, 422);
  assert.equal((await service.submit({ ...details(), deliveryDate: "2027-02-31" })).status, 422);
  assert.equal((await service.submit({ ...details(), parts: [] })).status, 422);
  assert.equal((await service.submit(details(), [["drawing-0", new File(["plain text"], "fixture.pdf")]])).status, 415);
  assert.equal((await service.submit(details(), [["model-2", model]])).status, 422);
  assert.equal((await service.submit(details(), [["model-0", model], ["model-0", model]])).status, 422);
  const oversized = new File([new Uint8Array(limits.fileBytes + 1)], "large.step");
  assert.equal((await service.submit(details(), [["model-0", oversized]])).status, 413);
  const declaredTooLarge = await new Promise((resolve, reject) => {
    const request = http.request(service.base + route, {
      method: "POST",
      headers: { origin, "content-type": "multipart/form-data; boundary=example", "content-length": limits.requestBytes + 1 }
    }, response => {
      response.resume();
      resolve(response.statusCode);
    });
    request.on("error", reject);
    request.end();
  });
  assert.equal(declaredTooLarge, 413);
  assert.deepEqual(await fs.readdir(service.storage), []);
});

test("removes staged files when a scan rejects them or fails", async context => {
  const service = await setup(context, async () => { throw new RequestError(422, "file_rejected"); });
  assert.equal((await service.submit(details(), [["model-0", model]])).status, 422);
  assert.deepEqual(await fs.readdir(service.storage), []);
  const missingScanner = path.join(service.storage, "scanner-not-present");
  await assert.rejects(makeScanner(missingScanner)([path.join(service.storage, "fixture.step")]), { status: 503 });
});

test("fails closed with default production configuration", async () => {
  await assert.rejects(loadProductionConfiguration({}), /disabled/);
});
