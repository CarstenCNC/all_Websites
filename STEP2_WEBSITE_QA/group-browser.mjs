// Run after the Netlify production builds. Uses the Player's pinned Playwright.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { writeFile } from 'node:fs/promises';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(new URL('../WERK-AI Player/package.json', import.meta.url));
const { chromium } = require('playwright');
const { companies } = require('../STEP2_GROUP_REGISTRY.json');
const { sites } = require('../scripts/site-inputs.json');
const widths = [320, 375, 390, 430, 768, 1024, 1366, 1440, 1920];
const captures = process.env.PAGE_SCREENSHOTS;
const axe = process.env.AXE_PATH && readFileSync(process.env.AXE_PATH, 'utf8');
const selected = process.argv.slice(2);
const chrome = process.env.PLAYWRIGHT_CHANNEL ||
  (existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'chrome' : undefined);

function packageRoot(id) {
  const directory = sites[id === 'step2industries' ? 'step2industrie' : id];
  if (id === 'step2part') return join(root, directory, 'release/netlify');
  if (id === 'werk-ai-player') return join(root, directory, 'dist/werk-ai-player/browser');
  return join(root, directory, 'dist');
}

function securityHeaders(directory, project) {
  const text = readFileSync(join(directory, '_headers'), 'utf8').split(/\r?\n(?=\/[^*])/)[0];
  const headers = Object.fromEntries([...text.matchAll(/^ +([A-Za-z-]+): (.+)$/gm)].map(([, key, value]) => [key, value]));
  const toml = readFileSync(join(project, 'netlify.toml'), 'utf8');
  const policy = toml.match(/^ *Content-Security-Policy = "(.+)"$/m);
  if (policy) headers['Content-Security-Policy'] = policy[1];
  return headers;
}

// Intercept before navigation. Never reach the network or submit an inquiry.
async function localPackage(context, company) {
  const directory = packageRoot(company.id);
  const project = join(root, sites[company.id === 'step2industries' ? 'step2industrie' : company.id]);
  const headers = securityHeaders(directory, project);
  const errors = [];
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    const file = resolve(directory, '.' + decodeURIComponent(url.pathname), url.pathname.endsWith('/') ? 'index.html' : '');
    if (url.origin !== new URL(company.website).origin || route.request().method() !== 'GET' ||
        !file.startsWith(directory + sep) || !existsSync(file)) {
      errors.push(url.href);
      return route.abort();
    }
    return route.fulfill({ path: file, headers });
  });
  context.on('page', page => {
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  });
  return errors;
}

async function checkPage(page, company, lang, width, js) {
  const urlKey = lang === 'de' ? 'website' : 'websiteEn';
  const peers = companies.filter(item => item.id !== company.id && item.publicationStatus === 'public-website');
  const expected = peers.map(item => item[urlKey]).sort();
  const links = selector => page.locator(selector).evaluateAll(items => items.map(item => item.href).sort());
  await page.setViewportSize({ width, height: width <= 430 ? 800 : 966 });
  await page.goto(company[urlKey]);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('html').getAttribute('lang'), lang);
  assert.equal(await page.locator('h1').count(), 1);
  if (js && [390, 1366].includes(width)) {
    if (captures) await page.screenshot({
      path: join(captures, `${company.id}-${lang}-${width}.jpg`),
      quality: 87, fullPage: true, animations: 'disabled'
    });
    if (axe) {
      await page.evaluate(axe);
      const issues = await page.evaluate(async () => {
        const { violations } = await window.axe.run({
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
        });
        return violations.map(v => ({ rule: v.id, impact: v.impact, targets: v.nodes.map(n => n.target) }));
      });
      result.axe.push({ id: company.id, lang, width, issues });
    }
  }
  const summary = page.locator('header .s2g-switch summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  assert.ok(await summary.evaluate(el => el.parentElement.open && getComputedStyle(el).outlineStyle !== 'none'));
  const panel = await page.locator('.s2g-switch nav').boundingBox();
  assert.ok(panel && panel.x >= -1 && panel.x + panel.width <= width + 1, JSON.stringify(panel));
  assert.deepEqual(await links('.s2g-switch a'), expected);
  assert.equal(await page.locator('.s2g-switch [aria-current] .s2g-name').innerText(), company.brand);
  await page.keyboard.press('Tab');
  assert.ok(await page.locator('.s2g-switch a').first().evaluate(el => el === document.activeElement));
  await summary.focus();
  await page.keyboard.press('Space');
  assert.ok(await summary.evaluate(el => !el.parentElement.open));
  assert.deepEqual(await links('footer .s2g-footer a'), expected);
  const holding = company.role === 'umbrella';
  const cards = holding ? '.brand-card .brand-website' : '.s2g-section .s2g-card a';
  const cardUrls = peers.filter(item => holding || item.role !== 'product').map(item => item[urlKey]).sort();
  assert.deepEqual(await links(cards), cardUrls);
  const invalid = await page.evaluate(() => {
    const failures = [];
    if (document.documentElement.scrollWidth > innerWidth + 1) failures.push('page overflow');
    for (const element of document.querySelectorAll('.s2g-card, .s2g-footer, .brand-card, .s2g-section h2, header summary')) {
      const bounds = element.getBoundingClientRect();
      if (!bounds.width) continue;
      if (bounds.left < -1 || bounds.right > innerWidth + 1 || element.scrollWidth > element.clientWidth + 1) {
        failures.push(element.className + ': ' + element.innerText.slice(0, 40));
      }
    }
    return failures;
  });
  assert.deepEqual(invalid, []);
  const menu = page.locator('header .mobile-nav > summary:visible, header .menu-toggle:visible, header .nav-toggle:visible').first();
  if (await menu.isVisible()) {
    await menu.focus();
    await page.keyboard.press('Enter');
    await page.locator('header nav:not(.s2g-switch nav) a:visible').first().waitFor({ state: 'visible' });
  }
  if (company.role === 'product') {
    assert.ok(await page.locator('header nav:not(.s2g-switch nav) a:visible').count(), 'product navigation hidden');
  }
  if (process.env.GROUP_SCREENSHOTS && js && lang === 'de' && [390, 1440].includes(width)) {
    const section = page.locator(holding ? '.portfolio' : '.s2g-section').first();
    await section.screenshot({ path: join(tmpdir(), `network-${company.id}-${width}.png`) });
  }
}

const browser = await chromium.launch({ channel: chrome });
const result = { checkedAt: new Date().toISOString(), axe: [], browser: browser.version(), widths, languages: ['de', 'en'], js: [true, false], reducedMotion: true, cases: {} };
try {
  for (const company of companies) {
    if (selected.length && !selected.includes(company.id)) continue;
    result.cases[company.id] = 0;
    for (const js of result.js) {
      const context = await browser.newContext({ javaScriptEnabled: js, reducedMotion: 'reduce', serviceWorkers: 'block' });
      const errors = await localPackage(context, company);
      const page = await context.newPage();
      page.setDefaultTimeout(5000);
      for (const lang of result.languages) {
        for (const width of widths) {
          try {
            await checkPage(page, company, lang, width, js);
            assert.deepEqual(errors, []);
            result.cases[company.id]++;
          } catch (error) {
            console.error({ id: company.id, js, lang, width, errors });
            throw error;
          }
        }
      }
      await context.close();
    }
    console.log(company.id, result.cases[company.id], 'PASS');
  }
  if (!selected.length) await writeFile(process.env.BROWSER_REPORT || new URL('group-browser.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
  if (result.axe.some(row => row.issues.length)) {
    console.error('WCAG violations', result.axe.filter(row => row.issues.length));
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
