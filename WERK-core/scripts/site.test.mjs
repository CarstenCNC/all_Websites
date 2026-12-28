import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { access, cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { test } from 'node:test';
import terms from '../../scripts/terms.cjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = 'https://www.werk-core.de';
const termsPaths = { de: '/agb/', en: '/en/terms-and-conditions/' };
const opening = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b`, 'g'))].length;

async function htmlFiles(folder) {
  const entries = await readdir(folder, { recursive: true, withFileTypes: true });
  return entries.filter((entry) => entry.isFile() && entry.name.endsWith('.html')).map((entry) => join(entry.parentPath, entry.name));
}

test('Preview isolation, approved release and every published language route', async (context) => {
  const workspace = await mkdtemp(join(tmpdir(), 'werk-core-test-'));
  const project = join(workspace, 'WERK-core');
  context.after(() => rm(workspace, { recursive: true, force: true }));
  await mkdir(join(workspace, 'scripts'));
  await cp(join(root, '..', 'scripts', 'keep-words.cjs'), join(workspace, 'scripts', 'keep-words.cjs'));
  for (const input of ['STEP2_GROUP_REGISTRY.json', 'scripts/group-ui.cjs', 'scripts/group-ui.css',
    'scripts/terms.cjs', 'legal/terms']) {
    await cp(join(root, '..', input), join(workspace, input), { recursive: true });
  }
  for (const dir of ['content', 'scripts', 'static']) await cp(join(root, dir), join(project, dir), { recursive: true });
  const checkedInCopy = join(project, 'content', 'legal.json');
  const originalCopy = await readFile(checkedInCopy, 'utf8');
  await rm(checkedInCopy);
  const build = (args = [], vars = {}) => spawnSync(process.execPath, ['scripts/build.mjs', ...args], {
    cwd: project, encoding: 'utf8', env: { ...process.env, SITE_URL: site, SITE_APP_URL: 'https://www.app.werk-core.de/', WERK_CORE_LEGAL_JSON: '', ...vars },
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
  for (const [language, pathname] of Object.entries(termsPaths)) {
    const preview = await read(`dateivorschau${pathname}index.html`);
    const pdf = terms.files.find((name) => name.endsWith(`-${language}.pdf`));
    assert.ok(pdf && preview.includes(`href="${language === 'de' ? '../../' : '../../../'}legal/terms/${pdf}"`));
  }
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
    const language = html.match(/<html lang="(de|en)">/)[1];
    const footer = html.slice(html.indexOf('<footer'));
    assert.ok(footer.includes(`href="${termsPaths[language]}"`), file);
    assert.ok(footer.includes(`>${terms.label(language)}</a>`), file);
    if (file.endsWith('404.html')) {
      assert.match(html, /content="noindex, nofollow"/);
      continue;
    }
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)[1];
    const title = html.match(/<title>(.+)<\/title>/)[1];
    const description = html.match(/name="description" content="([^"]+)"/)[1];
    assert.match(canonical, /^https:\/\/www\.werk-core\.de\//);
    if (canonical === site + termsPaths[language]) {
      const other = language === 'de' ? 'en' : 'de';
      const pdf = terms.files.find((name) => name.endsWith(`-${language}.pdf`));
      assert.match(html, /name="robots" content="noindex, follow"/);
      assert.ok(html.includes(`<h1>${terms.title(language)}</h1>`));
      assert.ok(html.includes(`class="language" href="${termsPaths[other]}"`));
      assert.ok(pdf && html.includes(`href="/legal/terms/${pdf}"`));
      assert.equal((await readFile(join(dist, 'legal', 'terms', pdf))).toString('ascii', 0, 5), '%PDF-');
      for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), id);
    } else {
      assert.match(html, /content="index, follow"/);
    }
    assert.match(html, /property="og:image:alt"/);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.ok(schema['@graph'].some((item) => item['@type'] === 'WebPage' && item.inLanguage === language));
    const app = schema['@graph'].find((item) => item['@type'] === 'SoftwareApplication');
    if (app) {
      const webPage = schema['@graph'].find((item) => item['@type'] === 'WebPage');
      assert.equal(webPage.mainEntity['@id'], app['@id']);
      assert.equal(app.publisher['@id'], 'https://www.step2part.de/#organization');
    }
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
  const excluded = new Set(Object.values(termsPaths).map((pathname) => site + pathname));
  const sitemapCount = entries.size - excluded.size;
  assert.equal(opening(xml, 'loc'), sitemapCount);
  assert.doesNotMatch(xml, /\/agb\/|\/en\/terms-and-conditions\//);
  assert.equal(filePreview.length, entries.size);
  for (const [canonical, html] of entries) {
    assert.equal(xml.includes(`<loc>${canonical}</loc>`), !excluded.has(canonical));
    for (const [, code, alternate] of html.matchAll(/hreflang="(de|en|x-default)" href="(https:[^"]+)"/g)) {
      const peer = entries.get(alternate);
      assert.ok(peer, `${alternate} referenced from ${canonical}`);
      if (code !== 'x-default') assert.ok(peer.includes(`href="${canonical}"`));
    }
  }
  assert.match(await read('impressum/index.html'), /&lt;script&gt;/);
  assert.match(await read('en/privacy/index.html'), /Test fixture/);
  assert.match(await read('login/index.html'), /href="https:\/\/www\.app\.werk-core\.de\/"/);
  assert.equal(opening(await read('demo/index.html'), 'details'), 14); // Company switcher, mobile menu, three examples and nine steps.

  await rm(releaseFolder, { recursive: true });
  await writeFile(checkedInCopy, originalCopy);
  result = build(['--netlify', '--release']);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(opening(await read('sitemap.xml'), 'loc'), sitemapCount);
  assert.match(await read('_headers'), /\/legal\/terms\/\*\n  X-Robots-Tag: noindex/);
  assert.match(await read('index.html'), /<link rel="canonical" href="https:\/\/www\.werk-core\.de\/"/);

  await writeFile(checkedInCopy, JSON.stringify({ ...JSON.parse(originalCopy), domainReady: false }));
  result = build(['--netlify', '--release']);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(await read('robots.txt'), 'User-agent: *\nDisallow: /\n');
  assert.doesNotMatch(await read('sitemap.xml'), /<loc>|xhtml:link/);
  assert.match(await read('_headers'), /Strict-Transport-Security: max-age=31536000\n  X-Robots-Tag: noindex, nofollow/);
  assert.match(await read('impressum/index.html'), /step2part GmbH[\s\S]+Melanie Maiolo[\s\S]+HRB 221163/);
  assert.match(await read('en/legal-notice/index.html'), /Carsten Glaesener at carsten@step2part\.de/);
  assert.match(await read('datenschutz/index.html'), /office@step2part\.de[\s\S]+Netlify, Inc\./);
  assert.match(await read('en/privacy/index.html'), /office@step2part\.de[\s\S]+Netlify, Inc\./);
  assert.match(await read('en/contact/index.html'), /mailto:carsten@step2part\.de[\s\S]+mailto:office@step2part\.de/);
  assert.match(await read('demo/index.html'), /mailto:carsten@step2part\.de/);
  assert.match(await read('login/index.html'), /href="https:\/\/www\.app\.werk-core\.de\/"/);
  for (const homepage of ['index.html', 'en/index.html']) {
    const hero = await read(homepage);
    assert.match(hero, /<figcaption>(?:Symbolbild zur vernetzten Fertigung|Illustration of connected manufacturing)<\/figcaption>/);
    assert.match(hero, /200 (?:Rohlinge|blanks)/);
    assert.match(hero, /<img [^>]+fetchpriority="high"/);
    assert.match(hero, /<img src="\/assets\/vernetzte-fabrik\.webp" width="1280" height="960"/);
  }
  for (const file of await htmlFiles(dist)) {
    const html = await readFile(file, 'utf8');
    assert.match(html, /content="noindex, nofollow"/, file);
    assert.doesNotMatch(html, /rel="(?:canonical|alternate)"|property="og:(?:url|image)"|-ai@werk-core\.de/, file);
  }
  for (const file of ['impressum.html', 'datenschutz.html', '.htaccess', 'content/legal.json', 'assets/werk-core-dashboard.png', 'assets/werk-core-workflow.png']) {
    await assert.rejects(read(file), { code: 'ENOENT' });
  }
  result = build(['--netlify', '--release'], { WERK_CORE_LEGAL_JSON: JSON.stringify({ ...legal, domainReady: true, screenshotsApproved: true }) });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(opening(await read('sitemap.xml'), 'loc'), sitemapCount);
  assert.match(await read('index.html'), /<link rel="canonical" href="https:\/\/www\.werk-core\.de\/"[\s\S]+werk-core-dashboard\.png/);
  await access(join(dist, 'assets', 'werk-core-dashboard.png'));
  await access(join(dist, 'assets', 'werk-core-workflow.png'));
  result = build(['--netlify']);
  assert.equal(result.status, 0, result.stderr);
  await assert.rejects(read('assets/werk-core-dashboard.png'), { code: 'ENOENT' });
});
