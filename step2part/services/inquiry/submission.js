const { createHash } = require("node:crypto");
const limits = require("./limits");

const requestIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const materials = new Set(["", "aluminium", "steel", "stainless-steel"]);
const surfaces = new Set(["", "as-machined", "anodizing"]);

class RequestError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

function invalidDetails() {
  return new RequestError(422, "invalid_details");
}

function text(value, maximum, required = false) {
  if (typeof value !== "string" || value.length > maximum || /[^\t\n\r\x20-\x7e\xa0-\u{10ffff}]/u.test(value)) {
    throw invalidDetails();
  }
  const cleaned = value.trim();
  if (required && !cleaned) throw invalidDetails();
  return cleaned;
}

function validatePart(part) {
  if (!part || typeof part !== "object" || Array.isArray(part)) throw invalidDetails();
  const quantity = text(part.quantity, 7, true);
  if (!/^[1-9][0-9]{0,6}$/.test(quantity) || !materials.has(part.material) || !surfaces.has(part.surface)) {
    throw invalidDetails();
  }
  return {
    name: text(part.partName, 120, true),
    quantity: Number(quantity),
    material: part.material,
    surface: part.surface,
    tolerances: text(part.tolerances, 500)
  };
}

function validateMetadata(input) {
  if (!input || typeof input.requestId !== "string" || !requestIdPattern.test(input.requestId) || !["de", "en"].includes(input.language) ||
    !Array.isArray(input.parts) || input.parts.length < 1 || input.parts.length > limits.parts) {
    throw invalidDetails();
  }
  const email = text(input.email, 254, true);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw invalidDetails();
  const deliveryDate = text(input.deliveryDate, 10);
  if (deliveryDate && (!/^\d{4}-\d{2}-\d{2}$/.test(deliveryDate) ||
    !Number.isFinite(Date.parse(deliveryDate)) || new Date(deliveryDate).toISOString().slice(0, 10) !== deliveryDate)) {
    throw invalidDetails();
  }
  const machine = text(input.machine, 100);
  if (!/^[a-z0-9-]*$/.test(machine)) throw invalidDetails();
  return {
    requestId: input.requestId,
    language: input.language,
    machine,
    contact: {
      name: text(input.name, 120, true),
      company: text(input.company, 160, true),
      email,
      phone: text(input.phone, 60)
    },
    description: text(input.description, 3000, true),
    deliveryDate,
    parts: input.parts.map(validatePart)
  };
}

function identifyFile(kind, name, bytes) {
  const header = bytes.subarray(0, 256).toString("utf8").replace(/^\uFEFF/, "");
  const tail = bytes.subarray(-4096).toString("utf8");
  if (kind === "model" && /\.(step|stp)$/i.test(name) &&
      /^\s*ISO-10303-21;\s*HEADER\s*;/i.test(header) && /END-ISO-10303-21;\s*$/i.test(tail)) return "step";
  if (kind === "drawing" && /\.pdf$/i.test(name) &&
      /^%PDF-[12]\.\d(?:\r|\n)/.test(header) && /%%EOF[\t\r\n ]*$/.test(tail)) return "pdf";
  throw new RequestError(415, "invalid_file_type");
}

async function parseSubmission(request) {
  const contentType = request.headers["content-type"] || "";
  if (!/^multipart\/form-data;\s*boundary=(?:"[\w-]{1,70}"|[\w-]{1,70})$/i.test(contentType)) {
    throw new RequestError(415, "invalid_format");
  }
  if (Number(request.headers["content-length"]) > limits.requestBytes) {
    throw new RequestError(413, "request_too_large");
  }
  let length = 0;
  const chunks = [];
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    length += chunk.length;
    if (length > limits.requestBytes) throw new RequestError(413, "request_too_large");
    chunks.push(chunk);
  }
  let form;
  try {
    form = await new Request("http://127.0.0.1/", { method: "POST", headers: { "content-type": contentType }, body: Buffer.concat(chunks, length) }).formData();
  } catch {
    throw new RequestError(400, "invalid_multipart");
  }
  const requestField = form.getAll("request");
  if (requestField.length !== 1 || typeof requestField[0] !== "string" ||
    Buffer.byteLength(requestField[0]) > limits.metadataBytes) throw invalidDetails();
  let input;
  try {
    input = JSON.parse(requestField[0]);
  } catch {
    throw invalidDetails();
  }
  const metadata = validateMetadata(input);
  const files = [];
  const keys = new Set(["request"]);
  let fileBytes = 0;

  for (const [field, file] of form) {
    if (field === "request") continue;
    const match = /^(model|drawing)-([0-4])$/.exec(field);
    if (!match || Number(match[2]) >= metadata.parts.length || keys.has(field) || !(file instanceof File)) {
      throw invalidDetails();
    }
    keys.add(field);
    fileBytes += file.size;
    if (!file.size || file.size > limits.fileBytes || fileBytes > limits.combinedFileBytes) {
      throw new RequestError(413, "file_size");
    }
    const bytes = Buffer.from(await file.arrayBuffer());
    const extension = identifyFile(match[1], file.name, bytes);
    const name = `part-${Number(match[2]) + 1}-${match[1]}.${extension}`;
    files.push({ name, bytes });
  }
  files.sort((a, b) => a.name.localeCompare(b.name, "en"));
  const attachments = files.map(file => ({
    name: file.name,
    bytes: file.bytes.length,
    sha256: createHash("sha256").update(file.bytes).digest("hex")
  }));
  const fingerprint = createHash("sha256").update(JSON.stringify({ metadata, attachments })).digest("hex");
  return { metadata, attachments, fingerprint, files };
}

module.exports = { parseSubmission, RequestError, requestIdPattern };
