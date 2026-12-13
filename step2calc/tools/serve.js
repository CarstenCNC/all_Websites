const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { buildPages, canonical } = require('./render-site.js');
const { publicFiles } = require('./public-files.js');
const terms = require('../../scripts/terms.cjs');

const root = fs.realpathSync(path.resolve(__dirname, '..'));
const port = Number(process.env.PORT || 4175);
const config = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const publicAssets = new Set(publicFiles(config).map(file => '/' + file));
const headerLines = fs.readFileSync(path.join(root, '_headers'), 'utf8');
const redirectRules = fs.readFileSync(path.join(root, '_redirects'), 'utf8');
const types = {
  '.pdf': 'application/pdf',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

const redirects = new Map(Array.from(redirectRules.matchAll(/^(\/\S*)\s+(\/\S*)\s+301\r?$/gm),
  ([, from, to]) => [from, to]));
const files = new Map([
  ['/robots.txt', 'robots.txt'],
  ['/sitemap.xml', 'sitemap.xml'],
  ...terms.files.map(name => ['/legal/terms/' + name, 'legal/terms/' + name])
]);
terms.writeAssets(root);
const errorPages = ['404.html', 'en/404.html'].map(file => fs.readFileSync(path.join(root, file)));

for (const page of buildPages(config)) {
  for (const language of ['de', 'en']) {
    const url = canonical(page, language);
    files.set(url, `${url.slice(1)}index.html`);
    redirects.set(`${url}index.html`, url);
    if (url !== '/') redirects.set(url.slice(0, -1), url);
  }
}

const headerGroups = new Map();
let activeHeaders;
for (const line of headerLines.split(/\r?\n/)) {
  if (line.startsWith('/')) {
    activeHeaders = {};
    headerGroups.set(line.trim(), activeHeaders);
    continue;
  }
  const header = /^\s+([^:]+):\s*(.+)$/.exec(line);
  if (header && activeHeaders) activeHeaders[header[1]] = header[2];
}

const siteHeaders = { ...headerGroups.get('/*'), 'X-Robots-Tag': 'noindex, nofollow' };
delete siteHeaders['Strict-Transport-Security'];

function send(response, status, body, headers = {}) {
  response.writeHead(status, { ...siteHeaders, 'Content-Type': 'text/plain; charset=utf-8', ...headers });
  response.end(body);
}

const server = http.createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    send(response, 405, 'Method not allowed', { Allow: 'GET, HEAD' });
    return;
  }

  let url;
  let pathname;
  try {
    if (!request.url.startsWith('/') || request.url.startsWith('//')) throw Error('Invalid request target');
    url = new URL(request.url, 'http://127.0.0.1');
    pathname = decodeURIComponent(url.pathname);
  } catch {
    send(response, 400, 'Bad request');
    return;
  }

  const redirect = redirects.get(pathname);
  if (redirect) {
    send(response, 301, '', { Location: redirect + url.search });
    return;
  }

  const asset = /^\/(assets|css|js)\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+$/u.exec(pathname);
  const type = types[path.extname(pathname).toLowerCase()];
  const relative = files.get(pathname) || (publicAssets.has(pathname) && pathname.slice(1));
  if (!relative) {
    const body = errorPages[pathname.startsWith('/en/') ? 1 : 0];
    send(response, 404, request.method === 'HEAD' ? '' : body,
      { 'Content-Type': types['.html'], 'Content-Length': body.length });
    return;
  }

  const file = path.join(root, relative);
  fs.realpath(file, (lookupError, target) => {
    if (lookupError || target !== file) {
      send(response, 404, 'Not found');
      return;
    }
    fs.readFile(target, (readError, data) => {
      if (readError) {
        send(response, 404, 'Not found');
        return;
      }
      const assetHeaders = asset && headerGroups.get(`/${asset[1]}/*`);
      send(response, 200, request.method === 'HEAD' ? '' : data, {
        ...assetHeaders,
        'Content-Type': type || types['.html'],
        'Content-Length': data.length
      });
    });
  });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`STEP2 Calc preview: http://127.0.0.1:${server.address().port}`);
});
