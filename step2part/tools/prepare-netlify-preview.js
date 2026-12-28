const fs = require("node:fs");
const path = require("node:path");
const { allRedirects, isPublic } = require("./routes");
const { siteUrl } = require("../site.config.json");
const netlify = require("./netlify-output");

const privacy = siteUrl + "/datenschutzerklaerung/";
const headers = `/*
  X-Robots-Tag: noindex, nofollow, noarchive
  Cache-Control: private, no-store
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self' mailto:
`;

function redirectRules() {
  const redirects = {
    ...Object.fromEntries(Object.entries(allRedirects).map(([from, to]) => [
      from, /\/datenschutz\.html$/.test(to) ? privacy : to
    ])),
    "/datenschutz.html": privacy,
    "/en/datenschutz.html": privacy
  };
  return netlify.redirectRules(redirects);
}

function netlifyHtml(html, relative) {
  if (!/<meta name="robots" content="noindex, nofollow, noarchive">/.test(html) ||
      /<meta name="(?:content-status|legal-status)" content="draft">|id="quote-form"/.test(html)) {
    throw new Error("Not a public-preview page: " + relative);
  }
  return netlify.netlifyHtml(html, relative);
}

function prepare(source, target) {
  const input = fs.realpathSync(source);
  const output = path.resolve(target);
  if (output === input || output.startsWith(input + path.sep)) throw new Error("Use a new preview output directory.");
  fs.mkdirSync(output);
  let pages = 0;

  function traverse(directory = "") {
    for (const entry of fs.readdirSync(path.join(input, directory), { withFileTypes: true })) {
      const relative = directory ? directory + "/" + entry.name : entry.name;
      if (relative === "assets/hero-machining.png") continue;
      if (!isPublic(relative) || /^(?:en\/)?datenschutz\.html$/.test(relative)) {
        throw new Error("Unexpected private or excluded path in public preview: " + relative);
      }
      const from = path.join(input, relative);
      const to = path.join(output, relative);
      if (entry.isDirectory()) {
        fs.mkdirSync(to);
        traverse(relative);
      } else if (entry.isFile() && relative.endsWith(".html")) {
        if (Object.hasOwn(allRedirects, "/" + relative)) continue;
        fs.writeFileSync(to, netlifyHtml(fs.readFileSync(from, "utf8"), relative));
        pages++;
      } else if (entry.isFile() && relative === "js/layout.js") {
        const layout = fs.readFileSync(from, "utf8");
        fs.writeFileSync(to, netlify.netlifyLayout(layout));
      } else if (entry.isFile()) {
        fs.copyFileSync(from, to);
      } else {
        throw new Error("Unexpected preview file type: " + relative);
      }
    }
  }

  traverse();
  fs.writeFileSync(path.join(output, "_headers"), headers);
  fs.writeFileSync(path.join(output, "_redirects"), redirectRules());
  // Allow crawlers to request pages and see noindex. No sitemap is advertised.
  fs.writeFileSync(path.join(output, "robots.txt"), "User-agent: *\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n");
  console.log(`Netlify public-preview folder: ${output} (${pages} HTML files)`);
}

if (require.main === module) {
  if (process.argv.length !== 4) {
    console.error("Usage: node tools/prepare-netlify-preview.js <public-webroot> <new-netlify-directory>");
    process.exitCode = 1;
  } else prepare(process.argv[2], process.argv[3]);
}

module.exports = { prepare, redirectRules, netlifyHtml };
