import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/werk-ai-player/browser/', import.meta.url));
const host = '127.0.0.1';
const port = Number(process.env.PLAYER_PREVIEW_PORT ?? 4174);
const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': [
    "default-src 'none'", "script-src 'self'", "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "manifest-src 'self'",
    "worker-src 'self'", "base-uri 'self'", "form-action 'none'", "frame-ancestors 'none'", "object-src 'none'",
  ].join('; '),
};

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PLAYER_PREVIEW_PORT must be an integer from 1 to 65535.');
}
if (!(await stat(join(root, 'de', 'index.html')).catch(() => null))?.isFile()) {
  console.error('Production files are missing. Run npm run build before starting the preview.');
  process.exit(1);
}

async function fileInfo(filename) {
  const info = await stat(filename).catch(() => null);
  return info?.isFile() ? { filename, size: info.size } : null;
}

async function findFile(pathname) {
  if (/[\u0000-\u001f\u007f\\]/u.test(pathname) || pathname.split('/').some((segment) => segment.startsWith('.'))) {
    return null;
  }
  const filename = resolve(root, `.${pathname}`);
  const fromRoot = relative(root, filename);
  if (isAbsolute(fromRoot) || fromRoot === '..' || fromRoot.startsWith(`..${sep}`)) return null;

  return await fileInfo(filename) ?? await fileInfo(join(filename, 'index.html'));
}

function sendFile(request, response, file, status) {
  const assetPath = relative(root, file.filename).split(sep).join('/');
  const immutable = status === 200 && /^(?:media\/)?[^/]+-[A-Z0-9_-]{8}\.(?:js|css|woff2)$/i.test(assetPath);
  response.writeHead(status, {
    ...(assetPath.startsWith('legal/terms/') && { 'X-Robots-Tag': 'noindex' }),
    'Content-Type': types[extname(file.filename)] ?? 'application/octet-stream',
    'Content-Length': file.size,
    'Cache-Control': immutable ? 'public, max-age=31536000, immutable' : 'no-cache',
  });
  if (request.method === 'HEAD') return response.end();
  const stream = createReadStream(file.filename);
  stream.on('error', () => response.destroy());
  response.on('close', () => stream.destroy());
  stream.pipe(response);
}

function sendText(request, response, status, message) {
  response.writeHead(status, {
    'Content-Type': types['.txt'],
    'Content-Length': Buffer.byteLength(message),
    'Cache-Control': 'no-cache',
  });
  response.end(request.method === 'HEAD' ? undefined : message);
}

async function serve(request, response) {
  for (const [name, value] of Object.entries(securityHeaders)) response.setHeader(name, value);
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    return sendText(request, response, 405, 'Method not allowed\n');
  }

  const url = new URL(request.url, `http://${host}:${port}`);
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return sendText(request, response, 400, 'Invalid URL\n');
  }
  if (pathname === '/') {
    response.writeHead(308, { Location: `/de/${url.search}` });
    return response.end();
  }
  if (pathname === '/healthz') {
    const healthy = await fileInfo(join(root, 'de', 'index.html'));
    return healthy
      ? sendText(request, response, 200, 'ok\n')
      : sendText(request, response, 503, 'Production files are missing\n');
  }

  const internalPath = /^\/index\.csr\.html\/?$/i.test(pathname) || /^\/(?:de|en)\/404(?:\/index\.html|\/)?$/.test(pathname);
  const file = internalPath ? null : await findFile(pathname);
  if (file) return sendFile(request, response, file, 200);

  const language = /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'de';
  const fallback = await fileInfo(join(root, language, '404', 'index.html'));
  if (fallback) return sendFile(request, response, fallback, 404);
  return sendText(request, response, 404, 'Not found\n');
}

const server = createServer((request, response) => {
  serve(request, response).catch(() => {
    if (response.headersSent) response.destroy();
    else sendText(request, response, 500, 'Preview server error\n');
  });
});

server.listen(port, host, () => console.log(`WERK-AI Player preview available at http://${host}:${port}/`));
