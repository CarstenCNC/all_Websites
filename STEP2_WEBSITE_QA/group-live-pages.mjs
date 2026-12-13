// Read-only crawl of the public, canonical routes in the eight local production packages.
// Run after the Netlify builds with Node 24, from the repository root.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';
import { strict as assert } from 'node:assert';
const read = file => readFileSync(file, 'utf8');
const {companies} = JSON.parse(read('STEP2_GROUP_REGISTRY.json'));
const {sites} = JSON.parse(read('scripts/site-inputs.json'));
const report = {checkedAt: new Date().toISOString(), sites: {}};
const canonical = html => html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
const lang = html => html.match(/<html[^>]+lang="(de|en)(?:-[A-Z]+)?"/)?.[1];
const title = html => html.match(/<title>(.+?)<\/title>/)?.[1];
const noindex = html => /<meta[^>]+name="robots"[^>]*content="[^"]*noindex/.test(html);
const hash = text => createHash('sha256').update(text.replaceAll('\r\n','\n')).digest('hex');
const extract = html => [...html.matchAll(/<a\b[^>]*href="(https:\/\/[^"]+)"/g)].map(m=>m[1]).sort();
// Angular can allocate different hydration template numbers depending on prerender order.
// Map them in order of appearance, only inside the ng-state JSON. Preserve references.
function templates(html) {
  return html.replace(/<script id="ng-state" type="application\/json">.*?<\/script>/gs, state => {
    const ids = new Map();
    return state.replace(/"t\d+"/g, key => {
      if (!ids.has(key)) ids.set(key, '"t'+ids.size+'"');
      return ids.get(key);
    });
  });
}
async function request(url) {
  for (let attempt=0;attempt<3;attempt++) {
    try {
      const response=await fetch(url,{signal:AbortSignal.timeout(20000),redirect:'manual'});
      const text=await response.text();
      if (response.status>=500 && attempt<2) {await wait(1500);continue}
      return {status:response.status,headers:response.headers,text};
    } catch (e) {
      if (attempt===2) throw e.cause || e;
      await wait(1000);
    }
  }
}
async function check(company) {
  const id=company.id;
  const out=join(sites[id==='step2industries'?'step2industrie':id],id==='step2part'?'release/netlify':
    id==='werk-ai-player'?'dist/werk-ai-player/browser':'dist');
  const origin=new URL(company.website).origin;
  const summary=report.sites[id]={origin,de:0,en:0,noindex:0,normalizedMatches:0,templateIdOnly:0,checks:[],errors:[]};
  const files=readdirSync(out,{recursive:true}).filter(file=>file.endsWith('.html')).sort();
  for (const file of files) {
    const expected=read(join(out,file));
    const url=canonical(expected);
    if (!url) {assert.match(file,/404/);continue}
    assert.equal(new URL(url).origin,origin);
    try {
      const {status,headers,text}=await request(url);
      assert.equal(status,200,'HTTP '+status);
      assert.ok(headers.get('content-security-policy'),'CSP');
      assert.equal(headers.get('x-content-type-options'),'nosniff');
      assert.equal(canonical(text),url);
      assert.equal(lang(text),lang(expected));
      assert.equal(title(text),title(expected));
      assert.equal(noindex(text),noindex(expected));
      if(id==='step2elox') assert.match(headers.get('x-robots-tag')||'',/noindex/i);
      assert.ok(text.includes('s2g-switch') && text.includes('s2g-footer'),'network');
      assert.ok(text.includes('https://www.step2part.de/#organization'),'operator');
      assert.ok(!/(parentOrganization|subOrganization)/.test(text),'ownership');
      assert.deepEqual(extract(text),extract(expected));
      if (hash(text)===hash(expected)) summary.normalizedMatches++;
      else if(id==='werk-ai-player' && hash(templates(text))===hash(templates(expected))) summary.templateIdOnly++;
      else throw new Error('Public markup differs from the release package');
      if(noindex(text)) summary.noindex++;
      summary[lang(text)]++;
      summary.checks.push(new URL(url).pathname);
    } catch(e) {summary.errors.push({url,issue:String(e.message).slice(0,200)})}
  }
  console.log(id,summary.de,summary.en,summary.normalizedMatches,'errors',summary.errors.length,summary.errors.slice(0,2));
}
const active=companies.filter(c=>c.publicationStatus==='public-website');
for(let i=0;i<active.length;i+=4) await Promise.all(active.slice(i,i+4).map(check));
writeFileSync(process.argv[2]||'STEP2_WEBSITE_QA/group-live-pages.json',JSON.stringify(report,null,2)+'\n');
if(Object.values(report.sites).some(v=>v.errors.length))process.exitCode=1;