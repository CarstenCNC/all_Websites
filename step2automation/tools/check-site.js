const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { aliases, createRoutes, render } = require('./build-site');
const config = require('../site.config.json');
const terms = require('../../scripts/terms.cjs');

const root = path.resolve(__dirname, '..');
const { routes, byId } = createRoutes();
const files = render(config, false);
const termsAssets = new Set(terms.files.map(name => '/legal/terms/' + name));
const filename = route => route.slice(1) + (route.endsWith('/') ? 'index.html' : '');

function inspect() {
  let checkedLinks = 0;
  let checkedPages = 0;
  const titles = new Set();
  const descriptions = new Set();
  for (const [lang, links] of Object.entries(routes)) {
    for (const [id, route] of links) {
      const file = files.get(filename(route));
      assert.ok(file, route);
      assert.match(file, new RegExp(`<html lang="${lang}">`));
      assert.match(file, /<meta name="robots" content="noindex, nofollow">/);
      assert.doesNotMatch(file, /rel="canonical"|%%[A-Z_]+%%|undefined|null\/img/);
      assert.equal([...file.matchAll(/<h1\b/g)].length, 1, route);
      const ids = [...file.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
      assert.equal(ids.length, new Set(ids).size, route);
      const title = file.match(/<title>([^<]+)<\/title>/)?.[1];
      const description = file.match(/<meta name="description" content="([^"]+)"/)?.[1];
      assert.ok(title && description && !titles.has(title) && !descriptions.has(description), route);
      titles.add(title);
      descriptions.add(description);
      const other = lang === 'de' ? 'en' : 'de';
      assert.ok(file.includes(`href="${routes[other].get(id)}" hreflang="${other}" lang="${other}"`), route);
      for (const [, target] of file.matchAll(/(?:href|src)="(\/[^"]+|#[^"]+)"/g)) {
        const [resource, fragment] = target.split('#');
        const [local] = resource.split('?');
        const targetPage = local ? files.get(filename(local)) : file;
        // The isolated release test checks the actual PDF files copied during packaging.
        assert.ok(targetPage || termsAssets.has(local) || (local && fs.existsSync(path.join(root, local))), `${route} → ${target}`);
        if (fragment && targetPage) assert.ok(targetPage.includes(`id="${fragment}"`), `${route} → ${target}`);
        checkedLinks += 1;
      }
      const json = JSON.parse(file.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
      assert.equal(json['@context'], 'https://schema.org');
      assert.equal(json['@graph'][0].inLanguage, lang);
      assert.ok(byId.get(id)[lang].title);
      checkedPages += 1;
    }
  }
  for (const [alias, id] of Object.entries(aliases)) assert.ok(files.get(filename(alias)).includes(`content="0;url=${routes[alias.startsWith('/en/') ? 'en' : 'de'].get(id)}"`));
  assert.equal(files.get('robots.txt'), 'User-agent: *\nDisallow: /\n');
  assert.doesNotMatch(files.get('sitemap.xml'), /<loc>/);
  console.log(`Verified ${checkedPages} public-facing page variants, ${checkedLinks} local link and asset occurrences and ${Object.keys(aliases).length} redirects.`);
}
inspect();
