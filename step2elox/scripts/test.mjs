import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import terms from '../../scripts/terms.cjs';

const project = fileURLToPath(new URL('../', import.meta.url));
const published = 'dist';
const preview = 'dist-preview';
const legalSource = 'content/legal.json';
const base = 'https://elox-build.invalid';
const pages = [
  ['/', 'de'],
  ['/eloxieren/', 'de'],
  ['/hartcoatieren/', 'de'],
  ['/anfrage/', 'de'],
  ['/impressum/', 'de'],
  ['/datenschutzerklaerung/', 'de'],
  ['/agb/', 'de'],
  ['/en/', 'en'],
  ['/en/anodising/', 'en'],
  ['/en/hard-anodising/', 'en'],
  ['/en/enquiry/', 'en'],
  ['/en/legal-notice/', 'en'],
  ['/en/privacy/', 'en'],
  ['/en/terms-and-conditions/', 'en'],
  ['/404.html', 'de'],
  ['/en/404.html', 'en']
];

const fileFor = pathname => decodeURIComponent(pathname.slice(1)) + (pathname.endsWith('/') ? 'index.html' : '');
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

async function fileTree(root, directory = '') {
  const found = new Map();
  for (const entry of await readdir(join(root, directory), { withFileTypes: true })) {
    const name = directory ? directory + '/' + entry.name : entry.name;
    if (entry.isDirectory()) {
      for (const [file, contents] of await fileTree(root, name)) found.set(file, contents);
    } else {
      assert.ok(entry.isFile(), 'Unexpected output entry: ' + name);
      found.set(name, await readFile(join(root, name)));
    }
  }
  return found;
}

const fingerprints = files => new Map([...files].map(([name, bytes]) =>
  [name, createHash('sha256').update(bytes).digest('hex')]));

function assertLocalReference(files, reference, route, isNavigation) {
  const target = new URL(reference.replaceAll('&amp;', '&'), base + route);
  if (isNavigation && ['mailto:', 'tel:'].includes(target.protocol)) return;
  if (isNavigation && target.protocol === 'https:' && target.origin !== base) return;
  assert.equal(target.origin, base, `${route} loads a remote resource: ${reference}`);
  const file = fileFor(target.pathname);
  assert.ok(files.has(file), `${route} → ${reference} is missing`);
  if (target.hash && file.endsWith('.html')) {
    const anchor = decodeURIComponent(target.hash.slice(1));
    const ids = [...files.get(file).toString('utf8').matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
    assert.ok(ids.includes(anchor), `${route} → ${reference} has a missing anchor`);
  }
}

function checkOutput(files, production) {
  const robots = files.get('robots.txt').toString('utf8');
  const headers = files.get('_headers').toString('utf8');
  assert.match(robots, /^Disallow:\s*\/$/m);
  assert.doesNotMatch(robots, /^Sitemap:/mi);
  assert.ok(!files.has('sitemap.xml'));
  assert.match(headers, /^  X-Robots-Tag: noindex, nofollow$/im);
  assert.match(headers, /X-Content-Type-Options:\s*nosniff/i);
  assert.match(headers, /Content-Security-Policy:[^\r\n]*frame-ancestors 'none'/i);
  assert.match(headers, /Content-Security-Policy:[^\r\n]*form-action 'none'/i);
  assert.ok(![...files.keys()].some(file => /^(?:content\/|scripts\/|package\.json$|netlify\.toml$)/.test(file)));
  const pdfPaths = terms.files.map(name => 'legal/terms/' + name);
  assert.deepEqual([...files.keys()].filter(file => file.startsWith('legal/')).sort(), pdfPaths.sort());
  for (const file of pdfPaths) assert.equal(files.get(file).subarray(0, 5).toString(), '%PDF-');

  for (const [route, lang] of pages) {
    const file = files.get(fileFor(route));
    assert.ok(file, 'Missing route: ' + route);
    const html = file.toString('utf8');
    assert.doesNotMatch(html, /eloxal-oberflaechen\.jpg/);
    if (route === '/' || route === '/en/') {
      const label = lang === 'de' ? /KI-Illustration/ : /AI-generated illustration/;
      assert.match(text(html.match(/<figcaption>(.*?)<\/figcaption>/)[1]), label);
      assert.match(html.match(/<img src="\/assets\/eloxal-muster.webp"[^>]+>/)[0], /fetchpriority="high"/);
      if (production) assert.match(html.match(/property="og:image:alt" content="([^"]+)"/)[1], label);
    }
    assert.match(html, new RegExp(`<html[^>]+lang=["']${lang}["']`, 'i'));
    const termsRoute = lang === 'de' ? '/agb/' : '/en/terms-and-conditions/';
    const isTerms = route === termsRoute;
    assert.ok(html.includes('<meta name="robots" content="noindex, nofollow">'), route);
    const current = isTerms ? ' aria-current="page"' : '';
    assert.ok(html.split('<footer')[1].includes(`href="${termsRoute}"${current}>${terms.label(lang)}</a>`), route);
    if (isTerms) {
      assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
      assert.ok(html.includes(`<h1>${terms.title(lang)}</h1>`));
      const alternate = lang === 'de' ? '/en/terms-and-conditions/' : '/agb/';
      assert.equal(html.match(/<a class="language"[^>]+href="([^"]+)"/)[1], alternate);
      const pdf = pdfPaths.find(file => file.endsWith('-' + lang + '.pdf'));
      assert.ok(html.includes(`href="/${pdf}"`), route);
    }
    if (production && !route.endsWith('404.html')) {
      const domain = 'https://www.step2elox.de';
      const alternate = html.match(/<a class="language"[^>]+href="([^"]+)"/)[1];
      const german = domain + (lang === 'de' ? route : alternate);
      const english = domain + (lang === 'en' ? route : alternate);
      assert.ok(html.includes(`<link rel="canonical" href="${domain + route}">`), route);
      assert.ok(html.includes(`<meta property="og:url" content="${domain + route}">`), route);
      for (const [language, href] of [['de', german], ['en', english], ['x-default', german]]) {
        assert.ok(html.includes(`<link rel="alternate" hreflang="${language}" href="${href}">`), route);
      }
    } else {
      assert.doesNotMatch(html, /rel=["'](?:canonical|alternate)["']|property=["']og:url["']/i);
    }
    assert.ok(html.includes('itemtype="https://schema.org/Organization" itemid="https://www.step2part.de/#organization"'));
    assert.ok(html.includes('itemtype="https://schema.org/Brand" itemid="https://www.step2elox.de/#brand"'));
    assert.doesNotMatch(html, /parentOrganization|subOrganization/);
    assert.doesNotMatch(html, /<(?:script|form|iframe|embed|object)\b|\b(?:data-netlify|onclick)=/i);
    for (const [tag, name] of html.matchAll(/<([a-z][a-z0-9-]*)\b[^>]*>/gi)) {
      for (const [, attribute, value] of tag.matchAll(/\s(href|src|srcset|poster)=["']([^"']+)["']/gi)) {
        if (name === 'link' && /rel="(?:canonical|alternate)"/.test(tag)) {
          const target = new URL(value);
          assert.equal(target.origin, 'https://www.step2elox.de');
          assertLocalReference(files, target.pathname, route, false);
          continue;
        }
        if (attribute === 'srcset') {
          for (const candidate of value.split(',')) {
            assertLocalReference(files, candidate.trim().split(/\s+/)[0], route, false);
          }
        } else {
          assertLocalReference(files, value, route, name.toLowerCase() === 'a' && attribute === 'href');
        }
      }
    }
  }
  assert.match(text(files.get('404.html').toString('utf8')), /Seite nicht gefunden/);
  assert.match(text(files.get('en/404.html').toString('utf8')), /Page not found/);

  for (const [file, bytes] of files) {
    if (!file.endsWith('.css')) continue;
    const css = bytes.toString('utf8');
    assert.doesNotMatch(css, /@import\b/i);
    for (const [, value] of css.matchAll(/url\(\s*["']?([^)"']+)["']?\s*\)/gi)) {
      assertLocalReference(files, value.trim(), '/' + file, false);
    }
  }

  for (const route of ['/', '/en/']) {
    const html = files.get(fileFor(route)).toString('utf8');
    assert.match(html, /href=["']mailto:office@step2part\.de(?:["']|\?)/i);
    assert.match(html, /href=["']tel:\+4944519731810["']/);
    assert.match(text(html), /Gewerbestraße\s+9/);
  }
  for (const route of ['/impressum/', '/en/legal-notice/']) {
    const html = files.get(fileFor(route)).toString('utf8');
    for (const fact of ['step2part GmbH', 'Melanie Maiolo', 'HRB 221163', 'DE369833166',
      'Gewerbestraße 9', '26316 Varel', 'office@step2part.de', 'DDG']) {
      assert.ok(text(html).includes(fact), `${route} must include ${fact}`);
    }
    assert.match(text(html), /\+49\s*4451\s*973\s*18\s*10/);
  }
  for (const route of ['/datenschutzerklaerung/', '/en/privacy/']) {
    const privacy = text(files.get(fileFor(route)).toString('utf8'));
    assert.match(privacy, /step2part GmbH/);
    assert.match(privacy, /office@step2part\.de/);
    assert.match(privacy, /Netlify/);
    assert.match(privacy, /Art(?:icle)?\.?\s*6/);
    assert.match(privacy, /Auskunft|access/i);
    assert.match(privacy, /Beschwerde|complaint/i);
  }
}

test('step2elox publishes isolated webroots and preserves them on build failure', async t => {
  const workspace = await mkdtemp(join(tmpdir(), 'step2elox-build-test-'));
  const fixture = join(workspace, 'step2elox');
  t.after(() => rm(workspace, { recursive: true, force: true }));
  for (const file of ['scripts/keep-words.cjs', 'scripts/group-ui.cjs', 'scripts/group-ui.css', 'STEP2_GROUP_REGISTRY.json', 'scripts/terms.cjs', 'legal/terms']) {
    await cp(join(project, '..', file), join(workspace, file), { recursive: true });
  }
  const excluded = new Set([published, preview, 'node_modules', '.git', '.netlify']);
  await cp(project, fixture, { recursive: true, filter: source =>
    !excluded.has(relative(project, source).split(sep)[0])
  });
  const run = mode => spawnSync(process.execPath, ['scripts/build.mjs', mode], {
    cwd: fixture, encoding: 'utf8'
  });
  const legalPath = join(fixture, legalSource);
  const netlify = await readFile(join(fixture, 'netlify.toml'), 'utf8');
  const redirects = [...netlify.matchAll(/\[\[redirects\]\]\s+from\s*=\s*"([^"]+)"\s+to\s*=\s*"([^"]+)"\s+status\s*=\s*(\d+)(?:\s+force\s*=\s*(true|false))?/g)]
    .map(([, from, to, status, force]) => [from, to, Number(status), force === 'true']);
  assert.deepEqual(redirects, [
    ['https://step2elox-web.netlify.app/*', 'https://www.step2elox.de/:splat', 301, true],
    ['http://step2elox-web.netlify.app/*', 'https://www.step2elox.de/:splat', 301, true],
    ['/datenschutz/', '/datenschutzerklaerung/', 301, false],
    ['/en/*', '/en/404.html', 404, false],
    ['/*', '/404.html', 404, false]
  ]);
  const original = await readFile(legalPath, 'utf8');
  const invalid = JSON.parse(original);
  invalid.de.privacy = [];
  const initialEntries = (await readdir(fixture)).sort();

  await writeFile(legalPath, JSON.stringify(invalid));
  const firstFailure = run('production');
  assert.equal(firstFailure.status, 1, firstFailure.stderr);
  await assert.rejects(stat(join(fixture, published)), { code: 'ENOENT' });
  await assert.rejects(stat(join(fixture, preview)), { code: 'ENOENT' });
  assert.deepEqual((await readdir(fixture)).sort(), initialEntries);
  await writeFile(legalPath, original);

  const productionBuild = run('production');
  assert.equal(productionBuild.status, 0, productionBuild.stderr);
  const productionFiles = await fileTree(join(fixture, published));
  checkOutput(productionFiles, true);
  await assert.rejects(stat(join(fixture, preview)), { code: 'ENOENT' });

  const previewBuild = run('preview');
  assert.equal(previewBuild.status, 0, previewBuild.stderr);
  const previewFiles = await fileTree(join(fixture, preview));
  checkOutput(previewFiles, false);
  assert.deepEqual(fingerprints(await fileTree(join(fixture, published))), fingerprints(productionFiles));

  const refresh = run('production');
  assert.equal(refresh.status, 0, refresh.stderr);
  assert.deepEqual(fingerprints(await fileTree(join(fixture, preview))), fingerprints(previewFiles));
  const release = fingerprints(await fileTree(join(fixture, published)));
  const publishedEntries = (await readdir(fixture)).sort();

  // Rehearse a separate approval only inside this disposable project copy.
  const searchFile = join(fixture, 'scripts/search-policy.mjs');
  const locked = await readFile(searchFile, 'utf8');
  assert.ok(locked.includes('export const searchApproved = false;'));
  await writeFile(searchFile, locked.replace('searchApproved = false', 'searchApproved = true'));
  const rehearsal = run('production');
  assert.equal(rehearsal.status, 0, rehearsal.stderr);
  const candidate = await fileTree(join(fixture, published));
  const headers = candidate.get('_headers').toString('utf8').replaceAll('\r\n', '\n');
  const robots = candidate.get('robots.txt').toString('utf8');
  const sitemap = candidate.get('sitemap.xml').toString('utf8');
  assert.match(robots, /^User-agent: Googlebot\nUser-agent: Bingbot\nUser-agent: OAI-SearchBot\nAllow: \/\n\nUser-agent: \*\nDisallow: \/\n\nSitemap: https:\/\/www\.step2elox\.de\/sitemap\.xml\n$/);
  assert.doesNotMatch(headers, /^\/\*\n  X-Robots-Tag:/m);
  assert.ok(headers.includes('/legal/terms/*\n  X-Robots-Tag: noindex, nofollow'));
  assert.match(headers, /Content-Security-Policy:[^\r\n]*frame-ancestors 'none'/);
  const permitted = ['/', '/en/', '/eloxieren/', '/en/anodising/', '/hartcoatieren/', '/en/hard-anodising/', '/anfrage/', '/en/enquiry/'];
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]),
    permitted.map(path => 'https://www.step2elox.de' + path));
  for (const [route] of pages) {
    const restricted = !permitted.includes(route);
    const html = candidate.get(fileFor(route)).toString('utf8');
    assert.equal(html.includes('<meta name="robots" content="noindex, nofollow">'), restricted, route);
    assert.equal(headers.split('\n').includes(route), restricted, route);
    if (restricted) assert.ok(headers.includes(route + '\n  X-Robots-Tag: noindex, nofollow'));
    if (!restricted) assert.ok(html.includes('rel="canonical" href="https://www.step2elox.de' + route + '"'));
  }
  assert.equal(run('preview').status, 0);
  assert.deepEqual(fingerprints(await fileTree(join(fixture, preview))), fingerprints(previewFiles));
  await writeFile(searchFile, locked);
  assert.equal(run('production').status, 0);
  assert.deepEqual(fingerprints(await fileTree(join(fixture, published))), release);

  await writeFile(legalPath, JSON.stringify(invalid));
  for (const mode of ['production', 'preview']) {
    const failure = run(mode);
    assert.equal(failure.status, 1, `Invalid legal data must stop ${mode}: ${failure.stderr}`);
    assert.deepEqual(fingerprints(await fileTree(join(fixture, published))), release);
    assert.deepEqual(fingerprints(await fileTree(join(fixture, preview))), fingerprints(previewFiles));
    assert.deepEqual((await readdir(fixture)).sort(), publishedEntries);
  }

  await writeFile(legalPath, original);
  const sourcePdf = join(workspace, 'legal/terms/output/pdf', terms.files[0]);
  const pdf = await readFile(sourcePdf);
  await writeFile(sourcePdf, pdf.subarray(0, -1));
  assert.equal(run('production').status, 1, 'Damaged AGB download must stop packaging');
  assert.deepEqual(fingerprints(await fileTree(join(fixture, published))), release);
  assert.deepEqual(fingerprints(await fileTree(join(fixture, preview))), fingerprints(previewFiles));
  await writeFile(sourcePdf, pdf);
  const home = JSON.parse(await readFile(join(fixture, 'content/home.json'), 'utf8'));
  assert.match(home.heroImage.src, /^\/assets\/[\w-]+\.(?:png|jpg|webp)$/);
  await rm(join(fixture, 'public', home.heroImage.src.slice(1)));
  const failedAsset = run('production');
  assert.equal(failedAsset.status, 1, failedAsset.stderr);
  assert.match(failedAsset.stderr, /ENOENT/);
  assert.deepEqual(fingerprints(await fileTree(join(fixture, published))), release);
  assert.deepEqual(fingerprints(await fileTree(join(fixture, preview))), fingerprints(previewFiles));
  assert.deepEqual((await readdir(fixture)).sort(), publishedEntries);
});
