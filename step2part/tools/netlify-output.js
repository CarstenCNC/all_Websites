function redirectRules(redirects) {
  return [
    "# Static website without a co-hosted inquiry service.",
    "/api /404.html 404!",
    "/api/* /404.html 404!",
    ...Object.entries(redirects).map(([from, to]) => {
      // Netlify may treat slashed paths and their flat HTML files as equivalent.
      // Use a fallback rewrite for these paths to avoid a redirect loop.
      const status = from.replace(/\/$/, "") + ".html" === to ? "200" : "301!";
      return `${from} ${to} ${status}`;
    }),
    "/en/* /en/404.html 404",
    ""
  ].join("\n");
}

function netlifyHtml(html, relative) {
  const en = relative.startsWith("en/");
  const pageFile = relative.slice(en ? 3 : 0).replace(/(^|\/)index\.html$/, "$1");
  if (!/^[\w/.-]*$/.test(pageFile)) throw new Error("Unexpected Netlify page path: " + relative);
  const base = `  <base href="${en ? "/en/" : "/"}">\n`;
  // Keep the correct locale base and navigation state for extensionless URLs.
  return html.replace(/<html lang="(?:de|en)"/, match => match + ` data-page-file="${pageFile}"`)
    .replace(/^[\t ]*<base\b[^>]*>\r?\n/gim, "")
    .replace(/<meta charset="UTF-8">\r?\n/, match => match + base);
}

function netlifyLayout(layout) {
  const revised = layout.replace("var file = path.slice(", "var file = document.documentElement.dataset.pageFile ?? path.slice(");
  if (revised === layout) throw new Error("Page identity hook no longer matches the shared layout.");
  return revised;
}

module.exports = { redirectRules, netlifyHtml, netlifyLayout };
