// With Lighthouse CLI 13.7.0 installed separately, pass its cli/index.js as argument 1.
// Set CHROME_PATH when Chrome is not discoverable. Runs one fresh profile at a time.
import { readFileSync, writeFileSync, mkdtempSync, unlinkSync, rmdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
const { companies } = JSON.parse(readFileSync('STEP2_GROUP_REGISTRY.json','utf8'));
const [cli, output = 'STEP2_WEBSITE_QA/group-lighthouse-live.json', ...selected] = process.argv.slice(2);
const temp = mkdtempSync(join(tmpdir(), 's2-audits-'));
const results = [];
const file = join(temp,'audit.json');
let failed = false;
for (const site of companies.filter(s=>s.publicationStatus === 'public-website' && (!selected.length || selected.includes(s.id)))) {
  for (const [lang, url] of [['de',site.website],['en',site.websiteEn]]) {
    for (const profile of ['mobile','desktop']) {
      const flags = [cli,url,'--output=json','--output-path='+file,'--quiet',
        '--chrome-flags=--headless=new --disable-extensions --no-first-run --no-proxy-server'];
      if (profile==='desktop') flags.push('--preset=desktop');
      const processResult = spawnSync(process.execPath, flags, {stdio:'inherit',windowsHide:true,timeout:120000});
      if(processResult.status!==0) throw new Error(site.id+' Lighthouse process error');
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
      const pass=performance>=90&&accessibility>=95&&bestPractices>=95&&(site.id==='step2elox'||seo>=95);
      failed ||= !pass;
      results.push({site:site.id,url,mainDocumentUrl,finalDisplayedUrl,lang,profile,version:lighthouseVersion,fetchTime,performance,accessibility,
        bestPractices,seo,LCPms:Math.round(audits['largest-contentful-paint'].numericValue),
        CLS:audits['cumulative-layout-shift'].numericValue,TBTms:Math.round(audits['total-blocking-time'].numericValue),issues,pass});
      console.log(site.id,lang,profile,performance,accessibility,bestPractices,seo,issues.join(','),pass);
      writeFileSync(output,JSON.stringify(results,null,2)+'\n');
      unlinkSync(file);
    }
  }
}
rmdirSync(temp);
if (failed) process.exitCode=1;