const { escape, showInNavigation } = require('./layout');

const copy = {
  de: {
    title: 'Industrielle Automatisierung, Robotik und Sondermaschinenbau',
    seoTitle: 'Industrielle Automatisierung und Robotik',
    description: 'step2automation verbindet Robotik, CNC-Maschinenbeschickung, Sondermaschinenbau und Engineering für industrielle Fertigungsprozesse.',
    brand: 'Wir automatisieren industrielle Prozesse. Individuell. Intelligent. Zukunftsorientiert.',
    primary: 'Automatisierungsprojekt anfragen',
    secondary: 'Automatisierungslösungen entdecken',
    alt: 'Roboterarm vor einem geöffneten CNC-Bearbeitungszentrum in einer Werkstatt',
    caption: 'Anwendungsfoto CNC-Beladung',
    licenseChange: 'skaliert',
    services: 'Automatisierung für Ihre Fertigung',
    servicesIntro: 'Die Aufgabe beginnt am Werkstück. Daraus ergeben sich Greifer, Zuführung, Maschinenanbindung und Bedienkonzept.',
    tiles: ['Roboterzellen und Systemintegration für wiederkehrende Handhabungsaufgaben.', 'Bestehende oder neue Werkzeugmaschinen mit automatischer Be- und Entladung verbinden.', 'Mechanik und Peripherie für Fertigungsaufgaben mit besonderen Anforderungen auslegen.', 'Abläufe, Steuerungen und Schnittstellen über alle Komponenten hinweg abstimmen.'],
    process: 'Von der Analyse bis zur Inbetriebnahme',
    steps: [
      ['Analyse', 'Werkstückspektrum, Fertigungstakt, Anlagenbestand und Ziele erfassen.'],
      ['Konzept', 'Layout, Materialfluss, Greifer und Maschinenanbindung anhand der Anforderungen planen.'],
      ['Integration', 'Roboter, Steuerung und Peripherie verbinden und Normal- sowie Störfälle testen.'],
      ['Inbetriebnahme', 'Abläufe an der Anlage prüfen und Bedienung, Wiederanlauf und Übergabe abstimmen.']
    ],
    cases: 'Typische Anwendungen',
    caseIntro: 'Eine Werkzeugmaschine beladen, Teile nach Orientierung greifen oder Werkstücke zwischen Stationen übergeben. Welche Lösung passt, hängt vom Materialfluss und den vorhandenen Schnittstellen ab.',
    tech: 'Technik im Zusammenspiel',
    techIntro: 'Sensoren melden Zustände, die Steuerung koordiniert Freigaben und der Greifer hält das Werkstück. Die Schnittstellenplanung verbindet diese Aufgaben zu einem nachvollziehbaren Ablauf.',
    diagram: 'Prinzipskizze einer CNC-Roboterzelle mit Kamera und Schnittstellen.',
    project: 'Projekte und Referenzen',
    projectPublished: 'Projektanwendungen',
    projectIntro: 'Die Anwendungsübersicht zeigt, wie sich CNC-Beladung, Roboterhandling und Kameraprüfung planen lassen.',
    projectLink: 'Anwendungsbeispiele ansehen',
    reference: 'Referenzübersicht ansehen',
    economy: 'Wirtschaftlichkeit am Prozess bewerten',
    economyIntro: 'Die belastbare Rechnung beginnt mit dem Ist-Prozess. Vergleichen Sie gute Teile pro Schicht, Rüst- und Eingriffszeiten, Anlagenverfügbarkeit und laufende Kosten mit den Annahmen für den automatisierten Ablauf.',
    knowledge: 'Fachwissen für die Projektplanung',
    knowledgeLink: 'Alle Fachbeiträge',
    contact: 'Welchen Prozess möchten Sie automatisieren?',
    contactIntro: 'Beschreiben Sie das Werkstück, die Maschine und das gewünschte Ergebnis. Diese Angaben helfen bei der ersten technischen Einordnung.'
  },
  en: {
    title: 'Industrial automation, robotics and special-purpose machinery',
    seoTitle: 'Industrial automation and robotics',
    description: 'step2automation combines robotics, CNC machine tending, special-purpose machinery and engineering for industrial manufacturing.',
    brand: 'We automate industrial processes. Tailored. Intelligent. Built for the future.',
    primary: 'Discuss an automation project',
    secondary: 'Explore automation solutions',
    alt: 'Robot arm in front of an open CNC machining centre in a workshop',
    caption: 'CNC machine tending example',
    licenseChange: 'resized',
    services: 'Automation for your production process',
    servicesIntro: 'Start with the workpiece. Its requirements shape the gripper, infeed, machine interface and operator controls.',
    tiles: ['Robot cells and system integration for repeatable handling tasks.', 'Connect new or existing machine tools to automatic loading and unloading.', 'Specify mechanics and peripherals for production tasks with special requirements.', 'Coordinate sequences, controls and interfaces across system components.'],
    process: 'From analysis to commissioning',
    steps: [
      ['Analysis', 'Capture the workpiece range, cycle time, installed equipment and production goals.'],
      ['Concept', 'Plan the layout, material flow, gripper and machine connection around the requirements.'],
      ['Integration', 'Connect the robot, controls and peripherals, then test routine and fault conditions.'],
      ['Commissioning', 'Check the sequence on the equipment and agree on operation, restart and handover.']
    ],
    cases: 'Common applications',
    caseIntro: 'Load a machine tool, pick parts in a defined orientation or transfer workpieces between stations. The right setup depends on material flow and the interfaces already available.',
    tech: 'How the components work together',
    techIntro: 'Sensors report conditions, the controller coordinates permissions, and the gripper holds the workpiece. Interface engineering joins those tasks into a sequence the operators can follow.',
    diagram: 'Schematic of a CNC robot cell with a camera and equipment interfaces.',
    project: 'Projects and case studies',
    projectPublished: 'Project applications',
    projectIntro: 'The application overview outlines how to plan CNC tending, robotic handling and camera-based inspection.',
    projectLink: 'Explore application examples',
    reference: 'View case studies',
    economy: 'Evaluate the economics of your process',
    economyIntro: 'Start with a baseline. Compare good parts per shift, setup and intervention time, equipment availability and running costs with your assumptions for an automated process.',
    knowledge: 'Technical guides for project planning',
    knowledgeLink: 'All technical guides',
    contact: 'Which process would you like to automate?',
    contactIntro: 'Describe the workpiece, machine and intended outcome. These details help establish the engineering scope.'
  }
};
const source = 'https://commons.wikimedia.org/wiki/File:EGU-Metall_CNC-Fr%C3%A4sen_mit_Roboterautomatisierung.jpg';

function home(ctx) {
  const { lang, route, cards, label, entries } = ctx;
  const t = copy[lang];
  const services = ['robotics', 'cnc', 'special-machines', 'engineering'];
  const showReferences = showInNavigation(ctx, 'references');
  const heading = escape(t.title).replace('Sondermaschinenbau', '<span class="hero-compound">Sondermaschinenbau</span>');
  return `<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <h1>${heading}</h1>
      <p class="lead">${escape(t.brand)}</p>
      <div class="actions"><a class="btn" href="${route('inquiry')}">${t.primary}</a><a class="btn btn-secondary" href="${route('solutions')}">${t.secondary}</a></div>
    </div>
    <figure class="hero-photo">
      <img src="/assets/visuals/cnc-tending-1280.jpg" srcset="/assets/visuals/cnc-tending-640.jpg 640w, /assets/visuals/cnc-tending-1280.jpg 1280w" sizes="(max-width: 760px) 92vw, (max-width: 1280px) 44vw, 570px" width="1280" height="960" fetchpriority="high" alt="${t.alt}">
      <figcaption id="tending-photo-credit"><span>${t.caption}</span><span><a href="${source}" lang="de">EGU-Metall CNC-Fräsen mit Roboterautomatisierung</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> (${t.licenseChange})</span></figcaption>
    </figure>
  </div>
  </section>
  <section class="section" id="automation">
    <div class="container">
      <div class="section-heading"><h2>${t.services}</h2><p>${t.servicesIntro}</p></div>
      <div class="service-grid">${services.map((id, i) => `<a class="service-card" href="${route(id)}" aria-labelledby="service-${id}">
        <div class="service-media">${id === 'cnc'
          ? '<img class="service-photo" src="/assets/visuals/cnc-tending-640.jpg" width="640" height="480" loading="lazy" decoding="async" alt="" aria-describedby="tending-photo-credit">'
          : `<img src="/assets/visuals/automation-cell.svg#${id}" width="280" height="150" loading="lazy" decoding="async" alt="">`}</div>
        <div class="service-body"><h3 id="service-${id}">${escape(label(id)).replace('Roboterautomatisierung', 'Roboter&shy;automatisierung').replace('Maschinenbeschickung', 'Maschinen&shy;beschickung')}</h3>
        <p>${t.tiles[i]}</p><span class="service-arrow" aria-hidden="true">↗</span></div></a>`).join('')}</div>
    </div>
  </section>
  <section class="section section-dark" id="prozess">
    <div class="container"><h2>${t.process}</h2>
      <ol class="process-grid">${t.steps.map(([title, detail], i) => `<li><span aria-hidden="true">0${i + 1}</span><h3>${title}</h3><p>${detail}</p></li>`).join('')}</ol>
    </div>
  </section>
  <section class="section">
    <div class="container split-grid">
      <div id="zellen"><h2>${t.cases}</h2><p>${t.caseIntro}</p>${cards(['cnc', 'handling', 'palletizing'], 'compact-cards')}</div>
      <div class="technical" id="schnittstellen"><h2>${t.tech}</h2><p>${t.techIntro}</p>
        <img src="/assets/visuals/automation-cell.svg" width="720" height="460" loading="lazy" decoding="async" alt="${t.diagram}">
        ${cards(['vision', 'grippers', 'industrial-networks'], 'compact-cards')}
      </div>
    </div>
  </section>
  <section class="section section-alternate">
    <div class="container split-grid">
      <div><h2>${showReferences ? t.project : t.projectPublished}</h2><p>${t.projectIntro}</p><div class="actions"><a class="btn btn-secondary" href="${route('projects')}">${t.projectLink}</a>${showReferences ? `<a class="text-link" href="${route('references')}">${t.reference}</a>` : ''}</div></div>
      <div><h2>${t.economy}</h2><p>${t.economyIntro}</p><a class="text-link" href="${route('inquiry')}#economics">${lang === 'de' ? 'Wirtschaftlichkeit abschätzen' : 'Estimate project economics'}</a></div>
    </div>
  </section>
  <section class="section">
    <div class="container"><h2>${t.knowledge}</h2>${cards(entries('knowledge').filter(item => item.id !== 'knowledge').slice(0, 3).map(item => item.id))}
    <a class="text-link" href="${route('knowledge')}">${t.knowledgeLink}</a></div>
  </section>
  <section class="section final-cta" id="kontakt"><div class="container"><h2>${t.contact}</h2><p>${t.contactIntro}</p><a class="btn" href="${route('inquiry')}">${t.primary}</a></div></section>`;
}
module.exports = { copy, home };
