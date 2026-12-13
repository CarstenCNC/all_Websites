// Generate crawlable metadata and navigation from the same route and identity data.
const fs = require("node:fs");
const path = require("node:path");
const site = require("../site.config.json");
const { keepWords } = require("../../scripts/keep-words.cjs");
const group = require("../../scripts/group-ui.cjs");
const terms = require("../../scripts/terms.cjs");
const { platformPages } = require("./generate-platform");
const legacyPages = require("../data/legacy-pages.json");

const root = path.resolve(__dirname, "..");
const extras = new Map(platformPages().map(page => ["/" + page.route + "/", page]));
const services = new Set(["zerspanung.html", "cnc-fraesen.html", "cnc-drehen.html", "prototypen-serie.html", "weitere-verfahren.html"]);
const legal = new Set(["impressum.html", "datenschutz.html", "agb.html"]);
const logo = site.siteUrl + "/assets/brand/step2part-logo.png";
const organization = site.siteUrl + "/#organization";
const website = site.siteUrl + "/#website";

function decode(value) {
  const entities = { amp: "&", quot: '"', apos: "'", "#39": "'", lt: "<", gt: ">", nbsp: " " };
  return value.replace(/&([\w#]+);/g, (original, entity) => entities[entity] ?? original);
}

function escape(value) {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function plain(value) {
  return decode(value.replace(/<[^>]+>/g, "").trim());
}

function pageFiles() {
  const files = [];
  for (const prefix of ["", "en/"]) {
    files.push(...legacyPages.map(file => prefix + file));
    files.push(prefix + "maschinenpark/index.html");
    for (const route of extras.keys()) {
      const relative = prefix + route.slice(1) + "index.html";
      if (fs.existsSync(path.join(root, relative))) files.push(relative);
    }
  }
  return files;
}

function schemaFor(html, canonical, deRoute, relative, name, description, lang) {
  const pageId = canonical + "#webpage";
  const localeRoot = site.siteUrl + (lang === "en" ? "/en/" : "/");
  const extra = extras.get(deRoute);
  const page = {
    "@type": extra?.type === "CollectionPage" ? "CollectionPage" : "WebPage", "@id": pageId,
    url: canonical, name, description, inLanguage: lang, isPartOf: { "@id": website },
    about: { "@id": organization }
  };
  const company = {
    "@type": "Organization", "@id": organization, name: site.companyName, url: site.siteUrl + "/",
    logo: { "@type": "ImageObject", url: logo }, email: site.contactEmail
  };
  if (site.addressVerifiedOn) {
    company.address = {
      "@type": "PostalAddress", streetAddress: site.street, postalCode: site.postalCode,
      addressLocality: site.city, addressCountry: "DE"
    };
  }
  if ((site.phoneVerifiedOn || site.companyDataApproved === true) && site.contactPhone) company.telephone = site.contactPhone;
  const profiles = (site.profiles || []).filter(profile => profile.verifiedOn);
  if (profiles.length) company.sameAs = profiles.map(profile => profile.url);
  const graph = [company, { "@type": "WebSite", "@id": website, url: site.siteUrl + "/", name: site.companyName, publisher: { "@id": organization }, inLanguage: ["de", "en"] }, page];
  const crumb = html.match(/<nav\b[^>]*class="[^"]*\bbreadcrumb\b[^"]*"[^>]*>([\s\S]*?)<\/nav>/);
  if (crumb) {
    const items = [...crumb[1].matchAll(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(match => {
      const item = new URL(decode(match[1]), localeRoot).href.replace(/\/index\.html$/, "/");
      return { name: plain(match[2]), item };
    });
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
    if (items.length && heading) {
      items.push({ name: plain(heading[1]), item: canonical });
      page.breadcrumb = { "@id": canonical + "#breadcrumb" };
      graph.push({
        "@type": "BreadcrumbList", "@id": page.breadcrumb["@id"],
        itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item }))
      });
    }
  }
  if (services.has(path.basename(relative))) {
    graph.push({ "@type": "Service", "@id": canonical + "#service", name, description, provider: { "@id": organization }, url: canonical });
    page.mainEntity = { "@id": canonical + "#service" };
  }
  if (extra?.type === "Article" && !extra.draft) {
    graph.push({ "@type": "Article", "@id": canonical + "#article", headline: name, description, inLanguage: lang, mainEntityOfPage: { "@id": pageId }, publisher: { "@id": organization } });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

function finalize(html, relative) {
  const en = relative.startsWith("en/");
  const route = "/" + relative.replace(/index\.html$/, "");
  const deRoute = route.replace(/^\/en\//, "/");
  const canonical = site.siteUrl + route;
  const isLegal = legal.has(path.basename(relative));
  const noindex = isLegal || /<meta name="robots" content="[^"]*\bnoindex\b/i.test(html);
  const title = plain(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] || relative);
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || "");
  html = html.replace(/\s*<link\b[^>]*rel="(?:canonical|alternate)"[^>]*>/g, "");
  html = html.replace(/\s*<meta (?:property="og:(?:type|site_name|title|description|url|image)"|name="twitter:(?:card|title|description|image)")[^>]*>/g, "");
  html = html.replace(/\s*<script type="application\/ld\+json" data-page-schema>[\s\S]*?<\/script>/g, "");
  if (relative === "index.html" || relative === "en/index.html") {
    html = html.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
  }
  if (isLegal) html = html.replace(/\s*<meta name="robots"[^>]*>/g, "");
  const metadata = [
    ...(isLegal ? ['<meta name="robots" content="noindex,follow">'] : []),
    `<link rel="canonical" href="${canonical}">`,
    `<link rel="alternate" hreflang="de" href="${site.siteUrl}${deRoute}">`,
    `<link rel="alternate" hreflang="en" href="${site.siteUrl}/en${deRoute}">`,
    `<link rel="alternate" hreflang="x-default" href="${site.siteUrl}${deRoute}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${escape(site.companyName)}">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${logo}">`,
    '<meta name="twitter:card" content="summary">',
    `<script type="application/ld+json" data-page-schema>${schemaFor(html, canonical, deRoute, relative, title, description, en ? "en" : "de")}</script>`
  ];
  html = html.replace(/\s*<\/head>/, "\n  " + metadata.join("\n  ") + "\n</head>");
  html = html.replace(/<noscript data-navigation>[\s\S]*?<\/noscript>/g, "");
  const language = en ? "../" + deRoute.slice(1) : "en/" + deRoute.slice(1);
  const lang = en ? "en" : "de";
  const labels = en
    ? ["Home", "Services", "Technologies", "Industries", "Machine park", "Guidance", "Contact", "Legal notice", "Privacy", terms.label(lang), "Deutsch"]
    : ["Start", "Leistungen", "Technologien", "Branchen", "Maschinenpark", "Wissen", "Kontakt", "Impressum", "Datenschutz", terms.label(lang), "English"];
  const links = ["./", "leistungen/", "technologien/", "branchen/", "maschinenpark/", "wissen/", "kontakt.html", "impressum.html", "datenschutz.html", "agb.html", language || "./"];
  const nav = links.map((href, index) => `<a href="${href}">${labels[index]}</a>`).join(" · ");
  const fallback = `<noscript data-navigation><nav aria-label="${en ? "Main navigation" : "Hauptnavigation"}" class="container">${nav}</nav></noscript>`;
  const switcher = group.switcher("step2part", lang);
  const assetPrefix = en ? "../" : "";
  const homeLink = `<a class="logo logo--header" href="./" aria-label="${en ? "step2part – Home" : "step2part – Startseite"}"><img src="${assetPrefix}assets/brand/step2part-logo.png" alt="" width="410" height="123"></a>`;
  html = html.replace(/<header id="site-header"[^>]*>[\s\S]*?<\/header>/,
    `<header id="site-header"><div class="group-header-row">${switcher}</div><div data-local-header><div class="container header-inner">${homeLink}</div></div></header>` + fallback);
  html = html.replace(/\s*<link rel="stylesheet" data-group-css[^>]*>/g, "");
  html = html.replace("</head>", '  <link rel="stylesheet" data-group-css href="' + (en ? "../" : "") + 'css/group.css">\n</head>');
  const phone = site.contactPhone ? `<br><a href="tel:${site.contactPhone.replace(/[^+0-9]/g, "")}">${escape(site.contactPhone)}</a>` : "";
  const address = `<address class="company-address" data-company-address>${escape(site.companyName)}<br>${escape(site.street)}<br>${escape(site.postalCode)} ${escape(site.city)}${phone}</address>`;
  const localLinks = `<nav aria-label="${en ? "Company information" : "Firmeninformationen"}"><a href="kontakt.html">${labels[6]}</a> · <a href="impressum.html">${labels[7]}</a> · <a href="datenschutz.html">${labels[8]}</a> · <a href="agb.html">${labels[9]}</a></nav>`;
  html = html.replace(/<footer id="site-footer"[^>]*>[\s\S]*?<\/footer>/,
    '<footer id="site-footer"><div data-local-footer><div class="container">' + address + localLinks + '</div></div>' + group.footer("step2part", lang) + '</footer>');
  // Preserve the published contact mailbox consistently across the static site.
  for (const match of [...html.matchAll(/mailto:([^"?<>\s]+)/g)]) html = html.split(match[1]).join(site.contactEmail);
  return { html: keepWords(html), canonical, noindex };
}

function run() {
  fs.writeFileSync(path.join(root, "css/group.css"), group.css);
  terms.writeAssets(root);
  // Error documents are served at arbitrary missing URLs and need absolute links.
  for (const lang of ["de", "en"]) {
    const file = path.join(root, lang === "en" ? "en/404.html" : "404.html");
    const overview = group.overviewLink(lang).replace("<a ", '<a class="text-link" data-group-overview ');
    const en = lang === "en";
    const base = en ? "/en/" : "/";
    const header = `<header class="group-header-row" data-error-header>${group.switcher("step2part", lang)}</header>`;
    const legal = `<div class="container" data-local-footer><a href="${base}impressum.html">${en ? "Legal notice" : "Impressum"}</a> · <a href="${base}datenschutz.html">${en ? "Privacy" : "Datenschutz"}</a> · <a href="${base}agb.html">${terms.label(lang)}</a></div>`;
    const footer = `<footer id="site-footer" data-error-footer>${legal}${group.footer("step2part", lang)}</footer>`;
    const page = fs.readFileSync(file, "utf8")
      .replace(/\s*<link rel="stylesheet" data-group-css[^>]*>/g, "")
      .replace("</head>", '  <link rel="stylesheet" data-group-css href="/css/group.css">\n</head>')
      .replace(/<body>(?:\s*<header [^>]*data-error-header>[\s\S]*?<\/header>)?/, `<body>\n${header}`)
      .replace(/<\/main>(?:\s*<footer [^>]*data-error-footer>[\s\S]*?<\/footer>)?/, `</main>\n${footer}`);
    fs.writeFileSync(file, page.replace(/<a [^>]*data-group-overview[^>]*>[^<]*<\/a>/, overview));
  }
  const urls = [];
  for (const relative of pageFiles()) {
    const file = path.join(root, relative);
    const { html, canonical, noindex } = finalize(fs.readFileSync(file, "utf8"), relative);
    if (!noindex) urls.push(canonical);
    fs.writeFileSync(file, html.replace(/[ \t]+(?=\r?$)/gm, ""));
  }
  const layoutFile = path.join(root, "js/layout.js");
  let layout = fs.readFileSync(layoutFile, "utf8");
  for (const match of [...layout.matchAll(/mailto:([^"?<>\s]+)/g)]) layout = layout.split(match[1]).join(site.contactEmail);
  fs.writeFileSync(layoutFile, layout);
  const entries = urls.sort().map(url => `  <url><loc>${url}</loc></url>`).join("\n");
  fs.writeFileSync(path.join(root, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + "\n</urlset>\n");
}

module.exports = { run, pageFiles };
if (require.main === module) run();
