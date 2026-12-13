const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '../.preview');
const port = Number(process.env.PORT || 4174);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.pdf': 'application/pdf'
};
const redirects = { '/impressum.html': '/impressum/', '/datenschutz.html': '/datenschutz/' };

async function serve() {
  const { securedHeaders } = await import(pathToFileURL(path.resolve(__dirname, '../src/site.mjs')));
  const headers = securedHeaders(false);
  await fs.access(path.join(root, 'index.html'));
  http.createServer(async (req, res) => {
    function send(status, body, type = types['.txt'], extra = {}) {
      res.writeHead(status, { ...headers, 'Content-Type': type, ...extra });
      res.end(req.method === 'HEAD' ? undefined : body);
    }

    if (!['GET', 'HEAD'].includes(req.method)) {
      return send(405, 'Method not allowed', types['.txt'], { Allow: 'GET, HEAD' });
    }
    let url;
    try {
      url = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    } catch {
      return send(400, 'Bad request');
    }
    if (!/^\/[a-zA-Z0-9._/-]*$/.test(url) || url.split('/').some(part => part.startsWith('.'))) {
      return send(403, 'Forbidden');
    }
    if (Object.hasOwn(redirects, url)) {
      return send(301, '', types['.txt'], { Location: redirects[url] });
    }
    const target = path.join(root, url.endsWith('/') ? url + 'index.html' : url);
    try {
      const info = await fs.stat(target);
      if (info.isDirectory()) return send(308, '', types['.txt'], { Location: url + '/' });
      const type = types[path.extname(target)];
      if (type) return send(200, await fs.readFile(target), type);
    } catch (error) {
      if (!['ENOENT', 'ENOTDIR'].includes(error.code)) return send(500, 'Internal error');
    }
    const notFound = url.startsWith('/en/') ? 'en/404.html' : '404.html';
    const body = await fs.readFile(path.join(root, notFound)).catch(() => null);
    send(404, body ?? 'Not found', body ? types['.html'] : types['.txt']);
  }).listen(port, '127.0.0.1', () => {
    console.log('STEP2 Industries Vorschau: http://127.0.0.1:' + port + '/');
  });
}

serve().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
