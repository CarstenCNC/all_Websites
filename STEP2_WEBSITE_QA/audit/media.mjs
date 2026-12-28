// From a built checkout, inventory the public images and unpublished source candidates.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { load } from 'cheerio';
import registry from '../../STEP2_GROUP_REGISTRY.json' with { type: 'json' };
import inputs from '../../scripts/site-inputs.json' with { type: 'json' };

const images = /\.(png|jpe?g|gif|webp|avif|ico|svg)$/i;
const digest = file => createHash('sha256').update(readFileSync(file)).digest('hex');
const list = dir => existsSync(dir) ? readdirSync(dir, { recursive: true }).map(f => f.replaceAll('\\', '/')).sort() : [];
const inventory = [];
const needs = 'Durch freigegebene eigene Aufnahme ersetzen';
const marks = 'Bestehende Markendarstellung. Keine weitere Nutzung abgeleitet';
const evidence = {
  step2industries: 'COMPANY_DATA.md', step2part: 'docs/COMPANY_DATA.md', step2calc: 'PRODUCT_CAPABILITIES.md',
  step2elox: 'README.md', step2automation: 'DESIGN_SYSTEM.md', 'werk-core': 'PRODUCT_CAPABILITIES.md',
  'werk-ai-player': 'README.md', 'werk-ai-studio': 'README.md'
};
function classify(file) {
  if (/\/machines\//.test(file)) return ['Original', file.split('/').pop().replace(/(-400)?\.\w+$/, ''),
    'Firmenprofil, nur step2part DE/EN gemäß data/machines.json', 'Auflösung verbessern, KUKA einzeln zuordnen'];
  if (/feature-tree-light/.test(file)) return ['Softwareaufnahme', 'Merkmalsbaum mit synthetischem STEP-Teil', 'Für Calc und Industries belegt', 'Keiner'];
  if (/mixed-holes|werk-core-/.test(file)) return ['Softwareaufnahme', 'Testdaten – ' + file.split('/').pop(), 'Keine zusätzliche Produktionsfreigabe', 'Produktfreigabe prüfen'];
  if (/cnc-(milling|machining)/.test(file)) return ['Stock', 'Fräser am Metallteil', 'Daniel Smyth, Pexels, Symbolfoto', needs];
  if (/cnc-tending/.test(file)) return ['Stock', 'EGU-Metall, externe CNC-Beschickung', 'CC BY-SA 3.0, kein eigener Betrieb', needs];
  if (/aluminium-study|eloxal-muster|material-icon/.test(file)) return ['KI', 'Studie Natur und Schwarz', 'ImageGen, nur Illustration', needs];
  if (/mill\.webp|lathe\.webp|robot\.webp/.test(file)) return ['KI', 'Bauart ' + file.split('/').pop(), 'ImageGen, kein Bestandsnachweis', needs];
  if (/kuka-|keyence-|robot-cell/.test(file)) return ['KI', 'Roboterzelle / Kamera – ' + file.split('/').pop(), 'Nur als KI-Konzept', needs];
  if (/leitstand-cnc/.test(file)) return ['Illustration', 'CNC-Leitstand', 'Bestandsillustration, SKILL_INVENTORY.md', needs];
  if (/eloxal-oberflaechen|hero-machining|vernetzte-fabrik/.test(file)) return ['unbekannt', file.split('/').pop(), 'Kein Nachweis als eigene Betriebsaufnahme', needs];
  if (/logo|icon|mark\.svg|brand|social\.png|favicon/.test(file)) return ['Illustration', 'Wort-/Bildmarke oder Vorschau', marks, 'Keiner im bisherigen Umfang'];
  return ['Illustration', file.split('/').pop(), 'Projektgrafik, Rechte vor weiterer Nutzung prüfen', 'Bei realer Referenz ersetzen'];
}

for (const { id, website } of registry.companies) {
  const project = inputs.sites[id === 'step2industries' ? 'step2industrie' : id];
  const out = project + (id === 'step2part' ? '/release/netlify' :
    id === 'werk-ai-player' ? '/dist/werk-ai-player/browser' : '/dist');
  const files = list(out);
  if (!files.includes('index.html') && !files.includes('de/index.html')) throw Error('Build missing: ' + project);
  const uses = new Map();
  const origin = new URL(website).origin;
  for (const file of files.filter(f => /\.(css|html)$/i.test(f))) {
    const text = readFileSync(out + '/' + file, 'utf8');
    const page = origin + '/' + file.replace(/index\.html$/, '');
    let base = page;
    function add(raw, kind) {
      if (!raw || /^(data:|#)/.test(raw)) return;
      const url = new URL(raw, base);
      if (!images.test(url.pathname)) return;
      const key = url.origin + url.pathname;
      if (!uses.has(key)) uses.set(key, {});
      (uses.get(key)[kind] ??= new Set()).add(file);
    }
    if (file.endsWith('.html')) {
      const $ = load(text);
      base = new URL($('base').attr('href') || page, page);
      $('img,source,link,meta,video,image').each((_, el) => {
        const a = el.attribs;
        add(a.src || a.href || a.poster || a.content || a['xlink:href'], a.property || a.name || a.rel || el.name);
        for (const src of (a.srcset || a.imagesrcset || '').split(',')) add(src.trim().split(/\s+/)[0], 'srcset');
      });
      $('script[type="application/ld+json"]').each((_, el) => {
        JSON.parse($(el).text(), (_, value) => {
          if (typeof value === 'string' && images.test(value)) add(value, 'JSON-LD');
          return value;
        });
      });
    }
    for (const match of text.matchAll(/url\(\s*["']?([^)"'\s]+)/gi)) add(match[1], 'CSS');
  }
  const sources = ['assets', 'public/assets', 'static/assets'].flatMap(dir =>
    list(project + '/' + dir).filter(f => images.test(f)).map(f => project + '/' + dir + '/' + f));
  if (existsSync(project + '/favicon.ico')) sources.push(project + '/favicon.ico');
  const seen = new Set();
  function record(source, url, sha256) {
    const contexts = uses.get(url) || {};
    const [originType, subject, rights, replacement] = classify(source);
    inventory.push({ id, source, url, sha256, originType, subject, rights, replacement,
      evidence: project + '/' + (source.includes('/machines/') ? 'data/machines.json' : evidence[id]),
      status: !url ? 'außerhalb Paket' : Object.keys(contexts).length ? 'verwendet' : 'im Paket, kein statischer Verweis',
      usage: Object.fromEntries(Object.entries(contexts).map(([k, v]) => [k, [...v]])) });
    uses.delete(url);
  }
  for (const file of files.filter(f => images.test(f))) {
    const sha = digest(out + '/' + file);
    const source = sources.find(f => f.endsWith('/' + file) && digest(f) === sha) ||
      sources.find(f => digest(f) === sha) || out + '/' + file;
    seen.add(source);
    record(source, origin + '/' + file, sha);
  }
  for (const source of sources.filter(f => !seen.has(f))) record(source, null, digest(source));
  if (uses.size) throw Error('Unresolved images: ' + [...uses.keys()]);
}
writeFileSync(process.argv[2], JSON.stringify(inventory, null, 2) + '\n');
console.log(inventory.length, 'files,', inventory.filter(i => i.status === 'verwendet').length, 'referenced');
