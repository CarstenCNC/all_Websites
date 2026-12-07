import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const mode = process.argv[2];
if (!['production', 'preview'].includes(mode)) throw new Error('Expected production or preview');
const output = path.join(root, mode === 'production' ? 'dist' : 'dist-preview');
const data = name => JSON.parse(readFileSync(path.join(root, 'content', name + '.json'), 'utf8'));
const home = data('home');
const legal = data('legal');

const routes = {
  de: { home: '/', imprint: '/impressum/', privacy: '/datenschutzerklaerung/', error: '/404.html' },
  en: { home: '/en/', imprint: '/en/legal-notice/', privacy: '/en/privacy/', error: '/en/404.html' }
};
const labels = {
  de: { skip: 'Zum Inhalt', home: 'Startseite', switch: 'English', imprint: 'Impressum', privacy: 'Datenschutzerklärung', error: 'Seite nicht gefunden', back: 'Zur Startseite' },
  en: { skip: 'Skip to content', home: 'Home', switch: 'Deutsch', imprint: 'Legal notice', privacy: 'Privacy policy', error: 'Page not found', back: 'Back to the homepage' }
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
    return `<a href="${href}">${url}</a>${match.slice(url.length)}`;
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

function renderHome(lang) {
  const t = home[lang];
  const c = home.contact;
  return `<section class="hero"><div class="shell hero-grid">
    <div class="hero-copy"><p class="eyebrow">${escape(t.tagline)}</p><h1>${escape(t.headline)}</h1>
      <p class="lead">${escape(t.intro)}</p>
      <div class="actions"><a class="button" href="mailto:${escape(c.email)}">${escape(t.emailLabel)}</a>
        <a class="button secondary" href="tel:${escape(c.telephone)}">${escape(t.phoneLabel)}</a></div>
    </div>
    <div class="hero-visual"><img src="${escape(home.heroImage.src)}" width="${Number(home.heroImage.width)}" height="${Number(home.heroImage.height)}" fetchpriority="high" alt="${escape(t.imageAlt)}"></div>
    </div></section>
    <section class="shell contact-panel"><h2>${escape(t.contactHeading)}</h2>
      <address>${escape(c.name)}<br>${escape(c.street)}<br>${escape(c.postalCode)} ${escape(c.city)}</address>
      <div class="contact-links"><a href="tel:${escape(c.telephone)}">${escape(c.phone)}</a>
        <a href="mailto:${escape(c.email)}">${escape(c.email)}</a></div>
    </section>`;
}

function render(lang, page) {
  const l = labels[lang];
  const other = lang === 'de' ? 'en' : 'de';
  const links = routes[lang];
  const title = page === 'home' ? home[lang].title : l[page] + ' | ' + home.brand;
  let content;
  if (page === 'home') content = renderHome(lang);
  else if (page === 'error') content = `<div class="shell legal-content"><h1>${l.error}</h1><p><a href="${links.home}">${l.back}</a></p></div>`;
  else content = renderLegal(lang, page);
  // An unknown URL is not a language equivalent. Link its language switch to the other homepage.
  const alternate = routes[other][page === 'error' ? 'home' : page];
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${escape(title)}</title>
${page === 'home' ? '<meta name="description" content="' + escape(home[lang].description) + '">' : ''}
<link rel="icon" href="${escape(home.logo.src)}" type="image/png"><link rel="stylesheet" href="/assets/site.css">
</head><body>
<a class="skip-link" href="#main">${l.skip}</a>
<header class="site-header"><div class="shell header-inner">
  <a class="wordmark" href="${links.home}" aria-label="${escape(home.brand)} · ${l.home}"><img src="${escape(home.logo.src)}" alt="${escape(home.brand)}" width="${Number(home.logo.width)}" height="${Number(home.logo.height)}"></a>
  <a class="language" lang="${other}" hreflang="${other}" href="${alternate}">${l.switch}</a>
</div></header>
<main id="main">${content}</main>
<footer class="site-footer"><div class="shell footer-inner"><span class="footer-brand">step2part GmbH</span>
  <nav class="footer-nav" aria-label="${lang === 'de' ? 'Rechtliches' : 'Legal information'}">
  <a href="${links.imprint}"${page === 'imprint' ? ' aria-current="page"' : ''}>${l.imprint}</a>
  <a href="${links.privacy}"${page === 'privacy' ? ' aria-current="page"' : ''}>${l.privacy}</a></nav>
</div></footer></body></html>\n`;
}

const pages = [];
for (const [lang, links] of Object.entries(routes)) {
  for (const [page, route] of Object.entries(links)) {
    const file = (route.endsWith('/') ? route + 'index.html' : route).slice(1);
    pages.push({ file, html: render(lang, page) });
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
  for (const asset of [home.logo, home.heroImage]) {
    if (!/^\/assets\/[\w-]+\.(?:png|jpg)$/.test(asset.src) || ![asset.width, asset.height].every(n => Number.isSafeInteger(n) && n > 0)) {
      throw new Error('Expected a local image with positive dimensions');
    }
    copyFileSync(path.join(root, 'public', asset.src.slice(1)), path.join(next, asset.src.slice(1)));
  }
  copyFileSync(path.join(root, 'src/styles.css'), path.join(next, 'assets/site.css'));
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
