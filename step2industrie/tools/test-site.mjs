import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import terms from '../../scripts/terms.cjs';
import { companies } from '../src/companies.mjs';
import { renderPage } from '../src/render.mjs';
import { languages, route, routeFile, routes, validateConfig } from '../src/site.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFile(file, 'utf8');
const config = JSON.parse(await read(path.join(root, 'site.config.json')));
const routePairs = Object.keys(routes).flatMap(key => languages.map(lang => ({ key, lang })));

test('required routes and safety-sensitive portfolio fields', () => {
  const slugs = ['', 'unternehmensgruppe', 'strategie', 'vision', 'werte', 'unternehmensentwicklung',
    'management', 'unternehmen', 'unternehmen/step2part', 'unternehmen/step2automation',
    'unternehmen/step2calc', 'unternehmen/step2elox', 'unternehmen/werk-core',
    'unternehmen/werk-ai-player', 'unternehmen/werk-ai-studio', 'kompetenzen',
    'industrielle-fertigung', 'automatisierung', 'softwareentwicklung', 'kuenstliche-intelligenz',
    'industrielle-digitalisierung', 'oberflaechenveredelung', 'partnerschaften', 'beteiligungen',
    'innovation', 'technologieentwicklung', 'news', 'karriere', 'kontakt', 'impressum', 'datenschutz', 'agb'];
  assert.deepEqual(Object.values(routes).map(page => page.de.slug).sort(), slugs.sort());
  assert.equal(route('agb', 'en'), '/en/terms-and-conditions/');
  for (const brand of companies) {
    assert.equal(brand.parentOrganization, null);
    assert.equal(new URL(brand.website).protocol, 'https:');
  }
});

test('company cards offer direct localised websites and distinct holding profiles', () => {
  for (const lang of languages) {
    for (const key of ['', 'unternehmen']) {
      const { html, data } = renderPage(key, lang, config, config.siteUrl);
      const { '@graph': graph } = JSON.parse(data);
      const site = graph.find(node => node['@type'] === 'WebSite');
      assert.equal(site.publisher['@id'], 'https://www.step2part.de/#organization');
      const publisher = graph.find(node => node['@id'] === site.publisher['@id']);
      assert.equal(publisher.email, 'office@step2part.de');
      assert.equal(publisher.contactPoint.email, config.contactEmail);
      assert.equal(site.about['@id'], config.siteUrl + '/#brand');
      const overview = graph.find(node => node.mainEntity?.['@type'] === 'ItemList');
      assert.equal(overview.mainEntity.itemListElement.length, companies.length);
      for (const company of companies) {
        const website = lang === 'en' ? company.websiteEn : company.website;
        const profile = route('unternehmen/' + company.id, lang);
        const start = html.indexOf(`<article class="brand-card brand-${company.id}">`);
        assert.ok(start >= 0);
        const card = html.slice(start, html.indexOf('</article>', start));
        assert.ok(card.includes(`class="brand-website" href="${website}"`));
        assert.ok(card.includes(`class="brand-profile" href="${profile}"`));
        assert.equal((card.match(/<a /g) || []).length, 2);
        const detail = renderPage('unternehmen/' + company.id, lang, config, config.siteUrl);
        assert.ok(detail.html.includes(`class="button" href="${website}"`));
        const title = company.name + ' – ' + company.status[lang];
        assert.ok(detail.html.includes(`<title>${title} | ${config.companyName}</title>`));
        assert.notEqual(company.status.de, company.status.en);
        assert.ok(detail.html.includes(company.enquiry[lang]));
        assert.ok(detail.html.includes(`href="mailto:${company.contact.email}"`));
        const profilePage = JSON.parse(detail.data)['@graph'].find(node => node['@type'] === 'WebPage');
        assert.equal(profilePage.name, title);
        const fragment = { Brand: 'brand', SoftwareApplication: 'software', Organization: 'organization' }[company.entityType];
        assert.ok(fragment, company.id);
        assert.equal(profilePage.about['@id'], new URL(website).origin + '/#' + fragment);
      }
    }
  }
});

test('hero and social previews identify the development view and synthetic test part', () => {
  for (const lang of languages) {
    const { html } = renderPage('', lang, config, config.siteUrl);
    const img = html.match(/<figure class="hero-media">\s*(<img[^>]+>)/)[1];
    assert.match(img, /feature-tree-light\.png" width="1440" height="1080" fetchpriority="high"/);
    assert.doesNotMatch(img, /loading="lazy"/);
    assert.match(img, lang === 'de' ? /synthetischen STEP-Testteil/ : /synthetic STEP test part/);
    assert.match(html, /property="og:image" content="[^"]+feature-tree-light\.png"/);
    assert.doesNotMatch(html, /aluminium-study|mill\.webp|robot\.webp/);
  }
});

test('preview and production build and check all generated pages', async () => {
  const workspace = await mkdtemp(path.join(os.tmpdir(), 'step2-industries-test-'));
  const tmp = path.join(workspace, 'step2industrie');
  try {
    for (const file of ['scripts/keep-words.cjs', 'scripts/group-ui.cjs', 'scripts/group-ui.css',
      'STEP2_GROUP_REGISTRY.json', 'scripts/terms.cjs', 'legal/terms']) {
      await cp(path.join(root, '..', file), path.join(workspace, file), { recursive: true });
    }
    await Promise.all(['assets', 'public', 'src', 'tools'].map(dir =>
      cp(path.join(root, dir), path.join(tmp, dir), { recursive: true })
    ));
    const configFile = path.join(tmp, 'site.config.json');
    const incomplete = { ...config, siteUrl: '', contactEmail: '', legalApproved: false };
    await writeFile(configFile, JSON.stringify(incomplete));
    const run = (...args) => spawnSync(process.execPath, ['tools/build.mjs', ...args], { cwd: tmp, encoding: 'utf8' });
    const rejected = run('--production', '--check');
    assert.equal(rejected.status, 1);
    assert.match(rejected.stderr, /Approval missing: legalApproved/);
    const preview = run();
    assert.equal(preview.status, 0, preview.stderr);
    const previewDir = path.join(tmp, '.preview');
    assert.match(await read(path.join(previewDir, 'robots.txt')), /Disallow: \//);
    assert.doesNotMatch(await read(path.join(previewDir, 'sitemap.xml')), /<loc>/);
    const origin = 'https://release-fixture.step2part.de';
    const approved = {
      ...incomplete, siteUrl: origin, domainReady: true, legalEntity: 'Test fixture', representative: 'Testing',
      contactEmail: 'fixture@step2part.de', address: 'Test address', contactConfirmed: true, projectIntake: true,
      brandApproved: true, legalApproved: true, privacyApproved: true, structureApproved: true,
      portfolioApproved: true, mediaApproved: true, editorialApproved: true,
      imprintText: 'Freigabeattrappe <script>\n\nZweiter Absatz', imprintTextEn: 'English legal test content',
      privacyText: 'Testdatenschutz', privacyTextEn: 'English privacy test content'
    };
    await writeFile(configFile, JSON.stringify(approved));
    const release = run('--production');
    assert.equal(release.status, 0, release.stderr);
    const dist = path.join(tmp, 'dist');
    const sitemap = await read(path.join(dist, 'sitemap.xml'));
    assert.equal([...sitemap.matchAll(/<loc>/g)].length, routePairs.filter(({ key }) => key !== 'agb').length);
    assert.doesNotMatch(sitemap, /\/agb\/|\/en\/terms-and-conditions\//);
    assert.match(await read(path.join(dist, 'robots.txt')), /User-agent: OAI-SearchBot\nAllow: \//);
    assert.match(await read(path.join(dist, '_headers')), /Strict-Transport-Security/);
    assert.match(await read(path.join(dist, '_headers')), /connect-src 'self';/);
    assert.match(await read(path.join(dist, '_headers')), /\/legal\/terms\/\*\n  X-Robots-Tag: noindex/);
    assert.match(await read(path.join(dist, '.htaccess')), /form-action 'none'/);
    await assert.rejects(stat(path.join(dist, 'site.config.json')), { code: 'ENOENT' });
    await assert.rejects(stat(path.join(dist, 'src')), { code: 'ENOENT' });
    const titles = new Set();
    for (const { key, lang } of routePairs) {
      const location = route(key, lang);
      const file = routeFile(location);
      const [before, after] = await Promise.all([read(path.join(previewDir, file)), read(path.join(dist, file))]);
      assert.match(before, /noindex, nofollow/);
      assert.doesNotMatch(before, /rel="canonical"/);
      assert.ok(after.slice(after.indexOf('<footer')).includes(`href="${route('agb', lang)}">${terms.label(lang)}</a>`));
      if (key === 'agb') {
        assert.match(after, /name="robots" content="noindex, follow"/);
        assert.ok(after.includes(`<h1>${terms.title(lang)}</h1>`));
        const pdf = terms.files.find(name => name.endsWith(`-${lang}.pdf`));
        assert.ok(pdf && after.includes(`href="/legal/terms/${pdf}"`));
        const other = lang === 'de' ? 'en' : 'de';
        assert.ok(after.includes(`class="language-switch" href="${route('agb', other)}"`));
        const local = await read(path.join(tmp, '.file-preview', file));
        assert.ok(local.includes(`href="${path.posix.relative(path.posix.dirname(file), 'legal/terms/' + pdf)}"`));
        assert.equal((await readFile(path.join(tmp, '.file-preview', 'legal', 'terms', pdf))).toString('ascii', 0, 5), '%PDF-');
        for (const [, id] of after.matchAll(/href="#([^"]+)"/g)) assert.ok(after.includes(`id="${id}"`), id);
      } else {
        assert.doesNotMatch(after, /noindex/);
        assert.ok(sitemap.includes(`<loc>${origin + location}</loc>`));
      }
      assert.ok(after.includes(`<html lang="${lang}">`));
      assert.ok(after.includes(`rel="canonical" href="${origin + location}"`));
      for (const locale of languages) {
        assert.ok(after.includes(`hreflang="${locale}" href="${origin + route(key, locale)}"`));
      }
      assert.equal([...after.matchAll(/<h1>/g)].length, 1);
      const title = after.match(/<title>(.+)<\/title>/)?.[1];
      assert.ok(title);
      assert.ok(!titles.has(lang + title), 'Duplicate title in ' + location);
      titles.add(lang + title);
      const data = JSON.parse(after.match(/<script type="application\/ld\+json">(.+)<\/script>/)[1]);
      assert.ok(data['@graph'].some(item => item['@type'] === 'Organization'));
      assert.equal(data['@graph'].some(item => item['@type'] === 'BreadcrumbList'), Boolean(key));
      assert.doesNotMatch(JSON.stringify(data), /parentOrganization|subOrganization|sameAs/);
      const links = [...after.matchAll(/(?:href|src)="(\/[^"]+)"/g)].map(match => match[1]);
      await Promise.all(links.map(async link => {
        const [url, anchor] = link.split('#');
        const target = path.join(dist, url.endsWith('/') ? routeFile(url) : url);
        if (anchor) assert.ok((await read(target)).includes(`id="${anchor}"`));
        else await stat(target);
      }));
    }
    for (const lang of languages) {
      const errorPage = await read(path.join(dist, lang === 'de' ? '404.html' : 'en/404.html'));
      assert.ok(errorPage.slice(errorPage.indexOf('<footer')).includes(`href="${route('agb', lang)}">${terms.label(lang)}</a>`));
    }
    const contact = await read(path.join(dist, routeFile(route('kontakt', 'de'))));
    assert.match(contact, /id="project-request"/);
    const imprint = await read(path.join(dist, routeFile(route('impressum', 'de'))));
    assert.match(imprint, /&lt;script&gt;/);
    assert.match(await read(path.join(dist, routeFile(route('impressum', 'en')))), /English legal test content/);
    for (const alias of ['impressum.html', 'datenschutz.html']) {
      assert.match(await read(path.join(dist, alias)), /http-equiv="refresh"/);
    }
    const repeat = run('--production');
    assert.equal(repeat.status, 0, repeat.stderr);
    await writeFile(configFile, JSON.stringify({ ...approved, siteUrl: '', domainReady: false, projectIntake: false }));
    const netlifyRelease = run('--production', '--netlify');
    assert.equal(netlifyRelease.status, 0, netlifyRelease.stderr);
    const netlifyPreview = run('--netlify');
    assert.equal(netlifyPreview.status, 0, netlifyPreview.stderr);
    for (const webroot of [dist, previewDir]) {
      assert.equal(await read(path.join(webroot, 'robots.txt')), 'User-agent: *\nDisallow: /\n');
      assert.doesNotMatch(await read(path.join(webroot, 'sitemap.xml')), /<loc>/);
      assert.match(await read(path.join(webroot, '_headers')), /X-Robots-Tag: noindex, nofollow/);
      assert.doesNotMatch(await read(path.join(webroot, '_headers')), /connect-src/);
      assert.equal(await read(path.join(webroot, '_redirects')), '/impressum.html /impressum/ 301!\n/datenschutz.html /datenschutz/ 301!\n');
      for (const name of ['impressum.html', 'datenschutz.html', '.htaccess', 'assets/brand', 'assets/brands']) {
        await assert.rejects(stat(path.join(webroot, name)), { code: 'ENOENT' });
      }
      for (const name of ['index.html', 'en/index.html', 'impressum/index.html', 'datenschutz/index.html',
        'agb/index.html', 'en/terms-and-conditions/index.html']) {
        const page = await read(path.join(webroot, name));
        assert.match(page, /noindex, nofollow/);
        assert.doesNotMatch(page, /rel="canonical"|og:url|assets\/brands?\//);
      }
    }
    assert.match(await read(path.join(dist, '_headers')), /Strict-Transport-Security/);
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
});

test('configuration rejects invalid canonical origins and mailto parameters', () => {
  for (const siteUrl of ['https://example.com', 'https://test.invalid/', 'http://step2part.de/',
    'https://step2part.de/subpath', 'https://name@step2part.de/', 'https://127.0.0.1:8000/']) {
    assert.throws(() => validateConfig({ ...config, siteUrl }, false), /HTTPS origin/);
  }
  assert.throws(() => validateConfig({ ...config, contactEmail: 'qa?subject=wrong@step2part.de' }, false), /contactEmail/);
  assert.throws(() => validateConfig({ ...config, domainReady: 'false' }, false), /domainReady must be a boolean/);
  assert.throws(() => validateConfig({ ...config, domainReady: true, siteUrl: '' }, true), /Missing: siteUrl/);
  assert.throws(() => validateConfig({ ...config, showBrandAssets: true }, true), /Approval missing: brandAssetsApproved/);
});
