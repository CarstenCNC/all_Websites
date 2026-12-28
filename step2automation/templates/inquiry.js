const { escape } = require('./layout');
const { cellPlanner } = require('./cell-planner');

const words = {
  de: {
    title: 'Automatisierungsprojekt anfragen',
    description: 'Erfassen Sie Maschine, Werkstücke, Ziel-Takt und Projektumfang für Ihre Automatisierungsanfrage.',
    intro: 'Beschreiben Sie Ihren Prozess in drei Abschnitten. Pflichtfelder sind mit * gekennzeichnet. Schätzwerte sind für den Einstieg hilfreich.',
    emailIntro: 'Für die erste Einschätzung reichen Stichpunkte per E-Mail. Bitte stimmen Sie den Austausch vertraulicher Unterlagen vorab mit uns ab.',
    emailChecklist: [
      'Maschine und Steuerung – Modell, verfügbare Schnittstellen und Platz an der Maschine',
      'Werkstück – Abmessungen, Gewicht, Greifflächen und Lage bei der Übergabe',
      'Ablauf – Stückzahl pro Schicht, angestrebte Taktzeit und zu prüfende Merkmale'
    ],
    preview: 'Lokale Testvorschau. Verwenden Sie ausschließlich erfundene Testdaten und Testdateien.',
    disabled: 'Die Online-Anfrage ist derzeit nicht freigeschaltet.',
    email: 'Automatisierungsprojekt per E-Mail anfragen',
    offer: 'Sobald die Anforderungen gemeinsam geklärt sind, erstellen wir ein individuelles Angebot. Mit Ihrer Anfrage erteilen Sie keinen Auftrag.',
    wait: 'Anfragedienst wird geprüft …',
    unavailable: 'Der Anfragedienst ist derzeit nicht erreichbar. Laden Sie die Seite später erneut.',
    ready: 'Anfragedienst verfügbar.',
    pending: 'Anfrage wird übertragen …',
    success: 'Anfrage gespeichert. Referenz:',
    synthetic: 'Testanfrage gespeichert. Testreferenz:',
    invalid: 'Bitte prüfen Sie die markierte Eingabe.',
    files: 'Bitte wählen Sie maximal drei PDF-, JPEG-, PNG- oder WebP-Dateien. Je Datei sind 5 MiB und insgesamt 10 MiB möglich.',
    conflict: 'Diese Referenz wurde bereits für andere Angaben verwendet. Starten Sie eine neue Anfrage durch erneutes Senden.',
    failed: 'Die Übertragung konnte nicht bestätigt werden. Ihre Angaben bleiben im Formular. Sie können es erneut versuchen.',
    send: 'Projektanfrage senden',
    privacy: 'Ich habe die Datenschutzhinweise zur Projektanfrage gelesen.',
    privacyLink: 'Datenschutzhinweise öffnen',
    attachments: 'Zeichnungen und Bilder (optional)',
    groups: ['Projekt und Maschinen', 'Werkstück und Produktionsziel', 'Ansprechpartner und Unterlagen'],
    fields: ['Projektart', 'Bestehende Maschinen und Anlagen', 'Hersteller und Steuerungen', 'Projektbeschreibung', 'Werkstückabmessungen (z. B. mm)', 'Werkstückgewicht (z. B. kg)', 'Stückzahlen mit Zeitraum', 'Ziel-Taktzeit (z. B. s/Teil)', 'Gewünschte Automatisierungsfunktionen', 'Platzverhältnisse', 'Geplanter Projektzeitraum', 'Budgetrahmen, optional', 'Ansprechpartner', 'Unternehmen', 'Geschäftliche E-Mail', 'Telefon, optional'],
    types: ['Roboterintegration', 'CNC-Maschinenbeschickung', 'Sondermaschinenbau', 'Engineering und Schnittstellen', 'Weitere Automatisierungsaufgabe'],
    choose: 'Bitte auswählen',
    noscript: 'Die Online-Anfrage benötigt JavaScript für Upload und Übertragungsstatus.',
    economics: 'Wirtschaftlichkeit abschätzen',
    economyIntro: 'Vergleichen Sie ein volles Betriebsjahr mit Ihren eigenen Annahmen. Das Modell liefert eine einfache, undiskontierte Amortisationsschätzung. Es berücksichtigt keine Anlaufkurve, Finanzierung oder Steuern.',
    economyNoScript: 'Aktivieren Sie JavaScript, um die Schätzung im Browser zu berechnen.',
    economyFields: ['Einmalige Investition (€)', 'Betriebstage pro Jahr', 'Schichten pro Tag', 'Eingesparte Personalstunden pro Schicht', 'Personalkosten pro Stunde (€)', 'Zusätzliche produktive Maschinenstunden pro Schicht', 'Deckungsbeitrag je zusätzlicher Maschinenstunde (€)', 'Zusätzliche laufende Kosten pro Jahr (€)'],
    formula: 'Der jährliche Nettoeffekt ergibt sich aus dem Personal- und Maschinenbeitrag pro Schicht, multipliziert mit den Jahresschichten, abzüglich zusätzlicher Betriebskosten. Setzen Sie einen Beitrag auf null, wenn er bereits im anderen enthalten ist.',
    calculate: 'Schätzung berechnen',
    annual: 'Jährlicher Nettoeffekt',
    payback: 'Einfache Amortisation',
    years: 'Jahre',
    unprofitable: 'Keine Amortisation bei diesen Annahmen.'
  },
  en: {
    title: 'Start an automation project inquiry',
    description: 'Record equipment, workpieces, target cycle time and scope for an industrial automation inquiry.',
    intro: 'Describe your process in three sections. Fields marked * are required. Estimates are helpful at this stage.',
    emailIntro: 'A short email is enough for an initial assessment. Please agree a transfer method with us before sharing confidential documents.',
    emailChecklist: [
      'Machine and controller – model, available interfaces and space around the machine',
      'Workpiece – dimensions, weight, gripping surfaces and orientation at handover',
      'Process – parts per shift, target cycle time and features to inspect'
    ],
    preview: 'Local test preview. Use fictional contact information and test files only.',
    disabled: 'The online inquiry service is currently disabled.',
    email: 'Email us about your automation project',
    offer: 'Once we have clarified the project requirements with you, we prepare an individual quote. Sending an inquiry does not place an order.',
    wait: 'Checking the inquiry service …',
    unavailable: 'The inquiry service is unavailable. Try reloading this page later.',
    ready: 'Inquiry service available.',
    pending: 'Submitting your inquiry …',
    success: 'Inquiry saved. Reference:',
    synthetic: 'Test inquiry saved. Test reference:',
    invalid: 'Check the highlighted field.',
    files: 'Choose up to three PDF, JPEG, PNG or WebP files. The limit is 5 MiB per file and 10 MiB in total.',
    conflict: 'This reference has already been used with different details. Submit again to start a new inquiry.',
    failed: 'We could not confirm submission. Your details remain in the form so you can retry.',
    send: 'Send project inquiry',
    privacy: 'I have read the privacy information for project inquiries.',
    privacyLink: 'Read the privacy information',
    attachments: 'Drawings and photos (optional)',
    groups: ['Project and equipment', 'Workpiece and production targets', 'Contact and documents'],
    fields: ['Project type', 'Existing machinery and equipment', 'Manufacturers and controllers', 'Project description', 'Workpiece dimensions (e.g. mm)', 'Workpiece weight (e.g. kg)', 'Production volumes and period', 'Target cycle time (e.g. s/part)', 'Automation functions required', 'Available space', 'Target project schedule', 'Budget range, optional', 'Contact name', 'Company', 'Business email', 'Phone, optional'],
    types: ['Robot integration', 'CNC machine tending', 'Special-purpose machinery', 'Engineering and interfaces', 'Other automation task'],
    choose: 'Please select',
    noscript: 'Online inquiries require JavaScript to upload files and display submission status.',
    economics: 'Estimate project economics',
    economyIntro: 'Compare a full operating year using your own assumptions. This is a simple, undiscounted payback estimate. It excludes ramp-up, financing and taxes.',
    economyNoScript: 'Enable JavaScript to calculate the estimate in your browser.',
    economyFields: ['Up-front investment (€)', 'Operating days per year', 'Shifts per day', 'Labour hours saved per shift', 'Labour cost per hour (€)', 'Additional productive machine hours per shift', 'Contribution per additional machine hour (€)', 'Additional operating costs per year (€)'],
    formula: 'Annual net benefit equals the per-shift labour and machine contribution times annual shifts, less additional operating costs. Set either contribution to zero if the other already includes it.',
    calculate: 'Calculate estimate',
    annual: 'Annual net benefit',
    payback: 'Simple payback',
    years: 'years',
    unprofitable: 'The investment does not pay back under these assumptions.'
  }
};

const inputs = [
  ['projectType', 'select', 160, true], ['machines', 'textarea', 1500], ['manufacturers', 'text', 400], ['description', 'textarea', 4000, true],
  ['dimensions', 'text', 160], ['weight', 'text', 80], ['quantity', 'text', 120], ['cycleTime', 'text', 120],
  ['functions', 'textarea', 1200], ['space', 'text', 600], ['timeline', 'text', 240], ['budget', 'text', 120],
  ['name', 'text', 120, true, 'name'], ['company', 'text', 160, true, 'organization'], ['email', 'email', 254, true, 'email'], ['phone', 'tel', 60, false, 'tel']
];

const numbers = [
  ['investment', 1, 1000000000, '.01'], ['days', 1, 366, '1'], ['shifts', 1, 24, '1'],
  ['labourHours', 0, 10000, '.01'], ['labourCost', 0, 10000, '.01'],
  ['machineHours', 0, 10000, '.01'], ['machineMargin', 0, 1000000, '.01'], ['runningCost', 0, 1000000000, '.01']
];

function inquiry({ lang, route, config, production }) {
  const t = words[lang];
  function field([id, type, maximum, required, autocomplete], index) {
    const attributes = `id="field-${id}" name="${id}"${required ? ' required' : ''}`;
    const control = type === 'select'
      ? `<select ${attributes}><option value="">${t.choose}</option>${t.types.map(typeName => `<option>${typeName}</option>`).join('')}</select>`
      : type === 'textarea'
        ? `<textarea ${attributes} maxlength="${maximum}" rows="3"></textarea>`
        : `<input ${attributes} type="${type}" maxlength="${maximum}"${autocomplete ? ` autocomplete="${autocomplete}"` : ''}${type === 'email' ? ' spellcheck="false"' : ''}>`;
    return `<div class="field${type === 'textarea' ? ' field-wide' : ''}"><label for="field-${id}">${t.fields[index]}${required ? ' *' : ''}</label>${control}</div>`;
  }
  const enabled = config.projectIntake && (production ? config.intakeApproved : true);
  const directContact = config.contactConfirmed && config.contactEmail
    ? `<p><a class="btn" data-inquiry-email data-subject="${escape(t.title)}" href="mailto:${escape(config.contactEmail)}">${t.email}</a></p>`
    : '';
  const statuses = ['unavailable', 'ready', 'pending', 'success', 'synthetic', 'invalid', 'files', 'conflict', 'failed'];
  return `<div class="container form-layout">
  <header class="page-heading"><h1>${t.title}</h1><p class="lead">${lang === 'de' ? 'Skizzieren Sie Ihre Automatisierungszelle oder beschreiben Sie uns direkt, welche Maschine und welchen Prozess Sie automatisieren möchten.' : 'Sketch your automation cell or tell us directly about the machine and process you would like to automate.'}</p>
    <a class="text-link" href="#inquiry-contact">${lang === 'de' ? 'Direkt zur Anfrage' : 'Go to inquiry'}</a></header>
  ${cellPlanner(lang, Boolean(enabled || directContact))}
  <section id="inquiry-contact"><h2>${lang === 'de' ? 'Ihr Projekt anfragen' : 'Inquire about your project'}</h2>
  <p>${enabled ? t.intro : t.emailIntro}</p>
  ${!enabled && directContact ? `<ul>${t.emailChecklist.map(item => `<li>${escape(item)}</li>`).join('')}</ul>` : ''}
  <p>${t.offer}</p>
  ${!production && enabled ? `<p class="notice">${t.preview}</p>` : ''}
  ${enabled ? `<form id="project-request" method="post" action="/api/project-request" enctype="multipart/form-data" autocomplete="off" ${statuses.map(key => `data-${key}="${escape(t[key])}"`).join(' ')}>
    <input type="hidden" name="language" value="${lang}">
    <fieldset><legend>${t.groups[0]}</legend><div class="field-grid">${inputs.slice(0,4).map(field).join('')}</div></fieldset>
    <fieldset><legend>${t.groups[1]}</legend><div class="field-grid">${inputs.slice(4,12).map((input, index) => field(input, index + 4)).join('')}</div></fieldset>
    <fieldset><legend>${t.groups[2]}</legend><div class="field-grid">
      ${inputs.slice(12).map((input, index) => field(input, index + 12)).join('')}
      <div class="field field-wide"><label for="field-attachments">${t.attachments}</label><input id="field-attachments" name="attachments" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" multiple aria-describedby="file-limits"><small id="file-limits">${t.files}</small></div>
      <div class="field field-wide"><label class="checkbox"><input type="checkbox" name="privacy" value="yes" required> <span>${t.privacy} *</span></label><a class="text-link" href="${route('privacy')}">${t.privacyLink}</a></div>
    </div></fieldset>
    <button class="btn" type="submit" disabled>${t.send}</button>
    <p class="form-status" role="status" id="request-status">${t.wait}</p>
    <noscript><p>${t.noscript}</p></noscript>
  </form>${directContact}` : directContact || `<p class="notice">${t.disabled}</p>`}</section>
  <details class="economics" id="economics" open>
    <summary>${t.economics}</summary>
    <p>${t.economyIntro}</p>
    <p>${t.formula}</p>
    <noscript><p class="notice">${t.economyNoScript}</p></noscript>
    <form id="economy-form" data-annual="${t.annual}" data-payback="${t.payback}" data-years="${t.years}" data-unprofitable="${t.unprofitable}">
      <div class="field-grid">${numbers.map(([id,min,max,step], i) => `<div class="field"><label for="eco-${id}">${t.economyFields[i]}</label><input type="number" id="eco-${id}" name="${id}" min="${min}" max="${max}" step="${step}" required disabled${min === 0 ? ' value="0"' : ''}></div>`).join('')}</div>
      <button class="btn btn-secondary" type="submit" disabled>${t.calculate}</button>
      <output for="${numbers.map(([id]) => 'eco-' + id).join(' ')}" aria-live="polite"></output>
    </form>
  </details>
</div>`;
}

module.exports = { inquiry, words };
