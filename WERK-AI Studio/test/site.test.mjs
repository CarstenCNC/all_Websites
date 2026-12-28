import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { after, before, test } from 'node:test';
import { build, readSettings } from '../scripts/build.mjs';
import { createSiteServer } from '../server.mjs';
import { pages } from '../src/content.mjs';
import { routes } from '../src/site.mjs';
import { href } from '../src/util.mjs';

let temp;
let dist;
let preview;
const instances = [];
const settings = readSettings({ SITE_ORIGIN: 'https://studio.example.com', SITE_INDEXABLE: 'true' });

async function listen(options) {
  const server = await createSiteServer({ distPath: dist, ...options });
  instances.push(server);
  await new Promise((resolve, reject) => server.listen(0, '127.0.0.1', resolve).once('error', reject));
  return `http://127.0.0.1:${server.address().port}`;
}

before(async () => {
  temp = await mkdtemp(join(tmpdir(), 'werk-ai-test-'));
  dist = join(temp, 'dist');
  await build({ output: pathToFileURL(dist + sep), ...settings });
  preview = await listen({ storagePath: '' });
});

after(async () => {
  await Promise.all(instances.map((server) => new Promise((resolve) => server.close(resolve))));
  if (temp) await rm(temp, { recursive: true, force: true });
});

test('each route has matching localized content, SEO and one H1', async () => {
  for (const slug of routes) {
    if (slug) {
      assert.deepEqual(pages[slug].de.sections.map(({ id }) => id), pages[slug].en.sections.map(({ id }) => id), slug);
    }
    for (const lang of ['de', 'en']) {
      const path = href(lang, slug);
      const response = await fetch(preview + path);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      const alternate = lang === 'de' ? 'en' : 'de';
      assert.ok(html.includes(`<html lang="${lang}">`), path);
      assert.ok(html.includes(`rel="canonical" href="${settings.siteOrigin}${path}"`), path);
      assert.ok(html.includes(`href="${href(alternate, slug)}" hreflang="${alternate}"`), path);
      assert.match(html, lang === 'de' ? /aria-label="EN English"[^>]*>.*<\/svg>EN<\/a>/ : /aria-label="DE Deutsch"[^>]*>.*<\/svg>DE<\/a>/, path);
      assert.equal(html.match(/<h1(?:\s|>)/g)?.length, 1, path);
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
      assert.equal(new Set(ids).size, ids.length, path);
    }
  }
});

test('home preview leads to a synthetic evaluation case in both languages', async () => {
  for (const lang of ['de', 'en']) {
    const home = await (await fetch(preview + href(lang, ''))).text();
    const training = href(lang, 'training');
    assert.ok(home.includes(`href="${training}#evaluation-example"`));
    assert.match(home, lang === 'de' ? /sind simuliert/ : /are simulated/);
    const example = await (await fetch(preview + training)).text();
    assert.match(example, /id="evaluation-example"/);
    assert.match(example, lang === 'de' ? /führt kein Modell aus/ : /does not run a model/);
  }
});

test('internal links, anchors and assets resolve', async () => {
  const documents = new Map();
  const assets = new Set();
  for (const lang of ['de', 'en']) {
    for (const slug of routes) {
      const path = href(lang, slug);
      const html = await (await fetch(preview + path)).text();
      documents.set(path, html);
    }
  }
  for (const [path, html] of documents) {
    for (const [, target] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const url = new URL(target.replaceAll('&amp;', '&'), preview + path);
      if (url.origin !== preview) continue;
      const linked = documents.get(url.pathname);
      if (linked && url.hash) {
        assert.ok(linked.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${path} → ${target}`);
      }
      if (!linked) assets.add(url.pathname);
    }
  }
  for (const asset of [...assets, '/assets/social.png']) {
    const response = await fetch(preview + asset, { method: 'HEAD' });
    assert.equal(response.status, 200, asset);
    assert.ok(Number(response.headers.get('content-length')) > 0, asset);
  }
});

test('localized 404, health, crawl controls and security headers', async () => {
  for (const lang of ['de', 'en']) {
    const response = await fetch(preview + href(lang, 'missing-article'));
    assert.equal(response.status, 404);
    assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.match(await response.text(), new RegExp(`<html lang="${lang}">[\\s\\S]*noindex`));
  }
  assert.deepEqual(await (await fetch(preview + '/healthz')).json(), { ok: true });
  const sitemap = await (await fetch(preview + '/sitemap.xml')).text();
  assert.equal(sitemap.match(/<loc>/g).length, routes.filter(slug => slug !== 'agb').length * 2);
  assert.doesNotMatch(sitemap, /\/(agb|terms-and-conditions)\//);
  assert.match(await (await fetch(preview + '/robots.txt')).text(), /Sitemap: https:\/\/studio\.example\.com\/sitemap\.xml/);
  assert.throws(() => readSettings({ SITE_INDEXABLE: 'true', SITE_ORIGIN: 'http://127.0.0.1:4173' }), /HTTPS/);
  assert.throws(() => readSettings({ SITE_ORIGIN: 'https://studio.example.com/preview/' }), /without a path/);
});

test('Netlify interim release publishes legal notices and email contact without indexing', async () => {
  const output = join(temp, 'netlify');
  await build({ output: pathToFileURL(output + sep), netlify: true, production: true });
  for (const prefix of ['', 'en/']) {
    const contact = await readFile(join(output, prefix, 'contact/index.html'), 'utf8');
    const notice = await readFile(join(output, prefix, 'privacy/index.html'), 'utf8');
    const imprint = await readFile(join(output, prefix, 'imprint/index.html'), 'utf8');
    assert.match(contact, /mailto:carsten@step2part\.de/);
    assert.match(contact, /Carsten Glaesener/);
    assert.doesNotMatch(contact, /<form|\/api\/contact/);
    assert.match(notice, /mailto:office@step2part\.de/);
    assert.match(notice, /Widerspruchsrecht nach Art\. 21|right to object under Article 21/);
    assert.match(imprint, /step2part GmbH, Gewerbestraße 9/);
    assert.match(imprint, /HRB 221163/);
    for (const html of [contact, notice, imprint]) {
      assert.match(html, /noindex, nofollow/);
      assert.doesNotMatch(html, /rel="canonical"|rel="alternate"|property="og:(?:url|image)"/);
    }
  }
  assert.match(await readFile(join(output, '_headers'), 'utf8'), /X-Robots-Tag: noindex, nofollow/);
  assert.equal(await readFile(join(output, 'robots.txt'), 'utf8'), 'User-agent: *\nDisallow: /\n');
  await assert.rejects(readFile(join(output, 'sitemap.xml')), { code: 'ENOENT' });
});

test('contact checks origin, form fields and size, then persists a valid request', async () => {
  const disabled = await fetch(preview + '/api/contact');
  assert.deepEqual(await disabled.json(), { enabled: false });
  assert.equal((await fetch(preview + '/api/contact', { method: 'POST' })).status, 503);

  const storagePath = join(temp, 'contact');
  const origin = settings.siteOrigin;
  const server = await listen({ storagePath, siteOrigin: origin });
  assert.deepEqual(await (await fetch(server + '/api/contact')).json(), { enabled: true });

  const message = { name: 'Testperson', email: 'test@example.com', topic: 'product', message: 'Automatisierte Testnachricht.', privacy: true };
  const submit = (data, originHeader = origin) => fetch(server + '/api/contact', {
    method: 'POST',
    headers: { Origin: originHeader, 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  assert.equal((await submit(message, 'https://another.example.com')).status, 403);
  assert.equal((await submit({ ...message, privacy: false })).status, 400);
  assert.equal((await submit({ ...message, message: 'x'.repeat(20000) })).status, 413);
  assert.equal((await readdir(storagePath)).length, 0);
  const accepted = await submit(message);
  assert.equal(accepted.status, 201);
  assert.deepEqual(await accepted.json(), { ok: true });
  const [file] = await readdir(storagePath);
  const data = JSON.parse(await readFile(join(storagePath, file), 'utf8'));
  assert.equal(JSON.stringify(data).includes(message.email), true);
  assert.equal((await fetch(server + '/' + file)).status, 404);
});
