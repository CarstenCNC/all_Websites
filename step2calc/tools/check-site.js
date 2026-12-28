const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { buildPages, canonical } = require('./render-site.js');
const { homeScreenshot, showsHomeScreenshot } = require('./public-files.js');
const terms = require('../../scripts/terms.cjs');

const root = path.resolve(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const pages = buildPages(config);
const base = 'https://local.invalid';
const titles = new Set();
const descriptions = new Set();

execFileSync(process.execPath, [path.join(root, 'tools/build-site.js'), '--check'], { stdio: 'inherit' });
// Local file previews use generated copies. The source of truth is outside this project.
terms.writeAssets(root);

for (const page of pages) {
  for (const lang of ['de', 'en']) {
    const route = canonical(page, lang);
    const html = fs.readFileSync(path.join(root, route.slice(1), 'index.html'), 'utf8');
    assert.match(html, new RegExp('<html lang="' + lang + '">'));
    assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, route);
    const title = html.match(/<title>(.+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
    assert.ok(title && !titles.has(title), 'Missing or duplicate title: ' + route);
    assert.ok(description && !descriptions.has(description), 'Missing or duplicate description: ' + route);
    titles.add(title);
    descriptions.add(description);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, 'Duplicate ID: ' + route);
    const languageLink = html.match(/class="language" href="([^"]+)" hreflang=/)?.[1];
    assert.ok(languageLink, 'Missing language link: ' + route);
    const alternate = new URL(languageLink, base + route).pathname.replace(/index\.html$/, '');
    assert.equal(alternate, canonical(page, lang === 'de' ? 'en' : 'de'));
    for (const [, reference] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      if (/^(?:https:|mailto:|tel:)/.test(reference)) continue;
      const link = new URL(reference, base + route);
      const relative = link.pathname.slice(1);
      const file = path.join(root, relative, link.pathname.endsWith('/') ? 'index.html' : '');
      assert.ok(fs.existsSync(file), route + ' has broken link: ' + reference);
      if (link.hash) {
        const target = fs.readFileSync(file, 'utf8');
        assert.ok(target.includes('id="' + link.hash.slice(1) + '"'), route + ' has broken anchor: ' + reference);
      }
    }
    assert.doesNotMatch(html, /\{\{[A-Z_]+\}\}|%%[A-Z_]+%%/);
    if (!config.siteUrl || config.domainReady === false) assert.match(html, /name="robots" content="noindex, nofollow"/);
    if (route === '/' || route === '/en/') {
      // The title and the explanatory text together form the link's accessible name.
      const stepCards = html.match(/<a class="step-card"[^>]*>/g) ?? [];
      assert.equal(stepCards.length, 4, route + ' workflow links');
      for (const card of stepCards) assert.doesNotMatch(card, /aria-label(?:ledby)?=/, route);
      assert.equal(html.includes(homeScreenshot), showsHomeScreenshot(config), route);
      assert.equal(/class="container hero-layout"/.test(html), showsHomeScreenshot(config), route);
      assert.equal(html.includes('assets/visuals/mixed-holes.png'), config.showDevelopmentMedia === true, route);
      assert.equal(html.includes('class="feature-detail"'), config.showDevelopmentMedia === true, route);
      assert.match(html, lang === 'de' ? /Lokal geprüfter Release Candidate/ : /Locally tested release candidate/);
      assert.match(html, lang === 'de' ? /28,50/ : /28\.50/);
      if (showsHomeScreenshot(config)) {
        const image = html.match(/<img [^>]+feature-tree-light\.png[^>]*>/)?.[0] ?? '';
        assert.match(image, /fetchpriority="high"/, route);
        assert.doesNotMatch(image, /loading="lazy"/, route);
      }
    }
  }
}
console.log('Verified localized titles, descriptions, internal URLs, language switches and anchors for ' + pages.length * 2 + ' pages.');
