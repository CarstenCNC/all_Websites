import { randomUUID } from 'node:crypto';
import { constants, createReadStream } from 'node:fs';
import { access, mkdir, open, realpath, rename, rm, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { isIP } from 'node:net';
import { extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { domainToASCII, fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const contactBodyLimit = 16 * 1024;
const rateWindow = 10 * 60 * 1000;
const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.zip': 'application/zip',
  '.exe': 'application/octet-stream',
};

const securityHeaders = {
  'Content-Security-Policy': [
    "default-src 'none'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:",
    "font-src 'self'", "connect-src 'self'", "manifest-src 'self'", "base-uri 'none'",
    "form-action 'self'", "frame-ancestors 'none'",
  ].join('; '),
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
};

function isWithin(directory, path) {
  const difference = relative(directory, path);
  return !isAbsolute(difference) && difference !== '..' && !difference.startsWith(`..${sep}`);
}

async function prepareStorage(directory, dist) {
  const path = resolve(directory);
  if (isWithin(dist, path) || isWithin(path, dist)) {
    throw new Error('CONTACT_DATA_DIR and dist must be separate directories.');
  }
  await mkdir(path, { recursive: true, mode: 0o700 });
  const canonicalPath = await realpath(path);
  if (isWithin(dist, canonicalPath) || isWithin(canonicalPath, dist)) {
    throw new Error('CONTACT_DATA_DIR resolves to a path that overlaps with dist.');
  }
  const info = await stat(canonicalPath);
  if (process.platform !== 'win32' && (info.mode & 0o077) !== 0) {
    throw new Error('CONTACT_DATA_DIR must be accessible only to the service user.');
  }
  await access(canonicalPath, constants.W_OK | constants.X_OK);
  return canonicalPath;
}

function json(request, response, status, payload, headers = {}) {
  const body = JSON.stringify(payload);
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    ...headers,
  });
  response.end(request.method === 'HEAD' ? undefined : body);
}

class ContactError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
  }
}

async function readContact(request) {
  if (Number(request.headers['content-length']) > contactBodyLimit) {
    throw new ContactError(413, 'too-large');
  }

  const chunks = [];
  let length = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    length += chunk.length;
    if (length > contactBodyLimit) throw new ContactError(413, 'too-large');
    chunks.push(chunk);
  }

  try {
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)));
  } catch {
    throw new ContactError(400, 'validation');
  }
}

function validText(value, min, max, { multiline = false } = {}) {
  if (typeof value !== 'string' || value.length < min || value.length > max) return false;
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/u.test(value)) return false;
  return multiline || !/[\r\n\t]/u.test(value);
}

function validEmail(value) {
  if (!validText(value, 3, 254)) return false;
  const [local, domain, extra] = value.split('@');
  if (!local || !domain || extra !== undefined || local.length > 64) return false;
  if (!/^[\w.!#$%&'*+/=?^_`{|}~-]+$/u.test(local) || /(^\.|\.\.|\.$)/u.test(local)) return false;
  if (!/^[\p{L}\p{M}\p{N}.\-]+$/u.test(domain)) return false;
  return /^(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/iu.test(domainToASCII(domain));
}

function validateContact(payload) {
  if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new ContactError(400, 'validation');
  }

  const input = {};
  for (const key of ['name', 'email', 'company', 'topic', 'message', 'website']) {
    const value = payload[key];
    input[key] = typeof value === 'string' ? value.trim() : value;
  }

  const fields = [];
  if (!validText(input.name, 2, 100)) fields.push('name');
  if (!validEmail(input.email)) fields.push('email');
  if (!validText(input.company ?? '', 0, 120)) fields.push('company');
  if (!['product', 'early-access', 'deployment', 'other'].includes(input.topic)) fields.push('topic');
  if (!validText(input.message, 10, 3000, { multiline: true })) fields.push('message');
  if (payload.privacy !== true) fields.push('privacy');
  if (payload.website !== undefined && payload.website !== '') fields.push('website');

  return {
    fields,
    entry: { name: input.name, email: input.email, company: input.company ?? '', topic: input.topic, message: input.message, privacy: true },
  };
}

async function storeContact(directory, entry) {
  const id = randomUUID();
  const tempFile = join(directory, `${id}.tmp`);
  const file = await open(tempFile, 'wx', 0o600);
  try {
    try {
      await file.writeFile(`${JSON.stringify({ id, receivedAt: new Date().toISOString(), ...entry })}\n`);
      await file.sync();
    } finally {
      await file.close();
    }
    await rename(tempFile, join(directory, `${id}.json`));
  } catch (error) {
    await rm(tempFile, { force: true }).catch(() => {});
    throw error;
  }
}

function contactHandler({ storage, origin, trustProxy }) {
  const counts = new Map();
  let windowStart = 0;
  let total = 0;

  return async (request, response) => {
    if (['GET', 'HEAD'].includes(request.method)) {
      return json(request, response, 200, { enabled: Boolean(storage) });
    }
    if (request.method !== 'POST') {
      return json(request, response, 405, { error: 'method-not-allowed' }, { Allow: 'GET, HEAD, POST' });
    }
    if (!storage) return json(request, response, 503, { error: 'unavailable' });
    if (request.headers.origin !== origin || request.headers['sec-fetch-site'] === 'cross-site') {
      return json(request, response, 403, { error: 'origin' });
    }
    const contentType = request.headers['content-type']?.split(';', 1)[0].trim().toLowerCase();
    if (contentType !== 'application/json' || request.headers['content-encoding']) {
      return json(request, response, 415, { error: 'unsupported-media-type' });
    }

    const now = Date.now();
    if (now - windowStart >= rateWindow) {
      windowStart = now;
      counts.clear();
      total = 0;
    }
    const proxyAddress = request.headers['x-real-ip'];
    const address = trustProxy && typeof proxyAddress === 'string' && isIP(proxyAddress)
      ? proxyAddress : request.socket.remoteAddress;
    const count = counts.get(address) ?? 0;
    if (count >= 6 || total >= 60) {
      const retryAfter = String(Math.ceil((windowStart + rateWindow - now) / 1000));
      return json(request, response, 429, { error: 'rate-limit' }, { 'Retry-After': retryAfter });
    }
    counts.set(address, count + 1);
    total += 1;

    try {
      const { fields, entry } = validateContact(await readContact(request));
      if (fields.length) return json(request, response, 400, { error: 'validation', fields });
      await storeContact(storage, entry);
      return json(request, response, 201, { ok: true });
    } catch (error) {
      if (error instanceof ContactError) {
        const headers = error.status === 413 ? { Connection: 'close' } : {};
        return json(request, response, error.status, { error: error.message }, headers);
      }
      console.error('Contact request could not be stored.');
      return json(request, response, 503, { error: 'storage' });
    }
  };
}

async function staticEntry(path, dist) {
  try {
    const canonicalPath = await realpath(path);
    if (!isWithin(dist, canonicalPath)) return null;
    return { path: canonicalPath, info: await stat(canonicalPath) };
  } catch (error) {
    if (['ENOENT', 'ENOTDIR', 'ENAMETOOLONG', 'EINVAL'].includes(error.code)) return null;
    throw error;
  }
}

async function sendFile(request, response, entry, status, english) {
  const extension = extname(entry.path);
  const contentType = types[extension] ?? 'application/octet-stream';
  response.writeHead(status, {
    'Content-Type': contentType,
    'Content-Length': entry.info.size,
    'Cache-Control': status === 404 || extension === '.html' ? 'no-cache' : 'public, max-age=3600',
    ...(extension === '.html' && { 'Content-Language': english ? 'en' : 'de' }),
    ...(extension === '.pdf' && /step2part-agb-b2b-/.test(entry.path) && { 'X-Robots-Tag': 'noindex' }),
    ...(extension === '.exe' && { 'Content-Disposition': 'attachment' }),
  });
  if (request.method === 'HEAD') return response.end();
  await pipeline(createReadStream(entry.path), response);
}

async function serveStatic(request, response, pathname, url, dist) {
  const segments = pathname.split('/');
  const english = segments[1] === 'en';
  let entry;
  if (!segments.some(segment => segment.startsWith('.') || segment.includes(':'))) {
    entry = await staticEntry(join(dist, pathname), dist);
  }

  if (entry?.info.isDirectory()) {
    entry = await staticEntry(join(entry.path, 'index.html'), dist);
    if (entry?.info.isFile() && !url.pathname.endsWith('/')) {
      response.writeHead(308, { Location: `${url.pathname}/${url.search}` });
      return response.end();
    }
  }
  if (entry?.info.isFile()) {
    const errorPage = pathname === '/404.html' || pathname === '/en/404.html';
    return sendFile(request, response, entry, errorPage ? 404 : 200, english);
  }

  const notFound = await staticEntry(join(dist, english ? 'en' : '', '404.html'), dist);
  if (notFound?.info.isFile()) return sendFile(request, response, notFound, 404, english);
  return json(request, response, 404, { error: 'not-found' });
}

export async function createSiteServer({
  distPath = join(root, 'dist'),
  storagePath = process.env.CONTACT_DATA_DIR,
  siteOrigin = process.env.SITE_ORIGIN,
  trustProxy = process.env.TRUST_PROXY === '1',
} = {}) {
  const dist = await realpath(distPath);
  if (!(await stat(join(dist, 'index.html'))).isFile()) throw new Error('Run the production build first.');

  let origin;
  if (siteOrigin) {
    const site = new URL(siteOrigin);
    if (!['http:', 'https:'].includes(site.protocol) || site.username || site.password || site.pathname !== '/' || site.search || site.hash) {
      throw new Error('SITE_ORIGIN must be an HTTP(S) origin without a path.');
    }
    origin = site.origin;
  }
  if (storagePath && !origin) throw new Error('SITE_ORIGIN is required to enable contact requests.');

  const storage = storagePath ? await prepareStorage(storagePath, dist) : null;
  const contact = contactHandler({ storage, origin, trustProxy });
  return createServer({ headersTimeout: 10_000, requestTimeout: 15_000, keepAliveTimeout: 5_000, connectionsCheckingInterval: 1000 }, async (request, response) => {
    for (const [name, value] of Object.entries(securityHeaders)) response.setHeader(name, value);

    try {
      const requestPath = request.url.split('?', 1)[0];
      if (!requestPath.startsWith('/') || requestPath.startsWith('//') || requestPath.includes('\\')) {
        return json(request, response, 400, { error: 'bad-request' });
      }
      const url = new URL(request.url, 'http://localhost');
      const pathname = decodeURIComponent(url.pathname);
      if (pathname.startsWith('//') || /[\\\u0000-\u001F\u007F]/u.test(pathname)) {
        return json(request, response, 400, { error: 'bad-request' });
      }
      if (pathname === '/api/contact') return await contact(request, response);
      if (!['GET', 'HEAD'].includes(request.method)) {
        return json(request, response, 405, { error: 'method-not-allowed' }, { Allow: 'GET, HEAD' });
      }
      if (pathname === '/healthz') return json(request, response, 200, { ok: true });
      await serveStatic(request, response, pathname, url, dist);
    } catch (error) {
      if (response.destroyed) return;
      if (response.headersSent) return response.destroy();
      if (error instanceof URIError) return json(request, response, 400, { error: 'bad-request' });
      console.error('Request could not be completed.');
      return json(request, response, 500, { error: 'internal' });
    } finally {
      if (!request.readableEnded) request.resume();
    }
  });
}

export async function start() {
  const host = process.env.HOST || '127.0.0.1';
  const port = Number(process.env.PORT || 4173);
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('PORT must be a valid port number.');
  const server = await createSiteServer();
  server.listen(port, host, () => {
    const address = server.address();
    const label = address.family === 'IPv6' ? `[${address.address}]` : address.address;
    console.log(`WERK-AI Studio läuft auf http://${label}:${address.port}`);
  });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => {
      server.close();
      setTimeout(() => server.closeAllConnections(), 5000).unref();
    });
  }
  return server;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) await start();
