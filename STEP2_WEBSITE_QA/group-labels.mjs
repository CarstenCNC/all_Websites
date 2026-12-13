// Check WCAG 2.5.3 with axe-core. The browser only sees local packages.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { createRequire } from 'node:module';
import { strict as assert } from 'node:assert';
const { chromium }=createRequire(resolve('WERK-AI Player/package.json'))('playwright');
const read = file=>JSON.parse(readFileSync(file,'utf8'));
const {sites}=read('scripts/site-inputs.json');
const {companies}=read('STEP2_GROUP_REGISTRY.json');
const pages=read(process.argv[2]).sites;
const axePath=process.argv[3];
const chrome=process.env.PLAYWRIGHT_CHANNEL||(existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe')?'chrome':undefined);
const browser=await chromium.launch({channel:chrome});
const report={checkedAt:new Date().toISOString(),browser:browser.version(),rule:'label-content-name-mismatch',width:1440,results:{}};
async function check(company) {
 const id=company.id;
 const out=resolve(sites[id==='step2industries'?'step2industrie':id],id==='step2part'?'release/netlify':
  id==='werk-ai-player'?'dist/werk-ai-player/browser':'dist');
 const origin=new URL(company.website).origin;
 const page=await browser.newPage({viewport:{width:1440,height:940},reducedMotion:'reduce',serviceWorkers:'block'});
 const result=report.results[id]={pages:0,passes:0,violations:[]};
 await page.route('**/*',async r=>{
  const url=new URL(r.request().url());
  const file=resolve(out,'.'+decodeURIComponent(url.pathname),url.pathname.endsWith('/')?'index.html':'');
  if(url.origin!==origin||r.request().method()!=='GET'||!file.startsWith(out+sep)||!existsSync(file))return r.abort();
  return r.fulfill({path:file});
 });
 for(const path of pages[id].checks){
  const response=await page.goto(origin+path,{waitUntil:'load'});
  assert.equal(response.status(),200);
  await page.addScriptTag({path:axePath});
  const data=await page.evaluate(async rule=>{
   await document.fonts.ready;
   const report=await window.axe.run({runOnly:{type:'rule',values:[rule]}});
   return {version:report.testEngine.version,passes:report.passes.reduce((a,t)=>a+t.nodes.length,0),
    violations:report.violations.flatMap(v=>v.nodes.map(n=>n.target[0]))};
  },report.rule);
  report.axeVersion=data.version;
  result.passes+=data.passes;
  result.pages++;
  if(data.violations.length)result.violations.push({path,targets:data.violations});
 }
 console.log(id,result.pages,result.violations.length,JSON.stringify(result.violations.slice(0,2)));
 await page.close();
}
try{
 const names=companies.filter(c=>pages[c.id]);
 for(let i=0;i<names.length;i+=3) await Promise.all(names.slice(i,i+3).map(check));
 writeFileSync(process.argv[4]||'STEP2_WEBSITE_QA/group-labels.json',JSON.stringify(report,null,2)+'\n');
 if(Object.values(report.results).some(r=>r.violations.length)) process.exitCode=1;
}finally{await browser.close()}