const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { aliasRoutes, createRoutes, render } = require('./build-site');
const { previewIcon } = require('../templates/layout');
const config = require('../site.config.json');
const terms = require('../../scripts/terms.cjs');

assert.throws(() => render({
  ...config, siteUrl: '', logoUrl: '', brandApproved: false
}, true), /Approval missing: brandApproved/);
const released = {
  ...config,
  brandMode: 'image',
  companyName: 'Isolated release fixture',
  brandApproved: true,
  siteUrl: 'https://fixture.step2part.de',
  domainReady: true,
  contactEmail: 'fixture@step2part.de',
  contactConfirmed: true,
  legalEntity: 'Isolated release fixture',
  address: 'Isolated release fixture',
  representative: 'Isolated release fixture',
  legalApproved: true,
  privacyApproved: true,
  imprintText: 'Deutsche Impressumsdaten des Testfalls',
  imprintTextEn: 'English legal notice test fixture',
  privacyText: 'Deutscher Datenschutzhinweis des Testfalls',
  privacyTextEn: 'English privacy notice test fixture',
  logoUrl: '/assets/visuals/automation-cell.svg',
  projectIntake: true,
  intakeApproved: true
};
assert.throws(() => render({ ...released, siteUrl: 'https://example.com' }, true), /HTTPS origin/);
assert.throws(() => render({ ...released, domainReady: 'false' }, true), /domainReady must be a boolean/);
assert.throws(() => render({ ...released, contactEmail: 'qa?subject=wrong@step2part.de' }, true), /invalid/);
assert.throws(() => render({ ...released, privacyTextEn: '' }, true), /privacyTextEn/);
assert.throws(() => render({ ...released, privacyTextEn: 'Contact [[operator]]' }, true), /Unresolved legal draft marker: privacyTextEn/);
assert.throws(() => render({ ...released, intakeApproved: false }, true), /intakeApproved/);
assert.throws(() => render({ ...released, logoUrl: '' }, true), /Missing site.config.json: logoUrl/);
assert.throws(() => render({ ...released, logoUrl: previewIcon }, true), /preview icon may only be used in previews/);
assert.throws(() => render({ ...released, brandMode: 'wordmark' }, true), /Logo must be empty in wordmark mode/);
assert.throws(() => render({ ...released, brandMode: 'unknown' }, true), /brandMode must be image or wordmark/);

const wordmarkRelease = { ...released, brandMode: 'wordmark', logoUrl: '', projectIntake: false, intakeApproved: false };
assert.throws(() => render({ ...wordmarkRelease, brandApproved: false }, true), /Approval missing: brandApproved/);

const { byId, routes } = createRoutes();
const production = render(config, true);
for (const file of ['index.html', 'en/index.html']) {
  const graph = JSON.parse(production.get(file).match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'];
  const company = graph.find(node => node['@id'] === 'https://www.step2part.de/#organization');
  assert.equal(company.email, 'office@step2part.de');
  assert.equal(company.contactPoint.email, config.contactEmail);
}
const origin = released.siteUrl;
const files = render(released, true);
const sitemap = files.get('sitemap.xml');
let indexed = 0;
for (const [lang, links] of Object.entries(routes)) {
  const termsPath = lang === 'de' ? '/agb/' : '/en/terms-and-conditions/';
  assert.equal(links.get('terms'), termsPath);
  const errorPage = files.get(lang === 'de' ? '404.html' : 'en/404.html');
  assert.ok(errorPage.split('<footer')[1].includes(`href="${termsPath}">${terms.label(lang)}</a>`));
  for (const [id, route] of links) {
    const page = files.get(route.slice(1) + 'index.html');
    assert.ok(page.split('<footer')[1].includes(`href="${termsPath}"`), route);
    for (const [figure] of page.matchAll(/<figure class="cell-visual">[\s\S]*?<\/figure>/g)) {
      const caption = figure.match(/<figcaption>(.*?)<\/figcaption>/)[1].replace(/<[^>]+>/g, '');
      assert.match(caption, lang === 'de' ? /KI-Visualisierung/ : /AI-generated illustration/);
      assert.match(figure, /srcset="[^"]+"[\s\S]*width="\d+" height="\d+" alt="[^"]+"/);
    }
    if (id === 'home') {
      assert.match(page, /kuka-keyence-1440\.webp[^>]+fetchpriority="high"/);
      assert.ok(page.includes(`href="${links.get('inquiry')}#inquiry-contact"`));
    }
    if (id === 'projects') assert.match(page, lang === 'de' ? /Planungsbeispiele/ : /planning examples/);
    if (id === 'terms') {
      assert.match(page, /<meta name="robots" content="noindex, follow">/);
      assert.ok(page.includes(`<h1>${terms.title(lang)}</h1>`));
      assert.ok(page.includes(`href="/legal/terms/${terms.files.find(name => name.endsWith('-' + lang + '.pdf'))}"`));
      assert.ok(!sitemap.includes(termsPath));
    }
    assert.ok(page.includes(`rel="canonical" href="${origin + route}"`));
    assert.ok(page.includes(`hreflang="de" href="${origin + routes.de.get(id)}"`));
    assert.ok(page.includes(`hreflang="en" href="${origin + routes.en.get(id)}"`));
    assert.ok(page.includes(`hreflang="x-default" href="${origin + routes.de.get(id)}"`));
    const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'];
    assert.equal(graph.some(item => item['@type'] === 'BreadcrumbList'), id !== 'home');
    const noindex = !!byId.get(id).noindex;
    assert.equal(page.includes('name="robots"'), noindex);
    assert.equal(sitemap.includes(`<loc>${origin + route}</loc>`), !noindex);
    if (!noindex) indexed += 1;
  }
}
assert.equal(sitemap.match(/<loc>/g).length, indexed);
assert.match(files.get('robots.txt'), /User-agent: OAI-SearchBot[\s\S]*Disallow: \/api\//);
assert.match(files.get('robots.txt'), /User-agent: GPTBot[\s\S]*Disallow: \/\n/);
assert.match(files.get('_headers'), /Strict-Transport-Security/);
const pdfHeaders = '/legal/terms/*\n  X-Robots-Tag: noindex\n';
assert.ok(files.get('_headers').includes(pdfHeaders));
assert.doesNotMatch(files.get('_headers').replace(pdfHeaders, ''), /X-Robots-Tag/);
assert.ok(files.get('.htaccess').includes('Header always set X-Robots-Tag "noindex"'));
assert.match(files.get('_redirects'), /^\/impressum\.html \/impressum\/ 301$/m);
assert.ok(files.get('.htaccess').includes('RedirectMatch 301 "^/impressum\\.html$" "/impressum/"'));
assert.match(files.get('en/404.html'), /<h1>Page not found<\/h1>/);
assert.doesNotMatch(sitemap, /404\.html/);
assert.doesNotMatch(files.get('_headers'), /'unsafe-inline'|'unsafe-eval'/);
assert.match(files.get('en/privacy/index.html'), /<p class="legal-text">English privacy notice test fixture<\/p>/);
assert.match(files.get('kontakt/index.html'), /mailto:fixture@step2part.de/);
assert.match(files.get('projektanfrage/index.html'), /action="\/api\/project-request"/);
const emailRelease = render({ ...released, projectIntake: false, intakeApproved: false }, true);
assert.match(emailRelease.get('projektanfrage/index.html'), /Greifflächen/);
assert.match(emailRelease.get('en/project-inquiry/index.html'), /gripping surfaces/);
assert.doesNotMatch(emailRelease.get('projektanfrage/index.html'), /action="\/api\/project-request"/);
assert.match(emailRelease.get('projektanfrage/index.html'), /mailto:fixture@step2part.de/);
assert.match(emailRelease.get('projektanfrage/index.html'), /individuelles Angebot.*keinen Auftrag/);
assert.match(emailRelease.get('en/project-inquiry/index.html'), /mailto:fixture@step2part.de/);
assert.match(emailRelease.get('en/project-inquiry/index.html'), /individual quote.*does not place an order/);
assert.match(emailRelease.get('en/project-inquiry/index.html'), /<input type="number" id="eco-[^>]+required disabled/);
assert.doesNotMatch(render(released, false).get('index.html'), /rel="canonical"/);

const legalPreview = render({
  ...released,
  projectContactName: 'Fixture <Contact>',
  imprintText: 'Kontakt\nTelefon +49 4451 973 18 10',
  privacyTextEn: 'Controller\r\nEmail +case@example.test.\r\n\r\nThe controller handles inquiries.\r\n\r\nYour rights\r\nSee https://example.test/privacy?lang=en&scope=web. <b>Details</b> javascript:alert(1) https://user:pass@example.test/private',
}, false);
assert.match(legalPreview.get('impressum/index.html'), /<h2>Kontakt<\/h2><p class="legal-text">Telefon <a href="tel:\+4944519731810">\+49 4451 973 18 10<\/a>/);
const privacy = legalPreview.get('en/privacy/index.html');
assert.match(privacy, /<h2>Controller<\/h2><p class="legal-text">Email <a href="mailto:\+case@example.test">\+case@example.test<\/a>\.<\/p>\n<p class="legal-text">The controller handles inquiries\.<\/p><\/section>/);
assert.match(privacy, /<h2>Your rights<\/h2><p class="legal-text">See <a href="https:\/\/example.test\/privacy\?lang=en&amp;scope=web">/);
assert.match(privacy, /&lt;b&gt;Details&lt;\/b&gt;/);
assert.doesNotMatch(privacy, /href="(?:javascript:|https:\/\/user:pass@)/);
assert.match(legalPreview.get('kontakt/index.html'), /<h2>Ansprechpartner für Projekte<\/h2><p>Fixture &lt;Contact&gt;<\/p>/);
assert.match(legalPreview.get('en/contact/index.html'), /<h2>Project contact<\/h2><p>Fixture &lt;Contact&gt;<\/p>/);
assert.doesNotMatch(render({ ...released, privacyApproved: false }, false).get('en/privacy/index.html'), /English privacy notice test fixture/);

const pendingDomain = render({ ...released, domainReady: false, projectIntake: false }, true, true);
assert.equal(pendingDomain.get('robots.txt'), 'User-agent: *\nDisallow: /\n');
assert.doesNotMatch(pendingDomain.get('sitemap.xml'), /<loc>|xhtml:link/);
assert.match(pendingDomain.get('_headers'), /X-Robots-Tag: noindex, nofollow/);
assert.match(pendingDomain.get('_headers'), /Strict-Transport-Security: max-age=31536000/);
for (const links of Object.values(routes)) {
  for (const route of links.values()) {
    const page = pendingDomain.get(route.slice(1) + 'index.html');
    assert.match(page, /<meta name="robots" content="noindex, nofollow">/);
    assert.doesNotMatch(page, /<link rel="(?:canonical|alternate)"|<meta property="og:(?:url|image)"/);
    assert.ok(!page.includes(origin));
  }
}
assert.match(pendingDomain.get('en/privacy/index.html'), /English privacy notice test fixture/);
assert.match(pendingDomain.get('kontakt/index.html'), /mailto:fixture@step2part.de/);
assert.match(pendingDomain.get('index.html'), /<nav class="desktop-nav"/);
const wordmark = render(wordmarkRelease, true, true);
for (const file of ['index.html', 'en/index.html']) {
  const html = wordmark.get(file);
  assert.equal(html.split('<span translate="no">Isolated release fixture</span>').length, 3);
  assert.ok(html.includes('<link rel="icon" href="/assets/visuals/automation-cell.svg#robotics">'));
  assert.doesNotMatch(html, /step2automation-icon\.svg|class="brand-logo"/);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'];
  const organization = graph.find(item => item['@type'] === 'Organization');
  assert.equal(organization.name, wordmarkRelease.legalEntity);
  assert.equal(graph.find(item => item['@type'] === 'Brand').name, wordmarkRelease.companyName);
  assert.ok(!Object.hasOwn(organization, 'logo'));
}

const project = path.resolve(__dirname, '..');
const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'step2automation-release-'));
const fixture = path.join(workspace, 'step2automation');
try {
  fs.mkdirSync(fixture);
  for (const file of ['scripts/keep-words.cjs', 'scripts/group-ui.cjs', 'scripts/group-ui.css', 'STEP2_GROUP_REGISTRY.json', 'scripts/terms.cjs', 'legal/terms']) {
    fs.cpSync(path.join(project, '..', file), path.join(workspace, file), { recursive: true });
  }
  for (const entry of ['tools', 'templates', 'data', 'assets', 'css', 'js', 'LICENSE']) fs.cpSync(path.join(project, entry), path.join(fixture, entry), { recursive: true });
  fs.writeFileSync(path.join(fixture, 'site.config.json'), JSON.stringify(released));
  const result = spawnSync(process.execPath, ['tools/build-site.js', '--production'], { cwd: fixture, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const output = path.join(fixture, 'dist');
  assert.ok(fs.existsSync(path.join(output, 'en', 'index.html')));
  assert.ok(fs.existsSync(path.join(output, '.htaccess')));
  const redirects = aliasRoutes(routes);
  assert.equal(redirects.length, 7);
  const aliasFile = source => source.slice(1) + (source.endsWith('/') ? 'index.html' : '');
  for (const [source, target] of redirects) {
    const alias = fs.readFileSync(path.join(output, aliasFile(source)), 'utf8');
    assert.ok(alias.includes(`content="0;url=${target}"`), source);
  }
  for (const name of ['site.config.json', 'services', 'data', 'tools', 'templates', 'DEPLOYMENT.md']) {
    assert.ok(!fs.existsSync(path.join(output, name)), name);
  }

  const netlifyRelease = () => spawnSync(process.execPath, ['tools/build-site.js', '--production', '--netlify'], { cwd: fixture, encoding: 'utf8' });
  const rejected = netlifyRelease();
  assert.equal(rejected.status, 1);
  assert.match(rejected.stderr, /Netlify static hosting requires projectIntake to be disabled/);
  const netlifyPreview = spawnSync(process.execPath, ['tools/build-site.js', '--netlify'], { cwd: fixture, encoding: 'utf8' });
  assert.equal(netlifyPreview.status, 0, netlifyPreview.stderr);
  assert.doesNotMatch(fs.readFileSync(path.join(fixture, 'dist-staging', 'projektanfrage', 'index.html'), 'utf8'), /action="\/api\/project-request"/);
  assert.match(fs.readFileSync(path.join(fixture, 'dist-staging', '_headers'), 'utf8'), /X-Robots-Tag: noindex, nofollow/);
  fs.writeFileSync(path.join(fixture, 'site.config.json'), JSON.stringify(wordmarkRelease));
  const netlifyResult = netlifyRelease();
  assert.equal(netlifyResult.status, 0, netlifyResult.stderr);
  assert.ok(!fs.existsSync(path.join(output, '.htaccess')));
  assert.ok(!fs.existsSync(path.join(output, previewIcon)));
  const expectedRedirects = redirects.map(([source, target]) => `${source} ${target} 301!\n`).join('');
  for (const webroot of [output, path.join(fixture, 'dist-staging')]) {
    assert.equal(fs.readFileSync(path.join(webroot, '_redirects'), 'utf8'), expectedRedirects);
    const pdfDirectory = path.join(webroot, 'legal/terms');
    assert.deepEqual(fs.readdirSync(pdfDirectory).sort(), [...terms.files].sort());
    for (const name of terms.files) {
      assert.equal(fs.readFileSync(path.join(pdfDirectory, name)).subarray(0, 5).toString(), '%PDF-');
    }
    for (const [source, target] of redirects) {
      assert.ok(!fs.existsSync(path.join(webroot, aliasFile(source))), source);
      assert.ok(fs.existsSync(path.join(webroot, aliasFile(target))), target);
    }
  }
  for (const [, target] of redirects) {
    const destination = fs.readFileSync(path.join(output, aliasFile(target)), 'utf8');
    assert.ok(destination.includes(`rel="canonical" href="${origin + target}"`), target);
  }
  assert.match(fs.readFileSync(path.join(output, 'projektanfrage', 'index.html'), 'utf8'), /mailto:fixture@step2part.de/);
  // A stale PDF in the isolated inputs must never replace a complete release.
  const pdfName = terms.files[0];
  const sourcePdf = path.join(workspace, 'legal/terms/output/pdf', pdfName);
  const publishedPdf = path.join(output, 'legal/terms', pdfName);
  const originalPdf = fs.readFileSync(publishedPdf);
  fs.appendFileSync(sourcePdf, '\n');
  assert.equal(netlifyRelease().status, 1);
  assert.deepEqual(fs.readFileSync(publishedPdf), originalPdf);
  console.log(`Verified release approvals, ${indexed} sitemap entries, crawler rules and package boundary using isolated data.`);
} finally {
  if (path.dirname(workspace) === os.tmpdir() && path.basename(workspace).startsWith('step2automation-release-')) {
    fs.rmSync(workspace, { recursive: true, force: true });
  }
}
