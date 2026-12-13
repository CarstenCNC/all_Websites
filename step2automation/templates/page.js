const { escape, sections, showInNavigation } = require('./layout');
const terms = require('../../scripts/terms.cjs');

const legalLink = /https:\/\/[^\s<>"']+|(?<![\w.%+])(?:mailto:)?[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}|\+\d{1,3}(?: \d{1,5}){2,5}/gi;

function legalHref(label) {
  if (/^https:\/\//i.test(label)) {
    const url = URL.parse(label);
    return url && !url.username && !url.password ? url.href : null;
  }
  if (/^\+[\d ]+$/.test(label)) return 'tel:' + label.replace(/ /g, '');
  return 'mailto:' + label.replace(/^mailto:/i, '');
}

const legalDocuments = {
  'https://www.lfd.niedersachsen.de/beschwerde': { de: 'Beschwerde einreichen', en: 'File a complaint' },
  'https://www.netlify.com/pdf/netlify-dpa.pdf#page=17': { de: 'Netlifys Regeln zur Datenverarbeitung', en: 'Netlify data processing agreement' }
};

function linkLegalText(value, lang) {
  let html = '';
  let cursor = 0;
  for (const match of value.matchAll(legalLink)) {
    const [token] = match;
    const label = token.replace(/[.,;:!?)}\]]+$/, '');
    const href = legalHref(label);
    html += escape(value.slice(cursor, match.index));
    html += href
      ? `<a href="${escape(href)}">${escape(legalDocuments[href]?.[lang] || label)}</a>${escape(token.slice(label.length))}`
      : escape(token);
    cursor = match.index + token.length;
  }
  return html + escape(value.slice(cursor));
}

function renderLegalText(value, lang) {
  const groups = [{ title: '', paragraphs: [] }];
  for (const block of value.trim().split(/\r?\n[ \t]*\r?\n/)) {
    // A heading occupies the first line of a block, followed by its first paragraph.
    const [title, ...lines] = block.trim().split(/\r?\n/);
    if (lines.length) groups.push({ title, paragraphs: [lines.join('\n')] });
    else if (title) groups.at(-1).paragraphs.push(title);
  }
  return groups.map(({ title, paragraphs }) => {
    const body = paragraphs.map(paragraph => `<p class="legal-text">${linkLegalText(paragraph, lang)}</p>`).join('\n');
    return title ? `<section class="article-section"><h2>${escape(title)}</h2>${body}</section>` : body;
  }).join('\n');
}

const examples = {
  de: [
    { title: 'CNC-Beladung aus einem Teilepuffer', paragraphs: ['Ein Roboter setzt Rohteile aus einem Magazin in eine Spannvorrichtung und entnimmt die bearbeiteten Teile. Zu klären sind Spänereinigung, Spannzustand, Teilewechselzeit und die Pufferreichweite pro Schicht.'] },
    { title: 'Werkstücke zwischen Stationen übergeben', paragraphs: ['Beim Umsetzen von der Bearbeitung zur Prüfung muss jede Station das richtige Werkstück erhalten. Ablagepunkte, Teilekennzeichnung und definierte Wiederanlaufzustände begrenzen den Aufwand bei einer Unterbrechung.'] },
    { title: 'Bauteillage vor dem Greifen ermitteln', paragraphs: ['Eine Kamera meldet Position und Orientierung an die Zellensteuerung. Repräsentative Teile mit Ölfilm, Reflexionen oder variabler Lage zeigen, wie stabil das System im späteren Betrieb messen kann.'] }
  ],
  en: [
    { title: 'CNC loading from a buffer', paragraphs: ['A robot loads blanks from a magazine into a fixture and removes machined parts. Assess chip removal, fixture status, part exchange time and how many cycles the buffer supports per shift.'] },
    { title: 'Workpiece transfer between stations', paragraphs: ['When moving parts from machining to inspection, each station needs the correct workpiece. Defined drop-off locations, identification and restart states help operators recover from interruptions.'] },
    { title: 'Locate parts before picking', paragraphs: ['A camera reports position and orientation to the cell controller. Representative parts with oil films, reflections or variable positions show how consistently the system can measure in production.'] }
  ]
};

function generic(ctx) {
  const { config, lang, page, entries, cards, label, route } = ctx;
  const data = page[lang];
  const german = lang === 'de';
  const heading = `<header class="page-heading"><h1>${escape(data.title)}</h1>${page.group === 'legal' ? '' : `<p class="lead">${escape(data.lead)}</p>`}</header>`;
  let content = sections(data.sections || []);
  if (page.id === 'projects') content += sections(examples[lang]);
  if (page.id === 'contact') {
    if (config.address) {
      content += `<p><strong>${german ? 'Standort' : 'Location'}</strong><br>${escape(config.address)}</p>`;
    }
    if (config.contactConfirmed && config.contactEmail) {
      if (config.projectContactName) {
        content += `<h2>${german ? 'Ansprechpartner für Projekte' : 'Project contact'}</h2><p>${escape(config.projectContactName)}</p>`;
      }
      content += `<p><a class="text-link" href="mailto:${escape(config.contactEmail)}">${escape(config.contactEmail)}</a></p>`;
    } else {
      content += `<p class="notice">${german ? 'Direkte Kontaktdaten sind noch nicht veröffentlicht.' : 'Direct contact details have yet to be published.'}</p>`;
    }
    if (config.contactConfirmed && config.contactPhone) {
      content += `<p><a class="text-link" href="tel:${config.contactPhone.replace(/[^+\d]/g, '')}">${escape(config.contactPhone)}</a></p>`;
    }
  }
  if (page.id === 'terms') {
    content += terms.render(lang);
  } else if (page.group === 'legal') {
    const imprint = page.id === 'imprint';
    const field = imprint ? 'imprintText' : 'privacyText';
    const approved = imprint ? config.legalApproved : config.privacyApproved;
    const legal = config[field + (german ? '' : 'En')];
    content += approved === true && typeof legal === 'string' && legal.trim() && !/\[\[/.test(legal)
      ? renderLegalText(legal, lang)
      : `<p class="notice">${german ? 'Für diese Vorschau stehen veröffentlichte Rechtstexte noch aus.' : 'Published legal text is pending for this preview.'}</p>`;
  }
  const hub = ['automation', 'engineering', 'company', 'knowledge'].includes(page.id);
  const related = hub ? [...new Set([...(page.related || []), ...entries(page.group).filter(item => item.id !== page.id && item.group !== 'legal').map(item => item.id)])] : (page.related || []);
  const relatedLinks = related.filter(id => showInNavigation(ctx, id));
  const more = relatedLinks.length ? `<section class="related"><h2>${german ? 'Passende Themen' : 'Related topics'}</h2>${cards(relatedLinks)}</section>` : '';
  const inquiry = page.group === 'legal' || page.id === 'careers' ? '' : `<div class="actions"><a class="btn" href="${route('inquiry')}">${escape(label('inquiry'))}</a></div>`;
  return `<div class="container page-shell">${heading}${content}${more}${inquiry}</div>`;
}

module.exports = { generic };
