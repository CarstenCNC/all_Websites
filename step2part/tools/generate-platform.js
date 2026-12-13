const fs = require("node:fs");
const path = require("node:path");
const platform = require("../data/platform.json");
const knowledge = require("../data/knowledge.json");
const group = require("../../scripts/group-ui.cjs");

const root = path.resolve(__dirname, "..");
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function platformPages() {
  const pages = Object.entries(platform).map(([route, data]) => ({
    route, type: data.type, de: data.de, en: data.en, links: data.links
  }));
  for (const article of knowledge) {
    pages.push({
      route: `wissen/${article.slug}`,
      type: "Article",
      draft: article.reviewed !== true,
      de: article.de,
      en: article.en,
      links: [[article.related, "Passende Leistung", "Related service"]]
    });
  }
  return pages;
}

function render(page, lang) {
  const en = lang === "en";
  const article = page.type === "Article";
  const [title, intro, section, details] = page[lang];
  const base = "../".repeat(page.route.split("/").length);
  const assets = en ? "../" : "";
  const publishedArticles = knowledge.filter(item => item.reviewed === true).map(item => (
    [`wissen/${item.slug}/`, item.de[0], item.en[0]]
  ));
  const links = page.route === "wissen" ? [...page.links, ...publishedArticles] : [...page.links];
  if (page.route === "step2calc") {
    const url = group.website("step2calc", lang);
    if (url) links.unshift([url, "Zur CNC-Kalkulationssoftware step2calc", "Explore step2calc CNC costing software"]);
  }
  if (page.route === "technologien") {
    const url = group.website("step2automation", lang);
    if (url) links.push([url, "Roboterzellen mit step2automation planen", "Plan a robotic cell with step2automation"]);
  }
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <base href="${base}">
  <title>${escape(title)} | step2part</title>
  <meta name="description" content="${escape(intro)}">
  ${page.draft ? '<meta name="robots" content="noindex,follow">\n  <meta name="content-status" content="draft">' : ""}
  <link rel="stylesheet" href="${assets}css/style.css">
</head>
<body>
<header id="site-header"></header>
<main>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="${en ? "Breadcrumb" : "Brotkrumennavigation"}"><a href="./">${en ? "Home" : "Start"}</a><span class="sep">/</span>${article ? `<a href="wissen/">${en ? "Guidance" : "Wissen"}</a><span class="sep">/</span>` : ""}<span>${escape(title)}</span></nav>
      ${page.draft ? `<p><strong>${en ? "Draft for technical review" : "Entwurf zur fachlichen Prüfung"}</strong></p>` : ""}
      <h1>${escape(title)}</h1>
      <p class="lead">${escape(intro)}</p>
    </div>
  </section>
  <${article ? "article" : "section"} class="section">
    <div class="container">
      <div class="section-head">
        <h2>${escape(article ? (en ? "Technical considerations" : "Technische Einordnung") : section)}</h2>
        <p>${escape(article ? section : details)}</p>
        ${article ? `<h2>${en ? "What to include in your enquiry" : "Was in Ihrer Anfrage hilft"}</h2><p>${escape(details)}</p>` : ""}
      </div>
      <h2>${en ? "Further information" : "Weiterführende Informationen"}</h2>
      <ul class="feature-list">${links.map(([href, deLabel, enLabel]) => `<li><a class="text-link" href="${escape(href)}">${escape(en ? enLabel : deLabel)}</a></li>`).join("")}</ul>
      <div class="actions"><a class="btn" href="kontakt.html#anfrageformular">${en ? "Request a quote" : "Bauteil anfragen"}</a></div>
    </div>
  </${article ? "article" : "section"}>
</main>
<footer id="site-footer"></footer>
<script defer src="${assets}js/layout.js"></script>
</body>
</html>
`;
}

function run() {
  for (const page of platformPages()) {
    for (const lang of ["de", "en"]) {
      const directory = path.join(root, lang === "en" ? "en" : "", page.route);
      fs.mkdirSync(directory, { recursive: true });
      fs.writeFileSync(path.join(directory, "index.html"), render(page, lang));
    }
  }
}

module.exports = { platformPages, run };
