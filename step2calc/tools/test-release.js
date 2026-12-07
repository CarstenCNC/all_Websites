const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { buildPages, canonical } = require('./render-site.js');
const { createFixture } = require('./release-fixture.js');

const fixture = createFixture();
const { temp, config, save, approve, dispose } = fixture;
const run = (...args) => spawnSync(process.execPath, [path.join(temp, 'tools/build-site.js'), ...args], { encoding: 'utf8' });
const read = file => fs.readFileSync(path.join(temp, file), 'utf8');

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
  assert.equal([...sitemap.matchAll(/<url>/g)].length, pages.length * 2);
  assert.ok(Buffer.byteLength(headers.split('\n')[1]) < 8192, 'CSP must fit a common hosting header limit');
  for (const page of pages) {
    for (const lang of ['de', 'en']) {
      const current = config.siteUrl + canonical(page, lang);
      const html = read('dist' + canonical(page, lang) + 'index.html');
      assert.ok(html.includes('<link rel="canonical" href="' + current + '">'));
      assert.ok(html.includes('hreflang="x-default" href="' + config.siteUrl + canonical(page, 'de') + '"'));
      assert.ok(sitemap.includes('<loc>' + current + '</loc>'));
      assert.ok(!html.includes('noindex'));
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
  const stageRoot = 'staging-dist/webroot/';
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
  assert.equal(read(stageRoot + '_redirects'), '/impressum.html /impressum/ 301!\n/datenschutz.html /datenschutz/ 301!\n');
  assert.match(read(stageRoot + '_headers'), /X-Robots-Tag: noindex, nofollow/);
  assert.doesNotMatch(read(stageRoot + 'index.html'), /rel="canonical"/);
  assert.ok(!fs.existsSync(path.join(temp, stageRoot, '.htaccess')));
  assert.ok(!fs.existsSync(path.join(temp, 'staging-dist/nginx-staging-vhost.conf.template')));
  Object.assign(config, { siteUrl: '', domainReady: false, projectIntake: false, showDevelopmentMedia: false, logoUrl: '' });
  save();
  assert.equal(run('--production', '--package', '--netlify').status, 0);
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
  console.log('Verified release gate, approved fixture, isolated packaging, SEO metadata, CSP and stale output handling.');
} finally {
  dispose();
}
