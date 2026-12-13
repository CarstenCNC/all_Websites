import group from '../../scripts/group-ui.cjs';
import terms from '../../scripts/terms.cjs';
import { appendFile, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { articles } from '../content/articles.mjs';
import { pages } from '../content/pages.mjs';
import { createRenderer, escape, path } from './render.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = join(root, 'dist');
const filePreviewRoot = '/dateivorschau';
const languages = ['de', 'en'];
const production = 'https://www.werk-core.de';
const defaultApp = 'https://www.app.werk-core.de/';
const screenshots = new Set(['werk-core-dashboard.png', 'werk-core-workflow.png'].map((file) => join(root, 'static', 'assets', file)));
const allPages = [...pages, ...articles.map((article) => ({
  ...article,
  article: true,
  parent: 'insights',
  related: article.de.related,
  de: { ...article.de, slug: `wissen/${article.de.slug}` },
  en: { ...article.en, slug: `insights/${article.en.slug}` },
}))];

function httpsUrl(value, setting) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new Error(`${setting} requires an HTTPS URL without credentials, query or fragment.`);
  }
  return url;
}

async function loadLegal(release, netlify) {
  let legal;
  try {
    const suppliedLegal = release && netlify && process.env.WERK_CORE_LEGAL_JSON;
    const source = suppliedLegal || await readFile(join(root, 'release', 'legal.json'), 'utf8').catch((error) => {
      if (error.code !== 'ENOENT' || !release) throw error;
      return readFile(join(root, 'content', 'legal.json'), 'utf8');
    });
    legal = JSON.parse(source);
  } catch (error) {
    if (error.code === 'ENOENT' && !release) return undefined;
    if (error.code === 'ENOENT' && netlify) {
      throw new Error('Production release requires approved legal copy in WERK_CORE_LEGAL_JSON, release/legal.json or content/legal.json.');
    }
    if (error.code === 'ENOENT') throw new Error('Production release requires approved legal copy in release/legal.json or content/legal.json.');
    if (error instanceof SyntaxError) throw new Error('Approved legal copy must be valid JSON.');
    throw error;
  }
  if (!legal || typeof legal !== 'object' || Array.isArray(legal)) throw new Error('Legal copy must be an object.');
  for (const setting of ['domainReady', 'screenshotsApproved']) {
    if (legal[setting] !== undefined && typeof legal[setting] !== 'boolean') throw new Error(`${setting} must be a boolean.`);
  }
  for (const id of ['imprint', 'privacy']) {
    for (const code of languages) {
      const sections = legal[id]?.[code];
      if (!Array.isArray(sections) || sections.length === 0 || sections.some((section) =>
        !section || typeof section.title !== 'string' || !section.title.trim() || typeof section.text !== 'string' || !section.text.trim())) {
        throw new Error(`Legal copy requires non-empty ${id}.${code} sections with title and text.`);
      }
      if (release && sections.some(({ title, text }) => /\[\[/.test(title) || /\[\[/.test(text))) {
        throw new Error(`Legal copy contains an unresolved draft marker in ${id}.${code}.`);
      }
    }
  }
  if (release && legal.approved !== true) throw new Error('Production release requires approved=true in the legal copy.');
  return legal;
}

async function build() {
  const release = process.argv.includes('--release');
  const netlify = process.argv.includes('--netlify');
  const site = httpsUrl(process.env.SITE_URL ?? production, 'SITE_URL');
  if (site.pathname !== '/' || (release && site.origin !== production)) {
    throw new Error(`SITE_URL must be an origin. Production requires ${production}.`);
  }
  const app = process.env.SITE_APP_URL === '' ? undefined : httpsUrl(process.env.SITE_APP_URL ?? defaultApp, 'SITE_APP_URL');
  if (app?.origin === site.origin || app?.hostname.replace(/^www\./, '') === 'werk-core.de') {
    throw new Error('SITE_APP_URL must point to a separate application host.');
  }

  const ids = new Set(allPages.map(({ id }) => id));
  const routes = new Set();
  if (ids.size !== allPages.length) throw new Error('Duplicate content ID.');
  for (const page of allPages) {
    for (const language of languages) {
      const info = page[language];
      if (!info.title || !info.description || (info.slug && !/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(info.slug))) {
        throw new Error(`Invalid content for ${page.id} (${language}).`);
      }
      const route = path(page, language);
      if (routes.has(route)) throw new Error(`Duplicate route ${route}.`);
      routes.add(route);
    }
    if ([...(page.related ?? []), ...(page.parent ? [page.parent] : [])].some((id) => !ids.has(id))) {
      throw new Error(`Unknown content reference on ${page.id}.`);
    }
  }

  const legal = await loadLegal(release, netlify);
  const indexable = release && legal.domainReady !== false;
  const showScreenshots = release ? legal.screenshotsApproved === true : !netlify;
  const rendererOptions = { siteUrl: site.origin, appUrl: app?.href, legal, indexable, showScreenshots };
  const render = createRenderer(allPages, rendererOptions);
  const renderFilePreview = release || netlify ? undefined : createRenderer(allPages, { ...rendererOptions, filePreviewRoot });
  const files = new Map();
  for (const page of allPages) {
    for (const language of languages) {
      const filename = `${path(page, language)}index.html`;
      files.set(filename, render(page, language));
      if (renderFilePreview) files.set(filePreviewRoot + filename, renderFilePreview(page, language));
    }
  }
  const missing = {
    id: 'missing',
    de: { slug: '404.html', title: 'Seite nicht gefunden', description: 'Die gesuchte Seite ist unter dieser Adresse nicht verfügbar.' },
    en: { slug: '404.html', title: 'Page not found', description: 'The page you requested is unavailable at this address.' },
  };
  for (const code of languages) files.set(code === 'de' ? '/404.html' : '/en/404.html', render(missing, code));

  const sitemap = indexable ? allPages.filter((page) => page.id !== 'terms').flatMap((page) => languages.map((language) => {
    const url = (code) => escape(site.origin + path(page, code));
    return `  <url><loc>${url(language)}</loc>${languages.map((code) => `\n    <xhtml:link rel="alternate" hreflang="${code}" href="${url(code)}"/>`).join('')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url('de')}"/>\n  </url>`;
  })).join('\n') : '';
  if (release) files.set('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap}\n</urlset>\n`);
  files.set('/robots.txt', indexable ? `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');

  // Only reset the fixed generated child of this project, after content has validated.
  await rm(output, { recursive: true, force: true });
  await cp(join(root, 'static'), output, {
    recursive: true,
    filter: (source) => (showScreenshots || !screenshots.has(source)) && (!netlify || source !== join(root, 'static', '.htaccess')),
  });
  await appendFile(join(output, 'assets', 'site.css'), group.css);
  terms.writeAssets(output);
  if (netlify) {
    const headers = await readFile(join(output, '_headers'), 'utf8');
    const contextHeaders = [
      ...(release ? ['Strict-Transport-Security: max-age=31536000'] : []),
      ...(!indexable ? ['X-Robots-Tag: noindex, nofollow'] : []),
    ];
    await writeFile(join(output, '_headers'), `${headers.trimEnd()}\n  ${contextHeaders.join('\n  ')}\n`);
  }
  if (indexable) await appendFile(join(output, '_headers'), '\n/legal/terms/*\n  X-Robots-Tag: noindex\n');
  await Promise.all([...files].map(async ([route, contents]) => {
    const filename = join(output, route.slice(1));
    await mkdir(join(filename, '..'), { recursive: true });
    await writeFile(filename, contents);
  }));
  console.log(`${release ? 'Release' : 'Preview'}: ${routes.size} pages in dist/.`);
}

build().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
