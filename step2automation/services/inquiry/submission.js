const { createHash } = require("node:crypto");
const path = require("node:path");

const mebibyte = 1024 * 1024;
const limits = Object.freeze({ attachments: 3, fileBytes: 5 * mebibyte, totalBytes: 10 * mebibyte, requestBytes: 11 * mebibyte });
const requestIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const fields = Object.freeze({
  language: 2, requestId: 36, projectType: 160, machines: 1500, manufacturers: 400,
  dimensions: 160, weight: 80, quantity: 120, cycleTime: 120, functions: 1200,
  space: 600, timeline: 240, budget: 120, description: 4000, name: 120,
  company: 160, email: 254, phone: 60, privacy: 3, cellLayout: 6000
});
const required = new Set(["language", "requestId", "projectType", "description", "name", "company", "email", "privacy"]);
const formats = new Map([
  [".pdf", ["application/pdf", bytes => /^%PDF-[12]\.\d[\r\n]/.test(bytes.toString("ascii", 0, 9)) && /%%EOF[\t\r\n ]*$/.test(bytes.subarray(-2048).toString("latin1"))]],
  [".jpg", ["image/jpeg", bytes => bytes.length >= 5 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 && bytes.readUInt16BE(bytes.length - 2) === 0xffd9]],
  [".png", ["image/png", bytes => bytes.length >= 45 && bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex")) && bytes.toString("ascii", 12, 16) === "IHDR" && bytes.subarray(-12).equals(Buffer.from("0000000049454e44ae426082", "hex"))]],
  [".webp", ["image/webp", bytes => bytes.length >= 20 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.readUInt32LE(4) === bytes.length - 8 && /^WEBPVP8[ LX]$/.test(bytes.toString("ascii", 8, 16))]]
]);

class InquiryError extends Error {
  constructor(status, code, field) {
    super(code);
    this.status = status;
    this.code = code;
    this.field = field;
  }
}

function badField(field) {
  return new InquiryError(422, "invalid_field", field);
}

function readFields(form) {
  const input = {};
  for (const [field, length] of Object.entries(fields)) {
    const values = form.getAll(field);
    // Keep retries of existing requests identical when no layout was included.
    if (field === "cellLayout" && values.length === 0) continue;
    if (values.length > 1 || (required.has(field) && values.length !== 1)) throw badField(field);
    const value = values[0] ?? "";
    if (typeof value !== "string" || value.length > length || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/.test(value)) throw badField(field);
    input[field] = value.trim();
    if (required.has(field) && !input[field]) throw badField(field);
  }
  for (const field of form.keys()) {
    if (!Object.hasOwn(fields, field) && field !== "attachments") throw new InquiryError(422, "unknown_field");
  }
  if (!requestIdPattern.test(input.requestId)) throw badField("requestId");
  if (!["de", "en"].includes(input.language)) throw badField("language");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) throw badField("email");
  if (input.privacy !== "yes") throw badField("privacy");
  return input;
}

async function readForm(request) {
  const type = request.headers["content-type"] || "";
  if (!/^multipart\/form-data;\s*boundary=(?:"[\w-]{1,70}"|[\w-]{1,70})$/i.test(type)) throw new InquiryError(415, "invalid_format");
  if (Number(request.headers["content-length"]) > limits.requestBytes) throw new InquiryError(413, "request_too_large");
  const chunks = [];
  let length = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    length += chunk.length;
    if (length > limits.requestBytes) throw new InquiryError(413, "request_too_large");
    chunks.push(chunk);
  }
  try {
    return await new Request("http://127.0.0.1/", { method: "POST", headers: { "content-type": type }, body: Buffer.concat(chunks, length) }).formData();
  } catch {
    throw new InquiryError(400, "invalid_multipart");
  }
}

async function readAttachments(form) {
  const incoming = form.getAll("attachments");
  if (incoming.length > limits.attachments) throw new InquiryError(413, "attachment_count", "attachments");
  const attachments = [];
  let total = 0;
  for (const file of incoming) {
    if (!(file instanceof File)) throw badField("attachments");
    if (!file.name && file.size === 0) continue;
    total += file.size;
    if (!file.size || file.size > limits.fileBytes || total > limits.totalBytes) {
      throw new InquiryError(413, "attachment_size", "attachments");
    }
    let extension = path.extname(file.name).toLowerCase();
    if (extension === ".jpeg") extension = ".jpg";
    const format = formats.get(extension);
    const bytes = Buffer.from(await file.arrayBuffer());
    if (!format || !format[1](bytes)) throw new InquiryError(415, "attachment_type", "attachments");
    attachments.push({
      name: `attachment-${attachments.length + 1}${extension}`,
      mediaType: format[0],
      byteLength: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
      bytes
    });
  }
  return attachments;
}

async function parseSubmission(request) {
  const form = await readForm(request);
  const fields = readFields(form);
  const attachments = await readAttachments(form);
  const attachmentMetadata = attachments.map(({ bytes, ...metadata }) => metadata);
  const fingerprint = createHash("sha256").update(JSON.stringify([fields, attachmentMetadata])).digest("hex");
  return { fields, attachments, attachmentMetadata, fingerprint };
}

module.exports = { InquiryError, parseSubmission, requestIdPattern };
