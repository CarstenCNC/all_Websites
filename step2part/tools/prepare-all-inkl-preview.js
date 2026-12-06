const fs = require("node:fs");
const path = require("node:path");
const { allRedirects, isPublic } = require("./routes");
const { stagingBlock } = require("./all-inkl-staging");
const { siteUrl } = require("../site.config.json");

const privacy = siteUrl + "/datenschutzerklaerung/";
const robots = '<meta name="robots" content="noindex, nofollow, noarchive">';
const legalDraft = /^(?:en\/)?(?:agb|datenschutz)\.html$/;
const draftMeta = /<meta name="(?:content-status|legal-status)" content="draft">/;

function publicHtml(html) {
  const updated = html
    .replace(/^[\t ]*<meta name="robots"[^>]*>\r?\n/gim, "")
    .replace(/<\/head>/i, "  " + robots + "\n</head>")
    .replace(/href="(?:[./]*|\/en\/|\/)datenschutz\.html"/g, `href="${privacy}"`)
    .replace(/^[\t ]*<div class="form-note">[^\n]*(?:Platzhalter|placeholder)[^\n]*<\/div>\r?\n/gim, "")
    .replace(/^[\t ]*<p id="online-inquiry-link"[^>]*>[^\n]*<\/p>\r?\n/gm, "")
    .replace(/^[\t ]*<section\b[^>]*\bid="online-inquiry"[^>]*>[\s\S]*?<\/section>\r?\n/gm, "");
  if (!updated.includes(robots) || /id="quote-form"|draft-status|Platzhalter|placeholder legal|zur fachlichen Prüfung/i.test(updated)) {
    throw new Error("Page contains staging-only markup or lacks noindex.");
  }
  return updated;
}

function publicLayout(layout) {
  const updated = layout.replace('pageHref("datenschutz.html")', JSON.stringify(privacy))
    .replace(/<a href="'\+pageHref\("agb\.html"\)\+'">'\+T\.agb\+'<\/a>/, "");
  if (/agb\.html|datenschutz\.html/.test(updated) || !updated.includes(privacy)) {
    throw new Error("The shared footer no longer matches the known legal-link markup.");
  }
  return updated;
}

function prepare(source, target) {
  const from = fs.realpathSync(source);
  const to = path.resolve(target);
  if (to === from || to.startsWith(from + path.sep)) throw new Error("Use a new preview output directory.");
  fs.mkdirSync(to);
  const webroot = path.join(to, "webroot");
  fs.mkdirSync(webroot);
  let pages = 0;
  let removed = 0;

  function copyEntries(directory = "") {
    for (const entry of fs.readdirSync(path.join(from, directory), { withFileTypes: true })) {
      const relative = directory ? directory + "/" + entry.name : entry.name;
      if (!isPublic(relative) || legalDraft.test(relative)) {
        if (legalDraft.test(relative)) removed++;
        continue;
      }
      const filename = path.join(from, relative);
      if (entry.isDirectory()) {
        const index = path.join(filename, "index.html");
        if (fs.existsSync(index) && draftMeta.test(fs.readFileSync(index, "utf8"))) {
          removed++;
          continue;
        }
        fs.mkdirSync(path.join(webroot, relative));
        copyEntries(relative);
        continue;
      }
      if (!entry.isFile()) continue;
      const destination = path.join(webroot, relative);
      if (relative.endsWith(".html")) {
        const html = fs.readFileSync(filename, "utf8");
        if (draftMeta.test(html)) {
          removed++;
          continue;
        }
        fs.writeFileSync(destination, publicHtml(html));
        pages++;
      } else if (relative === "js/layout.js") {
        fs.writeFileSync(destination, publicLayout(fs.readFileSync(filename, "utf8")));
      } else if (relative === "robots.txt") {
        fs.writeFileSync(destination, "User-agent: *\nDisallow: /\n");
      } else {
        fs.copyFileSync(filename, destination);
      }
    }
  }

  copyEntries();
  const redirects = {
    ...Object.fromEntries(Object.entries(allRedirects).map(([route, target]) => [
      route, legalDraft.test(target.slice(1)) ? privacy : target
    ])),
    "/datenschutz.html": privacy,
    "/en/datenschutz.html": privacy
  };
  fs.writeFileSync(path.join(to, "htaccess-staging-append.txt"), stagingBlock({ publicPreview: true, redirects }));
  console.log(`Public staging preview: ${pages} HTML files, ${removed} unpublished pages excluded, ${Object.keys(redirects).length} redirects.`);
}

if (require.main === module) {
  if (process.argv.length !== 4) {
    console.error("Usage: node tools/prepare-all-inkl-preview.js <staging-webroot> <new-output-directory>");
    process.exitCode = 1;
  } else prepare(process.argv[2], process.argv[3]);
}

module.exports = { prepare, publicHtml, publicLayout };
