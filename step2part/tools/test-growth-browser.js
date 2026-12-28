const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { writeFileSync } = require("node:fs");
const path = require("node:path");
const { setTimeout: delay } = require("node:timers/promises");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const axeSource = require.resolve(process.env.AXE_CORE_MODULE || "axe-core");

const port = process.env.QA_PORT || "4186";
const base = process.env.QA_BASE_URL || `http://127.0.0.1:${port}`;
const { siteUrl } = require("../site.config.json");
const terms = require("../../scripts/terms.cjs");
const evidence = { browser: "", viewports: [], machineParks: [], staticRoutes: 0, accessibility: [], errors: [] };

async function waitForServer(server) {
  for (let attempt = 0; attempt < 30; attempt++) {
    assert(server.exitCode === null, `Preview server exited (${server.exitCode})`);
    const response = await fetch(base).catch(() => null);
    if (response?.ok) return;
    await delay(100);
  }
  throw new Error(`Preview server did not start at ${base}`);
}

function watchPage(page) {
  page.on("pageerror", error => evidence.errors.push(`${page.url()}: ${error.message}`));
  page.on("response", response => {
    if (response.url().startsWith(base + "/") && response.status() >= 400) {
      evidence.errors.push(`${response.status()} ${response.url()}`);
    }
  });
}

async function checkNavigation(browser, prefix, width) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
  try {
    await context.addInitScript(() => {
      window.pageVitals = { lcpMs: null, cls: 0 };
      new PerformanceObserver(list => {
        window.pageVitals.lcpMs = list.getEntries().at(-1)?.startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.pageVitals.cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    watchPage(page);
    const response = await page.goto(base + prefix, { waitUntil: "load" });
    assert.equal(response.status(), 200);
    const lang = prefix === "/" ? "de" : "en";
    assert.equal(await page.locator("html").getAttribute("lang"), lang);
    assert.equal(await page.locator("main h1").count(), 1);
    await page.locator("main h1").waitFor();
    await page.locator("header.site-header .logo").first().waitFor();
    const stats = await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const scripts = performance.getEntriesByType("resource").filter(resource => resource.initiatorType === "script");
      return {
        scrollWidth: document.documentElement.scrollWidth,
        scriptBytes: scripts.reduce((total, resource) => total + resource.decodedBodySize, 0),
        lcpMs: window.pageVitals.lcpMs,
        cls: window.pageVitals.cls
      };
    });
    assert(stats.scrollWidth <= width, `${prefix} horizontal overflow at ${width}px`);
    assert(stats.scriptBytes > 0 && stats.scriptBytes <= 150_000, `${prefix} script budget exceeded at ${width}px`);
    assert(stats.cls <= 0.1, `${prefix} local layout shifted by ${stats.cls} at ${width}px`);

    const nav = page.locator("#main-nav");
    const toggle = page.locator(".nav-toggle");
    if (await toggle.isVisible()) {
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      await toggle.click();
      assert.equal(await toggle.getAttribute("aria-expanded"), "true");
      await nav.locator("a:visible").first().waitFor();
      await page.keyboard.press("Escape");
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      assert(await toggle.evaluate(node => document.activeElement === node), "Escape returns focus to the menu toggle");
      await toggle.click();
      const services = nav.locator('[data-group="zerspanung"]');
      await services.locator(".nav-link").click();
      const submenuLink = services.locator(".mega a").first();
      await submenuLink.waitFor({ state: "visible" });
      assert(await submenuLink.evaluate(element => {
        const bounds = element.getBoundingClientRect();
        return bounds.left >= 0 && bounds.right <= innerWidth;
      }), `Service menu is clipped at ${width}px`);
      await services.locator(".nav-link").click();
    }
    assert(await nav.locator(".header-actions").evaluate(element => {
      const bounds = element.getBoundingClientRect();
      const language = element.querySelector(".lang-switch");
      return bounds.left >= 0 && bounds.right <= innerWidth && language.scrollWidth <= language.clientWidth;
    }), `Header actions are clipped at ${width}px`);
    const languageLink = nav.locator(`.lang-switch a[hreflang="${lang === "de" ? "en" : "de"}"]`);
    await languageLink.click();
    await page.waitForURL(url => url.pathname.replace(/index\.html$/, "") === (lang === "de" ? "/en/" : "/"));
    evidence.viewports.push({ lang, width, ...stats });
  } finally {
    await context.close();
  }
}

async function checkFilters(page, prefix) {
  assert.equal((await page.goto(base + prefix + "maschinenpark/")).status(), 200);
  const inventory = page.locator("[data-machine-inventory]");
  const cards = inventory.locator("[data-machine-card]");
  const visible = inventory.locator("[data-machine-card]:visible");
  const total = await cards.count();
  assert(total > 0, "Machine cards are present");
  assert.equal(await visible.count(), total);
  await inventory.locator('[data-filter="robotics"]').click();
  const robotics = await inventory.locator('[data-machine-card][data-category="robotics"]').count();
  assert(robotics > 0 && robotics < total);
  assert.equal(await visible.count(), robotics);
  assert.equal(await inventory.locator('[data-filter="robotics"]').getAttribute("aria-pressed"), "true");
  const reset = inventory.locator("[data-filter-reset]");
  await reset.click();
  const process = inventory.locator("[data-process-filter]");
  const processValue = await process.locator('option[value]:not([value=""])').first().getAttribute("value");
  await process.selectOption(processValue);
  const processResults = await visible.evaluateAll(nodes => nodes.map(node => node.dataset.processes.split(" ")));
  assert(processResults.length > 0 && processResults.every(processes => processes.includes(processValue)));
  await reset.click();
  const axes = inventory.locator("[data-axis-filter]");
  assert.equal(await axes.count() > 0, await inventory.locator("[data-machine-card][data-axes]").count() > 0);
  const size = inventory.locator("[data-size-filter]");
  assert.equal(await size.count() > 0, await inventory.locator("[data-machine-card][data-size-x]").count() > 0);
  if (await axes.count()) {
    const axisValue = await axes.locator('option[value]:not([value=""])').first().getAttribute("value");
    await axes.selectOption(axisValue);
    const axisResults = await visible.evaluateAll(nodes => nodes.map(node => node.dataset.axes));
    assert(axisResults.length > 0 && axisResults.every(value => value === axisValue));
  }
  await reset.click();
  if (await size.count()) {
    await size.first().fill("999999");
    assert.equal(await visible.count(), 0);
    await inventory.locator("[data-filter-empty]").waitFor();
    assert.equal((await inventory.locator("[data-visible-count]").textContent()).trim(), "0");
  }
  await reset.click();
  assert.equal(await visible.count(), total);
  evidence.machineParks.push({
    route: prefix + "maschinenpark/", total, robotics, processes: processResults.length,
    axisFilterShown: await axes.count() > 0, sizeFilterShown: await size.count() > 0
  });
}

async function checkTechnicalFilters(page) {
  await page.goto("about:blank");
  await page.setContent(`<section data-machine-inventory>
    <select data-axis-filter><option value="">All</option><option value="5">5</option></select>
    <input type="number" min="0" data-size-filter="x">
    <button data-filter-reset>Reset</button><span data-visible-count></span><p data-filter-empty>No matches</p>
    <section data-machine-group="manufacturing">
      <article data-machine-card data-category="manufacturing" data-axes="5" data-size-x="100">Fixture A</article>
      <article data-machine-card data-category="manufacturing" data-axes="3" data-size-x="300">Fixture B</article>
    </section>
  </section>`);
  await page.addScriptTag({ path: path.join(__dirname, "../js/machine-park.js") });
  const cards = page.locator("[data-machine-card]:visible");
  assert.deepEqual(await cards.allTextContents(), ["Fixture A", "Fixture B"]);
  await page.locator("[data-axis-filter]").selectOption("5");
  assert.deepEqual(await cards.allTextContents(), ["Fixture A"]);
  await page.locator("[data-size-filter]").fill("200");
  assert.equal(await cards.count(), 0);
  await page.locator("[data-filter-empty]").waitFor();
  assert.equal((await page.locator("[data-visible-count]").textContent()).trim(), "0");
  await page.locator("[data-axis-filter]").selectOption("");
  assert.deepEqual(await cards.allTextContents(), ["Fixture B"]);
  await page.locator("[data-filter-reset]").click();
  assert.deepEqual(await cards.allTextContents(), ["Fixture A", "Fixture B"]);
  evidence.technicalFilterFixture = true;
}

async function checkNoJavaScript(browser) {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    const sitemapResponse = await page.request.get(base + "/sitemap.xml");
    assert.equal(sitemapResponse.status(), 200);
    const crawlerRules = await (await page.request.get(base + "/robots.txt")).text();
    assert(crawlerRules.includes(`Sitemap: ${siteUrl}/sitemap.xml`));
    const urls = [...(await sitemapResponse.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
    const indexed = new Set(urls.map(url => url.href));
    assert(urls.length > 0 && indexed.size === urls.length);
    for (const url of urls) {
      assert.equal(url.origin, siteUrl);
      assert.equal((await page.goto(base + url.pathname, { waitUntil: "domcontentloaded" })).status(), 200, url.pathname);
      assert.equal(await page.locator("main h1").count(), 1, url.pathname);
      assert(await page.locator("main h1").isVisible(), url.pathname);
      assert(await page.locator("noscript nav a").first().isVisible(), url.pathname);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), url.href);
      assert((await page.title()).trim(), url.pathname);
      assert((await page.locator('meta[name="description"]').getAttribute("content")).trim(), url.pathname);
      const robots = await page.evaluate(() => document.querySelector('meta[name="robots"]')?.content);
      assert(!/\bnoindex\b/i.test(robots || ""), url.pathname);
      const alternates = await page.locator("link[hreflang]").evaluateAll(nodes => Object.fromEntries(nodes.map(node => [node.hreflang, node.href])));
      assert(Object.values(alternates).every(href => indexed.has(href)), url.pathname);
      assert.equal(alternates["x-default"], alternates.de, url.pathname);
      assert.equal(alternates[url.pathname.startsWith("/en/") ? "en" : "de"], url.href);
      const schema = JSON.parse(await page.locator('script[data-page-schema]').textContent());
      assert(schema["@graph"].some(item => item.url === url.href), url.pathname);
      if (url.pathname.endsWith("/maschinenpark/")) {
        const cards = page.locator("[data-machine-card]");
        assert(await cards.count() > 0);
        assert.equal(await cards.count(), await page.locator("[data-machine-card]:visible").count());
      }
      evidence.staticRoutes++;
    }
    for (const [prefix, lang] of [["/", "de"], ["/en/", "en"]]) {
      await page.goto(base + prefix + "maschinenpark/");
      await page.locator("footer").getByRole("link", { name: terms.label(lang), exact: true }).click();
      assert.equal(new URL(page.url()).pathname, prefix + "agb.html");
      assert.equal(await page.locator("main h1").textContent(), terms.title(lang));
      const link = page.locator('.s2t a[href*="agb.html#"]').first();
      await link.click();
      assert.equal(new URL(page.url()).pathname, prefix + "agb.html");
      assert(await page.evaluate(() => Boolean(location.hash && document.getElementById(location.hash.slice(1)))));
    }
    assert.equal((await page.request.get(base + "/__unknown_qa_page__/")).status(), 404);
  } finally {
    await context.close();
  }
}

async function accessibility(page, routes) {
  for (const route of routes) {
    await page.goto(base + route);
    await page.addScriptTag({ path: axeSource });
    const issues = await page.evaluate(async () => {
      const result = await window.axe.run({
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }
      });
      return {
        violations: result.violations.map(rule => ({ id: rule.id, nodes: rule.nodes.map(node => node.target.join(" ")) })),
        manual: result.incomplete.map(rule => rule.id)
      };
    });
    evidence.accessibility.push({ route, ...issues });
  }
}

async function main() {
  const server = process.env.QA_BASE_URL ? null : spawn(process.execPath, [path.join(__dirname, "serve.js"), port], {
    stdio: ["ignore", "ignore", "inherit"]
  });
  let browser;
  try {
    if (server) await waitForServer(server);
    const chrome = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" };
    browser = await chromium.launch(chrome);
    evidence.browser = browser.version();
    for (const width of [320, 375, 390, 430, 768, 1024, 1200, 1366, 1440, 1920]) {
      for (const prefix of ["/", "/en/"]) await checkNavigation(browser, prefix, width);
    }
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    page.setDefaultTimeout(5000);
    watchPage(page);
    for (const prefix of ["/", "/en/"]) await checkFilters(page, prefix);
    for (const width of [320, 375, 390, 768, 1024, 1366, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      for (const prefix of ["/", "/en/"]) {
        for (const path of ["maschinenpark/", "cnc-fraesen.html", "kalkulation.html", "zerspanung.html", "kontakt.html"]) {
          await page.goto(base + prefix + path);
          const stats = await page.evaluate(async () => {
            await document.fonts.ready;
            const photos = Array.from(document.querySelectorAll("main picture img"));
            await Promise.all(photos.map(img => { img.loading = "eager"; return img.decode(); }));
            return { width: document.documentElement.scrollWidth, photos: photos.length };
          });
          assert(stats.width <= width, `${prefix}${path} overflow at ${width}px`);
          if (path === "maschinenpark/") assert(stats.photos > 0);
        }
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await checkTechnicalFilters(page);
    await checkNoJavaScript(browser);
    await accessibility(page, ["/", "/en/", "/cnc-fraesen.html", "/en/cnc-fraesen.html", "/kalkulation.html", "/en/kalkulation.html", "/zerspanung.html", "/en/zerspanung.html", "/maschinenpark/", "/en/maschinenpark/", "/anfrage/", "/en/anfrage/", "/agb.html", "/en/agb.html"]);
    assert.deepEqual(evidence.errors, []);
    assert.deepEqual(evidence.accessibility.flatMap(result => result.violations), [], "axe-core reported accessibility violations");
  } finally {
    if (browser) await browser.close();
    if (server) server.kill();
    if (process.env.QA_REPORT_PATH) {
      writeFileSync(process.env.QA_REPORT_PATH, JSON.stringify(evidence, null, 2) + "\n");
    }
    console.log(JSON.stringify(evidence));
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
