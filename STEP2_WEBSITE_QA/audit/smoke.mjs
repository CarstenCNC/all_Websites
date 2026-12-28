// GET only. Never follow links outside a site's explicit public host list.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { lookup } from 'node:dns/promises';
import { load } from 'cheerio';
import robotsParser from 'robots-parser';
import registry from '../../STEP2_GROUP_REGISTRY.json' with { type: 'json' };
import inputs from '../../scripts/site-inputs.json' with { type: 'json' };

const projects = {
  step2industries: ['step2industries', 62, 'step2industrie'],
  step2part: ['step2part-web', 60, 'step2part', 'step2part-vorschau'],
  step2calc: ['step2calc-web', 70, 'step2calc'],
  step2elox: ['step2elox-web', 0],
  step2automation: ['step2automation', 68, 'step2robot'],
  'werk-core': ['werk-core-web', 84, 'werk-core-website'],
  'werk-ai-player': ['werk-ai-player', 28],
  'werk-ai-studio': ['werk-ai-studio', 30]
};
const [output, previous, metadata] = process.argv.slice(2);
if (!output) throw Error('smoke.mjs output.json [previous.json|-] [deploys.json]');
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const prior = previous && previous !== '-' ? read(previous) : null;
const deployments = metadata && read(metadata);
const report = { checkedAt: new Date().toISOString(), sites: {}, findings: {}, alerts: [] };
const active = registry.companies.filter(c => c.publicationStatus === 'public-website');
const agents = ['OAI-SearchBot', 'Googlebot', 'Bingbot', 'PerplexityBot', 'GPTBot', 'Google-Extended', 'ClaudeBot'];
const attr = ($, selector, name) => $(selector).attr(name) || '';
const safe = (url, hosts) => ['https:', 'http:'].includes(url.protocol) && hosts.has(url.host)
  && !url.search && !url.username && !url.password;
async function inspect({ id, website, websiteEn }) {
  const [project, count, ...legacy] = projects[id];
  const { origin, hostname } = new URL(website);
  const apex = hostname.replace(/^www\./, '');
  const alias = project + '.netlify.app';
  const hosts = new Set([apex, 'www.' + apex, alias, ...legacy.map(n => n + '.netlify.app')]);
  const deploy = deployments?.projects[project];
  const site = report.sites[id] = { host: hostname, sha: deploy?.sha ?? null, deploy: deploy?.id ?? null,
    deployCheckedAt: deployments?.time ?? null, dns: {}, requests: {}, crawlers: {}, expected: count };
  const problem = (code, target, severity = 2) => {
    const key = [id, code, target].join(' ');
    report.findings[key] = Math.max(report.findings[key] || 0, severity);
  };
  async function get(url, expected = 200, follow = false) {
    const chain = site.requests[url] = [];
    let next = new URL(url);
    try {
      for (let hop = 0; hop < 6 && safe(next, hosts); hop++) {
        const response = await fetch(next, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
        const { status, headers } = response;
        const row = { url: next.href, status, robots: headers.get('x-robots-tag') };
        if (headers.get('content-type')?.includes('html')) {
          row.csp = headers.has('content-security-policy');
          row.nosniff = headers.get('x-content-type-options') === 'nosniff';
        }
        chain.push(row);
        if (follow && [301,302,303,307,308].includes(status) && headers.has('location')) {
          await response.body?.cancel();
          next = new URL(headers.get('location'), next);
          continue;
        }
        if (status !== expected) problem('HTTP-' + status, url, status >= 500 ? 3 : 2);
        if (hop > 2) problem('long-chain', url, hop);
        const type = headers.get('content-type') || '';
        if (!/html|xml|text\/plain/.test(type)) await response.body?.cancel();
        return { ...row, type, text: response.bodyUsed ? '' : await response.text() };
      }
      problem('redirect-limit-or-outside-scope', url);
    } catch (e) {
      chain.push({ error: e.cause?.code || e.name });
      problem('unreachable', url, 3);
    }
    return { text: '' };
  }
  for (const host of hosts) {
    const row = site.dns[host] = {};
    try { row.system = (await lookup(host, { all: true })).map(r => r.address); }
    catch (e) { row.system = e.code; problem('system-dns', host); }
    try {
      const r = await fetch('https://dns.google/resolve?type=A&name=' + host, { signal: AbortSignal.timeout(5000) });
      row.publicA = (await r.json()).Answer?.filter(a => a.type === 1).map(a => a.data) || [];
      if (!row.publicA.length) problem('public-dns', host);
    } catch { row.publicA = null; problem('resolver-unavailable', host, 1); }
    const old = ![apex, 'www.' + apex, alias].includes(host);
    for (const scheme of ['http', 'https']) {
      const url = scheme + '://' + host + '/';
      if (url === website) continue;
      const r = await get(url, 200, true);
      if (old && r.type?.includes('html')) {
        const $ = load(r.text);
        const row = site.requests[url].at(-1);
        row.canonical = attr($, 'link[rel=canonical]', 'href');
        row.meta = attr($, 'meta[name=robots]', 'content');
        row.stale = /Aeropark\s*1|MeCa[-\s]?Tec|918[\s.-]*45[\s.-]*200/i.test(r.text);
        if (!/noindex/i.test(row.meta + ' ' + r.robots) && r.url !== website) problem('legacy-indexable', url);
      }
      if (r.url !== website) problem(old ? 'legacy-target' : 'alias-target', url, old ? 1 : 2);
    }
  }
  const robots = await get(origin + '/robots.txt');
  const policy = robotsParser(origin + '/robots.txt', robots.text);
  for (const [i, agent] of agents.entries()) {
    const allow = site.crawlers[agent] = policy.isAllowed(website, agent);
    if ((i < 4 || !count) && allow !== !!count) problem('search-policy', agent);
    if ((id === 'step2automation' && i >= 4 || id === 'step2part' && agent === 'GPTBot') && allow)
      problem('training-opt-out', agent);
    if (allow && prior?.sites[id]?.crawlers[agent] === false) problem('new-allow', agent);
  }
  const sitemap = origin + '/sitemap.xml';
  if (policy.getSitemaps().includes(sitemap) !== !!count) problem('robots-sitemap', sitemap);
  const xml = await get(sitemap, count ? 200 : 404);
  const locs = count ? load(xml.text, { xml: true })('url > loc').toArray().map(el => el.children[0]?.data) : [];
  site.actual = locs.length;
  if (new Set(locs).size !== count || locs.length !== count) problem('sitemap-count', sitemap);
  await get(origin + '/step2-qa-missing-404/', 404);
  const paths = new Set([website, websiteEn]);
  const projectPath = inputs.sites[id === 'step2industries' ? 'step2industrie' : id];
  const directory = projectPath + (id === 'step2part' ? '/release/netlify' :
    id === 'werk-ai-player' ? '/dist/werk-ai-player/browser' : '/dist');
  const excluded = new Set();
  for (const file of readdirSync(directory, { recursive: true }).filter(f => f.endsWith('.html'))) {
    const html = readFileSync(directory + '/' + file, 'utf8');
    const url = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
    if (!url?.startsWith(origin + '/') || /[?#]/.test(url)) continue;
    paths.add(url);
    if (/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html)) excluded.add(url);
    if (locs.includes(url) === excluded.has(url)) problem('sitemap-membership', url);
  }
  for (const path of locs) {
    if (!path?.startsWith(origin + '/') || /[?#]/.test(path)) problem('invalid-loc', sitemap);
    else paths.add(path);
  }
  if (count && ![website, websiteEn].every(url => locs.includes(url))) problem('home-missing', sitemap);
  const pairs = new Map(), assets = new Set();
  for (const url of paths) {
    const r = await get(url);
    if (r.status !== 200) continue;
    const $ = load(r.text);
    if (!r.csp || !r.nosniff) problem('headers', url);
    const canonical = $('link[rel=canonical]');
    if (canonical.length !== 1 || canonical.attr('href') !== url) problem('canonical', url);
    const meta = attr($, 'meta[name=robots]', 'content');
    const blocked = s => /noindex/i.test(s) && /nofollow/i.test(s);
    if (count ? /noindex/i.test(meta + ' ' + r.robots) !== excluded.has(url) : !blocked(meta) || !blocked(r.robots)) problem('index-policy', url);
    const lang = attr($, 'html', 'lang').split('-')[0];
    const pair = {};
    for (const key of ['de', 'en', 'x-default']) {
      const tag = $('link[rel=alternate][hreflang="' + key + '"]');
      pair[key] = tag.attr('href');
      if (tag.length !== 1 || !paths.has(pair[key])) problem('alternate-' + key, url);
    }
    if (pair[lang] !== url || pair['x-default'] !== pair.de) problem('language', url);
    pairs.set(url, pair);
    if (/Aeropark\s*1|MeCa[-\s]?Tec|918[\s.-]*45[\s.-]*200/i.test(r.text)) problem('old-identity', url);
    const base = new URL(attr($, 'base', 'href') || url, url);
    $('[srcset]').each((_, el) => {
      for (const part of el.attribs.srcset.split(',')) {
        const file = new URL(part.trim().split(/\s+/)[0], base);
        if (file.origin === origin && !file.search) assets.add(file.href);
      }
    });
    if (url === website || url === websiteEn) {
      for (const peer of active.filter(p => p.id !== id)) {
        const target = peer[lang === 'de' ? 'website' : 'websiteEn'];
        if (!$('.s2g-switch a[href="' + target + '"]').length || !$('.s2g-footer a[href="' + target + '"]').length)
          problem('network-' + peer.id, url);
      }
    }
    $('img[src],script[src],link[rel=stylesheet],meta[property="og:image"],link[rel=preload]').each((_, el) => {
        const ref = el.attribs.src || el.attribs.href || el.attribs.content;
        if (!ref) return;
        const file = new URL(ref, base);
        if (file.origin === origin && !file.search) assets.add(file.href);
    });
  }
  for (const [url, pair] of pairs) for (const alt of [pair.de, pair.en]) {
    const other = pairs.get(alt);
    if (other?.de !== pair.de || other?.en !== pair.en) problem('reciprocity', url);
  }
  for (const asset of assets) {
    const r = await get(asset);
    if (r.status === 200 && /html/.test(r.type)) problem('soft-404', asset);
  }
  const redirects = directory + '/_redirects';
  if (existsSync(redirects)) {
    for (const [, from, to] of readFileSync(redirects, 'utf8').matchAll(/^(\/[\w./-]+)\s+(\/[\w./-]+)\s+30[18]!?/gm)) {
      const r = await get(origin + from, 200, true);
      if (r.url !== origin + to || ![301,308].includes(site.requests[origin + from][0]?.status)) problem('legacy-redirect', from);
    }
  }
}
for (let i = 0; i < active.length; i += 3) await Promise.all(active.slice(i, i + 3).map(inspect));
report.alerts = Object.keys(report.findings).filter(k => report.findings[k] > (prior?.findings[k] || 0));
writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
for (const key of report.alerts) console.error(key);
if (report.alerts.length) process.exitCode = 1;
