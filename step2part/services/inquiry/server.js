const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs/promises");
const { spawn } = require("node:child_process");
const { parseSubmission, RequestError, requestIdPattern } = require("./submission");

const endpoint = "/api/anfragen";
const hour = 60 * 60 * 1000;

function respond(response, status, result) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, nofollow",
    "Cross-Origin-Resource-Policy": "same-origin",
    ...(status === 413 ? { Connection: "close" } : {})
  });
  response.end(JSON.stringify(result));
}

function makeScanner(scannerPath) {
  return paths => new Promise((resolve, reject) => {
    const scanner = spawn(scannerPath, [
      "--no-summary",
      "--alert-encrypted=yes",
      "--alert-exceeds-max=yes",
      "--fail-if-cvd-older-than=7",
      "--tempdir=" + path.dirname(paths[0]),
      "--",
      ...paths
    ], { stdio: "ignore" });
    const timeout = setTimeout(() => scanner.kill("SIGKILL"), 30_000);
    scanner.on("error", () => {
      clearTimeout(timeout);
      reject(new RequestError(503, "scanner_unavailable"));
    });
    scanner.on("close", code => {
      clearTimeout(timeout);
      if (code === 0) resolve();
      else reject(new RequestError(code === 1 ? 422 : 503, code === 1 ? "file_rejected" : "scanner_unavailable"));
    });
  });
}

async function storeSubmission(config, submission, scan) {
  const { storage, retentionHours } = config;
  const { metadata, fingerprint, attachments, files } = submission;
  const destination = path.join(storage, metadata.requestId);
  try {
    const existing = JSON.parse(await fs.readFile(path.join(destination, "request.json"), "utf8"));
    if (existing.fingerprint !== fingerprint) throw new RequestError(409, "reference_conflict");
    return;
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const entries = await fs.readdir(storage, { withFileTypes: true });
  const queued = entries.filter(entry => entry.isDirectory() && requestIdPattern.test(entry.name)).length;
  if (queued >= config.maxQueued) throw new RequestError(503, "queue_full");

  const pending = await fs.mkdtemp(path.join(storage, ".pending-"));
  try {
    const paths = [];
    for (const file of files) {
      const location = path.join(pending, file.name);
      await fs.writeFile(location, file.bytes, { flag: "wx", mode: 0o600, flush: true });
      paths.push(location);
    }
    if (paths.length) await scan(paths);
    const now = Date.now();
    const record = {
      ...metadata,
      receivedAt: new Date(now).toISOString(),
      expiresAt: new Date(now + retentionHours * hour).toISOString(),
      fingerprint,
      attachments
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
    const location = path.join(storage, entry.name);
    if (requestIdPattern.test(entry.name)) {
      const record = JSON.parse(await fs.readFile(path.join(location, "request.json"), "utf8"));
      const expiresAt = Date.parse(record.expiresAt);
      if (!Number.isFinite(expiresAt)) throw new Error("Missing expiry in intake storage");
      if (expiresAt <= now) await fs.rm(location, { recursive: true });
    } else if (/^\.pending-[A-Za-z0-9]{6}$/.test(entry.name)) {
      const stat = await fs.stat(location);
      if (stat.mtimeMs <= now - hour) await fs.rm(location, { recursive: true });
    }
  }
}

function createIntakeServer(config, scan = makeScanner(config.scannerPath)) {
  let busy = false;
  let available = true;
  const server = http.createServer({ requestTimeout: 30_000, headersTimeout: 10_000 }, async (request, response) => {
    if (request.url !== endpoint) return respond(response, 404, { error: "not_found" });
    if (request.method === "GET") return respond(response, available ? 200 : 503, { available });
    if (request.method !== "POST") return respond(response, 405, { error: "method_not_allowed" });
    if (request.headers.origin !== config.origin) return respond(response, 403, { error: "invalid_origin" });
    if (busy || !available) return respond(response, 503, { error: "unavailable" });
    busy = true;
    try {
      const submission = await parseSubmission(request);
      await storeSubmission(config, submission, scan);
      respond(response, 201, { reference: submission.metadata.requestId });
    } catch (error) {
      if (!(error instanceof RequestError)) console.error("Intake processing failed:", error.code || "storage_or_transport");
      respond(response, error.status || 503, { error: error instanceof RequestError ? error.code : "unavailable" });
    } finally {
      busy = false;
    }
  });
  const cleanup = setInterval(async () => {
    if (busy) return;
    busy = true;
    try {
      await purgeExpired(config.storage);
      available = true;
    } catch {
      available = false;
      console.error("Intake retention cleanup failed");
    } finally {
      busy = false;
    }
  }, 15 * 60 * 1000);
  cleanup.unref();
  server.on("close", () => clearInterval(cleanup));
  return server;
}

function requiredInteger(value, name, maximum) {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1 || number > maximum) throw new Error(`Invalid ${name}`);
  return number;
}

function isWithin(parent, child) {
  const relative = path.relative(parent, child);
  return relative === "" || (!relative.startsWith(".." + path.sep) && relative !== ".." && !path.isAbsolute(relative));
}

async function loadProductionConfiguration(env) {
  if (env.STEP2PART_INTAKE_ENABLED !== "true") throw new Error("Intake is disabled");
  if (process.platform === "win32") throw new Error("Production requires a POSIX host with restricted directory permissions");
  if (!/^https:\/\/[a-z0-9.-]+$/.test(env.STEP2PART_INTAKE_ORIGIN || "")) throw new Error("Invalid intake HTTPS origin");
  const storageSetting = env.STEP2PART_INTAKE_STORAGE || "";
  const webrootSetting = env.STEP2PART_INTAKE_WEBROOT || "";
  const scannerPath = env.STEP2PART_INTAKE_CLAMSCAN || "";
  if (![storageSetting, webrootSetting, scannerPath].every(value => path.isAbsolute(value))) {
    throw new Error("Intake paths must be absolute");
  }
  const storage = await fs.realpath(storageSetting);
  const webroot = await fs.realpath(webrootSetting);
  const project = await fs.realpath(path.join(__dirname, "../.."));
  const stat = await fs.stat(storage);
  if (!stat.isDirectory() || (stat.mode & 0o077) !== 0 || stat.uid !== process.getuid() ||
      [webroot, project].some(location => isWithin(location, storage) || isWithin(storage, location))) {
    throw new Error("Intake storage must be a private service-owned directory outside the webroot and repository");
  }
  await fs.access(scannerPath, fs.constants.X_OK);
  return {
    origin: env.STEP2PART_INTAKE_ORIGIN,
    storage,
    scannerPath,
    retentionHours: requiredInteger(env.STEP2PART_INTAKE_RETENTION_HOURS, "retention hours", 8760),
    maxQueued: requiredInteger(env.STEP2PART_INTAKE_MAX_QUEUED, "queue capacity", 10000),
    port: requiredInteger(env.STEP2PART_INTAKE_PORT, "loopback port", 65535)
  };
}

async function start() {
  const config = await loadProductionConfiguration(process.env);
  await purgeExpired(config.storage);
  const scan = makeScanner(config.scannerPath);
  const probeDirectory = await fs.mkdtemp(path.join(config.storage, ".pending-"));
  try {
    const probe = path.join(probeDirectory, "scanner-check.txt");
    await fs.writeFile(probe, "step2part scanner health check", { flag: "wx", mode: 0o600 });
    await scan([probe]);
  } finally {
    await fs.rm(probeDirectory, { recursive: true, force: true });
  }
  const server = createIntakeServer(config, scan);
  server.listen(config.port, "127.0.0.1", () => console.log("Intake listening on loopback"));
}

if (require.main === module) {
  start().catch(error => {
    console.error("Intake startup refused:", error.code || error.message);
    process.exitCode = 1;
  });
}

module.exports = { createIntakeServer, makeScanner, purgeExpired, loadProductionConfiguration };
