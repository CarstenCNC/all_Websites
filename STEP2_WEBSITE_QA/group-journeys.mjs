// Read-only public links, no form submissions. Run from repository root with the Player dependencies installed.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const { chromium } = createRequire(resolve('WERK-AI Player/package.json'))('playwright');
const { companies } = JSON.parse(readFileSync('STEP2_GROUP_REGISTRY.json', 'utf8'));
const [industries, part, calc, elox, automation, core, player, studio] =
  ['step2industries','step2part','step2calc','step2elox','step2automation','werk-core','werk-ai-player','werk-ai-studio']
    .map(id => companies.find(c => c.id === id && c.publicationStatus === 'public-website'));
const cases = [
  [industries, part, '.brand-card', 'unternehmen/', 'companies/'],
  [part, elox, 'main', 'weitere-verfahren.html'],
  [part, calc, 'main', 'step2calc/'],
  [part, automation, 'main', 'technologien/'],
  [calc, part, 'main', 'unternehmen/', 'company/'],
  [elox, part, 'main', 'eloxieren/', 'anodising/'],
  [elox, automation, '.s2g-switch'],
  [automation, core, 'main', 'unternehmen/', 'company/'],
  [core, calc, 'main', 'integrationen/', 'integrations/'],
  [core, studio, '.s2g-footer'],
  [studio, player, 'main', 'deployment/'],
  [player, studio, 'main'],
  [studio, industries, '.s2g-card'],
  [industries, player, '.s2g-switch']
];
const chrome = process.env.PLAYWRIGHT_CHANNEL ||
  (existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'chrome' : undefined);
const browser = await chromium.launch({channel:chrome});
const report = { checkedAt:new Date().toISOString(), browser:browser.version(), cases:[] };
try {
  for (const [lang, width, js] of [['de',390,true],['en',1440,false],['de',1440,true],['en',390,true]]) {
    const key = lang==='de' ? 'website' : 'websiteEn';
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',javaScriptEnabled:js});
    page.setDefaultTimeout(12000);
    for(const [from, to, area, de='', en=de] of cases) {
      const url = from[key]+(lang==='de'?de:en);
      const source = await page.goto(url,{waitUntil:'domcontentloaded'});
      assert.equal(source.status(),200,url);
      if (area==='.s2g-switch') await page.locator(area+' summary').press('Enter');
      const link = page.locator(area+' a[href="'+to[key]+'"]').first();
      const popup = await link.getAttribute('target') === '_blank';
      const next = popup ? page.waitForEvent('popup') : page.waitForURL(to[key],{waitUntil:'domcontentloaded'});
      if (width<500) await link.click();
      else await link.press('Enter');
      const destination = (await next) || page;
      await destination.waitForLoadState('domcontentloaded');
      assert.equal(destination.url(),to[key]);
      assert.equal(await destination.locator('html').getAttribute('lang'),lang);
      assert.equal(await destination.locator('header .s2g-switch [aria-current] .s2g-name').textContent(),to.brand);
      assert.equal(await destination.locator('h1:visible').count(),1);
      if(popup) await destination.close();
      report.cases.push({lang,width,js,from:url,to:to[key],area});
    }
    await page.close();
    console.log(lang,width,js,cases.length,'PASS');
  }
  writeFileSync(process.argv[2]||'STEP2_WEBSITE_QA/group-journeys.json',JSON.stringify(report,null,2)+'\n');
} finally { await browser.close(); }