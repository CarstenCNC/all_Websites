// Render at build time. Published pages do not contact another STEP2 site to render.
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { companies, group } = require('../STEP2_GROUP_REGISTRY.json');
const css = readFileSync(join(__dirname, 'group-ui.css'), 'utf8').replace(/\r\n/g, '\n');
const records = new Map(companies.map(company => [company.id, company]));
const operator = records.get(group.websiteOperatorId);
const publisher = {
  '@type': 'Organization',
  '@id': operator.website + '#organization',
  name: operator.legalName,
  url: operator.website,
  address: operator.operatorLocation,
  email: operator.contact.email,
  telephone: operator.contact.phone
};
const esc = value => String(value).replace(/[&<>"']/g, ch =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

function website(id, lang) {
  const record = records.get(id);
  if (!record || record.publicationStatus !== 'public-website') return null;
  const url = lang === 'en' ? record.websiteEn : record.website;
  if (!url) return null;
  const target = new URL(url);
  if (target.protocol !== 'https:' || target.username || target.password ||
      target.origin !== new URL(record.website).origin) {
    throw new Error('Invalid public STEP2 URL for ' + id);
  }
  return target.href;
}

function destination(company, lang) {
  const url = website(company.id, lang);
  return url ? `href="${esc(url)}" hreflang="${lang === 'en' ? company.englishTargetLanguage : 'de'}"` : '';
}

function name(company) {
  return `<span class="s2g-name" translate="no">${esc(company.brand)}</span>`;
}

function wordmark(id) {
  const record = records.get(id);
  return `<span class="s2g-wordmark" data-mark="${esc(id)}" translate="no">${esc(record.brand)}</span>`;
}

function overviewLink(lang) {
  const label = lang === 'en' ? 'STEP2 Industries Group' : 'STEP2 Industries Unternehmensgruppe';
  return `<a href="${esc(group.overview[lang])}">${label}</a>`;
}

function languageNote(company, lang) {
  return lang === 'en' && company.englishTargetLanguage === 'de' ? ' <small lang="en">(DE)</small>' : '';
}

function entry(company, current, lang, withCategory) {
  const content = name(company) + languageNote(company, lang) +
    (withCategory ? `<span class="s2g-specialty">${esc(company.category[lang])}</span>` : '');
  if (company.id === current) return `<span aria-current="true">${content}</span>`;
  const target = destination(company, lang);
  return target ? `<a ${target}>${content}</a>` : `<span>${content}</span>`;
}

function switcher(current, lang) {
  const label = lang === 'en' ? 'STEP2 network' : 'STEP2-Netzwerk';
  return `<details class="s2g-switch" name="s2g-header"><summary>${label}</summary><nav aria-label="${label}"><ul>${companies.map(company =>
    `<li>${entry(company, current, lang, true)}</li>`).join('')}</ul></nav></details>`;
}

function footer(current, lang) {
  const label = lang === 'en' ? 'STEP2 industrial network' : 'STEP2-Unternehmensnetzwerk';
  const heading = current === 'step2industries' ? label : lang === 'en'
    ? `${name(records.get(current))} in the STEP2 network`
    : `${name(records.get(current))} im STEP2-Netzwerk`;
  return `<nav class="s2g-footer" aria-label="${label}"><strong>${heading}</strong><ul>${companies.map(company =>
    `<li>${entry(company, current, lang, false)}</li>`).join('')}</ul></nav>`;
}

function section(current, lang) {
  const germanTitle = current.startsWith('werk-ai-') ? 'Entdecke das STEP2-Netzwerk' : 'Entdecken Sie das STEP2-Netzwerk';
  const title = lang === 'en' ? 'Explore the STEP2 network' : germanTitle;
  const intro = records.get(current).networkIntro[lang];
  const peers = companies.filter(company => company.id !== current && company.role !== 'product');
  return `<section class="s2g-section" data-site="${esc(current)}" aria-labelledby="s2g-title">
    <div class="s2g-inner">
      <h2 id="s2g-title">${title}</h2>
      <p class="s2g-intro">${esc(intro)}</p>
      <div class="s2g-cards">${peers.map(company => card(company, lang)).join('')}</div>
    </div>
  </section>`;
}

function card(company, lang) {
  const target = destination(company, lang);
  const link = target ? `<a ${target}>${esc(company.cta[lang])}${languageNote(company, lang)}</a>` : '';
  return `<article class="s2g-card" data-brand="${esc(company.id)}">
    <h3>${wordmark(company.id)}</h3>
    <span class="s2g-field">${esc(company.category[lang])}</span>
    <p>${esc(company.description[lang])}</p>
    ${link}
  </article>`;
}

module.exports = { css, switcher, footer, section, website, publisher, wordmark, overviewLink };
