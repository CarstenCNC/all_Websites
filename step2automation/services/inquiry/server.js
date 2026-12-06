const { spawn } = require("node:child_process");
const fs = require("node:fs/promises");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { InquiryError, parseSubmission, requestIdPattern } = require("./submission");

const endpoint = "/api/project-request";
const hour = 60 * 60 * 1000;
const timeoutOptions = { requestTimeout: 30_000, headersTimeout: 10_000 };

function send(response, status, result) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, nofollow",
    "Cross-Origin-Resource-Policy": "same-origin",
    ...(status === 405 ? { Allow: "GET, POST" } : {}),
    ...(status === 413 ? { Connection: "close" } : {})
  });
  response.end(JSON.stringify(result));
}

function scanner(executable) {
  return paths => new Promise((resolve, reject) => {
    const scan = spawn(executable, [
      "--no-summary",
      "--alert-encrypted=yes",
      "--alert-exceeds-max=yes",
      "--fail-if-cvd-older-than=7",
      `--tempdir=${path.dirname(paths[0])}`,
      "--",
      ...paths
    ], { stdio: "ignore" });
    const deadline = setTimeout(() => scan.kill("SIGKILL"), 30_000);
    scan.once("error", () => {
      clearTimeout(deadline);
      reject(new InquiryError(503, "scanner_unavailable"));
    });
    scan.once("close", code => {
      clearTimeout(deadline);
      if (code === 0) resolve();
      else if (code === 1) reject(new InquiryError(422, "attachment_rejected", "attachments"));
      else reject(new InquiryError(503, "scanner_unavailable"));
    });
  });
}

function isWithin(parent, child) {
  const relative = path.relative(parent, child);
  return relative !== ".." && !relative.startsWith(".." + path.sep) && !path.isAbsolute(relative);
}

async function writeRecord(config, submission, scan) {
  const { storage, retentionHours, maxQueued } = config;
  const { fields, attachments, attachmentMetadata, fingerprint } = submission;
  const destination = path.join(storage, fields.requestId);
  try {
    const previous = JSON.parse(await fs.readFile(path.join(destination, "request.json"), "utf8"));
    if (fingerprint !== previous.fingerprint) throw new InquiryError(409, "reference_conflict");
    return;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const entries = await fs.readdir(storage, { withFileTypes: true });
  const queued = entries.filter(entry => entry.isDirectory() && requestIdPattern.test(entry.name)).length;
  if (queued >= maxQueued) throw new InquiryError(503, "queue_full");

  const pending = await fs.mkdtemp(path.join(storage, ".pending-"));
  try {
    const attachmentPaths = [];
    for (const { name, bytes } of attachments) {
      const location = path.join(pending, name);
      await fs.writeFile(location, bytes, { flag: "wx", mode: 0o600, flush: true });
      attachmentPaths.push(location);
    }
    if (attachmentPaths.length) await scan(attachmentPaths);
    const now = Date.now();
    const record = {
      ...fields,
      receivedAt: new Date(now).toISOString(),
      expiresAt: new Date(now + retentionHours * hour).toISOString(),
      fingerprint,
      attachments: attachmentMetadata
    };
    await fs.writeFile(path.join(pending, "request.json"), JSON.stringify(record, null, 2), { flag: "wx", mode: 0o600, flush: true });
    await fs.rename(pending, destination);
  } finally {
    await fs.rm(pending, { recursive: true, force: true });
  }
}

async function purgeExpired(storage, now = Date.now()) {
  const entries = await fs.readdir(storage, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const directory = path.join(storage, entry.name);
    if (requestIdPattern.test(entry.name)) {
      const record = JSON.parse(await fs.readFile(path.join(directory, "request.json"), "utf8"));
      const expiry = Date.parse(record.expiresAt);
      if (!Number.isFinite(expiry)) throw new Error("Inquiry record has no valid expiry");
      if (expiry <= now) await fs.rm(directory, { recursive: true });
    }
    if (/^\.pending-[a-zA-Z0-9]{6}$/.test(entry.name) && (await fs.stat(directory)).mtimeMs <= now - hour) {
      await fs.rm(directory, { recursive: true });
    }
  }
}

function createIntake(config, scan) {
  let busy = false;
  let available = true;

  async function handle(request, response) {
    if (request.url !== endpoint) return send(response, 404, { error: "not_found" });
    if (request.method === "GET") return send(response, available ? 200 : 503, { available });
    if (request.method !== "POST") return send(response, 405, { error: "method_not_allowed" });
    if (request.headers.origin !== config.origin) return send(response, 403, { error: "invalid_origin" });
    if (busy || !available) return send(response, 503, { error: "unavailable" });
    busy = true;
    try {
      const submission = await parseSubmission(request);
      await writeRecord(config, submission, scan);
      send(response, 201, { reference: submission.fields.requestId, ...(config.preview ? { preview: true } : {}) });
    } catch (error) {
      if (error instanceof InquiryError) return send(response, error.status, { error: error.code, field: error.field });
      console.error("Project intake failed");
      send(response, 503, { error: "unavailable" });
    } finally {
      busy = false;
    }
  }

  const cleanup = setInterval(async () => {
    if (busy) return;
    busy = true;
    try {
      await purgeExpired(config.storage);
      available = true;
    } catch {
      available = false;
      console.error("Project intake expiry cleanup failed");
    } finally {
      busy = false;
    }
  }, 15 * 60 * 1000);
  cleanup.unref();
  return { handle, close: () => clearInterval(cleanup) };
}

async function createLocalPreviewIntake(origin) {
  if (!/^http:\/\/127\.0\.0\.1:[0-9]{1,5}$/.test(origin)) throw new Error("Preview intake requires an IPv4 loopback origin");
  const temp = await fs.realpath(os.tmpdir());
  const storage = await fs.mkdtemp(path.join(temp, "step2automation-staging-"));
  const intake = createIntake({ origin, storage, maxQueued: 30, retentionHours: 1, preview: true }, async () => {});
  return {
    handle: intake.handle,
    async close() {
      intake.close();
      if (path.dirname(storage) === temp && path.basename(storage).startsWith("step2automation-staging-")) {
        await fs.rm(storage, { recursive: true, force: true });
      }
    }
  };
}

function integer(value, label, maximum) {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1 || number > maximum) throw new Error(`Invalid ${label}`);
  return number;
}

async function loadProductionConfiguration(env) {
  if (env.STEP2AUTOMATION_INTAKE_ENABLED !== "true") throw new Error("Project intake is disabled");
  if (process.platform === "win32" || process.getuid() === 0) throw new Error("Project intake requires an unprivileged POSIX service account");
  const origin = env.STEP2AUTOMATION_INTAKE_ORIGIN || "";
  if (!/^https:\/\/[a-z0-9.-]+$/.test(origin)) throw new Error("Invalid project intake HTTPS origin");
  const storagePath = env.STEP2AUTOMATION_INTAKE_STORAGE || "";
  const webrootPath = env.STEP2AUTOMATION_INTAKE_WEBROOT || "";
  const scanPath = env.STEP2AUTOMATION_INTAKE_CLAMSCAN || "";
  if (![storagePath, webrootPath, scanPath].every(value => path.isAbsolute(value))) throw new Error("Project intake paths must be absolute");
  const [storage, webroot, scannerPath, codeRoot] = await Promise.all([
    fs.realpath(storagePath), fs.realpath(webrootPath), fs.realpath(scanPath), fs.realpath(path.join(__dirname, "../.."))
  ]);
  const storageInfo = await fs.stat(storage);
  if (!storageInfo.isDirectory() || (storageInfo.mode & 0o077) !== 0 || storageInfo.uid !== process.getuid() ||
      [webroot, codeRoot].some(root => isWithin(root, storage) || isWithin(storage, root))) {
    throw new Error("Project intake requires private service-owned storage outside the code and web roots");
  }
  await fs.access(scannerPath, fs.constants.X_OK);
  if (!(await fs.stat(scannerPath)).isFile()) throw new Error("Project intake scanner must be an executable file");
  return {
    origin, storage, scannerPath,
    retentionHours: integer(env.STEP2AUTOMATION_INTAKE_RETENTION_HOURS, "retention hours", 8760),
    maxQueued: integer(env.STEP2AUTOMATION_INTAKE_MAX_QUEUED, "queue capacity", 10000),
    port: integer(env.STEP2AUTOMATION_INTAKE_PORT, "loopback port", 65535)
  };
}

async function start() {
  const config = await loadProductionConfiguration(process.env);
  await purgeExpired(config.storage);
  const scan = scanner(config.scannerPath);
  const scratch = await fs.mkdtemp(path.join(config.storage, ".pending-"));
  try {
    const probe = path.join(scratch, "scanner-check.txt");
    await fs.writeFile(probe, "step2automation scanner check", { flag: "wx", mode: 0o600 });
    await scan([probe]);
  } finally {
    await fs.rm(scratch, { recursive: true, force: true });
  }
  const intake = createIntake(config, scan);
  const server = http.createServer(timeoutOptions, intake.handle);
  server.on("close", intake.close);
  server.listen(config.port, "127.0.0.1", () => console.log("Project intake listening on loopback"));
}

if (require.main === module) {
  start().catch(error => {
    console.error("Project intake startup refused:", error.code || error.message);
    process.exitCode = 1;
  });
}

module.exports = { createIntake, createLocalPreviewIntake, endpoint, loadProductionConfiguration, purgeExpired, timeoutOptions };
