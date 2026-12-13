const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { buildPages, renderPage, canonical, escape } = require('./render-site.js');
const { publicFiles } = require('./public-files.js');
const { filePreviewLinks } = require('./file-preview-links.js');
const group = require('../../scripts/group-ui.cjs');
const terms = require('../../scripts/terms.cjs');

const root = path.resolve(__dirname, '..');
const args = new Set(process.argv.slice(2));
const check = args.has('--check');
const pack = args.has('--package');
const staging = args.has('--staging');
const netlify = args.has('--netlify');
const config = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const assets = publicFiles(config);

function originFor(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && url.pathname === '/' && !url.search && !url.hash &&
        !url.username && !url.password && !url.port && url.hostname.includes('.') &&
        !/[%{}]|localhost|^example\.|\.(invalid|test|localhost|example)$/.test(url.hostname)) return url.origin;
  } catch {
    return '';
  }
  return '';
}

const origin = originFor(config.siteUrl);
const errors = [];
if (staging && (pack || check || args.has('--production'))) errors.push('Run --staging separately from production and check commands');
if (config.siteUrl && !origin) errors.push('siteUrl must be a confirmed HTTPS origin');
if (config.domainReady !== undefined && typeof config.domainReady !== 'boolean') errors.push('domainReady must be a boolean');
if (config.industriesUrl && !originFor(config.industriesUrl)) errors.push('industriesUrl must be a confirmed HTTPS origin');
if (config.logoUrl && !assets.some(file => file.startsWith('assets/brand/') && config.logoUrl === '/' + file)) {
  errors.push('logoUrl must refer to a packaged local brand asset');
}
if (config.contactEmail && !/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(config.contactEmail)) errors.push('Invalid contactEmail');
if (config.contactPhone && !/^\+?[\d ()./-]+$/.test(config.contactPhone)) errors.push('Invalid contactPhone');
const requiredFields = ['companyName', 'contactEmail', 'legalEntity', 'address', 'representative',
  'imprintText', 'privacyText', 'imprintTextEn', 'privacyTextEn'];
if (config.domainReady !== false) requiredFields.push('siteUrl');
const flags = ['brandApproved', 'contactConfirmed', 'legalApproved', 'privacyApproved', 'productMediaApproved'];
if (config.showDevelopmentMedia === true) flags.push('developmentMediaApproved');
if (config.logoUrl) flags.push('logoApproved');
const missing = [
  ...requiredFields.filter(field => typeof config[field] !== 'string' || !config[field].trim()).map(field => 'Missing site.config.json: ' + field),
  ...['imprintText', 'privacyText', 'imprintTextEn', 'privacyTextEn'].filter(field => /\[\[/.test(config[field] || '')).map(field => 'Unresolved legal draft marker: ' + field),
  ...flags.filter(field => config[field] !== true).map(field => 'Approval missing: ' + field)
];
const releaseReady = !staging && !missing.length;
const indexable = releaseReady && config.domainReady !== false;
if (args.has('--production') || pack) errors.push(...missing);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

const renderConfig = staging ? { ...config, contactConfirmed: false, projectIntake: false } : config;
const pages = buildPages(renderConfig);
const outputs = new Map();
outputs.set('css/group.css', group.css);
const hashes = new Set();
const languages = ['de', 'en'];
for (const page of pages) {
  for (const lang of languages) {
    const url = canonical(page, lang);
    const file = url.slice(1) + 'index.html';
    if (outputs.has(file)) throw Error('Duplicate route: ' + url);
    const { html, schema } = renderPage(page, lang, pages, renderConfig, indexable ? origin : '');
    if (schema) hashes.add("'sha256-" + crypto.createHash('sha256').update(schema).digest('base64') + "'");
    outputs.set(file, html);
  }
}

// A 404 can be returned from any path. Use absolute local links, no canonical and no schema.
const notFound = { id: 'not-found',
  de: { slug: '', title: 'Seite nicht gefunden', description: 'Die angeforderte Seite ist unter dieser Adresse nicht verfügbar.' },
  en: { slug: '', title: 'Page not found', description: 'The requested page is unavailable at this address.' }
};
for (const lang of languages) {
  const { html } = renderPage(notFound, lang, pages, renderConfig, '');
  outputs.set(lang === 'en' ? 'en/404.html' : '404.html', html);
}

for (const [file, slug, label] of [['impressum.html', '/impressum/', 'Impressum'], ['datenschutz.html', '/datenschutz/', 'Datenschutz']]) {
  const preferred = indexable ? '<link rel="canonical" href="' + escape(origin + slug) + '">' : '';
  outputs.set(file, '<!doctype html>\n<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">' + preferred + '<title>' + label + ' | step2calc</title></head><body><main><h1>' + label + '</h1><a href="' + slug + '">' + label + ' öffnen</a></main></body></html>\n');
}

outputs.set('robots.txt', indexable
  ? 'User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n'
  : 'User-agent: *\nDisallow: /\n');
const sitemapEntries = indexable ? pages.filter(page => !page.noindex).flatMap(page => languages.map(lang => {
  const alternates = [...languages, 'x-default'].map(code => '<xhtml:link rel="alternate" hreflang="' + code +
    '" href="' + escape(origin + canonical(page, code === 'x-default' ? 'de' : code)) + '"/>').join('');
  return '  <url><loc>' + escape(origin + canonical(page, lang)) + '</loc>' + alternates + '</url>';
})).join('\n') : '';
outputs.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  sitemapEntries + '\n</urlset>\n');

const headers = {
  'Content-Security-Policy': [
    "default-src 'self'", ["script-src 'self'", ...hashes].join(' '), "style-src 'self'",
    "img-src 'self'", "font-src 'self'", "connect-src 'self'", "object-src 'none'",
    "base-uri 'none'", "frame-ancestors 'none'", staging ? "form-action 'none'" : "form-action 'self' mailto:",
    ...(releaseReady ? ['upgrade-insecure-requests'] : [])
  ].join('; '),
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': staging ? 'no-referrer' : 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  ...(releaseReady ? { 'Strict-Transport-Security': 'max-age=31536000' } : {}),
  ...(indexable ? {} : { 'X-Robots-Tag': 'noindex, nofollow' }),
  'Cache-Control': staging ? 'private, no-store' : 'no-cache'
};
const assetCache = staging ? headers['Cache-Control'] : 'public, max-age=3600, must-revalidate';
outputs.set('_headers', '/*\n' + Object.entries(headers).map(([name, value]) => '  ' + name + ': ' + value).join('\n') +
  '\n' + ['assets', 'css', 'js'].map(dir => '/' + dir + '/*\n  Cache-Control: ' + assetCache + '\n').join('') +
  (indexable ? '/legal/terms/*\n  X-Robots-Tag: noindex\n' : ''));
const redirectStatus = netlify ? '301!' : '301';
outputs.set('_redirects', `/impressum.html /impressum/ ${redirectStatus}\n/datenschutz.html /datenschutz/ ${redirectStatus}\n` +
  (netlify ? '/en/* /en/404.html 404\n' : ''));
const apacheHeaders = Object.entries(headers).map(([name, value]) => 'Header always set ' + name + ' "' + value + '"').join('\n');
outputs.set('.htaccess', [
  'Options -Indexes', 'DirectoryIndex index.html',
  'ErrorDocument 404 /404.html',
  '<If "%{REQUEST_URI} =~ m#^/en/#">', 'ErrorDocument 404 /en/404.html', '</If>',
  ...(staging ? [
    '# Keep this denial until the staging HTTPS virtual host has verified access protection.',
    'Require all denied'
  ] : [
    '<IfModule mod_rewrite.c>', 'RewriteEngine On',
    'RewriteRule ^impressum\\.html$ /impressum/ [R=301,L]', 'RewriteRule ^datenschutz\\.html$ /datenschutz/ [R=301,L]',
    '</IfModule>'
  ]),
  '<IfModule mod_headers.c>', apacheHeaders,
  ...(indexable ? ['<FilesMatch "\\.pdf$">', 'Header always set X-Robots-Tag "noindex"', '</FilesMatch>'] : []),
  '<FilesMatch "\\.(css|js|svg|png|jpg|jpeg|webp|avif|ico|woff2)$">',
  'Header always set Cache-Control "' + assetCache + '"', '</FilesMatch>', '</IfModule>',
  '<IfModule mod_deflate.c>',
  'AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/xml text/xml text/plain image/svg+xml',
  '</IfModule>', ''
].join('\n'));

function writeOutput(destination, content) {
  if (check) {
    if (!fs.existsSync(destination) || fs.readFileSync(destination, 'utf8').replace(/\r\n/g, '\n') !== content) {
      throw Error(path.relative(root, destination) + ' is stale; run npm run build');
    }
    return;
  }
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.writeFileSync(destination, content);
}

if (!staging && !netlify) {
  if (!check) terms.writeAssets(root);
  for (const [file, content] of outputs) {
    const localPreview = file.endsWith('.html') && !file.endsWith('404.html');
    writeOutput(path.join(root, file), localPreview ? filePreviewLinks(file, content) : content);
  }
}
if (pack || staging) {
  const packageName = staging ? 'staging-dist' : 'dist';
  const target = path.join(root, packageName);
  const stage = fs.mkdtempSync(path.join(root, '.dist-stage-'));
  try {
    const webroot = staging ? path.join(stage, 'webroot') : stage;
    terms.writeAssets(webroot);
    for (const [file, content] of outputs) {
      if (file === 'impressum.html' || file === 'datenschutz.html') continue;
      if (staging && file === '_redirects' && !netlify) continue;
      if (netlify && file === '.htaccess') continue;
      writeOutput(path.join(webroot, file), content);
    }
    for (const file of assets.filter(file => !outputs.has(file))) {
      const destination = path.join(webroot, file);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.copyFileSync(path.join(root, file), destination);
    }
    if (staging && !netlify) {
      const vhost = fs.readFileSync(path.join(root, 'deployment/nginx-staging-vhost.conf.template'), 'utf8');
      writeOutput(path.join(stage, 'nginx-staging-vhost.conf.template'), vhost);
    }
    if (fs.existsSync(target)) {
      if (fs.realpathSync(target) !== path.join(fs.realpathSync(root), packageName)) throw Error('Unsafe package destination');
      fs.rmSync(target, { recursive: true });
    }
    fs.renameSync(stage, target);
  } finally {
    if (fs.existsSync(stage)) fs.rmSync(stage, { recursive: true });
  }
}
console.log((check ? 'Build sync verified' : 'Built ' + (pages.length * languages.length) + ' localized pages') +
  ' · ' + (staging ? 'staging-dist/webroot / noindex / access protection required' :
    releaseReady ? 'release configuration approved' : 'preview / noindex'));
