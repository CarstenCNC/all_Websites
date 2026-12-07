const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const fs = require("node:fs/promises");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { test } = require("node:test");
const { InquiryError } = require("./submission");
const { createIntake, createLocalPreviewIntake, endpoint, loadProductionConfiguration, purgeExpired, timeoutOptions } = require("./server");

const origin = "https://example.test";
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jZioAAAAASUVORK5CYII=", "base64");

function details(values = {}) {
  const form = new FormData();
  for (const [field, value] of Object.entries({
    language: "de", requestId: randomUUID(), projectType: "CNC", description: "Synthetische Prüfung",
    name: "Example Tester", company: "Example", email: "tester@example.test", privacy: "yes", ...values
  })) form.set(field, value);
  return form;
}

async function fixture(t, scan = async () => {}) {
  const temp = await fs.realpath(os.tmpdir());
  const storage = await fs.mkdtemp(path.join(temp, "step2automation-test-"));
  const intake = createIntake({ origin, storage, maxQueued: 3, retentionHours: 1 }, scan);
  const server = http.createServer(timeoutOptions, intake.handle);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(async () => {
    intake.close();
    await new Promise(resolve => server.close(resolve));
    if (path.dirname(storage) === temp && path.basename(storage).startsWith("step2automation-test-")) {
      await fs.rm(storage, { recursive: true, force: true });
    }
  });
  const url = `http://127.0.0.1:${server.address().port}${endpoint}`;
  const submit = (body, caller = origin) => fetch(url, { method: "POST", headers: { Origin: caller }, body });
  return { storage, url, submit };
}

test("accepts and privately stores a bilingual project, retries once, and expires the record", async t => {
  const { storage, url, submit } = await fixture(t, async paths => {
    assert.equal(paths.length, 1);
    assert.deepEqual(await fs.readFile(paths[0]), png);
  });
  const status = await fetch(url);
  assert.deepEqual(await status.json(), { available: true });
  assert.equal(status.headers.get("cache-control"), "no-store");
  const cellLayout = "Automation cell (8 × 6 m)\r\nRobot 1 at X 1 m / Z 2 m, 90°";
  const form = details({ language: "en", weight: "12 kg", timeline: "Q2 2027", cellLayout });
  form.append("attachments", new Blob([png], { type: "image/png" }), "original-client-name.png");
  const reference = form.get("requestId");
  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await submit(form);
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), { reference });
  }
  assert.deepEqual(await fs.readdir(storage), [reference]);
  const directory = path.join(storage, reference);
  assert.deepEqual((await fs.readdir(directory)).sort(), ["attachment-1.png", "request.json"]);
  const record = JSON.parse(await fs.readFile(path.join(directory, "request.json"), "utf8"));
  assert.equal(record.language, "en");
  assert.equal(record.weight, "12 kg");
  assert.equal(record.cellLayout, cellLayout);
  assert.equal(record.attachments[0].mediaType, "image/png");
  assert.equal(record.attachments[0].byteLength, png.length);
  assert.match(record.attachments[0].sha256, /^[0-9a-f]{64}$/);
  assert(!JSON.stringify(record).includes("original-client-name"));
  const fileResponse = await fetch(`${url}/${reference}/attachment-1.png`);
  assert.equal(fileResponse.status, 404);
  form.set("weight", "14 kg");
  const conflict = await submit(form);
  assert.equal(conflict.status, 409);
  await purgeExpired(storage, Date.parse(record.expiresAt));
  assert.deepEqual(await fs.readdir(storage), []);
});

test("rejects foreign origins, repeated fields, invalid privacy, and invalid formats", async t => {
  const { storage, submit } = await fixture(t);
  const crossOrigin = await submit(details(), "https://other.example.test");
  assert.equal(crossOrigin.status, 403);
  const duplicate = details();
  duplicate.append("company", "Duplicate");
  const repeated = await submit(duplicate);
  assert.equal(repeated.status, 422);
  assert.deepEqual(await repeated.json(), { error: "invalid_field", field: "company" });
  const privacy = await submit(details({ privacy: "no" }));
  assert.equal(privacy.status, 422);
  assert.deepEqual(await privacy.json(), { error: "invalid_field", field: "privacy" });
  const format = await submit("invalid");
  assert.equal(format.status, 415);
  assert.deepEqual(await fs.readdir(storage), []);
});

test("rejects disallowed and oversized files without placing them in the queue", async t => {
  const { storage, submit } = await fixture(t, async () => assert.fail("Invalid attachment reached scanner"));
  const wrongType = details();
  wrongType.append("attachments", new Blob(["wrong bytes"], { type: "image/png" }), "wrong.png");
  const bad = await submit(wrongType);
  assert.equal(bad.status, 415);
  assert.deepEqual(await bad.json(), { error: "attachment_type", field: "attachments" });
  const large = details();
  large.append("attachments", new Blob([Buffer.alloc(5 * 1024 * 1024 + 1)]), "large.png");
  assert.equal((await submit(large)).status, 413);
  assert.deepEqual(await fs.readdir(storage), []);
});

test("removes a pending submission when attachment scanning fails", async t => {
  const { storage, submit } = await fixture(t, async () => { throw new InquiryError(503, "scanner_unavailable"); });
  const form = details();
  form.append("attachments", new Blob([png]), "test.png");
  const failed = await submit(form);
  assert.equal(failed.status, 503);
  assert.deepEqual(await failed.json(), { error: "scanner_unavailable" });
  assert.deepEqual(await fs.readdir(storage), []);
});

test("marks a successful local staging submission as synthetic", async t => {
  let intake;
  const server = http.createServer(timeoutOptions, (request, response) => intake.handle(request, response));
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    if (intake) await intake.close();
  });
  const localOrigin = `http://127.0.0.1:${server.address().port}`;
  intake = await createLocalPreviewIntake(localOrigin);
  const form = details();
  const response = await fetch(localOrigin + endpoint, { method: "POST", headers: { Origin: localOrigin }, body: form });
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { reference: form.get("requestId"), preview: true });
});

test("production intake requires explicit activation", async () => {
  await assert.rejects(loadProductionConfiguration({}), /disabled/);
});
