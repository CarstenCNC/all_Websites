import group from '../../scripts/group-ui.cjs';
import terms from '../../scripts/terms.cjs';
import { productSchema } from '../../scripts/product-schema.cjs';
import { keepWords } from '../../scripts/keep-words.cjs';
import { pages, publicPages } from './content.mjs';
import { renderWidget } from './widgets.mjs';
import { baseDiagram, home, homeMeta } from './home.mjs';
import { editions, releases } from './releases.mjs';
import { escapeHtml as e, href, icon, platformName, productLine, t } from './util.mjs';

export const routes = ['', ...Object.keys(pages)];
const mainNav = ['', 'platform', 'models', 'training', 'knowledge', 'deployment', 'use-cases', 'docs', 'download', 'contact'];
const footerGroups = [
  ['platform', 'models', 'training', 'knowledge', 'deployment'],
  ['use-cases', 'docs', 'hardware', 'download'],
  ['contact', 'security', 'licenses', 'imprint', 'privacy', 'agb'],
];
const moduleIcons = ['layers', 'layers', 'grid', 'database', 'book', 'activity', 'activity', 'code', 'box', 'grid', 'chip', 'code'];

const label = (lang, slug) => slug ? pages[slug][lang].label : t(lang, 'Startseite', 'Home');

function siteLink(lang, slug, active) {
  return `<a href="${href(lang, slug)}"${active === slug ? ' aria-current="page"' : ''}>${e(label(lang, slug))}</a>`;
}

function actionLink(lang, className) {
  const hasInstaller = releases.some(({ type }) => type === 'installer');
  return `<a class="${className}" href="${href(lang, hasInstaller ? 'download' : 'contact')}">${t(lang, 'WERK-AI Studio entdecken', 'Explore WERK-AI Studio')} ${icon('diagonal', 15)}</a>`;
}

function header(lang, slug) {
  const alt = lang === 'de' ? 'en' : 'de';
  const langHref = href(alt, slug === null ? '' : slug);
  return `<header class="site-header"><div class="frame s2g-bar">${group.switcher('werk-ai-studio', lang)}</div>
    <div class="frame header-frame">
      <a class="wordmark" href="${href(lang)}"><img src="/assets/brand.svg" alt="WERK-AI Studio — ${t(lang, 'Startseite', 'Home')}" width="207" height="44"></a>
      <nav class="desktop-nav" aria-label="${t(lang, 'Hauptnavigation', 'Main navigation')}">
        ${mainNav.slice(1, 7).map((item) => siteLink(lang, item, slug)).join('')}
        <details class="nav-more" name="s2g-header"><summary>${t(lang, 'Ressourcen', 'Resources')} ${icon('chevron', 13)}</summary><div class="nav-panel">${['', ...mainNav.slice(7), 'hardware', 'security', 'licenses'].map((item) => siteLink(lang, item, slug)).join('')}</div></details>
      </nav>
      <div class="header-actions">
        <a class="language" href="${langHref}" hreflang="${alt}" lang="${alt}" aria-label="${t(lang, 'EN English', 'DE Deutsch')}">${icon('globe', 16)}${alt.toUpperCase()}</a>
        ${actionLink(lang, 'header-cta')}
      </div>
      <details class="mobile-nav" name="s2g-header"><summary aria-label="${t(lang, 'Hauptnavigation', 'Main navigation')}">${icon('menu', 23)}</summary><nav aria-label="${t(lang, 'Hauptnavigation', 'Main navigation')}">${mainNav.map((item) => siteLink(lang, item, slug)).join('')}${actionLink(lang, 'button button-primary')}</nav></details>
    </div>
  </header>`;
}

function footer(lang) {
  const groups = t(lang, ['Produkt', 'Ressourcen', 'Informationen'], ['Product', 'Resources', 'Information']);
  return `<footer class="site-footer"><div class="frame">
    <div class="footer-main">
      <div class="footer-brand"><a class="wordmark" href="${href(lang)}"><img src="/assets/brand-dark.svg" alt="WERK-AI Studio — ${t(lang, 'Startseite', 'Home')}" width="207" height="44" loading="lazy"></a><p>${e(productLine)}</p><p>${t(lang, 'Deine Daten. Dein Wissen. Deine KI.', 'Your Data. Your Knowledge. Your Intelligence.')}</p>
        <p>${group.overviewLink(lang)}</p>
      </div>
      ${footerGroups.map((group, i) => `<nav aria-label="${groups[i]}"><h2>${groups[i]}</h2>${group.map((slug) => siteLink(lang, slug)).join('')}</nav>`).join('')}
    </div>
    ${group.footer('werk-ai-studio', lang)}
    <div class="footer-bottom"><span>WERK-AI Studio</span><span>${t(lang, 'Produkt in Entwicklung', 'Product in development')}</span></div>
  </div></footer>`;
}

function releaseList(lang) {
  const d = (de, en) => t(lang, de, en);
  if (!releases.length) {
    return `<div class="notice"><strong>${d('Noch keine öffentliche Version', 'No public release yet')}</strong><p>${d('Der Windows-Installer und weitere Programmdateien stehen hier nach Freigabe mit Versionsangabe und SHA-256-Prüfsumme bereit.', 'Once approved, the Windows installer and other program files will be listed here with their version and SHA-256 checksum.')}</p></div>`;
  }
  return `<div class="article-items">${releases.map((release) => `<div class="article-item">
    <h3>${e(release.fileName)}</h3><dl class="release-meta">
      ${[[d('Version', 'Version'), release.version], [d('Veröffentlicht', 'Published'), release.date], [d('Dateigröße', 'File size'), release.size], [d('SHA-256', 'SHA-256'), release.sha256], [d('Systemanforderungen', 'System requirements'), release.requirements?.[lang]], [d('Lizenz', 'License'), release.license?.[lang]], [d('Änderungen', 'Changes'), release.changes?.[lang]]].map(([term, value]) => `<dt>${term}</dt><dd>${e(value)}</dd>`).join('')}
    </dl><a class="button button-primary" href="${e(release.url)}" download>${d('Datei herunterladen', 'Download file')}</a>
  </div>`).join('')}</div>`;
}

function renderSection(lang, slug, section, contactAvailable) {
  const { id, title, body, flow, items, note, links, widget } = section;
  const modules = widget === 'modules';
  const paragraphs = Array.isArray(body) ? body : body ? [body] : [];
  const editionOrder = Object.values(editions);
  return `<section class="article-section" id="${e(id)}" aria-labelledby="${e(id)}-heading">
    <h2 id="${e(id)}-heading">${e(title)}</h2>
    ${paragraphs.map((p) => `<p>${e(p)}</p>`).join('')}
    ${flow?.length ? `<ol class="flow" aria-label="${t(lang, 'Ablauf', 'Workflow')}">${flow.map((step) => `<li>${e(step)}</li>`).join('')}</ol>` : ''}
    ${widget === 'base' ? baseDiagram(lang) : ''}
    ${items?.length ? `<div class="article-items${modules ? ' module-items' : ''}">${items.map(({ title: itemTitle, text, tag, preview }, i) => `<div class="article-item">
      ${modules ? `<span class="feature-icon">${icon(moduleIcons[i])}</span>` : ''}
      <h3>${e(itemTitle)}</h3>${tag ? `<span class="item-tag">${e(tag)}</span>` : ''}<p>${slug === 'download' ? e(text).replace(/\b[\w.-]+\.exe\b/g, '<code class="keep-word">$&</code>') : e(text)}</p>
      ${preview ? `<div class="module-preview"><span>${t(lang, 'Ansichtsbeispiel', 'Example view')}</span><samp>${e(preview)}</samp></div>` : ''}
      ${slug === 'licenses' && editionOrder[i]?.price?.[lang] ? `<p class="edition-price">${e(editionOrder[i].price[lang])}</p>` : ''}
    </div>`).join('')}</div>` : ''}
    ${widget === 'download' ? releaseList(lang) : ''}
    ${['training', 'hardware', 'contact'].includes(widget) ? renderWidget(widget, lang, { privacyUrl: href(lang, 'privacy'), contactAvailable }) : ''}
    ${note ? `<aside class="notice"><p>${e(note)}</p></aside>` : ''}
    ${links?.length ? `<ul class="section-links">${links.map(({ label: linkLabel, url }) => `<li><a href="${e(url)}">${e(linkLabel)} ${icon(url.startsWith('http') ? 'diagonal' : 'arrow', 15)}</a></li>`).join('')}</ul>` : ''}
  </section>`;
}

function article(lang, slug, { label: pageLabel, title, lead, sections }, contactAvailable) {
  const d = (de, en) => t(lang, de, en);
  const hero = `<div class="page-hero"><div class="frame page-hero-inner">
      <nav class="breadcrumbs" aria-label="${d('Brotkrumennavigation', 'Breadcrumb')}"><a href="${href(lang)}">${d('Startseite', 'Home')}</a><span aria-hidden="true">/</span><span aria-current="page">${e(pageLabel)}</span></nav>
      <h1>${e(title)}</h1>${slug === 'agb' ? '' : `<p>${e(lead)}</p>`}
    </div></div>`;
  if (slug === 'agb') return hero + `<div class="frame">${terms.render(lang)}</div>`;
  return `${hero}
    <div class="frame article-layout">
      <aside class="page-sidebar">
        <nav aria-label="${d('Auf dieser Seite', 'On this page')}"><h2>${d('Auf dieser Seite', 'On this page')}</h2><ul>${sections.map(({ id, title: sectionTitle }) => `<li><a href="#${e(id)}">${e(sectionTitle)}</a></li>`).join('')}</ul></nav>
      </aside>
      <div class="article-body">
        ${sections.map((section) => renderSection(lang, slug, section, contactAvailable)).join('')}
        ${['contact', 'imprint', 'privacy'].includes(slug) ? '' : `<div class="article-end"><a class="button button-primary" href="${href(lang, 'contact')}">${d('Produktanfrage', 'Product inquiry')} ${icon('arrow', 17)}</a><a class="text-link" href="${href(lang, slug === 'docs' ? 'platform' : 'docs')}">${d(slug === 'docs' ? 'Plattformübersicht' : 'Technische Dokumentation', slug === 'docs' ? 'Platform overview' : 'Technical documentation')}</a></div>`}
      </div>
    </div>`;
}

function notFound(lang) {
  return `<section class="frame missing"><p>404</p><h1>${t(lang, 'Seite nicht gefunden', 'Page not found')}</h1><p>${t(lang, 'Prüfe die Adresse oder öffne die Startseite.', 'Check the address or go to the home page.')}</p><a class="button button-primary" href="${href(lang)}">${label(lang, '')} ${icon('arrow', 17)}</a></section>`;
}

export function renderPage(lang, slug, { siteOrigin, indexable = false, contactAvailable = true, netlify = false } = {}) {
  const missing = slug === null;
  const page = netlify && publicPages[slug] ? publicPages[slug] : pages[slug];
  const metadata = missing
    ? { title: t(lang, 'Seite nicht gefunden', 'Page not found'), lead: t(lang, 'Diese Seite ist nicht verfügbar.', 'This page is unavailable.') }
    : (slug ? page[lang] : homeMeta[lang]);
  const title = `${metadata.title} | ${platformName}`;
  const hasWidgets = !missing && slug && metadata.sections.some(({ widget }) => ['training', 'hardware', 'contact'].includes(widget));
  return keepWords(`<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(title)}</title>
  <meta name="description" content="${e(metadata.lead)}">
  <meta name="theme-color" content="#172334">
  ${!indexable || missing ? '<meta name="robots" content="noindex, nofollow">' : slug === 'agb' ? '<meta name="robots" content="noindex, follow">' : ''}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${platformName}">
  <meta property="og:locale" content="${lang === 'de' ? 'de_DE' : 'en_US'}">
  <meta property="og:locale:alternate" content="${lang === 'de' ? 'en_US' : 'de_DE'}">
  <meta property="og:title" content="${e(title)}">
  <meta property="og:description" content="${e(metadata.lead)}">
  ${indexable && siteOrigin && !missing ? productSchema('werk-ai-studio', lang, siteOrigin + href(lang, slug), title) : ''}
  ${siteOrigin && !missing ? `<meta property="og:url" content="${siteOrigin}${href(lang, slug)}">
  <meta property="og:image" content="${siteOrigin}/assets/social.png">
  <meta property="og:image:alt" content="WERK-AI Studio">
  <link rel="canonical" href="${siteOrigin}${href(lang, slug)}">
  <link rel="alternate" hreflang="de" href="${siteOrigin}${href('de', slug)}">
  <link rel="alternate" hreflang="en" href="${siteOrigin}${href('en', slug)}">
  <link rel="alternate" hreflang="x-default" href="${siteOrigin}${href('de', slug)}">` : ''}
  <link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/site.css">
  ${hasWidgets ? '<link rel="stylesheet" href="/assets/widgets.css"><script type="module" src="/assets/interactions.js"></script>' : ''}
</head>
<body>
  <a class="skip" href="#main">${t(lang, 'Zum Inhalt', 'Skip to content')}</a>
  ${header(lang, slug)}
  <main id="main" tabindex="-1">${missing ? notFound(lang) : slug ? article(lang, slug, metadata, contactAvailable) : home(lang) + group.section('werk-ai-studio', lang)}</main>
  ${footer(lang)}
</body>
</html>`);
}
