// Inspect the HTML of all eight production packages, including the no-script fallback.
import { createRequire } from 'node:module';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import registry from '../STEP2_GROUP_REGISTRY.json' with { type: 'json' };
import inputs from '../scripts/site-inputs.json' with { type: 'json' };
import terms from '../scripts/terms.cjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const { companies } = registry;
const { sites } = inputs;
const require = createRequire(new URL('../WERK-AI Player/package.json', import.meta.url));
const { chromium } = require('playwright');
const chrome = process.env.PLAYWRIGHT_CHANNEL ||
  (existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'chrome' : undefined);
const read = file => readFileSync(file, 'utf8');
const origins = new Map();
const pages = new Map();
const problems = new Set();
const results = {};
const browser = await chromium.launch({ channel: chrome });
try {
  const tab = await browser.newPage({ offline: true });
  for (const site of companies.filter(c => c.publicationStatus === 'public-website')) {
    const id = site.id;
    const project = sites[id === 'step2industries' ? 'step2industrie' : id];
    const out = join(root, project, id === 'step2part' ? 'release/netlify' :
      id === 'werk-ai-player' ? 'dist/werk-ai-player/browser' : 'dist');
    const origin = new URL(site.website).origin;
    origins.set(origin, out);
    const elox = id === 'step2elox';
    const sitemap = join(out, 'sitemap.xml');
    const locs = new Set(elox ? [] : [...read(sitemap).matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]));
    const robots = read(join(out, 'robots.txt'));
    if (elox ? existsSync(sitemap) || !/^Disallow: \/\s*$/m.test(robots) :
      !robots.includes(origin + '/sitemap.xml')) problems.add(id + ' crawler policy');
    const result = results[id] = { de: 0, en: 0, errors: 0, sitemap: locs.size, noindex: 0, schema: 0,
      navigation: 0, termsLinks: 0, localReferences: 0, networkReferences: 0, external: [] };
    for (const file of readdirSync(out, { recursive: true }).filter(file => file.endsWith('.html'))) {
      const path = '/' + file.split(sep).join('/').replace(/index\.html$/, '');
      const url = origin + path;
      const isError = /\/404(?:\.html|\/)$/.test(path);
      const info = await tab.evaluate(html => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const get = (sel, attr) => Array.from(doc.querySelectorAll(sel), el => el.getAttribute(attr));
        const links = selector => get(selector + ' a[href]', 'href').sort();
        const schema = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'), node => JSON.parse(node.textContent));
        return {
          lang: doc.documentElement.lang.split('-')[0],
          base: get('base', 'href')[0], canon: get('link[rel=canonical]', 'href'),
          alt: get('link[rel=alternate][hreflang]', 'href'),
          langs: get('link[rel=alternate][hreflang]', 'hreflang'),
          stale: /Aeropark\s*1|MeCa[-\s]?Tec|918[\s.-]*45[\s.-]*200/i.test(html),
          headings: doc.querySelectorAll('h1').length,
          missingAlt: doc.querySelectorAll('img:not([alt])').length,
          noindex: get('meta[name=robots]', 'content').some(text => /noindex/i.test(text)),
          operator: JSON.stringify(schema).includes('https://www.step2part.de/#organization') ||
            get('[itemid]', 'itemid').includes('https://www.step2part.de/#organization'),
          relationship: /"(?:parentOrganization|subOrganization)"\s*:/.test(JSON.stringify(schema)),
          ids: get('[id]', 'id'), switcher: links('header .s2g-switch'), footer: links('footer .s2g-footer'),
          legal: Array.from(doc.querySelectorAll('footer a[href]'), a => [a.textContent.trim(), a.getAttribute('href')]),
          terms: doc.querySelectorAll('main .s2t').length,
          refs: [...get('a[href], link[href]', 'href'), ...get('img[src], script[src], source[src], video[src]', 'src')]
        };
      }, read(join(out, file)));
      const language = info.lang === 'en' ? 'websiteEn' : 'website';
      const expected = id === 'step2part' ? (info.lang === 'de' ? '/agb.html' : '/en/agb.html') :
        info.lang === 'en' ? '/en/terms-and-conditions/' : id === 'werk-ai-player' ? '/de/agb/' : '/agb/';
      const legal = info.legal.filter(([label]) => label === terms.label(info.lang));
      if (legal.length === 1 && new URL(legal[0][1], new URL(info.base || url, url)).href === origin + expected) {
        result.termsLinks++;
      } else problems.add(url + ' B2B footer');
      if (info.terms !== Number(path === expected) || (path === expected && !info.noindex)) problems.add(url + ' B2B page');
      const peers = companies.filter(c => c.id !== id && c.publicationStatus === 'public-website').map(c => c[language]).sort();
      if ([info.switcher, info.footer].every(a => JSON.stringify(a) === JSON.stringify(peers))) result.navigation++;
      else problems.add(url + ' navigation');
      if (info.relationship) problems.add(url + ' relationship');
      if (isError) {
        result.errors++;
        if (!info.noindex) problems.add(url + ' indexable error page');
      } else {
        result[info.lang]++;
        if (info.stale || info.headings !== 1 || info.missingAlt) problems.add(url + ' identity, H1 or alt');
        const byLanguage = lang => info.alt[info.langs.indexOf(lang)];
        if (info.langs.length !== 3 || !byLanguage('de') || !byLanguage('en') ||
            byLanguage(info.lang) !== url || byLanguage('x-default') !== byLanguage('de')) {
          problems.add(url + ' language mapping');
        }
        if (info.operator) result.schema++;
        else problems.add(url + ' operator');
        if (info.noindex) result.noindex++;
        if (info.canon.length !== 1 || info.canon[0] !== url) problems.add(url + ' canonical ' + info.canon);
        if (!info.alt.includes(url) || new Set(info.alt).size !== 2) problems.add(url + ' alternates');
        if (locs.delete(url) === info.noindex || (elox && !info.noindex)) problems.add(url + ' sitemap');
      }
      pages.set(url, { info, result });
    }
    if (locs.size) problems.add(id + ' unknown sitemap entries ' + [...locs]);
  }
} finally {
  await browser.close();
}

for (const [url, { info, result }] of pages) {
  for (const ref of info.refs) {
    const target = new URL(ref, new URL(info.base || url, url));
    if (!/^https?:$/.test(target.protocol)) continue;
    const out = origins.get(target.origin);
    if (!out) {
      if (!result.external.includes(target.href)) result.external.push(target.href);
      continue;
    }
    if (target.origin === new URL(url).origin) result.localReferences++;
    else result.networkReferences++;
    const path = decodeURIComponent(target.pathname).replace(/index\.html$/, '');
    const file = resolve(out, '.' + path);
    const route = target.origin + path;
    const destination = pages.get(route) || pages.get(route + '/');
    if (!destination && (!relative(out, file) || !file.startsWith(out + sep) || !existsSync(file))) {
      problems.add(url + ' missing ' + target.href);
    }
    if (destination && target.hash && !destination.info.ids.includes(decodeURIComponent(target.hash.slice(1)))) {
      problems.add(url + ' fragment ' + target.href);
    }
    if (info.alt.includes(ref) && !destination?.info.alt.includes(url)) problems.add(url + ' non-reciprocal ' + ref);
  }
}
console.table(Object.entries(results).map(([id, {external, ...r}]) => ({ id, ...r })));
if (problems.size) {
  console.error(problems.size + ' problems', [...problems].slice(0, 20));
  process.exitCode = 1;
} else {
  writeFileSync(new URL('group-pages.json', import.meta.url), JSON.stringify(results, null, 2) + '\n');
}
