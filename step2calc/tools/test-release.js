const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { buildPages, canonical } = require('./render-site.js');
const { createFixture } = require('./release-fixture.js');
const { homeScreenshot } = require('./public-files.js');
const terms = require('../../scripts/terms.cjs');

const fixture = createFixture();
const { temp, config, save, approve, dispose } = fixture;
const run = (...args) => spawnSync(process.execPath, [path.join(temp, 'tools/build-site.js'), ...args], { encoding: 'utf8' });
const read = file => fs.readFileSync(path.join(temp, file), 'utf8');
const stageRoot = 'staging-dist/webroot/';
const mixedHoles = 'assets/visuals/mixed-holes.png';

function checkPackagedMedia(root, { hero, details }) {
  for (const route of ['index.html', 'en/index.html']) {
    const file = root + route;
    const html = read(file);
    assert.equal(html.includes('src="/' + homeScreenshot + '"'), hero, file + ' hero image');
    assert.equal(html.includes('class="container hero-layout"'), hero, file + ' hero layout');
    assert.equal(html.includes('src="/' + mixedHoles + '"'), details, file + ' detail image');
    assert.equal(html.includes('class="feature-detail"'), details, file + ' detail view');
  }
  for (const [asset, expected] of [[homeScreenshot, hero], [mixedHoles, details]]) {
    const destination = path.join(temp, root, asset);
    assert.equal(fs.existsSync(destination), expected, destination);
    if (expected) assert.deepEqual(fs.readFileSync(destination), fs.readFileSync(path.join(temp, asset)), destination);
  }
}

try {
  assert.notEqual(run('--production').status, 0, 'Unapproved website must block release');
  assert.notEqual(run('--package').status, 0, 'Package command must require release approvals');
  assert.equal(run('--staging').status, 0, 'Staging can be prepared before production approval');
  assert.notEqual(run('--staging', '--package').status, 0, 'Staging and production package commands are distinct');
  approve();
  config.developmentMediaApproved = false;
  config.logoApproved = false;
  save();
  const missingMediaApprovals = run('--production').stderr;
  assert.match(missingMediaApprovals, /Approval missing: developmentMediaApproved/);
  assert.match(missingMediaApprovals, /Approval missing: logoApproved/);
  approve();
  config.productMediaApproved = false;
  save();
  assert.match(run('--production').stderr, /productMediaApproved/);
  approve();
  const result = run('--production', '--package');
  assert.equal(result.status, 0, result.stderr);
  const pages = buildPages(config);
  const headers = read('dist/_headers');
  const sitemap = read('dist/sitemap.xml');
  assert.ok(headers.includes('Strict-Transport-Security'));
  assert.ok(headers.includes('frame-ancestors \'none\''));
  assert.ok(!headers.includes('unsafe-inline'));
  assert.ok(read('dist/.htaccess').includes('mod_deflate.c'));
  assert.ok(read('dist/_redirects').includes('/impressum.html /impressum/ 301'));
  assert.match(read('dist/robots.txt'), /User-agent: OAI-SearchBot\nAllow: \//);
  assert.equal([...sitemap.matchAll(/<url>/g)].length, pages.filter(page => !page.noindex).length * 2);
  assert.match(headers, /\/legal\/terms\/\*\n  X-Robots-Tag: noindex/);
  assert.deepEqual(fs.readdirSync(path.join(temp, 'dist/legal/terms')).sort(), [...terms.files].sort());
  assert.ok(Buffer.byteLength(headers.split('\n')[1]) < 8192, 'CSP must fit a common hosting header limit');
  for (const page of pages) {
    for (const lang of ['de', 'en']) {
      const current = config.siteUrl + canonical(page, lang);
      const html = read('dist' + canonical(page, lang) + 'index.html');
      assert.ok(html.includes('<link rel="canonical" href="' + current + '">'));
      assert.ok(html.includes('hreflang="x-default" href="' + config.siteUrl + canonical(page, 'de') + '"'));
      const termsPath = lang === 'de' ? '/agb/' : '/en/terms-and-conditions/';
      assert.ok(html.split('<footer')[1].includes('href="' + termsPath + '">' + terms.label(lang) + '</a>'));
      assert.equal(sitemap.includes('<loc>' + current + '</loc>'), page.id !== 'terms');
      if (page.id === 'terms') {
        assert.equal(canonical(page, lang), termsPath);
        assert.ok(html.includes('name="robots" content="noindex,follow"'));
        assert.ok(html.includes('class="s2t"'));
        assert.ok(html.includes('/legal/terms/' + terms.files.find(file => file.endsWith('-' + lang + '.pdf'))));
      } else assert.ok(!html.includes('noindex'));
      const [, schema] = html.match(/application\/ld\+json">([^<]+)<\/script>/);
      const data = JSON.parse(schema);
      assert.ok(data['@graph'].some(item => item['@type'] === 'Organization'));
      const hash = crypto.createHash('sha256').update(schema).digest('base64');
      assert.ok(headers.includes("'sha256-" + hash + "'"));
    }
  }
  assert.match(read('dist/software/index.html'), /"@type":"SoftwareApplication"/);
  assert.match(read('dist/kontakt/index.html'), /action="mailto:contact@qa-fixture.net"/);
  assert.match(read('dist/en/legal-notice/index.html'), /English legal test data/);
  for (const privatePath of ['dist/site.config.json', 'dist/content', 'dist/tools', 'dist/SECURITY_REPORT.md',
    'dist/assets/visuals/calc-interface.svg', 'dist/impressum.html', 'dist/datenschutz.html']) {
    assert.ok(!fs.existsSync(path.join(temp, privatePath)));
  }
  assert.equal(run('--production', '--check').status, 0);
  assert.equal(run('--staging').status, 0, 'Approved data must also produce a protected staging build');
  assert.equal(run('--production', '--check').status, 0, 'Staging must preserve release output');
  assert.match(read(stageRoot + '.htaccess'), /^Require all denied$/m);
  assert.match(read(stageRoot + '.htaccess'), /Cache-Control "private, no-store"/);
  assert.match(read(stageRoot + '_headers'), /X-Robots-Tag: noindex, nofollow/);
  assert.match(read(stageRoot + '_headers'), /Cache-Control: private, no-store/);
  assert.match(read('staging-dist/nginx-staging-vhost.conf.template'), /auth_basic_user_file/);
  assert.match(read(stageRoot + 'robots.txt'), /Disallow: \//);
  assert.doesNotMatch(read(stageRoot + 'sitemap.xml'), /<loc>/);
  for (const page of pages) {
    for (const lang of ['de', 'en']) {
      const html = read(stageRoot + canonical(page, lang).slice(1) + 'index.html');
      assert.match(html, /name="robots" content="noindex, nofollow"/);
      assert.doesNotMatch(html, /rel="canonical"|mailto:|action="mailto:/);
    }
  }
  assert.ok(!fs.existsSync(path.join(temp, stageRoot, 'site.config.json')));
  assert.ok(!fs.existsSync(path.join(temp, stageRoot, 'nginx-staging-vhost.conf.template')));
  assert.equal(run('--staging', '--netlify').status, 0, 'Netlify preview builds from approved data as a preview');
  assert.equal(read(stageRoot + '_redirects'), '/impressum.html /impressum/ 301!\n/datenschutz.html /datenschutz/ 301!\n/en/* /en/404.html 404\n');
  assert.match(read(stageRoot + '_headers'), /X-Robots-Tag: noindex, nofollow/);
  assert.doesNotMatch(read(stageRoot + 'index.html'), /rel="canonical"/);
  assert.ok(!fs.existsSync(path.join(temp, stageRoot, '.htaccess')));
  assert.ok(!fs.existsSync(path.join(temp, 'staging-dist/nginx-staging-vhost.conf.template')));
  const fullMedia = run('--production', '--package', '--netlify');
  assert.equal(fullMedia.status, 0, fullMedia.stderr);
  for (const output of ['dist/', stageRoot]) {
    for (const name of terms.files) {
      const pdf = fs.readFileSync(path.join(temp, output, 'legal/terms', name));
      assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
    }
    for (const [file, termsPath] of [['404.html', '/agb/'], ['en/404.html', '/en/terms-and-conditions/']]) {
      assert.ok(read(output + file).includes('href="' + termsPath + '"'));
      assert.doesNotMatch(read(output + file), /rel="canonical"/);
    }
  }
  checkPackagedMedia('dist/', { hero: true, details: true });
  checkPackagedMedia(stageRoot, { hero: true, details: true });

  Object.assign(config, {
    siteUrl: '', domainReady: false, projectIntake: false, logoUrl: '',
    showDevelopmentMedia: false, homeScreenshotApproved: true, developmentMediaApproved: false
  });
  save();
  const heroProduction = run('--production', '--package', '--netlify');
  assert.equal(heroProduction.status, 0, heroProduction.stderr);
  const heroPreview = run('--staging', '--netlify');
  assert.equal(heroPreview.status, 0, heroPreview.stderr);
  checkPackagedMedia('dist/', { hero: true, details: false });
  checkPackagedMedia(stageRoot, { hero: true, details: false });

  config.homeScreenshotApproved = false;
  save();
  assert.equal(run('--production', '--package', '--netlify').status, 0);
  assert.equal(run('--staging', '--netlify').status, 0);
  checkPackagedMedia('dist/', { hero: false, details: false });
  checkPackagedMedia(stageRoot, { hero: false, details: false });
  assert.equal(read('dist/robots.txt'), 'User-agent: *\nDisallow: /\n');
  assert.equal(read('dist/_redirects'), read(stageRoot + '_redirects'));
  assert.doesNotMatch(read('dist/sitemap.xml'), /<loc>/);
  assert.match(read('dist/_headers'), /X-Robots-Tag: noindex, nofollow/);
  assert.match(read('dist/_headers'), /Strict-Transport-Security/);
  for (const route of ['index.html', 'en/index.html', 'impressum/index.html', 'datenschutz/index.html', 'en/legal-notice/index.html', 'en/privacy/index.html']) {
    assert.match(read('dist/' + route), /noindex, nofollow/);
    assert.doesNotMatch(read('dist/' + route), /rel="canonical"|og:url|feature-tree-light\.png|mixed-holes\.png/);
  }
  assert.match(read('dist/kontakt/index.html'), /mailto:contact@qa-fixture\.net/);
  for (const file of ['impressum.html', 'datenschutz.html', '.htaccess', 'assets/visuals', 'assets/brand']) {
    assert.ok(!fs.existsSync(path.join(temp, 'dist', file)), file);
  }
  approve();
  fs.appendFileSync(path.join(temp, 'en/index.html'), '<!-- stale -->');
  assert.match(run('--production', '--check').stderr, /is stale/);
  approve();
  config.siteUrl = 'https://example.com';
  save();
  assert.notEqual(run('--production').status, 0);
  approve();
  config.contactEmail = 'qa?subject=wrong@qa-fixture.net';
  save();
  assert.notEqual(run('--production').status, 0);
  console.log('Verified release gate, isolated packaging and media modes, SEO metadata, CSP and stale output handling.');
} finally {
  dispose();
}
