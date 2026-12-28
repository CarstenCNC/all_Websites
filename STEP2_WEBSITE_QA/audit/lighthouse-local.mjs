// Serve only public build outputs. Keep the Lighthouse CLI in a separate process.
import { readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { spawn } from 'node:child_process';
import registry from '../../STEP2_GROUP_REGISTRY.json' with { type: 'json' };
import inputs from '../../scripts/site-inputs.json' with { type: 'json' };
const root = process.cwd();
const servers = [];
async function localOrigin(id) {
  const dir = resolve(root, inputs.sites[id === 'step2industries' ? 'step2industrie' : id],
    id === 'step2part' ? 'release/netlify' : id === 'werk-ai-player' ? 'dist/werk-ai-player/browser' : 'dist');
  const types = {'.txt':'text/plain','.ico':'image/x-icon','.pdf':'application/pdf','.html':'text/html; charset=utf-8','.css':'text/css',
    '.js':'text/javascript','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml',
    '.woff2':'font/woff2','.woff':'font/woff','.png':'image/png','.avif':'image/avif','.jpg':'image/jpeg'};
  const server = createServer((req,res)=>{
    try {
      const {pathname} = new URL(req.url,'http://127.0.0.1');
      const file = resolve(dir, '.' + decodeURIComponent(pathname), pathname.endsWith('/') ? 'index.html' : '');
      if (['GET','HEAD'].includes(req.method) && file.startsWith(dir+sep) &&
          statSync(file,{throwIfNoEntry:false})?.isFile()) {
        const bytes = readFileSync(file);
        res.writeHead(200,{'Content-Type':types[extname(file)] || 'application/octet-stream','Content-Length':bytes.length});
        return res.end(req.method === 'HEAD' ? undefined : bytes);
      }
    } catch { /* Missing or malformed request. */ }
    res.writeHead(404).end();
  });
  await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok));
  servers.push(server);
  return 'http://127.0.0.1:'+server.address().port;
}


const [cli, output, ...ids] = process.argv.slice(2);
if (!cli || !output) throw Error('Specify Lighthouse CLI and output file');
const origins = {};
try {
  for (const { id } of registry.companies) origins[id] = await localOrigin(id);
  const child = spawn(process.execPath, ['STEP2_WEBSITE_QA/group-lighthouse-live.mjs', cli, output, ...ids], {
    stdio: 'inherit', windowsHide: true, env: { ...process.env, LH_LOCAL_ORIGINS: JSON.stringify(origins) }
  });
  const result = await new Promise((ok, fail) => child.once('error', fail).once('exit', ok));
  process.exitCode = result ?? 1;
} finally {
  for (const server of servers) server.close();
}
