const { showInNavigation } = require('./layout');
const { visual } = require('./visuals');

const copy = {
  de: {
    title: 'Roboterzellen für Ihre Fertigung',
    seoTitle: 'Robotik für CNC-Beschickung und Kameraprüfung',
    description: 'step2automation integriert KUKA-Roboter, KEYENCE-Kameras und Steuerungstechnik für CNC-Beladung, Bauteilhandling und Qualitätsprüfung.',
    brand: 'Wir verbinden KUKA-Roboter und KEYENCE-Kameras mit Ihren Maschinen. So kann eine Zelle Rohteile greifen, die CNC-Maschine beladen und fertige Werkstücke prüfen.',
    primary: 'Projekt anfragen',
    planner: 'Zelle in 3D planen',
    features: [
      {
        image: 'tending', title: 'CNC-Beladung mit KUKA',
        detail: 'Der Roboter führt den Rohling ins Spannfutter und entnimmt nach der Bearbeitung das Drehteil. Wir konstruieren die Greiffinger passend zur Kontur, programmieren die Bewegungen und stimmen den Teilewechsel mit der CNC-Steuerung ab.',
        links: [['robotics', 'Robotertechnik'], ['cnc', 'Maschinenbeschickung']]
      },
      {
        image: 'vision', title: 'Kameraprüfung mit KEYENCE',
        detail: 'Liegt das Teil richtig? Sind alle Bohrungen vorhanden? Wir richten Kamera und Beleuchtung am Werkstück ein. Die Steuerung nutzt die Bilddaten, um den Greifpunkt zu korrigieren oder Teile zur Nachprüfung auszusortieren.',
        links: [['vision', 'Bildverarbeitung'], ['integration', 'Roboterintegration']]
      }
    ],
    services: 'Was wir in Ihre Zelle integrieren',
    servicesIntro: 'Wir planen die Stationen rund um Ihr Werkstück und binden vorhandene Maschinen ein.',
    solutions: 'Alle Lösungen ansehen',
    tasks: [
      ['handling', 'Zuführung und Teiletransport', 'Rohteile aus Magazinen entnehmen, Werkstücke wenden und zwischen Bearbeitung und Prüfung übergeben.'],
      ['grippers', 'Greifertechnik', 'Greiffinger auf die Kontur abstimmen und für Teilefamilien Wechselgreifer vorsehen.'],
      ['special-machines', 'Sondermaschinenbau', 'Vorrichtungen und Stationen für spezielle Spann-, Übergabe- und Prüfaufgaben entwickeln.'],
      ['engineering', 'Steuerung und Bedienung', 'SPS-Abläufe programmieren und am Bedienpanel zeigen, wo ein Werkstück nach einer Unterbrechung steht.'],
      ['industrial-networks', 'Maschinenschnittstellen', 'Freigaben, Teilekennungen und Prüfergebnisse zwischen Roboter, Maschine und Steuerung austauschen.']
    ],
    process: 'Von der Analyse bis zur Inbetriebnahme',
    steps: [
      ['Analyse', 'Werkstückspektrum, Fertigungstakt, Anlagenbestand und Ziele erfassen.'],
      ['Konzept', 'Layout, Materialfluss, Greifer und Maschinenanbindung anhand der Anforderungen planen.'],
      ['Integration', 'Roboter, Steuerung und Peripherie verbinden und Normal- sowie Störfälle testen.'],
      ['Inbetriebnahme', 'Abläufe an der Anlage prüfen und Bedienung, Wiederanlauf und Übergabe abstimmen.']
    ],
    cellLink: 'Roboterzellen', bufferLink: 'Paletten und Teilepuffer',
    project: 'Projekte und Referenzen',
    projectPublished: 'Anwendungsbeispiele',
    projectIntro: 'Wie greift ein Roboter verdrehte Gehäuse vom Förderband? Was passiert, wenn eine Bohrung fehlt? Drei Planungsbeispiele zeigen das Zusammenspiel von Roboter, Kamera und Steuerung.',
    projectLink: 'Anwendungsbeispiele ansehen',
    reference: 'Referenzübersicht ansehen',
    economy: 'Wirtschaftlichkeit am Prozess bewerten',
    economyIntro: 'Die belastbare Rechnung beginnt mit dem Ist-Prozess. Vergleichen Sie gute Teile pro Schicht, Rüst- und Eingriffszeiten, Anlagenverfügbarkeit und laufende Kosten mit den Annahmen für den automatisierten Ablauf.',
    knowledge: 'Fachwissen für die Projektplanung',
    knowledgeLink: 'Alle Fachbeiträge',
    contact: 'Welchen Prozess möchten Sie automatisieren?',
    contactIntro: 'Für eine CNC-Beschickung nennen Sie uns bitte Maschinentyp und Steuerung. Wie schwer ist der Rohling, wie liegt er bereit und wie viel Zeit bleibt für den Teilewechsel?'
  },
  en: {
    title: 'Robot cells for your production line',
    seoTitle: 'Robotic CNC machine tending and visual inspection',
    description: 'step2automation integrates KUKA robots, KEYENCE cameras and control systems for CNC machine tending, part handling and quality inspection.',
    brand: 'We connect KUKA robots and KEYENCE cameras to your machines. A single cell can pick blanks, load the CNC machine and inspect finished parts.',
    primary: 'Discuss a project',
    planner: 'Plan a cell in 3D',
    features: [
      {
        image: 'tending', title: 'CNC machine tending with KUKA',
        detail: 'The robot loads a blank into the chuck and removes the finished part after turning. We design the fingers, program the robot movements and coordinate the exchange with the CNC controller.',
        links: [['robotics', 'Robotic automation'], ['cnc', 'Machine tending']]
      },
      {
        image: 'vision', title: 'Visual inspection with KEYENCE',
        detail: 'Is the part in position? Are all the holes present? We set up the camera and lighting for your part. The controller uses the results to adjust the pickup point or divert parts for further inspection.',
        links: [['vision', 'Machine vision'], ['integration', 'Robot integration']]
      }
    ],
    services: 'What we integrate into your cell',
    servicesIntro: 'We design the stations around your workpiece and connect the machines already on your shop floor.',
    solutions: 'Explore all solutions',
    tasks: [
      ['handling', 'Infeed and part transfer', 'Pick blanks from magazines, turn workpieces over and transfer them from machining to inspection.'],
      ['grippers', 'Gripper design', 'Match fingers to the part profile and plan gripper changes for different part families.'],
      ['special-machines', 'Special-purpose machinery', 'Develop fixtures and stations for custom clamping, transfer and inspection tasks.'],
      ['engineering', 'Controls and operator interfaces', 'Program PLC sequences and show operators where the part is after an interruption.'],
      ['industrial-networks', 'Machine interfaces', 'Exchange signals, part IDs and inspection results between the robot, machine and controller.']
    ],
    process: 'From analysis to commissioning',
    steps: [
      ['Analysis', 'Capture the workpiece range, cycle time, installed equipment and production goals.'],
      ['Concept', 'Plan the layout, material flow, gripper and machine connection around the requirements.'],
      ['Integration', 'Connect the robot, controls and peripherals, then test routine and fault conditions.'],
      ['Commissioning', 'Check the sequence on the equipment and agree on operation, restart and handover.']
    ],
    cellLink: 'Robot cells', bufferLink: 'Pallets and buffers',
    project: 'Projects and case studies',
    projectPublished: 'Application examples',
    projectIntro: 'How does a robot pick housings that arrive at different angles? What happens when a hole is missing? Three planning examples show how the robot, camera and controller work together.',
    projectLink: 'Explore application examples',
    reference: 'View case studies',
    economy: 'Evaluate the economics of your process',
    economyIntro: 'Start with a baseline. Compare good parts per shift, setup and intervention time, equipment availability and running costs with your assumptions for an automated process.',
    knowledge: 'Technical guides for project planning',
    knowledgeLink: 'All technical guides',
    contact: 'Which process would you like to automate?',
    contactIntro: 'For CNC machine tending, tell us the machine model and controller. How much does the blank weigh, how is it presented and how much time is available to exchange parts?'
  }
};

function home(ctx) {
  const { lang, route, cards, entries } = ctx;
  const t = copy[lang];
  const showReferences = showInNavigation(ctx, 'references');
  return `<section class="hero">
  <div class="hero-grid">
    <div class="hero-copy">
      <h1>${t.title}</h1>
      <p class="lead">${t.brand}</p>
      <div class="actions">
        <a class="btn" href="${route('inquiry')}#inquiry-contact">${t.primary}</a>
        <a class="btn btn-secondary" href="${route('inquiry')}#cell-planner">${t.planner}</a>
      </div>
    </div>
    ${visual('cell', lang, true)}
  </div>
  </section>
  <div class="section container split-grid applications" id="automation">
    ${t.features.map(({ image, title, detail, links }) => `<section>
      ${visual(image, lang)}
      <h2>${title}</h2><p>${detail}</p>
      <div class="application-links">${links.map(([id, label]) => `<a class="text-link" href="${route(id)}">${label}</a>`).join('')}</div>
    </section>`).join('')}
  </div>
  <section class="section section-alternate" id="zellen">
    <div class="container split-grid">
      <div class="technical">
        <h2>${t.services}</h2><p>${t.servicesIntro}</p>
        ${visual('overview', lang)}
        <div class="application-links">
          <a class="text-link" href="${route('robot-cells')}">${t.cellLink}</a>
          <a class="text-link" href="${route('palletizing')}">${t.bufferLink}</a>
        </div>
      </div>
      <div id="schnittstellen" class="tasks">
        ${t.tasks.map(([id, title, detail]) => `<div><h3><a href="${route(id)}">${title}</a></h3><p>${detail}</p></div>`).join('')}
        <a class="text-link" href="${route('solutions')}">${t.solutions}</a>
      </div>
    </div>
  </section>
  <section class="section section-dark" id="prozess">
    <div class="container"><h2>${t.process}</h2>
      <ol class="process-grid">${t.steps.map(([title, detail], i) => `<li><span aria-hidden="true">0${i + 1}</span><h3>${title}</h3><p>${detail}</p></li>`).join('')}</ol>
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
  <section class="section final-cta" id="kontakt"><div class="container"><h2>${t.contact}</h2><p>${t.contactIntro}</p><a class="btn" href="${route('inquiry')}#inquiry-contact">${t.primary}</a></div></section>`;
}
module.exports = { copy, home };
