// Build an offline QA gallery next to the two capture directories.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import registry from '../../STEP2_GROUP_REGISTRY.json' with { type: 'json' };
const [directory, sheets] = process.argv.slice(2);
const { chromium } = createRequire(resolve('WERK-AI Player/package.json'))('playwright');
const companies = [...registry.companies, { id: 'machines', brand: 'step2part · Maschinenpark' }];
const shots = [];
for (const lang of ['de', 'en']) for (const width of [390, 1366]) {
  const key = lang + '-' + width;
  shots.push('<section id="' + key + '"><h2>' + lang.toUpperCase() + ' · ' + width + ' px</h2>');
  for (const { id, brand } of companies) {
    shots.push('<article><h3>' + brand + '</h3>');
    for (const phase of ['before', 'after']) {
      const file = phase + '/' + id + '-' + key + '.jpg';
      if (!readFileSync(join(directory, file)).length) throw Error(file);
      shots.push('<a href="' + file + '">' + (phase === 'before' ? 'Vorher' : 'Nachher') +
        '<img src="' + file + '" alt="' + brand + ' ' + phase + '"></a>');
    }
    shots.push('</article>');
  }
  shots.push('</section>');
}
const file = resolve(directory, 'vergleich.html');
writeFileSync(file, `<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>STEP2 · Bildschirmvergleich</title>
<style>
body{font:16px/1.45 system-ui;color:#162432;background:#f0f3f5;margin:0 auto;max-width:1280px;padding:24px}
nav{position:sticky;top:0;background:#142534;display:flex;flex-wrap:wrap;gap:14px;padding:12px}
nav a{color:white}a{color:#164d60}section{scroll-margin:100px}article{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:18px;background:white;margin:18px 0}
h2,h3{grid-column:span 2;margin:0}img{display:block;width:100%;margin-top:8px;object-fit:cover;object-position:top}
[id$="390"] img{aspect-ratio:390/900}[id$="1366"] img{aspect-ratio:1366/1050}
[id$="390"] article{max-width:790px}section{padding:18px 0}
</style><h1>STEP2 · Bildschirmvergleich</h1><p>Lokale Produktionspakete in Chrome. Ein Klick öffnet die vollständige Aufnahme.</p>
<nav><a href="#de-390">DE Mobil</a><a href="#de-1366">DE Desktop</a><a href="#en-390">EN Mobil</a><a href="#en-1366">EN Desktop</a></nav>
${shots.join('')}</html>`);
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.goto(pathToFileURL(file).href);
  await page.addStyleTag({ content: 'nav{position:static}section{width:100%} [id$="390"]{width:825px}' });
  for (const key of ['de-390','de-1366','en-390','en-1366']) {
    await page.locator('#' + key).screenshot({ path: join(sheets, key + '.jpg'), quality: 84 });
  }
} finally {
  await browser.close();
}
