import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { copyFile, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { productSchema } from '../../scripts/product-schema.cjs';

const file = path => new URL(path, import.meta.url);
const output = file('../dist/werk-ai-player/browser/');
const routes = JSON.parse(await readFile(file('../src/app/routes.json'), 'utf8'));
const config = JSON.parse(await readFile(file('../src/app/site-config.json'), 'utf8'));
const netlify = process.argv.includes('--netlify');
const preview = netlify && process.argv.includes('--preview');
const configuredOrigin = process.env.SITE_URL || (!netlify && config.siteUrl);
const origin = preview || !configuredOrigin ? null : new URL(configuredOrigin);
const isLoopback = origin && ['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname);

if (origin && ((origin.protocol !== 'https:' && !(isLoopback && origin.protocol === 'http:'))
    || origin.pathname !== '/' || origin.search || origin.hash || origin.username || origin.password)) {
  throw new Error('SITE_URL must be an HTTPS origin without a path. HTTP is allowed for loopback testing.');
}
if (netlify && origin && (isLoopback || /(?:^|\.)(?:netlify\.app|werk-ai\.de)\.?$/i.test(origin.hostname))) {
  throw new Error('SITE_URL must be an approved corporate HTTPS domain. Leave it unset for the interim Netlify address.');
}
if (config.studioUrl !== null) {
  const studio = new URL(config.studioUrl);
  if (studio.protocol !== 'https:' || studio.username || studio.password) {
    throw new Error('studioUrl must point to a verified HTTPS website.');
  }
}
if (config.contactEmail !== null && !/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(config.contactEmail)) {
  throw new Error('contactEmail must be one confirmed plain email address.');
}
if (config.release !== null) {
  for (const key of ['version', 'date', 'windows', 'size', 'requirements', 'changelog']) {
    if (typeof config.release[key] !== 'string' || !config.release[key].trim()) {
      throw new Error(`The configured release requires ${key}.`);
    }
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(config.release.date)
      || Number.isNaN(Date.parse(config.release.date))
      || new Date(config.release.date).toISOString().slice(0, 10) !== config.release.date) {
    throw new Error('The release date must be a valid YYYY-MM-DD date.');
  }
  if (!Array.isArray(config.release.files) || config.release.files.length === 0) {
    throw new Error('A published release requires at least one approved Windows file.');
  }
}

async function verifyDownloads(entries, namePattern) {
  const names = new Set();
  for (const entry of entries) {
    if (!namePattern.test(entry.name) || entry.url !== '/downloads/' + entry.name || !/^[a-f0-9]{64}$/i.test(entry.sha256) || names.has(entry.name)) {
      throw new Error('Invalid or duplicate configured download. Use a valid name, local /downloads/ URL and SHA-256.');
    }
    names.add(entry.name);
    const artifact = new URL(entry.url.slice(1), output);
    const metadata = await stat(artifact);
    const digest = createHash('sha256');
    for await (const chunk of createReadStream(artifact)) digest.update(chunk);
    if (!metadata.isFile() || !metadata.size || digest.digest('hex') !== entry.sha256.toLowerCase()) {
      throw new Error(`Artifact SHA-256 mismatch: ${entry.name}`);
    }
  }
}
await verifyDownloads(config.release?.files ?? [], /^WERK-AI-Player(?:-Setup)?\.exe$/);
await verifyDownloads(config.modelDownloads, /^[a-z0-9][a-z0-9_.-]*\.werkai$/i);

await copyFile(new URL('../3rdpartylicenses.txt', output), new URL('3rdpartylicenses.txt', output));
await copyFile(file('../node_modules/@fontsource-variable/manrope/LICENSE'), new URL('manrope-license.txt', output));

const languages = Object.keys(routes);
const entries = [];
const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));
const routePath = (language, key) => [language, routes[language][key]].filter(Boolean).join('/') + '/';
const absolute = relative => escape(new URL(relative, origin).href);

for (const language of languages) {
  for (const key of Object.keys(routes[language])) {
    const path = routePath(language, key);
    const htmlFile = new URL(path + 'index.html', output);
    const errorPage = key === 'notFound';
    const tags = [
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta property="og:image:alt" content="WERK-AI Player">',
      `<meta property="og:locale:alternate" content="${language === 'de' ? 'en_US' : 'de_DE'}">`,
    ];
    if (!origin || errorPage || key === 'business') tags.push(`<meta name="robots" content="noindex, ${origin ? 'follow' : 'nofollow'}">`);
    if (origin && !errorPage) {
      const url = absolute(path);
      const alternates = languages.map(code => ({
        code, url: absolute(routePath(code, key))
      })).concat({ code: 'x-default', url: absolute(routePath('de', key)) });
      tags.push(
        `<link rel="canonical" href="${url}">`,
        ...alternates.map(alternate => `<link rel="alternate" hreflang="${alternate.code}" href="${alternate.url}">`),
        `<meta property="og:url" content="${url}">`,
        `<meta property="og:image" content="${absolute('assets/social.png')}">`,
        `<meta name="twitter:image" content="${absolute('assets/social.png')}">`,
      );
      if (key !== 'business') entries.push(`  <url><loc>${url}</loc>${
        alternates.map(alternate => `<xhtml:link rel="alternate" hreflang="${alternate.code}" href="${alternate.url}"/>`).join('')
      }</url>`);
    }
    const rawHtml = await readFile(htmlFile, 'utf8');
    if (origin && !errorPage && !isLoopback) {
      const title = rawHtml.match(/<title>(.+?)<\/title>/)?.[1];
      tags.push(productSchema('werk-ai-player', language, new URL(path, origin).href, title));
    }
    const html = rawHtml.replace(/(<html\b[^>]*\slang=")[^"]+"/i, `$1${language}"`);
    await writeFile(htmlFile, html.replace('</head>', tags.join('\n') + '\n</head>'));
  }
}

if (netlify) {
  const headers = [
    ...(!origin ? ['X-Robots-Tag: noindex, nofollow'] : []),
    ...(!preview ? ['Strict-Transport-Security: max-age=31536000'] : []),
  ];
  await Promise.all([
    copyFile(new URL(routePath('de', 'notFound') + 'index.html', output), new URL('404.html', output)),
    copyFile(new URL(routePath('en', 'notFound') + 'index.html', output), new URL('en/404.html', output)),
    rm(new URL('index.csr.html', output), { force: true }),
    writeFile(new URL('_headers', output), `/*\n${headers.map(header => '  ' + header + '\n').join('')}`
      + (origin ? '/legal/terms/*\n  X-Robots-Tag: noindex\n' : '')),
  ]);
}
if (origin) {
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    + entries.join('\n') + '\n</urlset>\n';
  await writeFile(new URL('sitemap.xml', output), xml);
  await writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', origin).href}\n`);
  console.log(`SEO metadata and sitemap generated for ${entries.length} indexable pages.`);
} else {
  await writeFile(new URL('robots.txt', output), 'User-agent: *\nDisallow: /\n');
  console.log('Generated the site with noindex metadata.');
}
