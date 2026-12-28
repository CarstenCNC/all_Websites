const assert = require("assert");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { spawnSync } = require("child_process");
const { pageFiles } = require("./finalize-pages");
const { allRedirects, nginxRedirects } = require("./routes");
const root = path.resolve(__dirname, "..");
const config = require("../site.config.json");
const terms = require("../../scripts/terms.cjs");
let count = 0;
const titles = new Set();
const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
const indexed = new Set(Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), match => match[1]));
const expectedIndexed = new Set();
for (const relative of pageFiles()) {
  const html = fs.readFileSync(path.join(root, relative), "utf8");
  const route = "/" + relative.replace(/index\.html$/, "");
  const url = config.siteUrl + route;
  assert(html.includes(`<link rel="canonical" href="${url}">`), relative + " canonical");
  assert.strictEqual((html.match(/rel="canonical"/g) || []).length, 1, relative);
  assert.strictEqual((html.match(/<h1(?:\s[^>]*)?>/g) || []).length, 1, relative + " H1");
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  assert(title, relative + " title");
  const key = (relative.startsWith("en/") ? "en:" : "de:") + title;
  assert(!titles.has(key), "Duplicate title: " + title);
  titles.add(key);
  assert(html.match(/<meta name="description" content="[^"]+"/), relative + " description");
  const fallback = html.match(/<noscript data-navigation>([\s\S]*?)<\/noscript>/)?.[1];
  assert(fallback, relative + " no-script navigation");
  assert(fallback.includes('href="impressum.html"'), relative + " no-script legal notice link");
  assert(fallback.includes('href="datenschutz.html"'), relative + " no-script privacy link");
  const lang = relative.startsWith("en/") ? "en" : "de";
  const termsLink = `href="agb.html">${terms.label(lang)}</a>`;
  assert(fallback.includes(termsLink), relative + " no-script terms link");
  assert(html.split('<footer id="site-footer">')[1].includes(termsLink), relative + " static terms link");
  if (relative.endsWith("agb.html")) {
    assert(html.includes('name="robots" content="noindex,follow"') && !indexed.has(url));
    assert(html.includes(terms.title(lang)) && html.includes('class="s2t"'));
    assert(html.includes('legal/terms/' + terms.files.find(file => file.endsWith("-" + lang + ".pdf"))));
    const anchors = [...html.matchAll(/href="agb\.html#([^"]+)"/g)];
    assert(anchors.length > 0, "Terms need a table of contents");
    for (const [, id] of anchors) assert(html.includes('id="' + id + '"'), relative + "#" + id);
    const preview = require("./prepare-all-inkl-preview").publicHtml(html);
    assert(preview.includes(termsLink) && preview.includes('noindex, nofollow, noarchive'));
  }
  assert(html.includes(`<meta property="og:url" content="${url}">`), relative + " social URL");
  const schemas = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const graph = schemas.find(schema => schema["@graph"])?.["@graph"];
  assert(graph.some(item => item["@id"] === url + "#webpage"), relative + " page schema");
  const company = graph.find(item => item["@id"] === config.siteUrl + "/#organization");
  assert.equal(company.email, config.contactEmail, relative + " organization schema");
  if (config.addressVerifiedOn) {
    assert.deepStrictEqual(company.address, {
      "@type": "PostalAddress", streetAddress: config.street, postalCode: config.postalCode,
      addressLocality: config.city, addressCountry: "DE"
    }, relative + " confirmed address schema");
    assert(html.includes(`<address class="company-address" data-company-address>${config.companyName}<br>${config.street}<br>${config.postalCode} ${config.city}`), relative + " no-script footer address");
  }
  if (!config.contactPhone) assert.equal(company.telephone, undefined, relative + " unconfirmed phone");
  if (config.phoneVerifiedOn && config.contactPhone) assert.equal(company.telephone, config.contactPhone, relative + " confirmed phone");
  const deRoute = route.replace(/^\/en\//, "/");
  for (const [lang, prefix] of [["de", ""], ["en", "/en"], ["x-default", ""]]) {
    assert(html.includes(`hreflang="${lang}" href="${config.siteUrl}${prefix}${deRoute}"`), relative + " " + lang + " alternate");
  }
  if (!/<meta name="robots" content="[^"]*noindex/.test(html)) expectedIndexed.add(url);
  count++;
}
assert.deepStrictEqual(indexed, expectedIndexed, "Sitemap must contain precisely the indexable canonical URLs");
const crawlerRules = fs.readFileSync(path.join(root, "robots.txt"), "utf8").replace(/\r\n/g, "\n");
assert(crawlerRules.includes("User-agent: OAI-SearchBot\nAllow: /"));
assert(crawlerRules.includes("User-agent: GPTBot\nDisallow: /"));
assert(crawlerRules.includes(`Sitemap: ${config.siteUrl}/sitemap.xml`));
assert(fs.readFileSync(path.join(root, "deployment/nginx-site.conf"), "utf8").includes(nginxRedirects()));
for (const [from, to] of Object.entries(allRedirects)) {
  assert(!allRedirects[to], "Redirect chain from " + from);
  const target = to.endsWith("/") ? to + "index.html" : to;
  assert(fs.existsSync(path.join(root, target)), "Missing redirect target " + target);
}
const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "step2part-release-test-"));
fs.mkdirSync(path.join(fixture, "tools"));
fs.writeFileSync(path.join(fixture, "tools/release.js"), fs.readFileSync(path.join(root, "tools/release.js")));
for (const file of ["index.html", "en/index.html", "maschinenpark/index.html", "en/maschinenpark/index.html", "impressum.html", "datenschutz.html", "agb.html", "en/impressum.html", "en/datenschutz.html", "en/agb.html"]) {
  fs.mkdirSync(path.dirname(path.join(fixture, file)), { recursive: true });
  fs.writeFileSync(path.join(fixture, file), "<html lang='en'><h1>Approved fixture</h1></html>");
}
function check(changes) {
  fs.writeFileSync(path.join(fixture, "site.config.json"), JSON.stringify({ ...config, ...changes }));
  return spawnSync(process.execPath, [path.join(fixture, "tools/release.js")], { encoding: "utf8" });
}
assert.notStrictEqual(check({ legalApproved: false }).status, 0);
const approved = { contactPhone: "+49 111 222222", companyDataApproved: true, legalApproved: true, privacyApproved: true, hostingApproved: true };
assert.strictEqual(check(approved).status, 0, "Complete approved fixture should pass");
assert.notStrictEqual(check({ ...approved, companyDataApproved: false }).status, 0, "Conflicting company data blocks production");
assert.notStrictEqual(check({ ...approved, siteUrl: "https://example[domain]" }).status, 0);
assert.notStrictEqual(check({ ...approved, contactEmail: "" }).status, 0);
assert.notStrictEqual(check({ ...approved, contactPhone: null }).status, 0, "Primary phone is unconfirmed");
assert.notStrictEqual(check({ ...approved, addressVerifiedOn: null }).status, 0, "Address confirmation missing");
// A flat stub shadows the machine inventory directory on Netlify's CDN.
const input = fs.mkdtempSync(path.join(fixture, "netlify-input-"));
const previewHtml = '<meta name="robots" content="noindex, nofollow, noarchive">';
for (const locale of ["", "en/"]) {
  fs.mkdirSync(path.join(input, locale, "maschinenpark"), { recursive: true });
  fs.writeFileSync(path.join(input, locale, "maschinenpark.html"), previewHtml);
  fs.writeFileSync(path.join(input, locale, "maschinenpark/index.html"), previewHtml + "<h1>Inventory</h1>");
}
fs.mkdirSync(path.join(input, "js"));
fs.copyFileSync(path.join(root, "js/layout.js"), path.join(input, "js/layout.js"));
const previewPackage = path.join(fixture, "netlify-preview");
assert(require("./prepare-all-inkl-preview").publicLayout(fs.readFileSync(path.join(input, "js/layout.js"), "utf8"))
  .includes('pageHref("agb.html")'));
require("./prepare-netlify-preview").prepare(input, previewPackage);
const previewRobots = fs.readFileSync(path.join(previewPackage, "robots.txt"), "utf8");
assert(previewRobots.includes("User-agent: *\nAllow: /"));
assert(previewRobots.includes("User-agent: GPTBot\nDisallow: /"));
assert(!previewRobots.includes("Sitemap:"));
const productionPackage = require("./prepare-netlify-release").prepare(input);
const expectedHostRules = ["http", "https"].map(scheme =>
  `${scheme}://step2part-web.netlify.app/* https://www.step2part.de/:splat 301!`);
for (const output of [previewPackage, productionPackage]) {
  const redirects = fs.readFileSync(path.join(output, "_redirects"), "utf8").split("\n");
  if (output === productionPackage) {
    assert.deepStrictEqual(redirects.slice(0, 2), expectedHostRules);
    assert(fs.readFileSync(path.join(output, "_headers"), "utf8").includes("/legal/terms/*\n  X-Robots-Tag: noindex"));
  } else {
    assert(!redirects.some(rule => rule.includes("step2part-web.netlify.app")));
  }
  for (const locale of ["", "en/"]) {
    assert(!fs.existsSync(path.join(output, locale, "maschinenpark.html")));
    assert(fs.existsSync(path.join(output, locale, "maschinenpark/index.html")));
    assert(redirects.includes(`/${locale}maschinenpark.html /${locale}maschinenpark/ 301!`));
  }
}
fs.writeFileSync(path.join(fixture, "en/datenschutz.html"), '<meta name="legal-status" content="draft">');
assert.notStrictEqual(check(approved).status, 0, "Approval flags cannot bypass draft metadata");
fs.writeFileSync(path.join(fixture, "en/datenschutz.html"), "placeholder");
assert.notStrictEqual(check(approved).status, 0, "Approval flags cannot bypass placeholder detection");
console.log(`Release checks passed: ${count} DE/EN pages, ${indexed.size} sitemap URLs, ${Object.keys(allRedirects).length} redirects and release approval fixtures.`);
