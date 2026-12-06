const assert = require("node:assert/strict");
const { test } = require("node:test");
const { allRedirects } = require("./routes");
const { stagingBlock, mergeStagingBlock } = require("./all-inkl-staging");

const auth = 'AuthType Basic\nAuthName "step2part"\nAuthUserFile "/private/staging.htpasswd"\nRequire valid-user\n';

test("the staging block preserves each alias, blocks the API and sets protection headers", () => {
  const block = stagingBlock();
  const rules = [...block.matchAll(/^RewriteRule \^(.+)\$ (\/\S+) \[R=301,END\]$/gm)];
  assert.equal(rules.length, Object.keys(allRedirects).length);
  for (const [from, to] of Object.entries(allRedirects)) {
    const matching = rules.filter(([, pattern]) => new RegExp(`^${pattern}$`).test(from.slice(1)));
    assert.equal(matching.length, 1, from);
    assert.equal(matching[0][2], to);
  }
  assert.match(block, /RewriteRule \^api\(\?:\/\|\$\) - \[R=404,END,NC\]/);
  assert.match(block, /Header always set X-Robots-Tag "noindex, nofollow, noarchive"/);
  assert.match(block, /Header always set Cache-Control "private, no-store"/);
  assert.match(block, /Header always set Content-Security-Policy /);
});

test("appending or replacing the marked block preserves KAS authentication settings", () => {
  const original = auth.replace(/\n/g, "\r\n");
  const first = mergeStagingBlock(original);
  assert(first.startsWith(original));
  assert.equal(mergeStagingBlock(first), first);
  assert.equal(mergeStagingBlock(first.replace("Options -Indexes -MultiViews", "Options +Indexes")), first);
  assert.throws(() => mergeStagingBlock("Options -Indexes"), /password protection/);
  assert.throws(() => mergeStagingBlock(auth + "# BEGIN STEP2PART STAGING\n"), /markers/);
});
