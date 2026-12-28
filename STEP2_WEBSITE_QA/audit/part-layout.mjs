// Run from a built checkout. Delay the font response beyond the initial paint.
import { createRequire } from 'node:module';
import { existsSync, writeFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
const { chromium } = createRequire(resolve('WERK-AI Player/package.json'))('playwright');
const output = process.argv[2];
const origin = 'https://www.step2part.de';
const root = resolve('step2part/release/netlify');
const channel = existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe') ? 'chrome' : undefined;
const browser = await chromium.launch({ channel });
const report = [];
try {
  for (const prefix of ['/', '/en/']) {
    const lang = prefix === '/' ? 'de' : 'en';
    const page = await browser.newPage({ reducedMotion: 'reduce', serviceWorkers: 'block' });
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      const file = resolve(root, '.' + decodeURIComponent(url.pathname), url.pathname.endsWith('/') ? 'index.html' : '');
      if (route.request().method() !== 'GET' || url.origin !== origin || !file.startsWith(root + sep) || !existsSync(file))
        return route.abort();
      if (file.endsWith('.woff2')) await wait(800);
      return route.fulfill({ path: file });
    });
    await page.addInitScript(() => {
      window.shiftSum = 0;
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.shiftSum += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    for (const path of ['', 'maschinenpark/', 'kontakt.html']) {
      for (const width of path ? [390, 1366] : [375, 390, 412, 1366]) {
        await page.setViewportSize({ width, height: width < 500 ? 823 : 966 });
        await page.goto(origin + prefix + path);
        await page.evaluate(() => document.fonts.ready);
        await wait(300);
        const metrics = await page.evaluate(() => ({
          shiftSum: window.shiftSum, overflow: document.documentElement.scrollWidth - innerWidth
        }));
        report.push({ lang, path, width, ...metrics });
        if (metrics.overflow > 1 || (!path && metrics.shiftSum > 0.1)) process.exitCode = 1;
        if (path === 'maschinenpark/') {
          await page.evaluate(async () => {
            await Promise.all([...document.images].map(img => {
              img.loading = 'eager';
              return img.decode();
            }));
          });
          await page.screenshot({ path: resolve(output, 'machines-' + lang + '-' + width + '.jpg'),
            fullPage: true, quality: 87, animations: 'disabled' });
        }
      }
    }
    await page.close();
  }
  writeFileSync(resolve(output, 'delayed-font.json'), JSON.stringify(report, null, 2) + '\n');
} finally {
  await browser.close();
}
