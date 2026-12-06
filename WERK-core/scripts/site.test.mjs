import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { access, cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { test } from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = 'https://www.werk-core.de';
const opening = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b`, 'g'))].length;

async function htmlFiles(folder) {
  const entries = await readdir(folder, { recursive: true, withFileTypes: true });
  return entries.filter((entry) => entry.isFile() && entry.name.endsWith('.html')).map((entry) => join(entry.parentPath, entry.name));
}

test('Preview isolation, approved release and every published language route', async (context) => {
  const project = await mkdtemp(join(tmpdir(), 'werk-core-test-'));
  context.after(() => rm(project, { recursive: true, force: true }));
  for (const dir of ['content', 'scripts', 'static']) await cp(join(root, dir), join(project, dir), { recursive: true });
  const build = (args = [], vars = {}) => spawnSync(process.execPath, ['scripts/build.mjs', ...args], {
    cwd: project, encoding: 'utf8', env: { ...process.env, SITE_URL: site, SITE_APP_URL: 'https://www.app.werk-core.de/', ...vars },
  });
  const dist = join(project, 'dist');
  const read = (file) => readFile(join(dist, file), 'utf8');
  let result = build(['--release']);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /requires approved legal copy/);
  result = build([], { SITE_APP_URL: site });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /separate application host/);
  result = build();
  assert.equal(result.status, 0, result.stderr);
  assert.match(await read('robots.txt'), /Disallow: \//);
  assert.match(await read('index.html'), /content="noindex, nofollow"/);
  await assert.rejects(read('sitemap.xml'), { code: 'ENOENT' });

  const filePreview = await htmlFiles(join(dist, 'dateivorschau'));
  for (const file of filePreview) {
    const html = await readFile(file, 'utf8');
    assert.match(html, /content="noindex, nofollow"/, file);
    assert.doesNotMatch(html, /(?:href|src)="\//, file);
    for (const [, target] of html.matchAll(/(?:href|src)="([^"#:]+)"/g)) {
      await access(new URL(target, pathToFileURL(file)));
    }
  }

  const draft = [{ title: 'Test fixture', text: 'Synthetic legal copy containing <script> characters.' }];
  const translated = { de: draft, en: draft };
  const legal = { approved: false, imprint: translated, privacy: translated };
  const releaseFolder = join(project, 'release');
  await mkdir(releaseFolder);
  const writeLegal = () => writeFile(join(releaseFolder, 'legal.json'), JSON.stringify(legal));
  await writeLegal();
  result = build(['--release']);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /approved=true/);
  legal.approved = true;
  await writeLegal();
  result = build(['--release'], { SITE_URL: 'https://stage.example.com' });
  assert.notEqual(result.status, 0);
  result = build(['--release']);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(await read('robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
  await assert.rejects(read('dateivorschau/index.html'), { code: 'ENOENT' });

  const entries = new Map();
  const titles = new Set();
  const descriptions = new Set();
  for (const file of await htmlFiles(dist)) {
    const html = await readFile(file, 'utf8');
    assert.equal(opening(html, 'h1'), 1, file);
    assert.equal(opening(html, 'main'), 1, file);
    assert.doesNotMatch(html, /<(iframe|form)\b|<script(?! type="application\/ld\+json")|<link rel="stylesheet" href="https?:/i, file);
    if (file.endsWith('404.html')) {
      assert.match(html, /content="noindex, nofollow"/);
      continue;
    }
    const language = html.match(/<html lang="(de|en)">/)[1];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
    const title = html.match(/<title>(.+)<\/title>/)[1];
    const description = html.match(/name="description" content="([^"]+)"/)[1];
    assert.match(canonical, /^https:\/\/www\.werk-core\.de\//);
    assert.match(html, /content="index, follow"/);
    assert.match(html, /property="og:image:alt"/);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.ok(schema['@graph'].some((item) => item['@type'] === 'WebPage' && item.inLanguage === language));
    assert.ok(!entries.has(canonical) && !titles.has(title) && !descriptions.has(description), file);
    titles.add(title);
    descriptions.add(description);
    entries.set(canonical, html);
    for (const [, pathname] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      await readFile(join(dist, pathname, pathname.endsWith('/') ? 'index.html' : ''));
    }
    for (const [, tag] of html.matchAll(/(<img\b[^>]+>)/g)) assert.match(tag, /width="\d+" height="\d+" alt="[^"]+"/);
  }
  const xml = await read('sitemap.xml');
  assert.equal(opening(xml, 'loc'), entries.size);
  assert.equal(filePreview.length, entries.size);
  for (const [canonical, html] of entries) {
    assert.ok(xml.includes(`<loc>${canonical}</loc>`));
    for (const [, code, alternate] of html.matchAll(/hreflang="(de|en|x-default)" href="(https:[^"]+)"/g)) {
      const peer = entries.get(alternate);
      assert.ok(peer, `${alternate} referenced from ${canonical}`);
      if (code !== 'x-default') assert.ok(peer.includes(`href="${canonical}"`));
    }
  }
  assert.match(await read('impressum/index.html'), /&lt;script&gt;/);
  assert.match(await read('en/privacy/index.html'), /Test fixture/);
  assert.match(await read('login/index.html'), /href="https:\/\/www\.app\.werk-core\.de\/"/);
  assert.equal(opening(await read('demo/index.html'), 'details'), 13); // Mobile menu, three examples and nine steps.
});
