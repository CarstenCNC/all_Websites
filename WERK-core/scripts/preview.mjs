import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 4184);
const root = resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const types = {
  '.pdf': 'application/pdf',
  '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
};

await readFile(resolve(root, 'index.html'));

createServer(async (request, response) => {
  response.setHeader('X-Robots-Tag', 'noindex, nofollow');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('Content-Security-Policy', "default-src 'self'; connect-src 'self'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'");
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, `http://${host}:${port}`).pathname);
    if (pathname.includes('\\') || pathname.includes('\0')) throw new Error('Invalid path');
  } catch {
    response.writeHead(400).end();
    return;
  }
  for (const [legacy, canonical] of [['/impressum.html', '/impressum/'], ['/datenschutz.html', '/datenschutz/']]) {
    if (pathname === legacy) {
      response.writeHead(301, { Location: canonical }).end();
      return;
    }
  }
  try {
    const extension = extname(pathname);
    const target = resolve(root, `.${pathname}${extension ? '' : `${pathname.endsWith('/') ? '' : '/'}index.html`}`);
    if (!target.startsWith(root + sep) || (extension && !(extension in types))) throw new Error('Unavailable');
    const body = await readFile(target);
    if (!extension && !pathname.endsWith('/')) {
      response.writeHead(308, { Location: `${pathname}/` }).end();
      return;
    }
    response.writeHead(200, { 'Content-Type': types[extname(target)] }).end(request.method === 'HEAD' ? undefined : body);
  } catch {
    const body = await readFile(resolve(root, pathname.startsWith('/en/') ? 'en/404.html' : '404.html')).catch(() => '404');
    response.writeHead(404, { 'Content-Type': types['.html'] }).end(request.method === 'HEAD' ? undefined : body);
  }
}).listen(port, host, () => console.log(`http://${host}:${port}/`));
