const { escape, sections, showInNavigation } = require('./layout');
const terms = require('../../scripts/terms.cjs');

const { visual } = require('./visuals');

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
    { title: 'Eine Drehmaschine aus dem Magazin beladen', paragraphs: ['Ein KUKA-Roboter holt einen Rohling aus dem Magazin. Mit dem freien Greifer entnimmt er das Fertigteil aus dem Spannfutter und setzt den Rohling ein. Erst wenn die Maschine das Spannen bestätigt und der Roboter den Arbeitsraum verlassen hat, kann der nächste Bearbeitungstakt beginnen.', 'Wir prüfen, ob der Doppelgreifer durch die Maschinentür passt und wie viele Rohlinge für die gewünschte Laufzeit ins Magazin müssen.'] },
    { title: 'Verdrehte Teile vom Förderband greifen', paragraphs: ['Gehäuse kommen in unterschiedlichen Winkeln an der Übergabestation an. Eine KEYENCE-Kamera erkennt ihre Lage anhand der Außenkontur und einer Bohrung. Die Steuerung rechnet die Bildkoordinaten in die Greifposition des Roboters um.', 'Mit Musterteilen testen wir, wie Ölfilm und Reflexionen die Erkennung beeinflussen. Bei unklarer Lage bleibt der Griff aus und die Bedienperson erhält eine Meldung.'] },
    { title: 'Fehlende Bohrungen vor der Ablage erkennen', paragraphs: ['Nach dem Fräsen legt der Roboter das Gehäuse in eine Prüfaufnahme. Die KEYENCE-Kamera prüft das Bohrbild für die jeweilige Variante. Die SPS ordnet das Ergebnis dem Werkstück zu und gibt den Ablageplatz vor.', 'Wir richten getrennte Ablagen für Gutteile und Teile zur Nachprüfung ein. So bleibt auch bei einem uneindeutigen Kamerabild klar, welches Werkstück noch geprüft werden muss.'] }
  ],
  en: [
    { title: 'Load a lathe from a magazine', paragraphs: ['A KUKA robot picks a blank from the magazine. With its free gripper it removes the finished part from the chuck and then inserts the blank. The next cycle can begin once the machine confirms clamping and the robot has cleared the work area.', 'We check that the dual gripper fits through the machine door and calculate how many blanks the magazine must hold for the desired run time.'] },
    { title: 'Pick parts arriving at different angles', paragraphs: ['Housings arrive on a conveyor in different orientations. A KEYENCE camera locates each housing using its outline and a hole. The controller converts image coordinates into a pickup position for the robot.', 'We test how oil films and reflections affect detection on sample parts. If the position is uncertain, the robot skips the pick and the operator receives a message.'] },
    { title: 'Catch missing holes before unloading', paragraphs: ['After milling, the robot places the housing in an inspection fixture. A KEYENCE camera checks the hole pattern for that variant. The PLC matches the result to the workpiece and tells the robot where to place it.', 'We set up separate locations for accepted parts and parts awaiting further inspection. Even if the camera result is inconclusive, operators can tell which parts still need a check.'] }
  ]
};

function generic(ctx) {
  const { config, lang, page, entries, cards, label, route } = ctx;
  const data = page[lang];
  const german = lang === 'de';
  const image = { solutions: 'overview', 'robot-cells': 'overview', projects: 'overview', robotics: 'cell', integration: 'cell', cnc: 'tending', grippers: 'tending', vision: 'vision' }[page.id];
  const intro = `<h1>${escape(data.title)}</h1>${page.group === 'legal' ? '' : `<p class="lead">${escape(data.lead)}</p>`}`;
  const heading = image
    ? `<header class="page-heading split-grid with-visual"><div>${intro}</div>${visual(image, lang)}</header>`
    : `<header class="page-heading">${intro}</header>`;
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
