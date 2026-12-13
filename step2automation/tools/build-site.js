const fs = require('node:fs');
const path = require('node:path');
const { escape, layout, legalLinks, previewIcon, roboticsView, text } = require('../templates/layout');
const terms = require('../../scripts/terms.cjs');
const { home } = require('../templates/home');
const { inquiry } = require('../templates/inquiry');
const { generic } = require('../templates/page');
const { keepWords } = require('../../scripts/keep-words.cjs');
const { css: groupCss, footer, switcher } = require('../../scripts/group-ui.cjs');
const { filePreviewLinks } = require('./file-preview-links');
const pages = [...require('../templates/site-pages'), ...require('../data/pages')];

const root = path.resolve(__dirname, '..');
const languages = ['de', 'en'];
const aliases = {
  '/impressum.html': 'imprint', '/datenschutz.html': 'privacy',
  '/maschinenbeschickung/': 'cnc', '/maschinenbeladung/': 'cnc', '/kamerasysteme/': 'vision',
  '/en/machine-loading/': 'cnc', '/en/camera-systems/': 'vision'
};
const hosts = { automation: 'automation', engineering: 'engineering', solutions: 'solutions', company: 'company', knowledge: 'knowledge' };

function confirmedOrigin(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && url.pathname === '/' && !url.search && !url.hash &&
      !url.username && !url.password && !url.port && /^(?:[a-z][a-z0-9-]*\.)+[a-z]{2,63}$/.test(url.hostname) &&
      !/(^|\.)example\.(com|net|org)$|\.(test|localhost|invalid|example)$/.test(url.hostname)) return url.origin;
  } catch {
    return '';
  }
  return '';
}

function validateConfig(config, production) {
  const origin = confirmedOrigin(config.siteUrl);
  const brandMode = config.brandMode ?? 'image';
  const errors = [];
  if (config.siteUrl && !origin) errors.push('siteUrl must be a confirmed HTTPS origin');
  if (config.domainReady !== undefined && typeof config.domainReady !== 'boolean') errors.push('domainReady must be a boolean');
  if (config.contactEmail && !/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(config.contactEmail)) errors.push('contactEmail is invalid');
  if (config.contactPhone && !/^\+?[0-9 ()/-]{5,35}$/.test(config.contactPhone)) errors.push('contactPhone is invalid');
  if (!['image', 'wordmark'].includes(brandMode)) errors.push('brandMode must be image or wordmark');
  if (brandMode === 'wordmark' && config.logoUrl) errors.push('Logo must be empty in wordmark mode');
  if (config.logoUrl && (!/^\/assets\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.(?:png|svg|webp|jpg)$/i.test(config.logoUrl) ||
    !fs.existsSync(path.join(root, config.logoUrl)))) errors.push('logoUrl must refer to an existing local image asset');
  if (production) {
    const required = ['siteUrl', 'companyName', 'contactEmail', 'legalEntity', 'address', 'representative', 'imprintText', 'privacyText', 'imprintTextEn', 'privacyTextEn'];
    if (brandMode === 'image') required.push('logoUrl');
    if (config.logoUrl === previewIcon) errors.push('The preview icon may only be used in previews');
    for (const field of required) {
      if (typeof config[field] !== 'string' || !config[field].trim()) errors.push('Missing site.config.json: ' + field);
    }
    for (const field of ['imprintText', 'privacyText', 'imprintTextEn', 'privacyTextEn']) {
      if (/\[\[/.test(config[field] || '')) errors.push('Unresolved legal draft marker: ' + field);
    }
    const approvals = ['brandApproved', 'contactConfirmed', 'legalApproved', 'privacyApproved'];
    if (config.projectIntake) approvals.push('intakeApproved');
    for (const approval of approvals) {
      if (config[approval] !== true) errors.push('Approval missing: ' + approval);
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return production ? origin : '';
}

function createRoutes() {
  const byId = new Map(pages.map(page => [page.id, page]));
  if (byId.size !== pages.length) throw new Error('Duplicate page ID');
  const routes = Object.fromEntries(languages.map(lang => {
    const localized = pages.map(page => {
      const content = page[lang];
      if (!content?.title || !content.description || !/^(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(content.slug)) {
        throw new Error(`Invalid page data: ${lang}/${page.id}`);
      }
      const prefix = lang === 'de' ? '/' : '/en/';
      return [page.id, prefix + (content.slug ? content.slug + '/' : '')];
    });
    if (new Set(localized.map(([, href]) => href)).size !== pages.length) throw new Error('Duplicate page route for ' + lang);
    return [lang, new Map(localized)];
  }));
  for (const page of pages) {
    for (const id of page.related || []) {
      if (!byId.has(id)) throw new Error(`Unknown related page ${id} on ${page.id}`);
    }
  }
  return { byId, routes };
}

const robots = origin => origin
  ? `User-agent: Googlebot
User-agent: Bingbot
User-agent: OAI-SearchBot
User-agent: PerplexityBot
User-agent: *
Disallow: /api/

User-agent: GPTBot
User-agent: Google-Extended
User-agent: ClaudeBot
Disallow: /

Sitemap: ${origin}/sitemap.xml
`
  : 'User-agent: *\nDisallow: /\n';

function headers(production, domainReady = true) {
  const csp = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'" +
    (production ? '; upgrade-insecure-requests' : '');
  return {
    'Content-Security-Policy': csp,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Cache-Control': 'no-cache',
    ...(production ? { 'Strict-Transport-Security': 'max-age=31536000' } : {}),
    ...(!production || !domainReady ? { 'X-Robots-Tag': 'noindex, nofollow' } : {})
  };
}

function aliasRoutes(routes) {
  return Object.entries(aliases).map(([source, id]) => [source, routes[source.startsWith('/en/') ? 'en' : 'de'].get(id)]);
}

function deploymentFiles(production, domainReady, redirects, netlify) {
  const values = Object.entries(headers(production, domainReady));
  const indexable = production && domainReady !== false;
  const cache = 'public, max-age=3600, must-revalidate';
  const apacheRedirects = redirects.map(([source, target]) =>
    `RedirectMatch 301 "^${source.replaceAll('.', '\\.')}$" "${target}"`).join('\n');
  return {
    _headers: '/*\n' + values.map(([key, value]) => `  ${key}: ${value}\n`).join('') +
      ['assets', 'css', 'js'].map(directory => `/${directory}/*\n  Cache-Control: ${cache}\n`).join('') +
      (indexable ? '/legal/terms/*\n  X-Robots-Tag: noindex\n' : ''),
    _redirects: redirects.map(([source, target]) => `${source} ${target} ${netlify ? '301!' : '301'}`).join('\n') + '\n',
    '.htaccess': 'Options -Indexes\nDirectoryIndex index.html\nErrorDocument 404 /404.html\n' +
      `<IfModule mod_alias.c>\n${apacheRedirects}\n</IfModule>\n<IfModule mod_headers.c>\n` +
      values.map(([key, value]) => `Header always set ${key} "${value}"\n`).join('') +
      (indexable ? '<FilesMatch "\\.pdf$">\nHeader always set X-Robots-Tag "noindex"\n</FilesMatch>\n' : '') +
      `<FilesMatch "\\.(css|js|svg|png|jpg|webp|woff2)$">\nHeader always set Cache-Control "${cache}"\n</FilesMatch>\n</IfModule>\n` +
      '<IfModule mod_deflate.c>\nAddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/xml text/xml text/plain image/svg+xml\n</IfModule>\n'
  };
}

const filename = route => route.slice(1) + (route.endsWith('/') ? 'index.html' : '');

function notFound(lang, links, byId) {
  const german = lang === 'de';
  const title = german ? 'Seite nicht gefunden' : 'Page not found';
  return `<!doctype html>
<html lang="${lang}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><link rel="icon" href="${roboticsView}"><link rel="stylesheet" href="/css/style.css"></head>
<body><header class="network-bar"><div class="container">${switcher('step2automation', lang)}</div></header><main class="container page-shell"><div class="page-heading"><h1>${title}</h1>
<p>${german ? 'Die aufgerufene Adresse ist nicht verfügbar.' : 'The requested address is unavailable.'}</p>
<div class="actions"><a class="btn" href="${german ? '/' : '/en/'}">${text[lang].home}</a><a class="text-link" href="${german ? '/en/' : '/'}" lang="${german ? 'en' : 'de'}">${text[lang].language}</a></div>
</div></main>
<footer class="site-footer"><div class="container"><nav class="error-legal" aria-label="${german ? 'Rechtliches' : 'Legal information'}">${legalLinks(lang, links, byId)}</nav>${footer('step2automation', lang)}</div></footer></body>
</html>\n`;
}

function render(config, production, netlify = false) {
  if (netlify && config.projectIntake) {
    if (production) throw new Error('Netlify static hosting requires projectIntake to be disabled.');
    config = { ...config, projectIntake: false };
  }
  const siteOrigin = validateConfig(config, production);
  const origin = config.domainReady === false ? '' : siteOrigin;
  const { byId, routes } = createRoutes();
  const url = href => origin ? origin + href : '';
  const files = new Map();
  const sitemap = [];
  for (const lang of languages) {
    const route = id => routes[lang].get(id);
    const label = id => byId.get(id)[lang].title;
    const entries = group => pages.filter(page => page.group === group);
    function cards(ids, style = 'cards') {
      return `<div class="${style}">${ids.map(id => style === 'compact-cards'
        ? `<a href="${route(id)}">${escape(label(id))}</a>`
        : `<article class="card"><a href="${route(id)}"><strong>${escape(label(id))}</strong></a><p>${escape(byId.get(id)[lang].description)}</p></article>`).join('')}</div>`;
    }
    for (const [id, href] of routes[lang]) {
      const page = byId.get(id);
      const hub = hosts[page.group];
      const breadcrumbs = id === 'home' ? [] : [
        { href: route('home'), label: text[lang].home },
        ...(hub && hub !== id ? [{ href: route(hub), label: label(hub) }] : []),
        { href, label: id === 'terms' ? terms.label(lang) : label(id) }
      ];
      const noindex = !origin || !!page.noindex;
      const ctx = { byId, routes, label, route, url, entries, cards, config, production, page, lang, breadcrumbs, noindex };
      const renderer = { home, inquiry }[id] || generic;
      files.set(filename(href), keepWords(layout(ctx, renderer(ctx))));
      if (!noindex) {
        const alternates = languages.map(code => `<xhtml:link rel="alternate" hreflang="${code}" href="${url(routes[code].get(id))}"/>`);
        alternates.push(`<xhtml:link rel="alternate" hreflang="x-default" href="${url(routes.de.get(id))}"/>`);
        sitemap.push(`  <url><loc>${url(href)}</loc>${alternates.join('')}</url>`);
      }
    }
  }
  // Netlify redirects aliases at the edge. A flat HTML alias can shadow its
  // directory destination when Netlify normalizes URLs.
  for (const [source, id] of netlify ? [] : Object.entries(aliases)) {
    const lang = source.startsWith('/en/') ? 'en' : 'de';
    const target = routes[lang].get(id);
    const title = byId.get(id)[lang].title;
    const label = lang === 'de' ? 'Weiter zu' : 'Continue to';
    files.set(filename(source), `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><meta http-equiv="refresh" content="0;url=${target}">${origin ? `<link rel="canonical" href="${url(target)}">` : ''}<title>${escape(title)}</title></head><body><main><h1>${escape(title)}</h1><a href="${target}">${label} ${escape(title)}</a></main></body></html>
`);
  }
  files.set('404.html', notFound('de', routes.de, byId));
  files.set('en/404.html', notFound('en', routes.en, byId));
  files.set('robots.txt', robots(origin));
  files.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    sitemap.join('\n') + '\n</urlset>\n');
  const hostingFiles = deploymentFiles(production, config.domainReady, aliasRoutes(routes), netlify);
  if (netlify) delete hostingFiles['.htaccess'];
  for (const [target, content] of Object.entries(hostingFiles)) files.set(target, content);
  return files;
}

function pack(files, target, production = false) {
  const transaction = fs.mkdtempSync(path.join(root, '.package-'));
  const staging = path.join(transaction, 'next');
  const backup = path.join(transaction, 'previous');
  const dest = path.join(root, target);
  try {
    for (const [file, contents] of files) {
      const output = path.join(staging, file);
      fs.mkdirSync(path.dirname(output), { recursive: true });
      fs.writeFileSync(output, contents, 'utf8');
    }
    const excludedIcon = path.join(root, previewIcon);
    for (const entry of ['assets', 'css', 'js', 'LICENSE']) {
      fs.cpSync(path.join(root, entry), path.join(staging, entry), {
        recursive: true,
        filter: source => !production || source !== excludedIcon
      });
    }
    terms.writeAssets(staging);
    fs.appendFileSync(path.join(staging, 'css/style.css'), '\n' + groupCss);
    if (fs.existsSync(dest)) {
      if (!fs.lstatSync(dest).isDirectory()) throw new Error('Package destination is not a directory');
      fs.renameSync(dest, backup);
    }
    try {
      fs.renameSync(staging, dest);
    } catch (error) {
      if (fs.existsSync(backup) && !fs.existsSync(dest)) fs.renameSync(backup, dest);
      throw error;
    }
  } finally {
    if (!fs.existsSync(backup) || !fs.existsSync(staging)) fs.rmSync(transaction, { recursive: true, force: true });
  }
}

function main() {
  const production = process.argv.includes('--production');
  const netlify = process.argv.includes('--netlify');
  const config = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
  const files = render(config, production, netlify);
  if (!process.argv.includes('--check')) {
    const target = production ? 'dist' : 'dist-staging';
    pack(files, target, production);
    console.log(`Generated ${files.size} files plus assets in ${target}`);
    if (!production && !netlify) {
      const local = config.projectIntake ? render({ ...config, projectIntake: false }, false) : files;
      const preview = new Map();
      for (const [file, html] of local) {
        if (file.endsWith('.html')) preview.set(file, filePreviewLinks(file, html));
      }
      preview.set('open.js', "location.replace(new URL('index.html', document.currentScript.src));\n");
      pack(preview, '.file-preview');
      console.log('Dateivorschau aktualisiert. Öffne index.html im Website-Ordner.');
    }
  } else {
    console.log('Configuration and rendering validated');
  }
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { createRoutes, render, headers, aliases, aliasRoutes };
