// With Lighthouse CLI 13.7.0 installed separately, pass its cli/index.js as argument 1.
// Set CHROME_PATH when Chrome is not discoverable. Runs one fresh profile at a time.
import { readFileSync, writeFileSync, mkdtempSync, unlinkSync, rmdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
const { companies } = JSON.parse(readFileSync('STEP2_GROUP_REGISTRY.json','utf8'));
const [cli, output = 'STEP2_WEBSITE_QA/group-lighthouse-live.json', ...options] = process.argv.slice(2);
// Optional origin map for the local package runner. Only loopback URLs are valid.
if (process.env.LH_LOCAL_ORIGINS) {
  const origins = JSON.parse(process.env.LH_LOCAL_ORIGINS);
  for (const site of companies) {
    const origin = origins[site.id];
    if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) throw Error('Expected local QA server');
    for (const key of ['website', 'websiteEn']) site[key] = origin + new URL(site[key]).pathname;
  }
}
const selected = options.filter(option=>option!=='--terms');
const terms = options.includes('--terms') ? JSON.parse(readFileSync('STEP2_WEBSITE_QA/terms-browser.json','utf8')).sites : null;
const temp = mkdtempSync(join(tmpdir(), 's2-audits-'));
const results = [];
const file = join(temp,'audit.json');
let failed = false;
for (const site of companies.filter(s=>s.publicationStatus === 'public-website' && (!selected.length || selected.includes(s.id)))) {
  const targets = terms ? terms[site.id].routes.map(path=>new URL(path,site.website).href) : [site.website,site.websiteEn];
  if (targets.length !== 2) throw new Error(site.id+' missing language target');
  for (const [lang, url] of [['de',targets[0]],['en',targets[1]]]) {
    for (const profile of ['mobile','desktop']) {
      const flags = [cli,url,'--output=json','--output-path='+file,'--quiet',
        '--chrome-flags=--headless=new --disable-extensions --no-first-run --no-proxy-server'];
      if (profile==='desktop') flags.push('--preset=desktop');
      // A missing navigation trace has no score. Retry only that specific recording error
      // in a fresh Chrome profile. A valid measurement, including a low score, is final.
      const traceFailures = [];
      for (;;) {
        const run = spawnSync(process.execPath, flags, {stdio:'inherit',windowsHide:true,timeout:120000});
        if (run.status===0) break;
        if (run.error) throw run.error;
        let failure;
        try { failure=JSON.parse(readFileSync(file, 'utf8')); } catch { /* No usable audit. */ }
        if (failure?.runtimeError?.code !== 'NO_NAVSTART' || failure.requestedUrl !== url || traceFailures.length>=2) {
          throw new Error(site.id+' '+lang+' '+profile+' Lighthouse process error');
        }
        traceFailures.push({fetchTime:failure.fetchTime,code:failure.runtimeError.code});
        console.warn('Missing trace, repeating',url,profile);
        unlinkSync(file);
      }
      const { categories, audits, fetchTime, mainDocumentUrl, finalDisplayedUrl, lighthouseVersion, runtimeError } =
        JSON.parse(readFileSync(file, 'utf8'));
      // The Angular router may remove a trailing slash after loading the canonical URL.
      const clientPath = site.id==='werk-ai-player' && finalDisplayedUrl===url.slice(0,-1);
      if (runtimeError || mainDocumentUrl!==url || (finalDisplayedUrl!==url && !clientPath)) {
        throw new Error(JSON.stringify({url,runtimeError,mainDocumentUrl,finalDisplayedUrl}));
      }
      const [performance, accessibility, bestPractices, seo] =
        ['performance','accessibility','best-practices','seo'].map(key=>Math.round(categories[key].score*100));
      const issues=Object.entries(audits).filter(([,v])=>v.score!==null&&v.score<1&&v.scoreDisplayMode==='binary').map(([key])=>key);
      const pass=performance>=90&&accessibility>=95&&bestPractices>=95&&(Boolean(terms)||site.id==='step2elox'||seo>=95);
      failed ||= !pass;
      results.push({site:site.id,url,mainDocumentUrl,finalDisplayedUrl,lang,profile,version:lighthouseVersion,fetchTime,performance,accessibility,
        bestPractices,seo,LCPms:Math.round(audits['largest-contentful-paint'].numericValue),
        CLS:audits['cumulative-layout-shift'].numericValue,TBTms:Math.round(audits['total-blocking-time'].numericValue),issues,pass,
        ...(traceFailures.length ? {traceFailures} : {})});
      console.log(site.id,lang,profile,performance,accessibility,bestPractices,seo,issues.join(','),pass);
      writeFileSync(output,JSON.stringify(results,null,2)+'\n');
      unlinkSync(file);
    }
  }
}
rmdirSync(temp);
if (failed) process.exitCode=1;
