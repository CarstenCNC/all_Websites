const { switcher, section, footer, publisher } = require('../../scripts/group-ui.cjs');
const terms = require('../../scripts/terms.cjs');
const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const { visuals } = require('./visuals');

const primary = ['automation', 'engineering', 'solutions', 'knowledge', 'company'];
const previewIcon = '/assets/brand/step2automation-icon.svg';
const roboticsView = '/assets/visuals/automation-cell.svg#robotics';
const showInNavigation = (ctx, id) => !ctx.production || !ctx.byId.get(id).stagingOnlyNavigation;
const text = {
  de: { skip: 'Zum Inhalt springen', home: 'Startseite', menu: 'Menü', nav: 'Hauptnavigation', crumbs: 'Brotkrumennavigation', language: 'English', request: 'Projekt anfragen', footer: 'Weitere Seiten', tags: ['Automatisierung', 'Engineering', 'Lösungen', 'Wissen', 'Unternehmen'] },
  en: { skip: 'Skip to content', home: 'Home', menu: 'Menu', nav: 'Main navigation', crumbs: 'Breadcrumb', language: 'Deutsch', request: 'Start a project inquiry', footer: 'More pages', tags: ['Automation', 'Engineering', 'Solutions', 'Insights', 'Company'] }
};

function sections(items) {
  return items.map(({ title, paragraphs, bullets, links }) => `<section class="article-section">
    <h2>${escape(title)}</h2>
    ${paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}
    ${bullets?.length ? '<ul>' + bullets.map(item => `<li>${escape(item)}</li>`).join('') + '</ul>' : ''}
    ${links?.length ? '<ul class="source-links">' + links.map(({ label, url }) => `<li><a href="${escape(url)}">${escape(label)}</a></li>`).join('') + '</ul>' : ''}
  </section>`).join('\n');
}

function legalLinks(lang, links, byId, activePage) {
  return ['imprint', 'privacy', 'terms'].map(id => {
    const title = id === 'terms' ? terms.label(lang) : byId.get(id)[lang].title;
    return `<a href="${links.get(id)}"${activePage === id ? ' aria-current="page"' : ''}>${escape(title)}</a>`;
  }).join('');
}

function layout(ctx, body) {
  const { config, lang, page, route, url, routes, breadcrumbs, noindex } = ctx;
  const ui = text[lang];
  const other = lang === 'de' ? 'en' : 'de';
  const pageData = page[lang];
  const brand = escape(config.companyName);
  const title = `${escape(pageData.seoTitle || pageData.title)} | ${brand}`;
  const description = escape(pageData.description);
  const nav = primary.map((id, index) => `<a href="${route(id)}"${page.id === id ? ' aria-current="page"' : ''}>${ui.tags[index]}</a>`).join('');
  const language = `<a class="language" href="${routes[other].get(page.id)}" hreflang="${other}" lang="${other}">${ui.language}</a>`;
  const fallbackIcon = !ctx.production && config.brandMode !== 'wordmark'
    ? `<img src="${previewIcon}" alt="" width="42" height="42">`
    : '';
  const brandMark = config.logoUrl
    ? `<img class="brand-logo" src="${escape(config.logoUrl)}" alt="${brand}" width="160" height="42" translate="no">`
    : `${fallbackIcon}<span translate="no">${brand}</span>`;
  const favicon = config.logoUrl || (fallbackIcon ? previewIcon : roboticsView);
  const full = url(route(page.id));
  const alternatives = full ? `
  <link rel="canonical" href="${full}">
  <link rel="alternate" hreflang="de" href="${url(routes.de.get(page.id))}">
  <link rel="alternate" hreflang="en" href="${url(routes.en.get(page.id))}">
  <link rel="alternate" hreflang="x-default" href="${url(routes.de.get(page.id))}">
  <meta property="og:url" content="${full}">
  <meta property="og:image" content="${url(`/assets/visuals/${visuals.cell.name}-${visuals.cell.width}.webp`)}">
  <meta property="og:image:alt" content="${lang === 'de' ? 'KI-Visualisierung einer Zelle mit KUKA-Roboter und KEYENCE-Kamera' : 'AI-generated illustration of a cell with a KUKA robot and KEYENCE camera'}">` : '';
  const webpage = {
    '@type': page.group === 'knowledge' && page.id !== 'knowledge' ? 'Article' : 'WebPage',
    name: pageData.title,
    description: pageData.description,
    inLanguage: lang,
    ...(full ? { '@id': full + '#page', url: full } : {})
  };
  const graph = [webpage];
  if (config.brandApproved && full) {
    const company = config.legalEntity === publisher.name ? publisher :
      { '@id': url('/#operator'), '@type': 'Organization', name: config.legalEntity };
    const operator = { '@id': company['@id'] };
    const brandRef = { '@id': url('/#brand') };
    const site = { '@id': url('/#website') };
    graph.push(
      { '@type': 'Brand', ...brandRef, name: config.companyName,
        ...(config.logoUrl ? { logo: url(config.logoUrl) } : {}) },
      { ...company, legalName: config.legalEntity,
        ...(config.contactConfirmed && config.contactEmail ? {
          contactPoint: {
            '@type': 'ContactPoint', contactType: lang === 'de' ? 'Projektanfragen' : 'Project enquiries',
            email: config.contactEmail, ...(config.contactPhone ? { telephone: config.contactPhone } : {})
          }
        } : {}),
        ...(!company.address && config.legalApproved && config.address ? { address: config.address } : {}) },
      { '@type': 'WebSite', ...site, name: config.companyName, url: url('/'), publisher: operator,
        about: brandRef, inLanguage: ['de', 'en'] }
    );
    webpage.isPartOf = site;
    if (webpage['@type'] === 'Article') {
      webpage.headline = pageData.title;
      webpage.mainEntityOfPage = full;
      webpage.publisher = operator;
    }
    if (page.offering) graph.push({ '@type': 'Service', name: pageData.title, description: pageData.description, url: full, provider: operator, brand: brandRef });
  }
  if (full && breadcrumbs.length) graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map(({ label, href }, index) => ({
      '@type': 'ListItem', position: index + 1, name: label, item: url(href)
    }))
  });
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${noindex ? `<meta name="robots" content="noindex, ${full && page.follow ? 'follow' : 'nofollow'}">` : ''}
  <meta name="theme-color" content="#f3f4f4">
  <meta property="og:type" content="${webpage['@type'] === 'Article' ? 'article' : 'website'}">
  <meta property="og:locale" content="${lang === 'de' ? 'de_DE' : 'en_GB'}">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">${alternatives}
  <link rel="icon" href="${escape(favicon)}">
  <link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/style.css">
  <script type="application/ld+json">${ld}</script>
  ${page.id === 'inquiry' ? `<link rel="stylesheet" href="/css/cell-planner.css?v=2">
  <script src="/js/cell-catalog.js?v=2" defer></script>
  <script src="/js/kuka-model.js" defer></script>
  <script src="/js/keyence-model.js" defer></script>
  <script src="/js/cell-scene.js?v=2" defer></script>
  <script src="/js/cell-planner.js?v=2" defer></script>
  <script src="/js/inquiry.js" defer></script>` : ''}
</head>
<body>
  <a class="skip-link" href="#main-content">${ui.skip}</a>
  <header class="site-header">
    <div class="network-bar"><div class="container">${switcher('step2automation', lang)}</div></div>
    <div class="container header-inner">
      <a class="wordmark" href="${route('home')}">${brandMark}</a>
      <nav class="desktop-nav" aria-label="${ui.nav}">${nav}</nav>
      <div class="header-actions">${language}<a class="btn btn-small header-request" href="${route('inquiry')}">${ui.request}</a></div>
      <details class="mobile-nav" name="s2g-header">
        <summary>${ui.menu}</summary>
        <nav aria-label="${ui.nav}">${nav}${language}<a href="${route('inquiry')}">${ui.request}</a></nav>
      </details>
    </div>
  </header>
  <main id="main-content" tabindex="-1">${breadcrumbs.length ? `
    <nav class="container breadcrumb" aria-label="${ui.crumbs}">
      <ol>${breadcrumbs.map(({ label, href }, index) => `<li>${index === breadcrumbs.length - 1 ? `<span aria-current="page">${escape(label)}</span>` : `<a href="${href}">${escape(label)}</a>`}</li>`).join('')}</ol>
    </nav>` : ''}${body}${page.id === 'home' ? section('step2automation', lang) : ''}
  </main>
  <footer class="site-footer" id="gruppe">
    <div class="container footer-grid">
      <div><a class="wordmark" href="${route('home')}">${brandMark}</a><p>${lang === 'de' ? 'Industrielle Automatisierung und Robotik' : 'Industrial automation and robotics'}</p>
        <address>${escape(config.legalEntity)}${config.address ? `<br>${escape(config.address)}` : ''}
          ${config.contactConfirmed && config.contactEmail ? `<br><a href="mailto:${escape(config.contactEmail)}">${escape(config.contactEmail)}</a>` : ''}</address></div>
      <nav aria-label="${ui.footer}">${['contact', 'projects', 'references'].filter(id => showInNavigation(ctx, id)).map(id => `<a href="${route(id)}">${escape(ctx.byId.get(id)[lang].title)}</a>`).join('')}${legalLinks(lang, routes[lang], ctx.byId, page.id)}</nav>
      ${footer('step2automation', lang)}
    </div>
  </footer>
</body>
</html>
`;
}

module.exports = { escape, layout, legalLinks, previewIcon, roboticsView, sections, showInNavigation, text };
