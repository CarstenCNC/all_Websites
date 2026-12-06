const fs = require("node:fs");
const { allRedirects } = require("./routes");
const { stagingHost } = require("../site.config.json");

const start = "# BEGIN STEP2PART STAGING";
const end = "# END STEP2PART STAGING";
const regexEscape = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function stagingBlock({ publicPreview = false, redirects = allRedirects } = {}) {
  const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self' mailto:";
  const headers = {
    "X-Robots-Tag": "noindex, nofollow, noarchive",
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Content-Security-Policy": csp,
    "Strict-Transport-Security": "max-age=31536000"
  };
  return [
    start,
    publicPreview ? "# Public preview; install in the dedicated staging document root." : "# Add after the KAS directory protection in the staging document root.",
    "Options -Indexes -MultiViews",
    "DirectoryIndex disabled",
    "DirectoryIndex index.html",
    "ErrorDocument 404 /404.html",
    '<If "%{REQUEST_URI} =~ m#^/en(?:/|$)#">',
    "  ErrorDocument 404 /en/404.html",
    "</If>",
    ...Object.entries(headers).map(([name, value]) => `Header always set ${name} "${value}"`),
    "RewriteEngine On",
    `RewriteCond %{HTTP_HOST} !^${regexEscape(stagingHost)}(?::[0-9]+)?$ [NC]`,
    "RewriteRule ^ - [R=404,END]",
    ...(publicPreview ? [
      "RewriteCond %{HTTPS} !=on",
      "RewriteCond %{HTTP:X-Forwarded-Proto} !^https$ [NC]",
      `RewriteRule ^ https://${stagingHost}%{REQUEST_URI} [R=308,END,NE]`,
      "RewriteRule (?:^|/)\\.ht - [R=404,END,NC]",
      "RewriteRule ^(?:data|docs|deployment|nginx|services|tools|release|\\.git)(?:/|$) - [R=404,END,NC]",
      "RewriteRule (?:\\.(?:zip|tar|gz)|^SHA256SUMS|^site\\.config\\.json)$ - [R=404,END,NC]"
    ] : []),
    "RewriteRule ^api(?:/|$) - [R=404,END,NC]",
    ...Object.entries(redirects).map(([from, to]) => `RewriteRule ^${regexEscape(from.slice(1))}$ ${to} [R=301,END]`),
    end,
    ""
  ].join("\n");
}

function mergeStagingBlock(existing) {
  const lineEnding = existing.includes("\r\n") ? "\r\n" : "\n";
  const normalized = existing.replace(/\r\n/g, "\n");
  if (!/^\s*AuthType\s+Basic\s*$/im.test(normalized) ||
      !/^\s*AuthUserFile\s+\S/im.test(normalized) ||
      !/^\s*Require\s+(?:valid-user\s*$|user\s+\S)/im.test(normalized)) {
    throw new Error("Set up KAS directory password protection before merging the staging rules.");
  }
  const starts = normalized.split(start).length - 1;
  const ends = normalized.split(end).length - 1;
  if (starts !== ends || starts > 1 || (starts && normalized.indexOf(start) > normalized.indexOf(end))) {
    throw new Error("Existing staging markers are inconsistent. Review the file before merging.");
  }
  const block = stagingBlock();
  const merged = starts
    ? normalized.replace(new RegExp(`^${start}\\n[\\s\\S]*?^${end}\\n?`, "m"), () => block)
    : normalized.replace(/\n?$/, "\n") + "\n" + block;
  return merged.replace(/\n/g, lineEnding);
}

if (require.main === module) {
  try {
    const [existing, output] = process.argv.slice(2);
    if (!existing) process.stdout.write(stagingBlock());
    else {
      if (!output) throw new Error("Provide an output path distinct from the original .htaccess.");
      fs.writeFileSync(output, mergeStagingBlock(fs.readFileSync(existing, "utf8")), { flag: "wx" });
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { stagingBlock, mergeStagingBlock };
