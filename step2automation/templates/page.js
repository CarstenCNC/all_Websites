const { escape, sections, showInNavigation } = require('./layout');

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
  const { config, lang, page, entries, cards, label, route, production } = ctx;
  const data = page[lang];
  const german = lang === 'de';
  const heading = `<header class="page-heading"><h1>${escape(data.title)}</h1>${page.group === 'legal' ? '' : `<p class="lead">${escape(data.lead)}</p>`}</header>`;
  let content = sections(data.sections || []);
  if (page.id === 'projects') content += sections(examples[lang]);
  if (page.id === 'contact') {
    if (config.address) {
      content += `<p><strong>${german ? 'Standort' : 'Location'}</strong><br>${escape(config.address)}</p>`;
    }
    content += config.contactConfirmed && config.contactEmail
      ? `<p><a class="text-link" href="mailto:${escape(config.contactEmail)}">${escape(config.contactEmail)}</a></p>`
      : `<p class="notice">${german ? 'Direkte Kontaktdaten sind noch nicht veröffentlicht.' : 'Direct contact details have yet to be published.'}</p>`;
    if (config.contactConfirmed && config.contactPhone) {
      content += `<p><a class="text-link" href="tel:${config.contactPhone.replace(/[^+\d]/g, '')}">${escape(config.contactPhone)}</a></p>`;
    }
  }
  if (page.group === 'legal') {
    const field = page.id === 'imprint' ? 'imprintText' : 'privacyText';
    const legal = config[field + (german ? '' : 'En')];
    content += production ? `<p class="legal-text">${escape(legal)}</p>`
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
