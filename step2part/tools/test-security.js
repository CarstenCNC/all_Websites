const fs = require("fs"), path = require("path"), http = require("http"), assert = require("assert");
const { spawnSync } = require("child_process");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const root = path.resolve(__dirname, "..");
const result = spawnSync(process.execPath, [path.join(__dirname, "release.js"), "--preview", "--package"], { encoding: "utf8" });
assert.strictEqual(result.status, 0, result.stderr);
const packageRoot = result.stdout.trim().split("Complete DE/EN static package: ")[1];
assert(packageRoot && fs.existsSync(path.join(packageRoot, "en/index.html")));
const nginx = fs.readFileSync(path.join(root, "deployment/nginx-site.conf"), "utf8");
const headers = Object.fromEntries([...nginx.matchAll(/add_header ([\w-]+) "([^"]+)" always;/g)].map(match => [match[1], match[2]]));
const mime = {
  ".html":"text/html", ".js":"text/javascript", ".css":"text/css", ".woff2":"font/woff2",
  ".png":"image/png", ".webp":"image/webp", ".avif":"image/avif", ".svg":"image/svg+xml",
  ".ico":"image/x-icon", ".xml":"text/xml", ".txt":"text/plain"
};
const server = http.createServer((req, res) => {
  let file = path.resolve(packageRoot, "." + new URL(req.url, "http://localhost").pathname);
  if (!file.startsWith(packageRoot + path.sep) && file !== packageRoot) return res.writeHead(403).end();
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) return res.writeHead(404, headers).end();
  res.writeHead(200, { ...headers, "Content-Type":mime[path.extname(file)] || "application/octet-stream" });
  res.end(fs.readFileSync(file));
});
(async () => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  const chrome = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" };
  const browser = await chromium.launch(chrome);
  const page = await browser.newPage();
  const errors = [], failures = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
  page.on("response", response => { if (response.status() >= 400) failures.push({url:response.url(), status:response.status()}); });
  const urls = [...fs.readFileSync(path.join(root, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
  for (const route of urls) {
    const response = await page.goto(base + route);
    assert.strictEqual(response.status(), 200, route);
    assert((await page.locator(".site-header .logo").count()) >= 1, route);
  }
  for (const route of ["/maschinenpark.html?qa=1#bestand", "/en/maschinenpark.html?qa=1#bestand"]) {
    await page.goto(base + route);
    await page.waitForURL(url => url.pathname.endsWith("/maschinenpark/"));
    assert(page.url().endsWith("?qa=1#bestand"));
  }
  const nojs = await browser.newPage({ javaScriptEnabled: false });
  const noScriptLinks = [];
  for (const route of ["/maschinenpark/", "/en/maschinenpark/"]) {
    await nojs.goto(base + route);
    const links = await nojs.locator("noscript nav a").evaluateAll(els => els.map(el => ({label:el.textContent,url:el.href})));
    for (const link of links) assert.strictEqual((await nojs.request.get(link.url)).status(), 200, link.url);
    noScriptLinks.push({route,links});
  }
  assert.deepStrictEqual(errors, []);
  assert.deepStrictEqual(failures, []);
  const evidence = { testedAt:new Date().toISOString(), packageRoot, routes:urls.length, headers, errors, failures, noScriptLinks, scope:"Local static package served with exact nginx include headers. Not nginx execution, HTTPS/HSTS enforcement or live hosting proof." };
  if (process.env.QA_REPORT_PATH) fs.writeFileSync(process.env.QA_REPORT_PATH, JSON.stringify(evidence, null, 2) + "\n");
  await browser.close(); server.close();
  console.log(`Packaged ${urls.length} routes, headers/CSP compatibility, preserved redirects and no-script nested navigation passed.`);
})().catch(error => { console.error(error); server.close(); process.exit(1); });

