// Input: read-only Netlify metadata for a single PR revision. Do not follow redirects to production.
import { readFileSync, writeFileSync } from 'node:fs';
import { load } from 'cheerio';
import registry from '../../STEP2_GROUP_REGISTRY.json' with { type: 'json' };
const [source, sha, output] = process.argv.slice(2);
const { projects } = JSON.parse(readFileSync(source, 'utf8'));
const report = { checkedAt: new Date().toISOString(), sha, sites: {}, errors: [] };
for (const { id, website, websiteEn } of registry.companies) {
  const name = new URL(website).hostname;
  const entry = Object.entries(projects).find(([, site]) => site.domain === name);
  if (!entry || entry[1].state !== 'ready' || entry[1].sha !== sha || entry[1].context !== 'deploy-preview') {
    report.errors.push(id + ' missing preview for this revision');
    continue;
  }
  const [project, deploy] = entry;
  if (!/^[a-z0-9-]+$/.test(project) || !/^[0-9a-f]{24}$/.test(deploy.id)) throw Error('Invalid Netlify deployment');
  const origin = 'https://' + deploy.id + '--' + project + '.netlify.app';
  const site = report.sites[id] = { origin, project, deploy: deploy.id, requests: {} };
  const error = issue => report.errors.push(id + ' ' + issue);
  const routes = [website, websiteEn].map(url => new URL(url).pathname);
  async function check(path, expected) {
    const url = new URL(path, origin);
    if (url.origin !== origin || url.search) throw Error('Unexpected origin or query');
    const r = await fetch(url, { signal: AbortSignal.timeout(20000), redirect: 'manual' });
    const robots = r.headers.get('x-robots-tag') || '';
    const csp = r.headers.has('content-security-policy');
    const nosniff = r.headers.get('x-content-type-options') === 'nosniff';
    const row = site.requests[path] = { status: r.status, robots, csp, nosniff };
    if (expected === 301 && new URL(r.headers.get('location'), origin).href !== origin + path.replace('.html', '/')) error(path + ' redirect');
    if (r.status !== expected) error(path + ' HTTP ' + r.status);
    const text = await r.text();
    if (routes.includes(path)) {
      const $ = load(text, { scriptingEnabled: false });
      row.meta = $('meta[name=robots]').attr('content');
      row.lang = $('html').attr('lang');
      if (!/noindex/i.test(robots + ' ' + row.meta)) error(path + ' indexable');
      if (!csp || !nosniff) error(path + ' headers');
      const en = path === routes[1];
      if (!row.lang?.startsWith(en ? 'en' : 'de') || $('h1').length !== 1) error(path + ' language or heading');
      const peer = routes[en ? 0 : 1];
      const base = new URL($('base').attr('href') || path, origin);
      const links = $('a[href]').toArray().map(a => new URL(a.attribs.href, base).href);
      if (!links.includes(origin + peer)) error(path + ' language switch');
      for (const other of registry.companies.filter(c => c.id !== id)) {
        const target = en ? other.websiteEn : other.website;
        if (!$('.s2g-switch a[href="' + target + '"]').length ||
            !$('.s2g-footer a[href="' + target + '"]').length) error(path + ' link ' + target);
      }
    }
    return text;
  }
  try {
    for (const path of routes) await check(path, 200);
    await check('/step2-qa-missing-404/', 404);
    const robots = await check('/robots.txt', 200);
    site.rules = robots.trim();
    if (id === 'step2part' ? !/GPTBot\s+Disallow: \//i.test(robots) : !/Disallow: \//i.test(robots)) error('robots');
    const xml = await check('/sitemap.xml', id.startsWith('werk-') || id === 'step2elox' ? 404 : 200);
    const entries = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
    site.sitemapUrls = entries.length;
    if (entries.length && (id !== 'step2part' || entries.some(url => !url.startsWith(website)))) error('preview sitemap');
    if (id === 'step2part') {
      for (const path of ['/maschinenpark.html', '/en/maschinenpark.html']) {
        await check(path, 301);
      }
    }
  } catch (e) { error(e.message); }
}
writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
if (report.errors.length) {
  console.error(report.errors);
  process.exitCode = 1;
}
