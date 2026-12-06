const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawn, execFileSync } = require('node:child_process');
const { once } = require('node:events');
const { buildPages, canonical } = require('./render-site.js');
const { createFixture } = require('./release-fixture.js');

const configured = process.argv.includes('--configured');
let chromium;
try {
  ({ chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright'));
} catch {
  console.error('Install Playwright in the QA environment or set PLAYWRIGHT_MODULE to its existing installation path.');
  process.exit(1);
}

async function startServer(fixture) {
  const script = path.join(fixture.temp, 'tools/serve.js');
  const server = spawn(process.execPath, [script], { env: { ...process.env, PORT: '0' } });
  const url = new Promise((resolve, reject) => {
    server.stdout.once('data', data => {
      const match = data.toString().match(/http:\/\/127\.0\.0\.1:\d+/);
      if (match) resolve(match[0]);
      else reject(Error(data.toString()));
    });
    server.on('error', reject);
    server.on('exit', code => reject(Error('Preview server exited: ' + code)));
    server.stderr.on('data', data => console.error(data.toString()));
  });
  return { server, url };
}

async function checkBrowser() {
  const fixture = createFixture();
  let browser;
  let server;
  try {
    if (configured) fixture.approve();
    const { temp, config } = fixture;
    execFileSync(process.execPath, [path.join(temp, 'tools/build-site.js')], { stdio: 'inherit' });
    const running = await startServer(fixture);
    server = running.server;
    const base = await running.url;
    const routes = buildPages(config).flatMap(entry => ['de', 'en'].map(lang => canonical(entry, lang)));
    await Promise.all(routes.map(async route => {
      const response = await fetch(base + route);
      assert.equal(response.status, 200, route);
      assert.match(response.headers.get('x-robots-tag'), /noindex/);
      assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/);
      await response.text();
    }));
    for (const privatePath of ['/.git/config', '/tools/build-site.js', '/site.config.json', '/SECURITY_REPORT.md']) {
      const response = await fetch(base + privatePath);
      assert.equal(response.status, 404);
      await response.text();
    }
    const legacy = await fetch(base + '/impressum.html', { redirect: 'manual' });
    assert.equal(legacy.status, 301);
    assert.equal(legacy.headers.get('location'), '/impressum/');
    const screenshot = await fetch(base + '/assets/visuals/feature-tree-light.png', { method: 'HEAD' });
    assert.equal(screenshot.headers.get('content-type'), 'image/png');

    browser = await chromium.launch({ channel: 'chrome', headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto(base + '/');
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').getAttribute('class'), 'skip-link');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'main-content');
    assert.ok(await page.locator('.product-image img').evaluate(image => image.complete && image.naturalWidth === 1440));
    await page.locator('.feature-detail summary').click();
    assert.ok(await page.locator('.feature-detail').evaluate(details => details.open));
    assert.ok(await page.locator('.feature-detail img').evaluate(async image => {
      await image.decode();
      return image.naturalWidth === 1280;
    }));
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 860 });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'Overflow at ' + width);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    const menuButton = page.getByRole('button', { name: 'Menü' });
    await menuButton.focus();
    await page.keyboard.press('Enter');
    assert.equal(await menuButton.getAttribute('aria-expanded'), 'true');
    await page.keyboard.press('Escape');
    assert.equal(await menuButton.getAttribute('aria-expanded'), 'false');
    assert.equal(await page.locator(':focus').textContent(), 'Menü');
    await page.getByRole('link', { name: 'English' }).click();
    assert.equal(new URL(page.url()).pathname, '/en/');
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');

    const calc = buildPages(config).find(entry => entry.id === 'machine-hour-rate');
    for (const lang of ['de', 'en']) {
      await page.goto(base + canonical(calc, lang));
      await page.locator('#machine-rate-form button').click();
      assert.match(await page.locator('#machine-rate-result').textContent(), lang === 'de' ? /92,00/ : /92\.00/);
      await page.locator('#machine-rate-hours').fill('0');
      assert.ok(await page.locator('#machine-rate-hours').evaluate(field => !field.validity.valid));
      assert.equal(await page.locator('#machine-rate-result').textContent(), '');
    }

    const noScripts = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    await noScripts.goto(base + '/');
    assert.ok(await noScripts.locator('#main-nav').isVisible());
    await noScripts.locator('a[href="#prozess"]').click();
    assert.equal(new URL(noScripts.url()).hash, '#prozess');
    await noScripts.close();

    if (configured) {
      // Capture the prepared URL in the fixture. The browser never invokes an external mail handler.
      await page.route('**/js/main.js', async route => {
        const response = await route.fetch();
        const script = (await response.text()).replace('window.location.href = target;', 'window.qaDraft = target;');
        await route.fulfill({ response, body: script });
      });
      await page.goto(base + '/kontakt/');
      const form = page.locator('#project-request');
      assert.ok(await form.evaluate(element => !element.checkValidity()));
      await form.locator('[name=company]').fill('QA & Co');
      await form.locator('[name=name]').fill('QA User');
      await form.locator('[name=email]').fill('invalid');
      assert.ok(await form.locator('[name=email]').evaluate(element => !element.validity.valid));
      await form.locator('[name=email]').fill('review@qa-fixture.net');
      await form.locator('[name=message]').fill('STEP & Kalkulation');
      await form.getByRole('button').click();
      const draft = new URL(await page.evaluate(() => window.qaDraft));
      assert.equal(draft.href.split('?')[0], 'mailto:contact@qa-fixture.net');
      assert.equal(draft.searchParams.get('subject'), 'Anfrage zu step2calc');
      assert.match(draft.searchParams.get('body'), /QA & Co[\s\S]+STEP & Kalkulation/);
      await page.goto(base + '/en/legal-notice/');
      assert.match(await page.locator('.legal-text').textContent(), /English legal test data/);
    } else {
      await page.goto(base + '/kontakt/');
      assert.equal(await page.locator('a[href^="mailto:"]').count(), 0);
    }
    assert.deepEqual(errors, []);
    console.log(`Chrome ${browser.version()}: ${routes.length} routes and browser checks passed (${configured ? 'configured fixture' : 'preview'}).`);
  } finally {
    if (browser) await browser.close();
    if (server && server.exitCode === null) {
      server.kill();
      await once(server, 'exit');
    }
    fixture.dispose();
  }
}

checkBrowser().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
