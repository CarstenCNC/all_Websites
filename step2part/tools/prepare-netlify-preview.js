const fs = require("node:fs");
const path = require("node:path");
const { allRedirects, isPublic } = require("./routes");
const { siteUrl } = require("../site.config.json");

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
  return [
    "# Preview only: no backend or upload route.",
    "/api /404.html 404!",
    "/api/* /404.html 404!",
    ...Object.entries(redirects).map(([from, to]) => {
      // Netlify may already expose /name.html as /name/. Use an internal
      // fallback for that equivalent path to avoid any Pretty URLs loop.
      const status = from.replace(/\/$/, "") + ".html" === to ? "200" : "301!";
      return `${from} ${to} ${status}`;
    }),
    "/en/* /en/404.html 404",
    ""
  ].join("\n");
}

function netlifyHtml(html, relative) {
  if (!/<meta name="robots" content="noindex, nofollow, noarchive">/.test(html) ||
      /<meta name="(?:content-status|legal-status)" content="draft">|id="quote-form"/.test(html)) {
    throw new Error("Not a public-preview page: " + relative);
  }
  const en = relative.startsWith("en/");
  const pageFile = relative.slice(en ? 3 : 0).replace(/(^|\/)index\.html$/, "$1");
  if (!/^[\w/.-]*$/.test(pageFile)) throw new Error("Unexpected preview path: " + relative);
  const base = `  <base href="${en ? "/en/" : "/"}">\n`;
  // Netlify can serve flat HTML from slashed paths. Keep the same locale base
  // and page identity even if the request has an extensionless URL.
  return html.replace(/<html lang="(?:de|en)"/, match => match + ` data-page-file="${pageFile}"`)
    .replace(/^[\t ]*<base\b[^>]*>\r?\n/gim, "")
    .replace(/<meta charset="UTF-8">\r?\n/, match => match + base);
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
      if (!isPublic(relative) || /^(?:en\/)?(?:agb|datenschutz)\.html$/.test(relative)) {
        throw new Error("Unexpected private or excluded path in public preview: " + relative);
      }
      const from = path.join(input, relative);
      const to = path.join(output, relative);
      if (entry.isDirectory()) {
        fs.mkdirSync(to);
        traverse(relative);
      } else if (entry.isFile() && relative.endsWith(".html")) {
        fs.writeFileSync(to, netlifyHtml(fs.readFileSync(from, "utf8"), relative));
        pages++;
      } else if (entry.isFile() && relative === "js/layout.js") {
        const layout = fs.readFileSync(from, "utf8");
        const revised = layout.replace("var file = path.slice(", "var file = document.documentElement.dataset.pageFile ?? path.slice(");
        if (revised === layout) throw new Error("Page identity hook no longer matches the shared layout.");
        fs.writeFileSync(to, revised);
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
  fs.writeFileSync(path.join(output, "robots.txt"), "User-agent: *\nAllow: /\n");
  console.log(`Netlify public-preview folder: ${output} (${pages} HTML files)`);
}

if (require.main === module) {
  if (process.argv.length !== 4) {
    console.error("Usage: node tools/prepare-netlify-preview.js <public-webroot> <new-netlify-directory>");
    process.exitCode = 1;
  } else prepare(process.argv[2], process.argv[3]);
}

module.exports = { prepare, redirectRules, netlifyHtml };
