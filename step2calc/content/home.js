const { homeScreenshot, showsHomeScreenshot } = require('../tools/public-files.js');

const homeContent = {
  de: {
    slug: '',
    title: 'CNC-Bauteile aus dem 3D-Modell kalkulieren',
    metaTitle: 'CNC-Bauteile aus dem STEP-Modell kalkulieren',
    description: 'Wie wird aus einer STEP-Datei ein Kostenvorschlag für CNC-Teile? Prüfen Sie Bohrungen, Rüstkosten und Losgröße am Beispiel aus der Entwicklung.'
  },
  en: {
    slug: '',
    title: 'Estimate CNC part costs from a 3D model',
    metaTitle: 'CNC part costing from STEP models',
    description: 'How does a STEP file inform a CNC part estimate? Review holes, setup costs and batch size in a worked example from the step2calc development process.'
  }
};

const copy = {
  de: {
    promise: 'Lokal geprüfter Release Candidate',
    intro: 'step2calc erkennt Bohrungen im STEP-Modell und nutzt betriebliche Kostensätze für einen Vorschlag. Kalkulatoren prüfen ihn vor der Übernahme ins Angebot. Die Freigabe für den Produktiveinsatz bei Kunden steht aus.',
    discover: 'Softwarestand ansehen', workflow: 'So funktioniert die Kalkulation',
    caption: 'Originalansicht aus der Entwicklung · synthetisches STEP-Testbauteil',
    heroAlt: 'step2calc mit einem STEP-Modell und zwei orange hervorgehobenen Bohrungen in der 3D-Ansicht.',
    problem: 'Eine Anfrage. Viele Einzelentscheidungen.',
    problemText: 'Bei der manuellen Kalkulation wechseln Sie zwischen CAD, Zeichnung und Tabellen. Bohrungen werden gezählt, Aufspannungen abgeschätzt und Maschinensätze nachgeschlagen. So können für vergleichbare Teile unterschiedliche Kostenansätze entstehen.',
    solution: 'Geometrie und Kalkulation im selben Ablauf.',
    solutionText: 'Der Release Candidate zeigt, wie ein STEP-Modell zur prüfbaren Grundlage wird. Abmessungen, Volumen und erkannte Merkmale bleiben am Modell nachvollziehbar. Kalkulatoren ergänzen Zeichnungsangaben, Losgröße und betriebliche Vorgaben.',
    process: 'Vom 3D-Modell zum Kostenvorschlag',
    steps: [
      ['STEP-Modell öffnen', 'Eine STEP- oder STP-Datei importieren und das Bauteil in der 3D-Ansicht prüfen.'],
      ['Merkmale prüfen', 'Unterstützte Bohrungen und ausgewählte prismatische Merkmale der Geometrie zuordnen.'],
      ['Kalkulationsdaten prüfen', 'Losgröße, Material- und Maschinensätze sowie Rüstaufwand für den Auftrag bewerten.'],
      ['Vorschlag bewerten', 'Kostenpositionen mit Zeichnung, Bearbeitungsplanung und betrieblichen Vorgaben abgleichen.']
    ],
    analysis: 'Erkannte Merkmale am Bauteil prüfen',
    analysisText: 'Im Beispiel erkennt step2calc zwei Bohrungen. Stimmen Lage und Tiefe mit der Zeichnung überein? Prüfen Sie auch Gewinde, Passungen und Werkzeugzugang, bevor Sie die Bearbeitungszeit ansetzen. Taschen, Nuten und Stufen unterstützt der Entwicklungsstand für ausgewählte Geometrien.',
    testPhoto: 'Originalaufnahme des synthetischen Testbauteils öffnen',
    viewerAlt: 'Originalansicht mit einer Liste erkannter Bohrungen neben dem 3D-Modell.',
    costs: 'Beispiel für einen Kostenaufbau',
    costNote: 'Unverbindliche Handrechnung für ein fiktives Los mit zehn Teilen. Die Werte sind frei gewählte Annahmen.',
    costUnit: 'Ansatz je Stück',
    batch: 'Wie wirkt sich die Losgröße aus?',
    batchText: 'Bei einmalig 37,50 € Rüstkosten entfallen auf fünf Teile je 7,50 €. Bei unveränderten Material- und Bearbeitungskosten steigt die Summe pro Stück damit von 24,75 € auf 28,50 € vor Zuschlägen.',
    costsRows: [['Material', '6,00 €'], ['Bearbeitung · 12 min bei 75 €/h', '15,00 €'], ['Rüsten · 30 min bei 75 €/h, auf 10 Stück verteilt', '3,75 €']],
    total: 'Summe vor Zuschlägen', totalValue: '24,75 €',
    benefits: 'Wofür Fertigungsbetriebe den Ablauf nutzen können',
    benefitsText: 'Kalkulatoren können Geometrie und Annahmen gemeinsam prüfen. Die Arbeitsvorbereitung kann offene Punkte zu Spannung, Zugänglichkeit oder Zeichnungsangaben früh klären. Vergleichbare Anfragen lassen sich mit denselben Bezugsgrößen bewerten.',
    productLink: 'Funktionsumfang ansehen', knowledge: 'Fachwissen für die Kalkulation',
    knowledgeText: 'Von der STEP-Geometrie über Rüstzeiten bis zum Maschinenstundensatz.',
    knowledgeLink: 'Zum Fachwissen', docs: 'Technische Dokumentation',
    docsText: 'Produktstand, Eingabedaten und Grenzen der geprüften Arbeitsabläufe.',
    docsLink: 'Zur Dokumentation', contact: 'Fragen zu step2calc?', contactLink: 'Kontakt aufnehmen'
  },
  en: {
    promise: 'Locally tested release candidate',
    intro: 'step2calc identifies holes in a STEP model and uses shop rates to suggest a cost. Estimators review the result before including it in a quote. Approval for production use by customers is pending.',
    discover: 'Check software status', workflow: 'How CNC costing works',
    caption: 'Original development interface · synthetic STEP test part',
    heroAlt: 'step2calc showing a STEP model with two holes highlighted in orange in the 3D view.',
    problem: 'One enquiry. Many estimating decisions.',
    problemText: 'Manual costing means switching between CAD, drawings and spreadsheets. Estimators count holes, assess setups and look up machine rates. Comparable parts can end up with different assumptions.',
    solution: 'Geometry and costing in one workflow.',
    solutionText: 'The release candidate shows how a STEP model can become the basis for review. Dimensions, volume and recognised features can be verified against the model. Estimators add drawing requirements, batch size and shop-specific inputs.',
    process: 'From 3D model to cost proposal',
    steps: [
      ['Open the STEP model', 'Import a STEP or STP file and inspect the part in the 3D view.'],
      ['Review the features', 'Check supported holes and selected prismatic features against the geometry.'],
      ['Review costing inputs', 'Assess batch size, material and machine rates, and setup requirements.'],
      ['Evaluate the proposal', 'Check cost items against drawings, process planning and shop practices.']
    ],
    analysis: 'Review recognised features on the part',
    analysisText: 'In the example, step2calc identifies two holes. Do their positions and depths match the drawing? Check threads, fits and tool access before estimating machining time. The development build also supports pockets, slots and steps for selected geometries.',
    testPhoto: 'Open the original screenshot of the synthetic test part',
    viewerAlt: 'Original development interface with a list of recognised holes beside the 3D model.',
    costs: 'Worked cost breakdown',
    costNote: 'Illustrative hand calculation for a hypothetical batch of ten. All values are assumptions.',
    costUnit: 'Cost per part',
    batch: 'How does batch size affect unit cost?',
    batchText: 'For a batch of five, the same one-off setup cost of €37.50 adds €7.50 per part. With material and machining costs unchanged, the subtotal rises from €24.75 to €28.50 per part before mark-ups.',
    costsRows: [['Material', '€6.00'], ['Machining · 12 min at €75/h', '€15.00'], ['Setup · 30 min at €75/h, spread across 10 parts', '€3.75']],
    total: 'Subtotal before mark-ups', totalValue: '€24.75',
    benefits: 'How machining businesses can use the workflow',
    benefitsText: 'Estimators can review geometry and assumptions together. Process planners can clarify workholding, access and drawing requirements early. Comparable enquiries can be assessed using the same inputs.',
    productLink: 'Explore the software', knowledge: 'CNC costing knowledge base',
    knowledgeText: 'From STEP geometry and setup time to machine hourly rates.',
    knowledgeLink: 'Read the guides', docs: 'Technical documentation',
    docsText: 'Product status, inputs and limitations of the reviewed workflows.',
    docsLink: 'Read the documentation', contact: 'Questions about step2calc?', contactLink: 'Get in touch'
  }
};

const workflowTopics = [
  { page: 'step-files', icon: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9L4 7.5m8 4.5 8-4.5M12 12v9M8 5.3l8 4.5' },
  { page: 'feature-recognition', icon: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5' },
  { page: 'manufacturing-cost', icon: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z' },
  { page: 'quoting', icon: 'M6 3h7l5 5v13H6V3Zm7 0v5h5M9 12h6m-6 4h6' }
];

function homeBody(lang, url, escape, config) {
  const c = copy[lang];
  const e = escape;
  const showScreenshot = showsHomeScreenshot(config);
  return `
    <section class="hero" id="software">
      <div class="container${showScreenshot ? ' hero-layout' : ''}">
        <div class="hero-copy">
          <h1>${e(homeContent[lang].title)}</h1>
          <p class="brand-line">${e(c.promise)}</p>
          <p class="lead">${e(c.intro)}</p>
          <div class="actions">
            <a class="btn" href="${url('software')}">${e(c.discover)}</a>
            <a class="text-action" href="#prozess">${e(c.workflow)} <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        ${showScreenshot ? `<figure class="product-figure">
          <div class="product-image"><img src="/${homeScreenshot}" width="1440" height="1080" alt="${e(c.heroAlt)}" fetchpriority="high"></div>
          <figcaption>${e(c.caption)}</figcaption>
        </figure>` : ''}
      </div>
    </section>
    <section class="section problem">
      <div class="container split-copy">
        <div><h2>${e(c.problem)}</h2><p>${e(c.problemText)}</p></div>
        <div><h2>${e(c.solution)}</h2><p>${e(c.solutionText)}</p></div>
      </div>
    </section>
    <section class="section workflow" id="prozess">
      <div class="container">
        <h2>${e(c.process)}</h2>
        <ol class="steps">${c.steps.map(([title, detail], index) => {
          const { page, icon } = workflowTopics[index];
          return `<li><a class="step-card" href="${url(page)}">
            <div class="step-visual" aria-hidden="true"><span>0${index + 1}</span><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${icon}"/></svg></div>
            <div class="step-copy"><h3 id="step-title-${index}">${e(title)} <span aria-hidden="true">→</span></h3><p>${e(detail)}</p></div>
          </a></li>`;
        }).join('')}</ol>
      </div>
    </section>
    <section class="section" id="features">
      <div class="container evidence-grid">
        <div>
          <h2>${e(c.analysis)}</h2><p>${e(c.analysisText)}</p>
          ${config.showDevelopmentMedia === true ? `<details class="feature-detail">
            <summary>${e(c.testPhoto)}</summary>
            <figure><img src="/assets/visuals/mixed-holes.png" width="1280" height="720" alt="${e(c.viewerAlt)}" loading="lazy">
            <figcaption>${e(c.caption)}</figcaption></figure>
          </details>` : ''}
        </div>
        <div class="example">
          <h3 id="costs-heading">${e(c.costs)}</h3><p id="costs-note">${e(c.costNote)}</p>
          <table aria-labelledby="costs-heading" aria-describedby="costs-note">
            <thead><tr><th scope="col">${lang === 'de' ? 'Kostenposition' : 'Cost item'}</th><th scope="col">${e(c.costUnit)}</th></tr></thead>
            <tbody>${c.costsRows.map(([name, value]) => `<tr><th scope="row">${e(name)}</th><td>${e(value)}</td></tr>`).join('')}</tbody>
            <tfoot><tr><th scope="row">${e(c.total)}</th><td>${e(c.totalValue)}</td></tr></tfoot>
          </table>
          <details class="batch-detail"><summary>${e(c.batch)}</summary><p>${e(c.batchText)}</p></details>
        </div>
      </div>
    </section>
    <section class="section benefits" id="gruppe">
      <div class="container split-copy">
        <h2>${e(c.benefits)}</h2>
        <div><p>${e(c.benefitsText)}</p><a class="text-action" href="${url('features')}">${e(c.productLink)}</a></div>
      </div>
    </section>
    <section class="section resources">
      <div class="container split-copy">
        <div><h2>${e(c.knowledge)}</h2><p>${e(c.knowledgeText)}</p><a class="text-action" href="${url('knowledge')}">${e(c.knowledgeLink)}</a></div>
        <div><h2>${e(c.docs)}</h2><p>${e(c.docsText)}</p><a class="text-action" href="${url('documentation')}">${e(c.docsLink)}</a></div>
      </div>
    </section>
    ${config.contactConfirmed && config.contactEmail ? `<section class="section contact-band" id="kontakt"><div class="container">
      <h2>${e(c.contact)}</h2><a class="btn" href="${url('contact')}">${e(c.contactLink)}</a></div></section>` : ''}
  `;
}

module.exports = { homeContent, homeBody };
