const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { allRedirects } = require("./routes");
const { stagingSiteConfig, disableInquiry } = require("./prepare-staging");
const { stagingOrigin } = require("./check-staging");
const { siteUrl } = require("../site.config.json");

test("staging config retains generated aliases after access control and blocks API handling", () => {
  const production = fs.readFileSync(path.join(__dirname, "../deployment/nginx-site.conf"), "utf8");
  const staging = stagingSiteConfig(production);
  for (const [from, to] of Object.entries(allRedirects)) {
    assert(staging.includes(`location = ${from} { set $staging_redirect ${to}; try_files "" @staging_redirect; }`));
  }
  assert.equal((staging.match(/return 301 /g) || []).length, 1);
  assert(staging.includes("location @staging_redirect { return 301 $staging_redirect$is_args$args; }"));
  assert(staging.includes('location ^~ /api/ { try_files "" =404; }'));
  assert(staging.includes('add_header X-Robots-Tag "noindex, nofollow, noarchive" always;'));
  assert(staging.includes('add_header Cache-Control "private, no-store" always;'));
  assert(staging.includes("add_header Content-Security-Policy"));
  assert.throws(() => stagingSiteConfig(production.replace("# ROUTES:END", "")), /redirects are outdated/);
});

test("staging always disables the online intake form without modifying other form gates", () => {
  const website = '<form id="other" data-enabled="true"></form><form id="quote-form" data-enabled="true"></form>';
  assert.equal(disableInquiry(website), website.replace('quote-form" data-enabled="true"', 'quote-form" data-enabled="false"'));
  assert.throws(() => disableInquiry('<form id="quote-form"></form>'), /Missing online inquiry gate/);
});

test("staging smoke checks only accept an HTTPS origin separate from production", () => {
  assert.equal(stagingOrigin("https://staging.example.test/"), "https://staging.example.test");
  assert.throws(() => stagingOrigin("http://staging.example.test/"), /HTTPS origin/);
  assert.throws(() => stagingOrigin("https://staging.example.test/somewhere"), /HTTPS origin/);
  assert.throws(() => stagingOrigin("https://user:password@staging.example.test/"), /without credentials/);
  assert.throws(() => stagingOrigin(siteUrl), /separate staging host/);
});
