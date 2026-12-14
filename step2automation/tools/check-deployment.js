const assert = require('node:assert/strict');
const { aliasRoutes, createRoutes, headers, render } = require('./build-site');
const { visuals } = require('../templates/visuals');
const config = require('../site.config.json');
const terms = require('../../scripts/terms.cjs');

async function checkDeployment(base, settings, staging) {
  const production = !staging;
  const documents = render(settings, production);
  const rules = headers(production, settings.domainReady);
  const { routes } = createRoutes();
  const deadline = AbortSignal.timeout(60000);
  const request = href => fetch(new URL(href, base), {
    redirect: 'manual', signal: AbortSignal.any([deadline, AbortSignal.timeout(10000)])
  });
  const errors = [];
  let checked = 0;
  async function check(href, verify) {
    try {
      await verify(await request(href));
      checked++;
    } catch (error) {
      errors.push(href + ': ' + (error.cause?.code || error.message));
    }
  }

  for (const [lang, links] of Object.entries(routes)) {
    for (const href of links.values()) {
      await check(href, async response => {
        assert.equal(response.status, 200);
        assert.match(response.headers.get('content-type') || '', /text\/html/i);
        for (const key of ['Content-Security-Policy', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'X-Robots-Tag']) {
          if (rules[key]) assert.equal(response.headers.get(key), rules[key], key);
        }
        if (production) {
          // The Netlify subdomain also supplies includeSubDomains and preload.
          const directives = (response.headers.get('strict-transport-security') || '').toLowerCase().split(';');
          const lifetime = directives.map(value => value.trim()).filter(value => value.startsWith('max-age='));
          assert.deepEqual(lifetime, [rules['Strict-Transport-Security']], 'Strict-Transport-Security max-age');
        }
        if (!rules['X-Robots-Tag']) assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i);
        const html = await response.text();
        const expected = documents.get(href.slice(1) + 'index.html');
        assert.equal(html.includes(`<html lang="${lang}">`), true, 'Language');
        for (const match of expected.matchAll(/<title>[^<]+<\/title>|<(?:meta|link) (?:name="(?:description|robots)"|rel="(?:canonical|alternate)"|property="og:(?:url|title|description)")[^>]*>/g)) {
          assert.ok(html.includes(match[0]), 'Missing or stale metadata: ' + match[0]);
        }
        if (!expected.includes('rel="canonical"')) {
          assert.doesNotMatch(html, /<link rel="(?:canonical|alternate)"|<meta property="og:url"/i);
        }
        const terms = /<script type="application\/ld\+json">([^<]+)<\/script>/;
        assert.deepEqual(JSON.parse(html.match(terms)?.[1]), JSON.parse(expected.match(terms)[1]), 'JSON-LD');
        if (production && !expected.includes('name="robots"')) {
          assert.doesNotMatch(html, /<meta name="robots"[^>]+noindex/i);
        }
      });
    }
  }

  for (const [source, target] of aliasRoutes(routes)) {
    await check(source, async response => {
      assert.ok([301, 308].includes(response.status), 'Expected permanent HTTP redirect');
      const location = response.headers.get('location');
      assert.ok(location, 'Missing Location');
      const destination = new URL(location, base);
      assert.equal(destination.origin, new URL(base).origin);
      assert.equal(destination.pathname, target);
      await response.body?.cancel();
    });
  }

  for (const href of ['/robots.txt', '/sitemap.xml']) {
    await check(href, async response => {
      assert.equal(response.status, 200);
      assert.ok((await response.text()).replace(/\r\n/g, '\n').trim() === documents.get(href.slice(1)).trim(), 'Response differs from release build');
    });
  }
  for (const href of ['/_step2_missing_page_', '/en/_step2_missing_page_', '/site.config.json', '/tools/build-site.js', '/services/inquiry/server.js']) {
    await check(href, async response => {
      assert.equal(response.status, 404);
      await response.body?.cancel();
    });
  }

  const images = Object.values(visuals).flatMap(({ name, width }) =>
    [width / 2, width].map(size => [`/assets/visuals/${name}-${size}.webp`, /^image\/webp/]));
  const pdfAssets = terms.files.map(name => ['/legal/terms/' + name, /^application\/pdf/]);
  for (const [href, type] of [['/css/style.css', /^text\/css/], ...images, ...pdfAssets, ...(settings.logoUrl ? [[settings.logoUrl, /^image\//]] : [])]) {
    await check(href, async response => {
      assert.equal(response.status, 200);
      assert.match(response.headers.get('content-type') || '', type);
      if (href.endsWith('.pdf')) assert.match(response.headers.get('x-robots-tag') || '', /noindex/i);
      await response.body?.cancel();
    });
  }

  await check('/api/project-request', async response => {
    if (settings.projectIntake) {
      assert.equal(response.status, 200);
      assert.match(response.headers.get('cache-control') || '', /no-store/i);
      assert.equal((await response.json()).available, true);
    } else {
      assert.ok([403, 404].includes(response.status), 'Disabled endpoint must be unavailable');
      await response.body?.cancel();
    }
  });

  if (errors.length) throw new Error(errors.join('\n'));
  return checked;
}

if (require.main === module) {
  const staging = process.argv.includes('--staging');
  const target = process.argv.find(arg => arg.startsWith('--url='));
  const base = target ? new URL(target.slice('--url='.length)).origin
    : staging ? 'http://127.0.0.1:' + Number(process.env.PORT || 4176) : config.siteUrl;
  checkDeployment(base, config, staging).then(count =>
    console.log(`Read-only HTTP checks passed for ${count} routes on ${base}.`)
  ).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
module.exports = { checkDeployment };
