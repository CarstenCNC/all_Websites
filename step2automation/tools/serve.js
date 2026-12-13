const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { aliasRoutes, createRoutes, headers } = require('./build-site');
const { createLocalPreviewIntake, endpoint, timeoutOptions } = require('../services/inquiry/server');

const port = Number(process.env.PORT || 4176);
const root = path.resolve(__dirname, '../dist-staging');
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2',
  '.pdf': 'application/pdf'
};
const sharedHeaders = headers(false);
const { routes } = createRoutes();
const redirects = new Map(aliasRoutes(routes));

function redirect(response, location) {
  response.writeHead(308, { ...sharedHeaders, Location: location }).end();
}

async function start() {
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid preview port');
  const build = spawnSync(process.execPath, [path.join(__dirname, 'build-site.js')], { stdio: 'inherit' });
  if (build.status !== 0) throw new Error('Staging build failed');
  const config = require('../site.config.json');
  const intake = config.projectIntake ? await createLocalPreviewIntake('http://127.0.0.1:' + port) : null;
  const missingPages = {
    de: await fs.readFile(path.join(root, '404.html')),
    en: await fs.readFile(path.join(root, 'en/404.html'))
  };
  const server = http.createServer(timeoutOptions, async (request, response) => {
    if (request.url === endpoint && intake) return intake.handle(request, response);
    if (!['GET', 'HEAD'].includes(request.method)) return response.writeHead(405, sharedHeaders).end();
    let pathname;
    try {
      if (!request.url.startsWith('/')) throw new Error('Relative request target required');
      pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
    } catch {
      return response.writeHead(400, sharedHeaders).end();
    }
    const notFound = () => {
      const body = missingPages[pathname.startsWith('/en/') ? 'en' : 'de'];
      response.writeHead(404, { ...sharedHeaders, 'Content-Type': types['.html'] });
      response.end(request.method === 'HEAD' ? undefined : body);
    };
    const route = redirects.get(pathname);
    if (route) return redirect(response, route);
    if (!/^\/(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]*$/.test(pathname) || pathname.split('/').some(part => part.startsWith('.'))) {
      return notFound();
    }
    let file = path.join(root, pathname);
    try {
      if ((await fs.stat(file)).isDirectory()) {
        if (!pathname.endsWith('/')) return redirect(response, pathname + '/');
        file = path.join(file, 'index.html');
      }
      const body = await fs.readFile(file);
      const mime = types[path.extname(file)] || 'text/plain; charset=utf-8';
      response.writeHead(200, { ...sharedHeaders, 'Content-Type': mime, 'Content-Length': body.length });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch {
      notFound();
    }
  });
  const clean = () => intake?.close().catch(error => console.error(error.message));
  server.on('close', clean);
  server.on('error', error => {
    clean();
    console.error(error.message);
    process.exitCode = 1;
  });
  process.once('SIGINT', () => server.close());
  process.once('SIGTERM', () => server.close());
  server.listen(port, '127.0.0.1', () => console.log('step2automation staging: http://127.0.0.1:' + port));
}

start().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
