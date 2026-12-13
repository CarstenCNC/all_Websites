'use strict';

// Shared at build time only. Each site serves its own HTML and self-contained PDFs.
const { createHash } = require('node:crypto');
const { readFileSync, mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const directory = join(__dirname, '../legal/terms');
const source = readFileSync(join(directory, 'terms.json'), 'utf8').replace(/\r\n/g, '\n');
const terms = JSON.parse(source);
const languages = ['de', 'en'];
const file = lang => `step2part-agb-b2b-${terms.version}-${lang}.pdf`;
const files = languages.map(file);
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const get = lang => {
  if (!languages.includes(lang)) throw new Error('Unsupported terms language');
  return terms[lang];
};
const digest = value => createHash('sha256').update(value).digest('hex');

function writeAssets(outDir) {
  const hashes = JSON.parse(readFileSync(join(directory, 'checksums.json'), 'utf8'));
  if (!/^\d{4}-\d{2}-\d{2}$/.test(terms.version) || hashes.source !== digest(source)) {
    throw new Error('B2B terms changed. Check the version and regenerate the PDFs.');
  }
  const dest = join(outDir, 'legal/terms');
  mkdirSync(dest, { recursive: true });
  for (const name of files) {
    const pdf = readFileSync(join(directory, 'output/pdf', name));
    if (digest(pdf) !== hashes.pdf[name]) throw new Error('Unexpected B2B PDF: ' + name);
    writeFileSync(join(dest, name), pdf);
  }
}

function render(lang, { pageHref = '', assetBase = '/' } = {}) {
  const t = get(lang);
  const local = id => escape(pageHref + '#s2t-' + id);
  const download = escape(assetBase + 'legal/terms/' + file(lang));
  return `<div class="s2t" data-terms-version="${terms.version}">
    <div class="s2t-intro">
      <p class="s2t-meta">B2B <span aria-hidden="true">/</span> <time datetime="${terms.version}">${escape(t.edition)}</time></p>
      <p class="s2t-lead">${escape(t.description)}</p>
      <a class="s2t-download" href="${download}" download>${escape(t.download)} (PDF) <span aria-hidden="true">↓</span></a>
    </div>
    <nav class="s2t-index" aria-label="${escape(t.contents)}" id="s2t-index" tabindex="-1">
      <strong>${escape(t.contents)}</strong>
      ${t.topics.map(({heading, sections}, i) => `<a href="${local(i + 1)}"><span>${sections[0].id}–${sections.at(-1).id}</span>${escape(heading)}</a>`).join('\n')}
    </nav>
    ${t.topics.map(({heading, sections}, i) => `<section class="s2t-topic">
      <h2 id="s2t-${i + 1}" tabindex="-1">${escape(heading)}</h2>
      ${sections.map(({id, title, clauses}) => `<h3>${id} · ${escape(title)}</h3>
        ${clauses.map((text, j) => `<p class="s2t-clause"><b>${id}.${j + 1}</b> <span>${escape(text)}</span></p>`).join('\n')}`).join('\n')}
      <a class="s2t-back" href="${local('index')}">${escape(t.back)} <span aria-hidden="true">↑</span></a>
    </section>`).join('\n')}
    <address class="s2t-contact"><strong>${escape(terms.company)}</strong><br>
      ${escape(terms.address)}, ${escape(t.country)}<br>${escape(t.registration)}<br>
      ${escape(terms.email)}
    </address>
  </div>`;
}

module.exports = {
  files, render, writeAssets,
  label: lang => get(lang).label,
  title: lang => get(lang).title,
  description: lang => get(lang).description
};
