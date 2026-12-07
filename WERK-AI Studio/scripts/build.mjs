import { cp, mkdir, realpath, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPage, routes } from '../src/site.mjs';
import { escapeHtml, href } from '../src/util.mjs';

const root = new URL('../', import.meta.url);
const projectOutput = new URL('dist/', root);

export function readSettings(env = process.env) {
  const indexable = env.SITE_INDEXABLE === 'true';
  let siteOrigin;
  if (env.SITE_ORIGIN) {
    const url = new URL(env.SITE_ORIGIN);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
      throw new Error('SITE_ORIGIN must be an HTTP(S) origin without a path, credentials or parameters.');
    }
    siteOrigin = escapeHtml(url.origin);
  }
  if (indexable && !siteOrigin?.startsWith('https://')) {
    throw new Error('SITE_INDEXABLE=true requires an HTTPS SITE_ORIGIN.');
  }
  return { siteOrigin, indexable };
}

export async function build({ output = projectOutput, netlify = false, ...settings } = readSettings()) {
  if (output.href === projectOutput.href) {
    const expected = join(await realpath(root), 'dist');
    let existing;
    try {
      existing = await realpath(projectOutput);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    if (existing && existing !== expected) {
      throw new Error('dist resolves outside the generated project output.');
    }
    if (existing) await rm(projectOutput, { recursive: true });
  }
  await mkdir(output, { recursive: true });
  await cp(new URL('public/', root), output, { recursive: true });
  for (const lang of ['de', 'en']) {
    for (const slug of routes) {
      const prefix = href(lang, slug).slice(1);
      const dir = prefix ? new URL(prefix, output) : output;
      await mkdir(dir, { recursive: true });
      await writeFile(new URL('index.html', dir), renderPage(lang, slug, settings));
    }
    await writeFile(new URL(`${lang === 'en' ? 'en/' : ''}404.html`, output), renderPage(lang, null, settings));
  }

  const mapOrigin = settings.siteOrigin || 'http://127.0.0.1:4173';
  const sitemap = ['de', 'en'].flatMap((lang) => routes.map((slug) => `  <url>
    <loc>${mapOrigin}${href(lang, slug)}</loc>
    <xhtml:link rel="alternate" hreflang="de" href="${mapOrigin}${href('de', slug)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${mapOrigin}${href('en', slug)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${mapOrigin}${href('de', slug)}"/>
  </url>`)).join('\n');
  if (!netlify || settings.indexable) {
    await writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap}\n</urlset>\n`);
  }
  await writeFile(new URL('robots.txt', output), settings.indexable
    ? `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${mapOrigin}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n');
  if (netlify) {
    const header = settings.indexable ? 'Strict-Transport-Security: max-age=31536000' : 'X-Robots-Tag: noindex, nofollow';
    await writeFile(new URL('_headers', output), `/*\n  ${header}\n`);
  }
  console.log(`Built ${routes.length * 2} localized pages and 2 error pages in ${fileURLToPath(output)}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const netlify = process.argv.includes('--netlify');
  if (netlify) {
    const production = process.argv.includes('--production');
    const siteOrigin = production ? process.env.SITE_ORIGIN : undefined;
    if (production && (!siteOrigin || /(?:^|\.)netlify\.app\.?$/i.test(new URL(siteOrigin).hostname))) {
      throw new Error('Netlify production requires SITE_ORIGIN with the approved public HTTPS domain.');
    }
    const settings = readSettings({ SITE_ORIGIN: siteOrigin, SITE_INDEXABLE: String(production) });
    await build({ ...settings, netlify, contactAvailable: false });
  } else {
    await build();
  }
}
