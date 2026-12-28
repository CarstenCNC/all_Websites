import group from '../../scripts/group-ui.cjs';
import terms from '../../scripts/terms.cjs';
import { relative } from 'node:path/posix';
import { keepWords } from '../../scripts/keep-words.cjs';
import { contacts } from '../content/pages.mjs';

export const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const labels = {
  terms: [terms.label('de'), terms.label('en')],
  platform: ['Plattform', 'Platform'], departments: ['Abteilungen', 'Departments'], solutions: ['Lösungen', 'Solutions'],
  technology: ['Technologie', 'Technology'], insights: ['Wissen', 'Insights'], demo: ['Demo anfragen', 'Request a demo'],
  login: ['Anmelden', 'Sign in'], contact: ['Kontakt', 'Contact'], company: ['Unternehmen', 'Company'],
  imprint: ['Impressum', 'Legal notice'], privacy: ['Datenschutz', 'Privacy'], faq: ['FAQ', 'FAQ'],
  roadmap: ['Roadmap', 'Roadmap'], features: ['Funktionen', 'Features'], security: ['Datensicherheit', 'Data security'],
  changelog: ['Changelog', 'Changelog'], integrations: ['Integrationen', 'Integrations'], home: ['Startseite', 'Home'],
};

const arrow = '<span class="arrow" aria-hidden="true">↗</span>';
const logoMark = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 19V7l5 8 4-5 4 5 5-8v12H3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M3 4h18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';

const departmentIcons = {
  secretariat: 'M6 3h7l5 5v13H6V3Zm7 0v5h5M9 12h6m-6 4h6',
  purchasing: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  sales: 'M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 1 1 20 11.5Z',
};

const demoCases = [
  {
    de: ['Kundenanfrage', 'Anfrage zu 48 CNC-Gehäusen (Beispieldaten)', [
      ['Eingang erfassen', 'Die Beispielanfrage nennt 48 Gehäuse, einen Wunschtermin und eine Zeichnung mit Revisionsstand B.'],
      ['KI-Vorschlag prüfen', 'Die Assistenz markiert die fehlende Oberflächenangabe und schlägt eine technische Rückfrage vor.'],
      ['Aufgabe übergeben', 'Der Vertrieb prüft den Vorschlag und weist die Klärung der Arbeitsvorbereitung zu. Die Antwort bleibt ein Entwurf.'],
    ]],
    en: ['Customer inquiry', 'Inquiry about 48 CNC housings (sample data)', [
      ['Capture the request', 'The sample inquiry lists 48 housings, a requested delivery date and a drawing at revision B.'],
      ['Review the AI suggestion', 'The assistant flags a missing surface finish and proposes a technical follow-up question.'],
      ['Hand off the task', 'Sales reviews the suggestion and assigns the question to production planning. The response remains a draft.'],
    ]],
  },
  {
    de: ['Angebotsvergleich', 'Zwei Angebote für 200 Rohlinge (fiktiv)', [
      ['Angebote sichten', 'Angebot A nennt einen Stückpreis bei 200 Stück. Angebot B nennt einen Lospreis und berechnet die Anlieferung separat.'],
      ['Preisgrundlagen vergleichen', 'Die Assistenz bereitet eine Übersicht vor und markiert die unterschiedlichen Lieferbedingungen.'],
      ['Auswahl prüfen', 'Der Einkauf prüft die Angaben anhand der Originalangebote und entscheidet, welche Punkte nachverhandelt werden.'],
    ]],
    en: ['Supplier quotes', 'Two quotes for 200 blanks (fictional)', [
      ['Read the quotes', 'Quote A specifies a unit price for 200 blanks. Quote B gives a batch price and bills shipping separately.'],
      ['Compare pricing assumptions', 'The assistant prepares a comparison and flags the different delivery terms.'],
      ['Review the options', 'Procurement checks the original documents and decides which terms to discuss with the suppliers.'],
    ]],
  },
  {
    de: ['Wissensrecherche', 'Prüfanweisung für eine Erstteilprüfung (fiktiv)', [
      ['Frage aufnehmen', 'Die Qualitätssicherung fragt, welche Merkmale bei einer Erstteilprüfung zu dokumentieren sind.'],
      ['Fundstellen zusammenstellen', 'Die Assistenz bezieht sich im Beispiel auf die freigegebene Prüfanweisung und kennzeichnet ihren Revisionsstand.'],
      ['Geltung bestätigen', 'Die Qualitätsverantwortliche kontrolliert die Originalquelle und prüft, ob der betreffende Auftrag zusätzliche Vorgaben enthält.'],
    ]],
    en: ['Knowledge lookup', 'First-article inspection procedure (fictional)', [
      ['Capture the question', 'Quality asks which characteristics need to be recorded during the first-article inspection.'],
      ['Collect relevant passages', 'The sample answer refers to the approved inspection procedure and notes its revision.'],
      ['Check applicability', 'The quality lead verifies the source and checks whether the work order adds any requirements.'],
    ]],
  },
];

export function path(page, language) {
  return `/${language === 'en' ? 'en/' : ''}${page[language].slug ? `${page[language].slug}/` : ''}`;
}

export function createRenderer(pages, options) {
  const index = new Map(pages.map((page) => [page.id, page]));

  return function render(page, language) {
    const english = language === 'en';
    const other = english ? 'de' : 'en';
    const t = (de, en) => english ? en : de;
    const info = page[language];
    const filePreview = options.filePreviewRoot ?? '';
    const from = filePreview + path(page, language);
    const localPath = (target) => filePreview ? relative(from, target) : target;
    const pageLink = (target, code) => localPath(filePreview
      ? `${filePreview}${path(target, code)}index.html`
      : path(target, code));
    const href = (id) => pageLink(index.get(id), language);
    const asset = (file) => localPath(`/assets/${file}`);
    const label = (id) => labels[id]?.[english ? 1 : 0] ?? index.get(id)[language].title;
    const link = (id, name = label(id), css = '') => `<a${css ? ` class="${css}"` : ''} href="${href(id)}"${id === page.id ? ' aria-current="page"' : ''}>${escape(name)}</a>`;
    const button = (id, title = label(id), secondary = false) => link(id, title, `button${secondary ? ' button-secondary' : ''}`);
    const cards = (ids, icons) => `<div class="card-grid">${ids.map((id) => {
      const item = index.get(id)[language];
      if (icons) return `<a class="department-card" href="${href(id)}">
        <div class="department-visual" aria-hidden="true"><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[id]}"/></svg></div>
        <div class="department-copy"><h3 id="department-${id}">${escape(item.title)} <span aria-hidden="true">→</span></h3><p>${escape(item.description)}</p></div>
      </a>`;
      return `<a class="card" href="${href(id)}"><div><h3>${escape(item.title)}</h3><p>${escape(item.description)}</p></div>${arrow}</a>`;
    }).join('')}</div>`;
    const textSections = (sections) => sections.map(({ title, text }) => `<section><h2>${escape(title)}</h2>${text.split(/\n+/).map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}</section>`).join('');
    const mail = (address, title, css = '', subject = '') => `<a${css ? ` class="${css}"` : ''} href="mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}">${escape(title)}</a>`;
    const img = (file, alt, width, height, priority = false) => `<img src="${asset(file)}" width="${width}" height="${height}" alt="${escape(alt)}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
    const cncAlt = t('CNC-Frässpindel über einem Aluminiumwerkstück', 'CNC milling spindle over an aluminium workpiece');
    const factoryImage = ['vernetzte-fabrik.webp', t('Symbolbild einer vernetzten Fabrik mit Hallenplan auf einem Tablet.', 'Illustration of a connected factory with a floor plan on a tablet.'), 1280, 960];
    const dashboardCaption = t('Originalansicht · synthetische Beispieldaten', 'Application screenshot · synthetic example data');
    const dashboard = () => `<figure class="hero-visual" id="dashboard"><div class="window-heading"><span class="window-dot"></span>${t('WERK-CORE Arbeitsplatz', 'WERK-CORE workspace')}</div><a href="${asset('werk-core-dashboard.png')}" aria-label="${t('Originalansicht des WERK-CORE-Arbeitsplatzes vergrößern', 'View the full-size WERK-CORE workspace screenshot')}">${img('werk-core-dashboard.png', t('WERK-CORE-Arbeitsplatz mit Abteilungen, Aufgaben und KI-Assistent', 'WERK-CORE workspace with departments, tasks and an AI assistant'), 1366, 900, true)}</a><figcaption>${dashboardCaption}</figcaption></figure>`;
    const heroVisual = () => options.showScreenshots
      ? dashboard()
      : `<figure class="hero-visual hero-illustration">${img(...factoryImage, true)}<figcaption>${t('Symbolbild zur vernetzten Fertigung', 'Illustration of connected manufacturing')}</figcaption></figure>`;
    const workflow = () => `<figure class="workflow-image">${img('werk-core-workflow.png', t('WERK-CORE Workflow-Manager mit geöffneten Testdaten und Schrittprotokoll', 'WERK-CORE workflow manager showing test data and a step log'), 1440, 900)}<figcaption>${t('Originalansicht des Workflow-Managers · isolierter Testfall', 'Workflow manager screenshot · isolated test case')}</figcaption></figure>`;
    const demoButton = () => mail(contacts.inquiries, t('Geführte Demo per E-Mail anfragen', 'Request a guided demo by email'), 'button', t('WERK-CORE Demo anfragen', 'WERK-CORE demo request'));
    const demo = () => `<section class="container section" aria-labelledby="simulation"><div class="section-heading"><h2 id="simulation">${t('Einen Vorgang Schritt für Schritt ansehen', 'Explore a case step by step')}</h2><p>${t('Simulation mit synthetischen Daten. Alle Schritte laufen ausschließlich auf dieser Seite.', 'Simulation with synthetic data. Every step runs entirely on this page.')}</p></div><div class="demo-cases">${demoCases.map((example, i) => {
      const [name, line, steps] = example[language];
      return `<details class="case" name="examples"${i === 0 ? ' open' : ''}><summary>${escape(name)}</summary><div class="case-body"><p class="case-line">${escape(line)}</p><ol>${steps.map(([title, detail], j) => `<li><details name="steps-${i}"${j === 0 ? ' open' : ''}><summary><span>${j + 1}</span>${escape(title)}</summary><p>${escape(detail)}</p></details></li>`).join('')}</ol></div></details>`;
    }).join('')}</div></section>`;

    const topLinks = ['platform', 'departments', 'solutions', 'technology', 'insights'];
    const actions = () => `<div class="nav-actions">${page.id === 'missing' ? '' : `<a class="language" href="${pageLink(page, other)}" hreflang="${other}" lang="${other}">${english ? 'Deutsch' : 'English'}</a>`}${link('login')}${button('demo')}</div>`;
    const navigation = () => `<header class="top" id="top"><div class="container s2g-bar">${group.switcher('werk-core', language)}</div><div class="container header-inner"><a class="brand" href="${href('home')}"><span class="brand-mark">${logoMark}</span> WERK-CORE</a><nav class="desktop-nav" aria-label="${t('Hauptnavigation', 'Main navigation')}">${topLinks.map((id) => link(id)).join('')}</nav><div class="desktop-actions">${actions()}</div><details class="mobile-nav" name="s2g-header"><summary>${t('Menü', 'Menu')}</summary><nav aria-label="${t('Hauptnavigation', 'Main navigation')}">${topLinks.map((id) => link(id)).join('')}${actions()}</nav></details></div></header>`;
    const footer = () => `<footer class="footer"><div class="container footer-inner"><div><a class="brand" href="${href('home')}"><span class="brand-mark">${logoMark}</span> WERK-CORE</a><p>${t('Die digitale Zukunftsfabrik', 'The digital future factory')}</p>
        <p>${group.overviewLink(language)}</p>
        ${mail(contacts.inquiries, contacts.inquiries)}</div><nav aria-label="${t('Weitere Seiten', 'More pages')}"><div>${['features', 'integrations', 'security', 'roadmap', 'faq', 'changelog'].map((id) => link(id)).join('')}</div><div>${['demo', 'contact', 'company', 'imprint', 'privacy', 'terms', 'login'].map((id) => link(id)).join('')}</div></nav></div><div class="container s2g-bottom">${group.footer('werk-core', language)}</div></footer>`;

    const closing = () => `<section class="closing" id="kontakt"><div class="container closing-inner"><div><h2>${t('Welchen Prozess möchten Sie verbessern?', 'Which process would you like to improve?')}</h2><p>${t('Bringen Sie einen konkreten Vorgang in die Demo mit. Wir zeigen Ihnen, welche Schritte sich in WERK-CORE abbilden lassen.', 'Bring a real workflow to the demo. We’ll show which steps can be represented in WERK-CORE.')}</p></div>${page.id === 'demo' ? demoButton() : button('demo')}</div></section>`;

    const home = () => `<section class="hero"><div class="container hero-inner"><div class="hero-copy"><p class="status"><span></span>${t('Intern im Einsatz · Demo auf Anfrage', 'In use internally · Demo on request')}</p><h1>${escape(info.title).replace('WERK-CORE –', 'WERK-CORE&nbsp;–')}</h1><p class="lead">${escape(info.description)}</p><div class="buttons">${button('demo')}${button('platform', t('Plattform ansehen', 'Explore the platform'), true)}</div></div>${heroVisual()}</div></section>
      <div class="rail"><div class="container rail-inner">${['ai-employees', 'workflow', 'security'].map((id, i) => link(id, [t('KI-Mitarbeiter', 'AI employees'), t('Workflow-Automatisierung', 'Workflow automation'), t('Sicherheit & Freigaben', 'Security & approvals')][i])).join('')}</div></div>
      <section class="container section" id="module"><div class="section-heading"><h2>${t('Wie vergleicht der Einkauf Lieferangebote?', 'How does procurement compare supplier quotes?')}</h2><p>${t('Im internen Einkauf arbeitet eine Fachassistenz der Einkaufsleitung zu. Die Demo zeigt den Vergleich anhand von zwei Beispielangeboten für 200 Rohlinge.', 'A specialist assistant supports the procurement lead in our internal workflow. The demo illustrates a comparison using two sample quotes for 200 blanks.')}</p></div>
      <ol class="process"><li><span>01</span><h3>${t('Angebote erfassen', 'Collect the quotes')}</h3><p>${t('Ein Anbieter nennt den Preis pro Stück. Der zweite nennt einen Lospreis und berechnet die Anlieferung separat.', 'One supplier quotes a unit price. The other quotes the entire batch and charges for shipping separately.')}</p></li><li><span>02</span><h3>${t('Unterschiede erkennen', 'Spot differences')}</h3><p>${t('Der Fachagent stellt die Preise gegenüber und weist auf die abweichenden Lieferbedingungen hin.', 'The specialist agent compares the prices and flags differences in delivery terms.')}</p></li><li><span>03</span><h3>${t('Im Team entscheiden', 'Decide as a team')}</h3><p>${t('Der Einkauf prüft die Originale und klärt Rückfragen. Eine Bestellung braucht eine eigene Freigabe.', 'Procurement checks the original quotes and follows up on questions. Placing an order requires separate approval.')}</p></li></ol><div class="row-links">${link('demo', t('Beispielvorgänge ansehen', 'Explore sample cases'), 'inline-link')}${link('features', t('Verfügbare und geplante Funktionen', 'Available and planned features'), 'inline-link')}</div></section>
      <section class="tint" id="ki"><div class="container section"><div class="section-heading"><h2>${t('KI-Assistenz für Ihre Abteilungen', 'AI assistance for your departments')}</h2><p>${t('Unterstützen Sie fachliche Teams mit Agenten, die im Arbeitskontext Informationen aufbereiten und Entwürfe vorbereiten.', 'Give teams agents that organise information and prepare drafts in the context of their work.')}</p></div>${cards(Object.keys(departmentIcons), departmentIcons)}<div class="row-links">${link('departments', label('departments'), 'inline-link')}${link('agents', t('KI-Agenten kennenlernen', 'Explore AI agents'), 'inline-link')}</div></div></section>
      <section class="container section${options.showScreenshots ? ' split' : ''}" id="architektur"><div><h2>${t('Workflows mit eingebauter Prüfung', 'Workflows with review steps')}</h2><p class="lead">${t('Der Workflow-Manager verbindet Bearbeitungsschritte mit Zuständigkeiten und Prüfpunkten.', 'The workflow manager connects processing steps with owners and checkpoints.')}</p>${link('workflow', t('Workflow-Manager kennenlernen', 'Explore the workflow manager'), 'inline-link')}</div>${options.showScreenshots ? workflow() : ''}</section>
      <section class="dark-panel" id="roadmap"><div class="container section split"><div><h2>${t('Kontrolle über Daten und Schnittstellen', 'Control data and interfaces')}</h2><p>${t('Rollen regeln den Zugriff. Freigabeschritte geben Teams die Möglichkeit, Entwürfe vor einer Weitergabe zu prüfen. Anbindungen werden für den jeweiligen Einsatz konfiguriert.', 'Roles govern access. Review steps let teams check drafts before sharing them. Connections are configured for the intended use.')}</p><div class="row-links">${link('security', label('security'), 'inline-link')}${link('integrations', label('integrations'), 'inline-link')}</div></div><ul class="dark-list"><li>${t('Rollen und Organisationsgrenzen', 'Roles and organisation boundaries')}</li><li>${t('Freigaben in ausgewählten Abläufen', 'Approvals in selected workflows')}</li><li>${t('API und konfigurierbare Anbindungen', 'API and configurable connections')}</li></ul></div></section>
      <section class="container section"><div class="section-heading"><h2>${t('Wissen für die Einführung', 'Knowledge for AI adoption')}</h2><p>${t('Wie KI-Assistenzen im Betrieb helfen und welche Kontrollen sich im Prozess verankern lassen.', 'How AI assistance can support your operations and where to add controls to the process.')}</p></div>${cards(pages.filter((item) => item.article).slice(0, 3).map((item) => item.id))}${link('insights', t('Zum Wissensbereich', 'Browse insights'), 'inline-link')}</section>${closing()}`;

    const ancestors = [];
    for (let current = index.get(page.parent); current; current = index.get(current.parent)) ancestors.unshift(current);
    const breadcrumbs = () => `<nav class="breadcrumbs" aria-label="${t('Brotkrumennavigation', 'Breadcrumbs')}"><ol>${ancestors.map((item) => `<li>${link(item.id)}</li>`).join('')}<li aria-current="page">${escape(label(page.id))}</li></ol></nav>`;
    const special = {
      terms: () => `<div class="container">${terms.render(language, { assetBase: filePreview ? localPath('/') + '/' : '/' })}</div>`,
      integrations: () => {
        const calc = group.website('step2calc', language);
        return calc ? `<div class="container slim article"><a href="${escape(calc)}">${t('CNC-Kalkulation mit step2calc', 'CNC cost estimation with step2calc')}</a></div>` : '';
      },
      demo: () => `${demo()}${closing()}`,
      login: () => `<section class="container slim access">${options.appUrl ? `<a class="button" href="${escape(options.appUrl)}" rel="noreferrer">${t('Zur WERK-CORE-Anwendung', 'Open the WERK-CORE application')} ${arrow}</a>` : mail(contacts.inquiries, t('Zugang per E-Mail klären', 'Ask about access by email'), 'button')}</section>`,
      contact: () => `<section class="container section"><h2>${t('Kontakt per E-Mail', 'Contact by email')}</h2><div class="card-grid">${mail(contacts.inquiries, t('Anfragen und Demos', 'Inquiries and demos'), 'card')}${mail(contacts.privacy, t('Datenschutz', 'Privacy'), 'card')}</div></section>`,
      insights: () => `<section class="container section"><h2>${t('Fachartikel', 'Articles')}</h2>${cards(pages.filter((item) => item.article).map((item) => item.id))}</section>`,
      workflow: () => options.showScreenshots ? `<section class="container slim access">${workflow()}</section>` : '',
      solutions: () => `<section class="container slim access"><figure>${img('leitstand-cnc.webp', t('Illustrative Aufnahme einer CNC-Frässpindel über einem Aluminiumwerkstück', 'Illustrative image of a CNC milling spindle above an aluminium workpiece'), 733, 1100)}<figcaption>${t('Industrieillustration aus der bisherigen WERK-CORE-Website', 'Industrial illustration from the existing WERK-CORE site')}</figcaption></figure></section>`,
      features: () => `<section class="container slim article"><h2>${t('Stand der Funktionen', 'Feature status')}</h2><dl class="status-list"><dt>${t('Produktiv im Betreiberbetrieb', 'Live in internal operation')}</dt><dd>${t('Arbeitsplatz, Aufgaben, Chat, ausgewählte Abteilungsabläufe und kontrollierte E-Mail-Workflows.', 'Workspace, tasks, chat, selected departmental processes and controlled email workflows.')}</dd><dt>${t('In Entwicklung oder Erprobung', 'In development or testing')}</dt><dd>${t('Weitere Fachabläufe und ausgewählte Connectoren, abhängig vom Entwicklungsstand und der jeweiligen Abnahme.', 'Additional specialised workflows and selected connectors, subject to development and deployment testing.')}</dd><dt>${t('Allgemeine Kundenfreigabe offen', 'General customer release pending')}</dt><dd>${t('Öffentliche Registrierung, Kauf, Preise und Lizenzpakete werden nach Freigabe kommuniziert.', 'Public registration, purchasing, pricing and licensing packages will be communicated after approval.')}</dd></dl></section>`,
    };

    const isTerms = page.id === 'terms';
    const legal = ['imprint', 'privacy'].includes(page.id) ? options.legal?.[page.id]?.[language] : undefined;
    const sections = legal ?? info.sections;
    const article = () => `<div class="page-head${isTerms ? ' terms-intro' : ''}"><div class="container">${breadcrumbs()}
      <h1>${escape(info.title)}</h1>
      ${isTerms ? '' : `<p class="lead">${escape(info.description)}</p>`}
      ${page.id === 'demo' ? `<div class="buttons demo-actions">${demoButton()}<a class="button button-secondary" href="#simulation">${t('Simulation ansehen', 'View simulation')}</a></div>` : ''}</div></div>
      ${sections?.length ? `<div class="container slim article">${textSections(sections)}</div>` : ''}
      ${['imprint', 'privacy'].includes(page.id) && !legal ? `<div class="container slim article"><p>${t('Interne Vorschau. Die freigegebenen Angaben werden vor Veröffentlichung ergänzt.', 'Internal preview. Approved information will be added before publication.')}</p>${mail(contacts.privacy, contacts.privacy)}</div>` : ''}
      ${info.sources?.length ? `<section class="container slim article sources"><h2>${t('Quellen', 'Sources')}</h2><ul>${info.sources.map(({ label: name, url }) => `<li><a href="${escape(url)}">${escape(name)}</a></li>`).join('')}</ul></section>` : ''}
      ${special[page.id]?.() ?? ''}
      ${page.related?.length ? `<section class="container section related"><h2>${t('Weiterlesen', 'Explore related topics')}</h2>${cards(page.related)}</section>` : ''}`;

    const canonical = options.siteUrl + path(page, language);
    const indexable = options.indexable && page.id !== 'missing';
    const robots = !indexable ? 'noindex, nofollow' : isTerms ? 'noindex, follow' : 'index, follow';
    const title = page.id === 'home' ? info.title : `${info.title} | WERK-CORE`;
    const illustration = page.id === 'home' ? factoryImage : ['leitstand-cnc.webp', cncAlt, 733, 1100];
    const [imageFile, imageAlt, imageWidth, imageHeight] = options.showScreenshots
      ? ['werk-core-dashboard.png', dashboardCaption, 1366, 900]
      : illustration;
    const organisationId = group.publisher['@id'];
    const websiteId = `${options.siteUrl}/#website`;
    const applicationId = `${options.siteUrl}/#software`;
    const graph = [
      group.publisher,
      { '@type': 'WebSite', '@id': websiteId, name: 'WERK-CORE', url: options.siteUrl, inLanguage: ['de', 'en'], publisher: { '@id': organisationId } },
      { '@type': 'WebPage', '@id': `${canonical}#page`, name: info.title, description: info.description, url: canonical, inLanguage: language, isPartOf: { '@id': websiteId } },
    ];
    if (ancestors.length) {
      graph[2].breadcrumb = { '@id': `${canonical}#breadcrumbs` };
      graph.push({ '@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumbs`, itemListElement: [...ancestors, page].map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: label(item.id), item: options.siteUrl + path(item, language) })) });
    }
    if (['home', 'platform', 'features'].includes(page.id)) {
      graph[2].mainEntity = { '@id': applicationId };
      graph.push({ '@type': 'SoftwareApplication', '@id': applicationId, name: 'WERK-CORE', applicationCategory: 'BusinessApplication', operatingSystem: 'Web browser', url: options.siteUrl, publisher: { '@id': organisationId } });
    }
    if (page.id === 'demo') graph.push({ '@type': 'Service', name: t('Geführte WERK-CORE-Demo', 'Guided WERK-CORE demo'), description: info.description, url: canonical, provider: { '@id': organisationId } });
    if (page.article) graph.push({ '@type': 'Article', headline: info.title, description: info.description, inLanguage: language, mainEntityOfPage: { '@id': `${canonical}#page` }, publisher: { '@id': organisationId } });
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');

    return keepWords(`<!doctype html>
<html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(info.description)}"><meta name="robots" content="${robots}">
${indexable ? `<link rel="canonical" href="${escape(canonical)}">${['de', 'en'].map((code) => `<link rel="alternate" hreflang="${code}" href="${escape(options.siteUrl + path(page, code))}">`).join('')}<link rel="alternate" hreflang="x-default" href="${escape(options.siteUrl + path(page, 'de'))}">` : ''}
<meta property="og:site_name" content="WERK-CORE"><meta property="og:type" content="${page.article ? 'article' : 'website'}"><meta property="og:title" content="${escape(info.title)}"><meta property="og:description" content="${escape(info.description)}"><meta property="og:locale" content="${english ? 'en_GB' : 'de_DE'}"><meta property="og:locale:alternate" content="${english ? 'de_DE' : 'en_GB'}">${indexable ? `<meta property="og:url" content="${escape(canonical)}"><meta property="og:image" content="${escape(options.siteUrl + '/assets/' + imageFile)}"><meta property="og:image:width" content="${imageWidth}"><meta property="og:image:height" content="${imageHeight}"><meta property="og:image:alt" content="${escape(imageAlt)}">` : ''}
<link rel="icon" href="${asset('mark.svg')}" type="image/svg+xml"><link rel="stylesheet" href="${asset('site.css')}">
${indexable ? `<script type="application/ld+json">${json}</script>` : ''}</head><body>
<a href="#main" class="skip">${t('Zum Inhalt', 'Skip to content')}</a>${navigation()}
<main id="main">${page.id === 'home' ? home() + group.section('werk-core', language) : page.id === 'missing' ? `<section class="container section"><h1>${escape(info.title)}</h1><p>${escape(info.description)}</p>${button('home')}</section>` : article()}</main>
${footer()}</body></html>\n`);
  };
}
