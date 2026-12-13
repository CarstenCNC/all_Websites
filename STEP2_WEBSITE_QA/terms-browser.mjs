// Read-only browser check. Default serves the production packages on loopback.
// Arguments: local | live | JSON map of preview origins by registry ID, report path, optional IDs.
// Set AXE_PATH to the path of a separately installed axe-core/axe.min.js to include WCAG checks.
import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, resolve, sep } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import registry from '../STEP2_GROUP_REGISTRY.json' with { type: 'json' };
import inputs from '../scripts/site-inputs.json' with { type: 'json' };
import text from '../legal/terms/terms.json' with { type: 'json' };
import hashes from '../legal/terms/checksums.json' with { type: 'json' };
import terms from '../scripts/terms.cjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(new URL('../WERK-AI Player/package.json', import.meta.url));
const engine = process.env.TERMS_BROWSER || 'chromium';
assert.ok(['chromium','webkit','firefox'].includes(engine));
const runtime = require('playwright')[engine];
const [target = 'local', output = 'STEP2_WEBSITE_QA/terms-browser.json', ...selected] = process.argv.slice(2);
const local = target === 'local';
const preview = local || target === 'live' ? null : JSON.parse(readFileSync(target, 'utf8'));
const axe = process.env.AXE_PATH && readFileSync(process.env.AXE_PATH, 'utf8');
const channel = process.env.PLAYWRIGHT_CHANNEL ||
  (existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'chrome' : undefined);
const widths = local ? [320,375,390,430,768,1024,1440,1920] : [320,1440];
const report = { checkedAt: new Date().toISOString(), edition: text.version,
  target: preview ? 'preview' : target, widths, sites: {} };
const browser = await runtime.launch(engine === 'chromium' ? {channel} : {});
report.browser = {engine, version: browser.version()};
const clean = value => value.replace(/[\u00ad\u200b]/g, '').replace(/\s+/g,' ').trim();
const routeFor = (id,lang) => id === 'step2part' ? (lang === 'de' ? '/agb.html' : '/en/agb.html') :
  lang === 'en' ? '/en/terms-and-conditions/' : id === 'werk-ai-player' ? '/de/agb/' : '/agb/';

const servers = [];
async function localOrigin(id) {
  const dir = resolve(root, inputs.sites[id === 'step2industries' ? 'step2industrie' : id],
    id === 'step2part' ? 'release/netlify' : id === 'werk-ai-player' ? 'dist/werk-ai-player/browser' : 'dist');
  const types = {'.pdf':'application/pdf','.html':'text/html; charset=utf-8','.css':'text/css',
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

async function check(company) {
  const { id } = company;
  const origin = local ? await localOrigin(id) : new URL(preview ? preview[id] : company.website).origin;
  if (preview) assert.match(origin, /^https:\/\/[a-z0-9-]+\.netlify\.app$/);
  const result = report.sites[id] = { origin:local ? 'loopback':origin, routes: [], cases: 0, downloads: 0, axe: 0, errors: [] };
  for (const javaScriptEnabled of [true,false]) {
    const context = await browser.newContext({javaScriptEnabled, viewport:{width:320,height:820},
      reducedMotion:'reduce', serviceWorkers:'block', acceptDownloads:true});
    await context.route('**/*', r=>new URL(r.request().url()).origin === origin && r.request().method() === 'GET'
      ? r.continue() : r.abort());
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    page.on('pageerror', e => result.errors.push(e.message));
    for (const [i,lang] of ['de','en'].entries()) {
      const expected = text[lang];
      const url = origin + routeFor(id,lang);
      try {
        const path = new URL(lang === 'de' ? company.website : company.websiteEn).pathname;
        const home = await page.goto(origin + path, {waitUntil:'domcontentloaded',timeout:30000});
        assert.equal(home.status(),200);
        const footer = page.locator('footer').getByRole('link',{name:expected.label,exact:true});
        await footer.waitFor();
        assert.equal(await footer.evaluate(a=>a.href),url);
        await footer.focus();
        await page.keyboard.press('Enter');
        await page.locator('.s2t-index').waitFor();
        // The text can be visible before step2part's deferred navigation has run.
        await page.waitForLoadState('domcontentloaded');
        // Firefox with scripts disabled does not resolve a page-side fonts.ready promise.
        // Sample the layout from the test process and fail if the fonts do not settle.
        const fontDeadline = Date.now()+12000;
        while (await page.evaluate(()=>{ document.body.getBoundingClientRect(); return document.fonts.status; }) !== 'loaded') {
          assert.ok(Date.now()<fontDeadline, 'web fonts did not settle');
          await delay(50);
        }
        assert.equal(page.url().replace(/\/$/,''),url.replace(/\/$/,''));
        assert.equal(await page.locator('html').getAttribute('lang').then(s=>s.slice(0,2)),lang);
        assert.equal(clean(await page.locator('main h1').textContent()),expected.title);
        assert.match(await page.locator('meta[name="robots"]').getAttribute('content'),/noindex/i);
        assert.equal(await page.locator('.s2t').getAttribute('data-terms-version'),text.version);
        assert.equal(clean(await page.locator('.s2t-lead').textContent()),expected.description);
        const expectedCopy = expected.topics.flatMap(t=>t.sections.flatMap(s=>s.clauses));
        assert.deepEqual((await page.locator('.s2t-clause > span').allTextContents()).map(clean),expectedCopy);
        const anchors = await page.locator('.s2t-index a').evaluateAll(nodes=>nodes.map(a=>[a.href,!!document.querySelector(a.hash)]));
        assert.deepEqual(anchors,expected.topics.map((_,n)=>[url+'#s2t-'+(n+1),true]));
        const alt = origin + routeFor(id,lang === 'de' ? 'en':'de');
        assert.ok(await page.locator('a[href]').evaluateAll((as,alt)=>as.some(a=>a.href===alt),alt),'language switch');
        const pdf = page.locator('.s2t-download');
        const pdfUrl = origin + '/legal/terms/' + terms.files[i];
        assert.equal(await pdf.evaluate(a=>a.href),pdfUrl);
        const [download] = await Promise.all([page.waitForEvent('download'),pdf.click()]);
        assert.equal(download.suggestedFilename(),terms.files[i]);
        const bytes = readFileSync(await download.path());
        assert.equal(createHash('sha256').update(bytes).digest('hex'),hashes.pdf[terms.files[i]]);
        result.downloads++;
        if (!local && javaScriptEnabled) {
          const resp = await context.request.get(pdfUrl,{maxRedirects:0});
          assert.equal(resp.status(),200);
          assert.match(resp.headers()['content-type'],/^application\/pdf/);
          assert.match(resp.headers()['x-robots-tag'] || '',/noindex/i);
          assert.equal(createHash('sha256').update(await resp.body()).digest('hex'),hashes.pdf[terms.files[i]]);
        }
        for (const width of widths) {
          await page.setViewportSize({width,height:width>=1024?960:820});
          const geometry = await page.evaluate(() => {
            const issues = [...document.querySelectorAll('h1,.s2t,.s2t-clause,.s2t-index a,footer')].filter(el=>
              el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0);
            return [document.documentElement.scrollWidth <= window.innerWidth + 1,issues.map(el=>el.className || el.tagName)];
          });
          assert.deepEqual(geometry,[true,[]],`layout at ${width}px: ${JSON.stringify(geometry)}`);
          if (javaScriptEnabled && axe && (width===320 || width===1440)) {
            await page.evaluate(axe);
            const issues = await page.evaluate(async ()=>(await window.axe.run(document,{
              runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}
            })).violations.map(v=>[v.id,v.nodes.slice(0,3).map(n=>n.target)]));
            if (issues.length) result.errors.push(`axe ${lang} ${width} ${JSON.stringify(issues)}`);
            result.axe++;
          }
          result.cases++;
        }
        const last = page.locator('.s2t-index a').last();
        await last.focus();
        await page.keyboard.press('Enter');
        await page.waitForURL(url+'#s2t-'+expected.topics.length);
        const active = page.locator('h2:target');
        await active.waitFor();
        await page.locator('.s2t-back').last().click();
        await page.waitForURL(url+'#s2t-index');
        await page.emulateMedia({media:'print'});
        assert.ok(await page.locator('main h1').isVisible());
        assert.ok(await page.locator('.s2t-clause').last().isVisible());
        assert.ok(!await pdf.isVisible());
        await page.emulateMedia({media:'screen'});
        const switchIndex = await page.locator('a[href]').evaluateAll((as,alt)=>as.findIndex(a=>
          a.href===alt && a.getClientRects().length > 0),alt);
        assert.ok(switchIndex>=0,'visible language switch');
        await page.locator('a[href]').nth(switchIndex).click();
        await page.waitForURL(u=>u.href.replace(/\/$/,'')===alt.replace(/\/$/, ''));
        await page.locator('.s2t-index').waitFor();
        assert.equal(clean(await page.locator('main h1').textContent()),text[lang==='de'?'en':'de'].title);
        if (javaScriptEnabled) result.routes.push(new URL(url).pathname);
      } catch (error) {
        result.errors.push(`${lang} js=${javaScriptEnabled} ${String(error.stack).slice(0,450)}`);
        await page.emulateMedia({media:'screen'});
      }
    }
    await context.close();
  }
  console.log(id, result.cases, 'layouts,',result.downloads,'downloads,',result.axe,'axe,',result.errors.length,'errors',result.errors.slice(0,1));
  if (result.errors.length) process.exitCode = 1;
}

try {
  const sites = registry.companies.filter(c=>c.publicationStatus==='public-website'&&(!selected.length||selected.includes(c.id)));
  assert.ok(sites.length);
  for (let i=0;i<sites.length;i+=2) await Promise.all(sites.slice(i,i+2).map(check));
  writeFileSync(output, JSON.stringify(report,null,2)+'\n');
} finally {
  await browser.close();
  for (const server of servers) server.close();
}
