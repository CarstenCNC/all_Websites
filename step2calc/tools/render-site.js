const { topics } = require('../content/topics.mjs');
const { knowledge } = require('../content/knowledge.mjs');
const { homeContent, homeBody } = require('../content/home.js');
const { keepWords } = require('../../scripts/keep-words.cjs');
const group = require('../../scripts/group-ui.cjs');
const terms = require('../../scripts/terms.cjs');

const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);

const labels = {
  de: { skip: 'Zum Inhalt springen', nav: 'Hauptnavigation', crumbs: 'Brotkrumennavigation', home: 'Startseite',
    related: 'Passende Themen', sources: 'Fachquellen', lang: 'English', contact: 'Kontakt',
    knowledge: 'Wissen', more: 'Mehr über step2calc', fallback: 'Die Rechtsinformationen werden für diese Vorschau vorbereitet.' },
  en: { skip: 'Skip to content', nav: 'Main navigation', crumbs: 'Breadcrumbs', home: 'Home',
    related: 'Related topics', sources: 'Technical sources', lang: 'Deutsch', contact: 'Contact',
    knowledge: 'Knowledge', more: 'More about step2calc', fallback: 'Legal information is being prepared for this preview.' }
};

const hubs = {
  product: 'software', solutions: 'solutions', technology: 'technology', knowledge: 'knowledge',
  support: 'support', company: 'company'
};

function canonical(page, lang) {
  const slug = page[lang].slug;
  if (slug && !/^[a-z0-9]+(?:[-/][a-z0-9]+)*$/.test(slug)) throw Error('Invalid slug: ' + slug);
  return (lang === 'en' ? '/en/' : '/') + (slug ? slug + '/' : '');
}

function buildPages(config) {
  const legal = [
    { id: 'imprint', de: ['impressum', 'Impressum', 'Anbieterinformationen zu step2calc.'],
      en: ['legal-notice', 'Legal notice', 'Publisher information for step2calc.'], field: 'imprintText', approved: 'legalApproved' },
    { id: 'privacy', de: ['datenschutz', 'Datenschutz', 'Informationen zum Datenschutz auf der Website von step2calc.'],
      en: ['privacy', 'Privacy', 'Privacy information for the step2calc website.'], field: 'privacyText', approved: 'privacyApproved' }
  ].map(item => {
    const page = { id: item.id, group: 'legal' };
    for (const lang of ['de', 'en']) {
      const [slug, title, description] = item[lang];
      const text = config[item.approved] && config[item.field + (lang === 'en' ? 'En' : '')];
      page[lang] = { slug, title, description, legalText: text || labels[lang].fallback };
    }
    return page;
  });
  const result = [
    { id: 'home', group: 'home', ...homeContent },
    ...topics,
    { id: 'knowledge', group: 'knowledge',
      de: { slug: 'wissen', title: 'Fachwissen zur CNC-Kalkulation', description: 'Praxiswissen, Rechenbeispiele und ein Maschinenstundensatzrechner für die CNC-Fertigung.' },
      en: { slug: 'knowledge', title: 'CNC costing knowledge base', description: 'Practical guidance, worked examples and a machine hourly rate calculator for CNC manufacturing.' } },
    ...knowledge,
    { id: 'contact', group: 'sales',
      de: { slug: 'kontakt', title: 'Kontakt zu step2calc', description: 'Informationen zum Kontakt für Fragen zur CNC-Kalkulationssoftware step2calc.' },
      en: { slug: 'contact', title: 'Contact step2calc', description: 'Contact information for questions about step2calc CNC costing software.' } },
    ...legal,
    { id: 'terms', group: 'legal', noindex: true,
      de: { slug: 'agb', title: terms.title('de'), label: terms.label('de'), description: terms.description('de') },
      en: { slug: 'terms-and-conditions', title: terms.title('en'), label: terms.label('en'), description: terms.description('en') } }
  ];
  if (new Set(result.map(page => page.id)).size !== result.length) throw Error('Duplicate content ID');
  return result;
}

function contactBody(config, lang) {
  const de = lang === 'de';
  const location = config.address ? `<p><strong>${de ? 'Standort' : 'Location'}</strong><br>${escape(config.address)}</p>` : '';
  if (!config.contactConfirmed || !config.contactEmail) {
    return location + '<p>' + (de ? 'Ein direkter Kontaktkanal für step2calc ist derzeit in Vorbereitung.' :
      'A direct contact channel for step2calc is being prepared.') + '</p>';
  }
  const email = escape(config.contactEmail);
  const contact = config.projectContactName ? `<p>${escape(config.projectContactName)}</p>` : '';
  const guidance = de ? 'Beschreiben Sie Ihren Kalkulationsablauf und Ihre Fragen zu step2calc. Bitte senden Sie vor einer Abstimmung keine CAD-Dateien oder vertraulichen Projektunterlagen.' :
    'Describe your costing workflow and any questions about step2calc. Please agree a transfer method before sharing CAD files or confidential project documents.';
  let body = location + contact + `<p><a href="mailto:${email}">${email}</a></p><p>${guidance}</p>`;
  if (config.contactPhone) {
    body += `<p><a href="tel:${escape(config.contactPhone.replace(/[^+\d]/g, ''))}">${escape(config.contactPhone)}</a></p>`;
  }
  if (!config.projectIntake) return body;
  const fields = [
    ['company', de ? 'Firma' : 'Company', 'organization', 'text'],
    ['name', de ? 'Ansprechperson' : 'Contact name', 'name', 'text'],
    ['email', 'E-Mail', 'email', 'email'],
    ['phone', de ? 'Telefon (optional)' : 'Phone (optional)', 'tel', 'tel']
  ];
  return body + `<form id="project-request" data-title="${de ? 'Anfrage zu step2calc' : 'step2calc enquiry'}" action="mailto:${email}" method="post" enctype="text/plain">
    <p>${de ? 'Das Formular öffnet einen E-Mail-Entwurf. Pflichtfelder sind mit * gekennzeichnet. Bitte keine CAD-Dateien oder vertraulichen Projektinformationen mitsenden.' :
      'The form opens an email draft. Required fields are marked with *. Please keep CAD files and confidential project information out of the message.'}</p>
    ${fields.map(([id, label, autocomplete, type]) =>
      `<label for="request-${id}">${label}${id === 'phone' ? '' : ' *'}</label><input id="request-${id}" name="${id}" autocomplete="${autocomplete}" type="${type}" maxlength="200" ${id === 'phone' ? '' : 'required'}>`).join('')}
    <label for="request-message">${de ? 'Ihre Frage' : 'Your question'} *</label>
    <textarea id="request-message" name="message" rows="5" maxlength="1000" required></textarea>
    <button class="btn" type="submit">${de ? 'E-Mail-Entwurf öffnen' : 'Open email draft'}</button>
  </form>`;
}

function linkList(entries, lang, classes = '') {
  return `<ul class="${classes}">${entries.map(entry =>
    `<li><a href="${canonical(entry, lang)}">${escape(entry[lang].label || entry[lang].title)}</a></li>`).join('')}</ul>`;
}

function legalCopy(text) {
  // A URL may wrap between its host and its path segments. Its text stays copyable.
  return escape(text).replace(/https:\/\/[^\s<>]+/g, url =>
    url.replace(/https:\/\/[^/]+|\/[^/]*/g, part => `<span class="url-part">${part}</span>`));
}

function renderPage(page, lang, all, config, origin) {
  const localized = page[lang];
  const ui = labels[lang];
  const otherLang = lang === 'de' ? 'en' : 'de';
  const byId = id => all.find(entry => entry.id === id);
  const url = id => canonical(byId(id), lang);
  const current = canonical(page, lang);
  const home = page.id === 'home';
  const navLinks = ['software', 'solutions', 'technology', 'knowledge', 'support'];
  const navNames = lang === 'de' ? ['Software', 'Lösungen', 'Technologie', 'Wissen', 'Support'] :
    ['Software', 'Solutions', 'Technology', 'Knowledge', 'Support'];
  const brand = escape(config.companyName);
  const mark = config.logoUrl
    ? `<img src="${escape(config.logoUrl)}" width="140" height="32" alt="${brand}">`
    : `<span translate="no">${brand}</span>`;
  const hub = byId(hubs[page.group]);
  const ancestor = hub && hub !== page ? hub : null;
  const trail = home ? [] : [
    { name: ui.home, path: url('home') },
    ...(ancestor ? [{ name: ancestor[lang].title, path: canonical(ancestor, lang) }] : []),
    { name: localized.label || localized.title, path: current }
  ];
  const breadcrumb = trail.length ? `<nav class="crumbs" aria-label="${ui.crumbs}"><ol>${trail.map((item, index) =>
    `<li>${index + 1 === trail.length ? `<span aria-current="page">${escape(item.name)}</span>` :
      `<a href="${item.path}">${escape(item.name)}</a>`}</li>`).join('')}</ol></nav>` : '';
  const related = hub ? all.filter(entry => entry !== page && entry.group === page.group) : [];
  const relatedLinks = localized.related?.map(byId).filter(Boolean) || related;
  const sourcesList = localized.sources?.length ? `<section class="prose-section"><h2>${ui.sources}</h2><ul>${localized.sources.map(source =>
    `<li><a href="${escape(source.url)}">${escape(source.label)}</a></li>`).join('')}</ul></section>` : '';
  const headingClass = /\S{17}/u.test(localized.title) ? ' class="long-title"' : '';
  const pageHeading = `<div class="page-head"><div class="container">${breadcrumb}<h1${headingClass}>${escape(localized.title)}</h1>`;
  const articleBody = `${pageHeading}
    <p class="lead">${escape(localized.description)}</p></div></div>
    <div class="container article-layout"><div class="prose">
    ${(localized.sections || []).map(section => `<section class="prose-section"><h2>${escape(section.title)}</h2>
      ${section.paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}</section>`).join('')}
    ${localized.calculatorMarkup || ''}
    ${localized.legalText ? `<div class="legal-text">${legalCopy(localized.legalText)}</div>` : ''}
    ${page.id === 'contact' ? contactBody(config, lang) : ''}
    ${page.id === 'company' ? manufacturingLink(lang) : ''}
    ${sourcesList}
    ${hub === page && relatedLinks.length ? linkList(relatedLinks, lang, 'topic-links') : ''}
    </div>
    ${ancestor && relatedLinks.length ? `<aside class="related"><h2>${ui.related}</h2>${linkList(relatedLinks.slice(0, 5), lang)}</aside>` : ''}
    </div>`;
  const header = `<a class="skip-link" href="#main-content">${ui.skip}</a>
  <header class="site-header"><div class="group-header-row">${group.switcher('step2calc', lang)}</div><div class="container header-inner">
    <a class="wordmark" href="${url('home')}" aria-label="${brand} · ${ui.home}">${mark}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav" hidden>${lang === 'de' ? 'Menü' : 'Menu'}</button>
    <nav id="main-nav" class="main-nav" aria-label="${ui.nav}">
      ${navLinks.map((id, index) => `<a href="${url(id)}"${page.id === id ? ' aria-current="page"' : ''}>${navNames[index]}</a>`).join('')}
    </nav>
    <a class="language" href="${canonical(page, otherLang)}" hreflang="${otherLang}" lang="${otherLang}">${ui.lang}</a>
  </div></header>`;
  const footer = `<footer class="site-footer"><div class="container footer-inner">
    <div><a class="wordmark" href="${url('home')}">${mark}</a>
      <p>${lang === 'de' ? 'Vom STEP-Modell zur digitalen Bauteilkalkulation.' : 'From STEP model to digital part costing.'}</p>
      ${config.address ? `<p>${config.legalEntity ? escape(config.legalEntity) + '<br>' : ''}${escape(config.address)}</p>` : ''}
      </div>
    <nav aria-label="${ui.more}">${linkList(['company', 'contact', 'imprint', 'privacy', 'terms'].map(byId), lang)}</nav>
  </div>${group.footer('step2calc', lang)}</footer>`;
  let content = articleBody;
  if (home) content = homeBody(lang, url, escape, config) + group.section('step2calc', lang);
  if (page.id === 'terms') content = `${pageHeading}</div></div>
    <div class="container section">${terms.render(lang, { assetBase: '/' })}</div>`;
  if (page.id === 'not-found') content = `${pageHeading}
    <p class="lead">${escape(localized.description)}</p><a class="btn" href="${url('home')}">${ui.home}</a></div></div>`;
  const title = escape(localized.metaTitle || localized.title) + ' | ' + brand;
  const description = escape(localized.description);
  const socialImage = origin + '/assets/visuals/feature-tree-light.png';
  const schema = origin ? structuredData(page, lang, config, origin, trail) : '';
  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">${origin && page.noindex ? '\n  <meta name="robots" content="noindex,follow">' : ''}
  <meta name="theme-color" content="#f5f8f9">
  <meta property="og:type" content="${page.type === 'Article' ? 'article' : 'website'}">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:locale" content="${lang === 'de' ? 'de_DE' : 'en_GB'}">
  ${origin ? `<link rel="canonical" href="${escape(origin + current)}">
  ${['de', 'en', 'x-default'].map(code => `<link rel="alternate" hreflang="${code}" href="${escape(origin + canonical(page, code === 'x-default' ? 'de' : code))}">`).join('\n  ')}
  <meta property="og:url" content="${escape(origin + current)}">${config.showDevelopmentMedia === true ? `
  <meta property="og:image" content="${escape(socialImage)}">
  <meta property="og:image:alt" content="${lang === 'de' ? 'step2calc-Entwicklungsansicht mit einem synthetischen STEP-Modell' : 'step2calc development interface with a synthetic STEP model'}">
  <meta property="og:image:width" content="1440">
  <meta property="og:image:height" content="1080">` : ''}
  <script type="application/ld+json">${schema}</script>` : '<meta name="robots" content="noindex, nofollow">'}
  <link rel="icon" href="${config.logoUrl ? '/assets/brand/step2calc-icon.svg' : '/assets/icons/step-model.svg'}" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/style.css">
  <link rel="stylesheet" href="/css/group.css">
  <script src="/js/main.js" defer></script>
  ${localized.calculatorMarkup ? '<script src="/js/machine-rate.js" defer></script>' : ''}
</head>
<body>
  ${header}
  <main id="main-content" tabindex="-1">${content}</main>
  ${footer}
</body>
</html>
`;
  return { html: keepWords(html.replace(/^[ \t]+$/gm, '')), schema };
}

function manufacturingLink(lang) {
  const url = group.website('step2part', lang);
  if (!url) return '';
  return `<p><a href="${escape(url)}">${lang === 'de' ? 'CNC-Fertigung bei step2part' : 'Explore CNC manufacturing at step2part'}</a></p>`;
}

function structuredData(page, lang, config, origin, trail) {
  const localized = page[lang];
  const url = origin + canonical(page, lang);
  const publisher = config.legalEntity === group.publisher.name
    ? group.publisher
    : { '@type': 'Organization', '@id': origin + '/#organization', name: config.legalEntity };
  const organization = publisher['@id'];
  const webSite = origin + '/#website';
  const softwareId = origin + '/#software';
  const graph = [
    { ...publisher, legalName: config.legalEntity,
      ...(config.address ? { address: config.address } : {}) },
    { '@type': 'WebSite', '@id': webSite, name: config.companyName, url: origin + '/', inLanguage: ['de', 'en'],
      publisher: { '@id': organization } },
    { '@type': page.type === 'AboutPage' ? 'AboutPage' : 'WebPage', '@id': url + '#webpage', name: localized.title,
      url, inLanguage: lang, description: localized.description, isPartOf: { '@id': webSite },
      ...(page.id === 'software' || page.id === 'home' ? { mainEntity: { '@id': softwareId } } : {}) }
  ];
  if (page.id === 'software' || page.id === 'home') graph.push({
    '@type': 'SoftwareApplication', '@id': softwareId, name: 'step2calc', url: origin + '/',
    description: localized.description, applicationCategory: 'BusinessApplication', publisher: { '@id': organization }
  });
  if (page.type === 'Article') graph.push({
    '@type': 'Article', headline: localized.title, description: localized.description,
    inLanguage: lang, url, publisher: { '@id': organization }, mainEntityOfPage: url
  });
  if (trail.length) graph.push({
    '@type': 'BreadcrumbList', itemListElement: trail.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: origin + path
    }))
  });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

module.exports = { buildPages, renderPage, canonical, escape };
