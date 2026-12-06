const assert = require("node:assert/strict");
const { allRedirects } = require("./routes");
const { siteUrl } = require("../site.config.json");

function stagingOrigin(value) {
  const url = new URL(value);
  const productionHost = new URL(siteUrl).hostname.replace(/^www\./, "");
  const targetHost = url.hostname.replace(/\.$/, "").replace(/^www\./, "");
  assert(url.protocol === "https:" && url.pathname === "/" && !url.search && !url.hash && !url.username && !url.password,
    "Pass only the HTTPS origin of staging, without credentials.");
  assert.notEqual(targetHost, productionHost, "Use a separate staging host.");
  return url.origin;
}

async function checkStaging(value, user, password) {
  const origin = stagingOrigin(value);
  assert(user && password && !user.includes(":"), "Set STAGING_QA_USER and STAGING_QA_PASSWORD for the test account.");
  const authorization = "Basic " + Buffer.from(user + ":" + password).toString("base64");
  async function check(route, status, { authenticated = true, method = "GET", readBody = false } = {}) {
    const response = await fetch(origin + route, {
      method,
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
      headers: authenticated ? { Authorization: authorization } : {}
    });
    assert.equal(response.status, status, route);
    assert.match(response.headers.get("x-robots-tag") || "", /\bnoindex\b/i, route + " is missing noindex");
    assert.match(response.headers.get("cache-control") || "", /\bno-store\b/i, route + " is missing no-store");
    assert(response.headers.get("content-security-policy"), route + " is missing CSP");
    if (!authenticated) assert.match(response.headers.get("www-authenticate") || "", /^Basic\b/i, route);
    if (!readBody) await response.body?.cancel();
    return response;
  }

  for (const route of ["/", "/en/", "/css/style.css", "/robots.txt", "/sitemap.xml", "/wissen/cnc-kosten/", "/api/anfragen", ...Object.keys(allRedirects)]) {
    await check(route, 401, { authenticated: false });
  }

  const crawlerRules = await (await check("/robots.txt", 200, { readBody: true })).text();
  assert.match(crawlerRules, /^User-agent: \*\r?\nDisallow: \/\r?\n?$/);
  const sitemap = await (await check("/sitemap.xml", 200, { readBody: true })).text();
  const indexed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/gs)].map(([, location]) => new URL(location));
  assert(indexed.some(url => url.pathname === "/") && indexed.some(url => url.pathname === "/en/"), "Missing DE/EN homepage in sitemap.");
  for (const indexedUrl of indexed) {
    assert.equal(indexedUrl.origin, siteUrl, "Staging sitemap must preserve production canonicals.");
    await check(indexedUrl.pathname, 200);
  }

  for (const [from, to] of Object.entries(allRedirects)) {
    const response = await check(from + "?staging=qa", 301);
    const target = new URL(response.headers.get("location"), origin);
    assert.equal(target.href, origin + to + "?staging=qa", from);
  }

  for (const route of ["/kontakt.html", "/en/kontakt.html"]) {
    const html = await (await check(route, 200, { readBody: true })).text();
    assert.match(html, /<form\b[^>]*\bid="quote-form"[^>]*\bdata-enabled="false"/, route);
  }
  for (const route of ["/nginx/site.conf", "/site.config.json", "/services/inquiry/server.js", "/staging.htpasswd", "/not-found", "/en/not-found", "/api", "/api/anfragen"]) {
    await check(route, 404);
  }
  await check("/api/anfragen", 404, { method: "POST" });
  console.log(`Staging checks passed: TLS, access protection, ${indexed.length} sitemap URLs, ${Object.keys(allRedirects).length} redirects, noindex and blocked intake.`);
}

if (require.main === module) {
  checkStaging(process.argv[2], process.env.STAGING_QA_USER, process.env.STAGING_QA_PASSWORD).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { stagingOrigin };
