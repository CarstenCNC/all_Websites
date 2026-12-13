import group from '../../scripts/group-ui.cjs';
import terms from '../../scripts/terms.cjs';
import { appendFile, cp, mkdir, realpath, rm, writeFile } from 'node:fs/promises';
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

export async function build({ output = projectOutput, netlify = false, production = false, ...settings } = readSettings()) {
  const rendererSettings = { ...settings, netlify };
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
  await appendFile(new URL('assets/site.css', output), group.css);
  terms.writeAssets(fileURLToPath(output));
  for (const lang of ['de', 'en']) {
    for (const slug of routes) {
      const prefix = href(lang, slug).slice(1);
      const dir = prefix ? new URL(prefix, output) : output;
      await mkdir(dir, { recursive: true });
      await writeFile(new URL('index.html', dir), renderPage(lang, slug, rendererSettings));
    }
    await writeFile(new URL(`${lang === 'en' ? 'en/' : ''}404.html`, output), renderPage(lang, null, rendererSettings));
  }

  const mapOrigin = settings.siteOrigin || 'http://127.0.0.1:4173';
  const sitemap = ['de', 'en'].flatMap((lang) => routes.filter(slug => slug !== 'agb').map((slug) => `  <url>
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
    const headers = [
      ...(!settings.indexable ? ['X-Robots-Tag: noindex, nofollow'] : []),
      ...(production ? ['Strict-Transport-Security: max-age=31536000'] : []),
    ];
    await writeFile(new URL('_headers', output), `/*\n${headers.map(header => '  ' + header + '\n').join('')}`
      + (settings.indexable ? '/legal/terms/*\n  X-Robots-Tag: noindex\n' : ''));
  }
  console.log(`Built ${routes.length * 2} localized pages and 2 error pages in ${fileURLToPath(output)}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const netlify = process.argv.includes('--netlify');
  if (netlify) {
    const production = process.argv.includes('--production');
    const siteOrigin = production ? process.env.SITE_ORIGIN : undefined;
    const host = siteOrigin ? new URL(siteOrigin).hostname : '';
    const localHosts = ['localhost', '127.0.0.1', '[::1]'];
    if (localHosts.includes(host) || /(?:^|\.)(?:netlify\.app|werk-ai\.de)\.?$/i.test(host)) {
      throw new Error('SITE_ORIGIN must be an approved corporate HTTPS domain. Leave it unset for the interim Netlify address.');
    }
    const settings = readSettings({ SITE_ORIGIN: siteOrigin, SITE_INDEXABLE: String(Boolean(siteOrigin)) });
    await build({ ...settings, netlify, production, contactAvailable: false });
  } else {
    await build();
  }
}
