const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { once } = require("node:events");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { allRedirects } = require("./routes");

test("static HTTP statuses, public routes, redirects and private paths", async () => {
  const server = spawn(process.execPath, [path.join(__dirname, "serve.js"), "0"]);
  const output = new Promise((resolve, reject) => {
    let text = "";
    server.stdout.on("data", chunk => {
      text += chunk;
      const base = text.match(/http:\/\/127\.0\.0\.1:\d+/);
      if (base) resolve(base[0]);
    });
    server.once("error", reject);
  });
  try {
    const base = await Promise.race([
      output,
      once(server, "exit").then(([code]) => { throw new Error("Preview server exited: " + code); })
    ]);
    const redirects = { ...allRedirects, "/leistungen": "/leistungen/", "/en/wissen": "/en/wissen/" };
    for (const [from, to] of Object.entries(redirects)) {
      const response = await fetch(base + from + "?source=qa", { redirect: "manual" });
      assert.equal(response.status, 301, from);
      assert.equal(response.headers.get("location"), to + "?source=qa", from);
    }
    const sitemapResponse = await fetch(base + "/sitemap.xml");
    assert.equal(sitemapResponse.status, 200);
    assert.match(sitemapResponse.headers.get("content-type"), /application\/xml/);
    const sitemap = await sitemapResponse.text();
    const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
    for (const route of routes) {
      const response = await fetch(base + route);
      assert.equal(response.status, 200, route);
      assert.match(await response.text(), /<html lang="(?:de|en)">/);
    }
    for (const route of ["/not-found", "/en/not-found", "/api/anfragen", "/site.config.json", "/data/machines.json", "/services/inquiry/server.js", "/tools/knowledge-editor.html", "/docs/SEO_AUDIT.md", "/.git/config"]) {
      const response = await fetch(base + route);
      assert.equal(response.status, 404, route);
      assert.match(await response.text(), route.startsWith("/en/") ? /Page not found/ : /Seite nicht gefunden/);
    }
    const robots = await fetch(base + "/robots.txt");
    assert.equal(robots.status, 200);
    assert.equal(await robots.text(), fs.readFileSync(path.join(__dirname, "..", "robots.txt"), "utf8"));
  } finally {
    server.kill();
  }
});
