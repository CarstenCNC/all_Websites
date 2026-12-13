import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import group from '../../scripts/group-ui.cjs';
import terms from '../../scripts/terms.cjs';
import { keepWords } from '../../scripts/keep-words.cjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const mode = process.argv[2];
if (!['production', 'preview'].includes(mode)) throw new Error('Expected production or preview');
const output = path.join(root, mode === 'production' ? 'dist' : 'dist-preview');
const data = name => JSON.parse(readFileSync(path.join(root, 'content', name + '.json'), 'utf8'));
const home = data('home');
const legal = data('legal');
const editorial = data('pages');
const site = group.website('step2elox', 'de');
if (home.contact.name !== home.brand + ' · ' + group.publisher.name) {
  throw new Error('Review the step2elox website operator before publishing');
}

const routePairs = {
  home: ['/', '/en/'],
  anodising: ['/eloxieren/', '/en/anodising/'],
  hard: ['/hartcoatieren/', '/en/hard-anodising/'],
  inquiry: ['/anfrage/', '/en/enquiry/'],
  imprint: ['/impressum/', '/en/legal-notice/'],
  privacy: ['/datenschutzerklaerung/', '/en/privacy/'],
  terms: ['/agb/', '/en/terms-and-conditions/'],
  error: ['/404.html', '/en/404.html']
};
const routes = Object.fromEntries(['de', 'en'].map((lang, i) =>
  [lang, Object.fromEntries(Object.entries(routePairs).map(([page, pair]) => [page, pair[i]]))]));
const labels = {
  de: { skip: 'Zum Inhalt', home: 'Startseite', switch: 'English', imprint: 'Impressum', privacy: 'Datenschutzerklärung', error: 'Seite nicht gefunden', back: 'Zur Startseite', nav: 'Hauptnavigation', legal: 'Rechtliches', anodising: 'Eloxieren', hard: 'Hartcoatieren', inquiry: 'Bauteil anfragen', compare: 'Verfahren vergleichen', variants: 'Ausführungen', colour: ['Natur', 'Schwarz'], guide: 'Zur Anfrage-Checkliste', email: 'E-Mail mit Vorlage öffnen', finish: 'Verfahren', location: 'Varel, Niedersachsen', contact: 'Kontakt' },
  en: { skip: 'Skip to content', home: 'Home', switch: 'Deutsch', imprint: 'Legal notice', privacy: 'Privacy policy', error: 'Page not found', back: 'Back to the homepage', nav: 'Main navigation', legal: 'Legal information', anodising: 'Anodising', hard: 'Hard anodising', inquiry: 'Enquire about a part', compare: 'Compare processes', variants: 'Finishes', colour: ['Natural', 'Black'], guide: 'View enquiry checklist', email: 'Open email template', finish: 'Processes', location: 'Varel, Germany', contact: 'Contact' }
};

function escape(value) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Missing website text');
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function legalText(text) {
  // Only hyperlink the explicit email addresses and source URLs supplied in the notice.
  return escape(text).replace(/https:\/\/[^\s<>()]+|[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi, match => {
    const url = match.replace(/[.,]+$/, '');
    const href = url.startsWith('https://') ? url : 'mailto:' + url;
    const label = url.startsWith('https://')
      ? url.replace(/https:\/\/[^/]+|\/[^/]*/g, part => `<span class="url-part">${part}</span>`)
      : url;
    return `<a href="${href}">${label}</a>${match.slice(url.length)}`;
  }).replaceAll('\n', '<br>');
}

function renderLegal(lang, page) {
  const sections = legal[lang][page];
  if (!Array.isArray(sections) || !sections.length) throw new Error(`Missing ${lang} ${page}`);
  return `<article class="shell legal-content"><h1>${labels[lang][page]}</h1>
    ${sections.map(({ title, paragraphs }) => {
      if (!Array.isArray(paragraphs) || !paragraphs.length) throw new Error('Missing legal paragraphs');
      return `<section><h2>${escape(title)}</h2>${paragraphs.map(p => '<p>' + legalText(p) + '</p>').join('\n')}</section>`;
    }).join('\n')}</article>`;
}

function materialImage(lang) {
  const img = home.heroImage;
  return `<img src="${img.src}" srcset="${img.small} 650w, ${img.src} 1300w" sizes="(max-width: 50rem) 100vw, 53vw" width="${img.width}" height="${img.height}" fetchpriority="high" alt="${escape(home[lang].imageAlt)}">`;
}

function button(href, text) {
  return `<a class="button" href="${escape(href)}"><span>${escape(text)}</span><span aria-hidden="true">↗</span></a>`;
}

function renderHome(lang) {
  const t = home[lang], l = labels[lang], links = routes[lang];
  return `<section class="hero"><div class="hero-inner">
    <div class="hero-copy"><p class="location">${escape(t.tagline)}</p><h1>${escape(t.headline)}</h1>
    <p class="lead">${escape(t.intro)}</p><div class="actions">${button(links.inquiry,l.inquiry)}
    <a class="text-link" href="#verfahren">${l.compare}<span aria-hidden="true">↓</span></a></div></div>
    <figure class="hero-photo">${materialImage(lang)}
    <figcaption>${escape(t.imageCaption)}</figcaption></figure></div></section>
    <section class="shell processes section" id="verfahren"><div class="section-intro">
    <h2>${escape(t.processHeading)}</h2><p>${escape(t.processIntro)}</p></div>
    <div class="process-grid">${t.services.map(s => `<a class="process-link" href="${links[s.page]}">
      <div class="process-media">${s.page === 'anodising'
        ? `<img src="${home.heroImage.small}" srcset="${home.heroImage.small} 650w, ${home.heroImage.src} 1300w" sizes="(max-width: 43rem) 90vw, 46vw" width="${home.heroImage.width}" height="${home.heroImage.height}" loading="lazy" decoding="async" alt="">`
        : `<img src="${home.finishImage.src}" width="${home.finishImage.width}" height="${home.finishImage.height}" loading="lazy" decoding="async" alt="${escape(t.materialAlt)}">`}</div>
      <div class="process-details"><h3 id="process-${s.page}">${escape(s.name)}</h3><p>${escape(s.summary)}</p>
      <span class="read-link" id="link-${s.page}">${escape(s.link)}<span aria-hidden="true">→</span></span></div></a>`).join('')}</div></section>
    <section class="shell prepare"><div class="prepare-inner">
    <h2>${escape(t.materialHeading)}</h2><div><p>${escape(t.materialText)}</p>
    <a class="text-link" href="${links.inquiry}">${l.guide}<span aria-hidden="true">→</span></a></div></div></section>`;
}

function listOfTopics(topics) {
  return `<dl class="topics">${topics.map(({title,text}) => `<div><dt>${escape(title)}</dt><dd>${escape(text)}</dd></div>`).join('')}</dl>`;
}

function breadcrumb(lang, current) {
  return `<p class="breadcrumb"><a href="${routes[lang].home}">${labels[lang].home}</a><span aria-hidden="true"> / </span>${escape(current)}</p>`;
}

function renderProcess(lang, page) {
  const t = editorial[lang][page], l = labels[lang], links = routes[lang];
  const other = page === 'hard' ? 'anodising' : 'hard';
  const machining = group.website('step2part', lang);
  const machiningLabel = lang === 'de' ? 'CNC-Bauteil bei step2part fertigen lassen' : 'CNC part manufacturing at step2part';
  return `<article itemprop="mainEntity" itemscope itemtype="https://schema.org/Service"><header class="sub-hero"><div class="shell sub-intro">
    ${breadcrumb(lang,l[page])}<h1 itemprop="name">${escape(t.heading)}</h1><p class="lead" itemprop="description">${escape(t.intro)}</p>
    </div></header><div class="shell section"><h2>${l.variants}</h2>
    <div class="variant-grid">${t.variants.map((v,i)=>`<section class="variant"><div class="swatch ${i ? 'black' : 'natural'}" aria-hidden="true"></div>
      <h3>${escape(v.title)}</h3><p>${escape(v.text)}</p></section>`).join('')}</div></div>
    <section class="technical"><div class="shell technical-inner"><h2>${escape(t.planningHeading)}</h2>${listOfTopics(t.planning)}</div></section>
    <div class="shell next-actions">${button(links.inquiry,l.inquiry)}<a class="text-link" href="${links[other]}">${l[other]}<span aria-hidden="true">→</span></a>
    ${machining ? `<a class="text-link" href="${escape(machining)}">${machiningLabel}<span aria-hidden="true">↗</span></a>` : ''}</div></article>`;
}

function renderInquiry(lang) {
  const t = editorial[lang].inquiry, l = labels[lang];
  const href = 'mailto:'+home.contact.email+'?subject='+encodeURIComponent(t.emailSubject)+'&body='+encodeURIComponent(t.emailBody);
  return `<article><header class="sub-hero"><div class="shell sub-intro">${breadcrumb(lang,l.inquiry)}
    <h1>${escape(t.heading)}</h1><p class="lead">${escape(t.intro)}</p>
    <div class="actions">${button(href,l.email)}<a class="text-link" href="tel:${home.contact.telephone}">${home.contact.phone}</a></div></div></header>
    <section class="shell section technical-inner"><h2>${escape(t.checklistHeading)}</h2>${listOfTopics(t.checklist)}</section>
    <section class="technical"><div class="shell technical-inner"><h2>${escape(t.faqHeading)}</h2><div class="faq">
    ${t.faq.map(q=>`<details><summary>${escape(q.title)}</summary><p>${escape(q.text)}</p></details>`).join('')}</div></div></section></article>`;
}

function pageMetadata(lang, page, title, description) {
  if (mode !== 'production' || page === 'error' || !site) return '';
  const url = language => escape(new URL(routes[language][page], site).href);
  return `<link rel="canonical" href="${url(lang)}">
<link rel="alternate" hreflang="de" href="${url('de')}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="alternate" hreflang="x-default" href="${url('de')}">
<meta property="og:url" content="${url(lang)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${escape(home.brand)}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:locale" content="${lang === 'de' ? 'de_DE' : 'en_GB'}">
${description ? `<meta property="og:description" content="${escape(description)}">` : ''}
<meta property="og:image" content="${escape(new URL(home.heroImage.src, site).href)}">
<meta property="og:image:alt" content="${escape(home[lang].imageAlt)}">`;
}

function render(lang, page) {
  const l = labels[lang];
  const other = lang === 'de' ? 'en' : 'de';
  const links = routes[lang];
  const text = page === 'terms'
    ? { title: terms.title(lang) + ' | ' + home.brand, description: terms.description(lang) }
    : page === 'home' ? home[lang] : editorial[lang][page];
  const title = text?.title ?? l[page] + ' | ' + home.brand;
  let content;
  if (page === 'home') content = renderHome(lang) + group.section('step2elox', lang);
  else if (page === 'inquiry') content = renderInquiry(lang);
  else if (page === 'anodising' || page === 'hard') content = renderProcess(lang,page);
  else if (page === 'terms') content = `<article class="shell terms-content">${breadcrumb(lang, terms.label(lang))}<h1>${escape(terms.title(lang))}</h1>${terms.render(lang)}</article>`;
  else if (page === 'error') content = `<div class="shell legal-content"><h1>${l.error}</h1><p><a href="${links.home}">${l.back}</a></p></div>`;
  else content = renderLegal(lang,page);
  const c = home.contact;
  const alternate = routes[other][page === 'error' ? 'home' : page];
  const current = key => key === page ? ' aria-current="page"' : '';
  return `<!doctype html>
<html lang="${lang}" itemscope itemtype="https://schema.org/WebPage"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>${escape(title)}</title>
<meta itemprop="name" content="${escape(title)}">
<meta itemprop="inLanguage" content="${lang}">
${text?.description ? '<meta name="description" content="' + escape(text.description) + '">' : ''}
${pageMetadata(lang, page, title, text?.description)}
<link rel="icon" href="${home.logo.src}" type="image/png"><link rel="stylesheet" href="/assets/site.css">
</head><body><a class="skip-link" href="#main">${l.skip}</a>
<header class="site-header" itemprop="isPartOf" itemscope itemtype="https://schema.org/WebSite"><div class="network-bar"><div class="shell">${group.switcher('step2elox', lang)}</div></div><div class="shell header-inner">
  <meta itemprop="name" content="${escape(home.brand)}">
  <a class="wordmark" itemprop="url" href="${links.home}" aria-label="${home.brand} · ${l.home}"><img src="${home.logo.src}" alt="${home.brand}" width="${home.logo.width}" height="${home.logo.height}"></a>
  <nav class="main-nav" aria-label="${l.nav}">${['anodising','hard','inquiry'].map(key=>`<a href="${links[key]}"${current(key)}>${l[key]}</a>`).join('')}</nav>
  <a class="language" lang="${other}" hreflang="${other}" aria-label="${other.toUpperCase()} · ${l.switch}" href="${alternate}">${other.toUpperCase()}</a>
</div></header><main id="main">${content}</main>
<footer class="site-footer"><div class="shell"><div class="footer-main" itemprop="publisher" itemscope itemtype="https://schema.org/Organization" itemid="${escape(group.publisher['@id'])}">
  <div><h2>${escape(home[lang].contactHeading)}</h2><address><span itemprop="brand" itemscope itemtype="https://schema.org/Brand"${site ? ` itemid="${escape(site)}#brand"` : ''}><span itemprop="name">${escape(home.brand)}</span></span> &middot; <span itemprop="name">${escape(group.publisher.name)}</span><br>
    <span itemprop="address" itemscope itemtype="https://schema.org/PostalAddress"><span itemprop="streetAddress">${escape(c.street)}</span><br><span itemprop="postalCode">${escape(c.postalCode)}</span> <span itemprop="addressLocality">${escape(c.city)}</span></span></address></div>
  <div class="footer-contact"><a href="mailto:${c.email}"><span itemprop="email">${c.email}</span></a><a href="tel:${c.telephone}"><span itemprop="telephone">${c.phone}</span></a></div>
  </div>${group.footer('step2elox', lang)}<div class="footer-base"><a href="${links.home}">${l.back}</a><nav aria-label="${l.legal}"><a href="${links.imprint}"${current('imprint')}>${l.imprint}</a><a href="${links.privacy}"${current('privacy')}>${l.privacy}</a><a href="${links.terms}"${current('terms')}>${escape(terms.label(lang))}</a></nav></div></div></footer>
</body></html>\n`;
}

const pages = [];
for (const [lang, links] of Object.entries(routes)) {
  for (const [page, route] of Object.entries(links)) {
    const file = (route.endsWith('/') ? route + 'index.html' : route).slice(1);
    pages.push({ file, html: keepWords(render(lang, page)) });
  }
}

// Assemble and validate before replacing the previous successful build. Concurrent builds
// of the same context cannot replace each other's output.
const lock = path.join(root, '.build-lock-' + mode);
mkdirSync(lock);
const work = mkdtempSync(path.join(root, '.build-' + mode + '-'));
const next = path.join(work, 'next');
const previous = path.join(work, 'previous');
try {
  mkdirSync(path.join(next, 'assets'), { recursive: true });
  for (const asset of [home.logo.src, home.heroImage.src, home.heroImage.small, home.finishImage.src,
    '/assets/barlow-semi-condensed-600.woff2', '/assets/barlow-license.txt']) {
    if (!/^\/assets\/[\w-]+\.(?:png|jpg|webp|woff2|txt)$/.test(asset)) throw new Error('Expected local asset');
    copyFileSync(path.join(root, 'public', asset.slice(1)), path.join(next, asset.slice(1)));
  }
  const siteCss = readFileSync(path.join(root, 'src/styles.css'), 'utf8');
  writeFileSync(path.join(next, 'assets/site.css'), siteCss + '\n' + group.css);
  terms.writeAssets(next);
  copyFileSync(path.join(root, 'src/_headers'), path.join(next, '_headers'));
  writeFileSync(path.join(next, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  for (const { file, html } of pages) {
    const target = path.join(next, file);
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, html);
  }
  if (existsSync(output)) renameSync(output, previous);
  try {
    renameSync(next, output);
  } catch (error) {
    if (existsSync(previous)) renameSync(previous, output);
    throw error;
  }
  rmSync(previous, { recursive: true, force: true });
} finally {
  if (!existsSync(previous)) rmSync(work, { recursive: true, force: true });
  rmSync(lock, { recursive: true, force: true });
}
console.log(`step2elox · ${mode} · ${pages.length} HTML files · ${path.basename(output)}`);
