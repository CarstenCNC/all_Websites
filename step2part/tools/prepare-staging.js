const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const { allRedirects, nginxRedirects } = require("./routes");
const { stagingHost, siteUrl } = require("../site.config.json");

const root = path.resolve(__dirname, "..");
const robots = "User-agent: *\nDisallow: /\n";

function stagingSiteConfig(production) {
  const source = production.replace(/\r\n/g, "\n");
  const routes = /^# ROUTES:START\n[\s\S]*?^# ROUTES:END$/m;
  const expected = "# ROUTES:START\n" + nginxRedirects() + "\n# ROUTES:END";
  const cache = /^add_header Cache-Control [^\n]+;$/m;
  if (source.match(routes)?.[0] !== expected) {
    throw new Error("Generated nginx redirects are outdated. Rebuild before packaging staging.");
  }
  if (!cache.test(source)) throw new Error("The shared nginx cache header is missing.");

  // try_files runs after access checks. A direct return in an alias location
  // would redirect an anonymous request before Basic Auth can challenge it.
  const protectedAliases = Object.entries(allRedirects).map(([from, to]) =>
    `location = ${from} { set $staging_redirect ${to}; try_files "" @staging_redirect; }`);
  const routeBlock = [
    "# ROUTES:START",
    ...protectedAliases,
    'location @staging_redirect { return 301 $staging_redirect$is_args$args; }',
    "# ROUTES:END"
  ].join("\n");

  return source.replace(routes, () => routeBlock)
    .replace(cache, 'add_header Cache-Control "private, no-store" always;')
    .trimEnd() +
    '\nadd_header X-Robots-Tag "noindex, nofollow, noarchive" always;\n' +
    'location = /api { try_files "" =404; }\n' +
    'location ^~ /api/ { try_files "" =404; }\n';
}

function disableInquiry(html) {
  const quoteForm = /<form\b[^>]*\bid="quote-form"[^>]*>/;
  const enabled = /\bdata-enabled="(?:true|false)"/;
  const form = html.match(quoteForm)?.[0];
  if (!form || !enabled.test(form)) throw new Error("Missing online inquiry gate in contact page.");
  return html.replace(quoteForm, () => form.replace(enabled, 'data-enabled="false"'));
}

function manifest(directory, relative = "") {
  const lines = [];
  for (const entry of fs.readdirSync(path.join(directory, relative), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, "en"))) {
    const name = relative ? relative + "/" + entry.name : entry.name;
    if (entry.isDirectory()) lines.push(...manifest(directory, name));
    else {
      const digest = createHash("sha256").update(fs.readFileSync(path.join(directory, name))).digest("hex");
      lines.push(digest + "  " + name);
    }
  }
  return lines;
}

function prepareStaging() {
  const deployment = path.join(root, "deployment");
  const config = stagingSiteConfig(fs.readFileSync(path.join(deployment, "nginx-site.conf"), "utf8"));
  if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9][a-z0-9-]*$/i.test(stagingHost || "") ||
      stagingHost.toLowerCase().replace(/^www\./, "") === new URL(siteUrl).hostname.replace(/^www\./, "")) {
    throw new Error("Configure a stagingHost distinct from the production hostname.");
  }
  const template = fs.readFileSync(path.join(deployment, "nginx-staging-vhost.conf.template"), "utf8");
  const vhost = template.replace("server_name STAGING_HOST.invalid;", `server_name ${stagingHost};`);
  if (vhost === template) throw new Error("Missing staging hostname marker in vhost template.");
  const release = spawnSync(process.execPath, [path.join(__dirname, "release.js"), "--preview", "--package"], { encoding: "utf8" });
  if (release.error) throw release.error;
  if (release.status !== 0) throw new Error(release.stderr.trim() || "Preview packaging failed.");
  const packagedPath = release.stdout.match(/^Complete DE\/EN static package: (.+)$/m)?.[1]?.trim();
  const releaseRoot = fs.realpathSync(path.join(root, "release"));
  const preview = packagedPath && fs.realpathSync(packagedPath);
  if (!preview || path.dirname(preview) !== releaseRoot || !/^site-[a-zA-Z0-9]+$/.test(path.basename(preview))) {
    throw new Error("Preview package is outside the expected release directory.");
  }
  const contact = ["kontakt.html", "en/kontakt.html"].map(name => ({
    name,
    html: disableInquiry(fs.readFileSync(path.join(preview, name), "utf8"))
  }));
  const staging = fs.mkdtempSync(path.join(releaseRoot, "staging-"));
  const webroot = path.join(staging, "webroot");
  const nginx = path.join(staging, "nginx");
  fs.renameSync(preview, webroot);
  fs.mkdirSync(nginx);
  fs.writeFileSync(path.join(nginx, "site.conf"), config);
  fs.writeFileSync(path.join(nginx, "vhost.conf.template"), vhost);
  fs.writeFileSync(path.join(webroot, "robots.txt"), robots);
  for (const page of contact) fs.writeFileSync(path.join(webroot, page.name), page.html);
  fs.writeFileSync(path.join(staging, "SHA256SUMS"), manifest(staging).join("\n") + "\n");
  return staging;
}

if (require.main === module) {
  try {
    console.log("Staging bundle: " + prepareStaging());
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { stagingSiteConfig, disableInquiry };
