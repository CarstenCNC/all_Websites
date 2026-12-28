import { escapeHtml as e, href, icon, productLine, t } from './util.mjs';

export const homeMeta = {
  de: { title: 'Sprachmodelle trainieren und prüfen', lead: 'Mit WERK-AI Studio sollen Entwicklungsteams Sprachmodelle an ihre Fachaufgaben anpassen, mit Testfällen prüfen und für den Einsatz vorbereiten.' },
  en: { title: 'Train and evaluate language models', lead: 'WERK-AI Studio is designed for teams adapting language models to specialist tasks, comparing test cases and preparing models for deployment.' },
};

export function baseDiagram(lang) {
  const specializations = [
    t(lang, 'CNC-Fertigung', 'CNC manufacturing'), t(lang, 'Robotik', 'Robotics'),
    t(lang, 'Einkauf', 'Procurement'), 'Engineering',
    t(lang, 'Softwareentwicklung', 'Software development'), t(lang, 'Kundenprojekt', 'Customer project'),
  ];
  return `<div class="topology" aria-label="${t(lang, 'Gemeinsame Modellgewichte mit sechs Spezialisierungen', 'Shared model weights with six specializations')}" role="group">
    <div class="topology-base">${icon('layers', 28)} <span><strong>${t(lang, 'Basismodell', 'Base model')}</strong><small>27B · ${t(lang, 'Beispiel', 'Illustrative')}</small></span></div>
    <svg class="topology-lines" viewBox="0 0 170 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100H68V17H170M68 50H170M68 83H170M68 117H170M68 150H170M68 183H170M68 100V183" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>
    <ul class="topology-leaves">${specializations.map((label) => `<li><span></span>${e(label)}</li>`).join('')}</ul>
  </div>`;
}

function productPreview(lang) {
  const d = (de, en) => t(lang, de, en);
  return `<figure class="preview">
    <div class="window">
      <div class="window-bar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="window-brand"><img src="/assets/mark.svg" alt="" width="17" height="17"> WERK-AI Studio</span><span class="window-tag">${d('Vorschau', 'Preview')}</span></div>
      <div class="window-layout" aria-hidden="true">
        <aside class="window-side">
          <div class="workspace"><span>${icon('grid', 13)}</span> ${d('Arbeitsbereich', 'Workspace')}</div>
          <div class="side-label">${d('Arbeitsumgebung', 'Development')}</div>
          <div>${icon('layers', 13)} Model Library</div>
          <div>${icon('database', 13)} Knowledge Center</div>
          <div class="active">${icon('activity', 13)} Training Studio</div>
          <div>${icon('grid', 13)} Evaluation Center</div>
          <div>${icon('box', 13)} Model Export</div>
          <div class="worker"><i></i> GPU Worker <span>01</span></div>
        </aside>
        <div class="window-main">
          <div class="mock-breadcrumb">Training Studio <span> / </span> ${d('Laufübersicht', 'Run overview')}</div>
          <div class="run-heading"><div><strong>cnc-assistant</strong> <span>v0.3</span><small>QLoRA <i></i> 27B <i></i> GPU Worker 01</small></div><div class="run-state"><i></i> ${d('Beispiellauf', 'Sample run')}</div></div>
          <div class="mock-metrics">
            <div><small>${d('Fortschritt', 'Progress')}</small><strong>68<span>%</span></strong><div class="progress"><i></i></div></div>
            <div><small>${d('GPU-Auslastung', 'GPU load')}</small><strong>84<span>%</span></strong><div class="progress gpu"><i></i></div></div>
            <div><small>Training Loss</small><strong>${d('0,38', '0.38')}</strong><div class="loss-delta">↓ ${d('Beispielwert', 'Sample value')}</div></div>
          </div>
          <div class="chart">
            <div class="chart-title"><strong>Training Loss</strong><span><i></i> Loss</span></div>
            <svg viewBox="0 0 390 120" preserveAspectRatio="none" aria-hidden="true">
              <defs><linearGradient id="loss-area" x1="0" x2="0" y1="0" y2="100%"><stop stop-color="#bdea88" stop-opacity=".20"/><stop offset="1" stop-color="#bdea88" stop-opacity="0"/></linearGradient></defs>
              <path d="M0 15H390M0 39H390M0 64H390M0 88H390M0 112H390M0 15V112M78 15V112M156 15V112M234 15V112M312 15V112M390 15V112" fill="none" stroke="#354356" stroke-opacity=".62" vector-effect="non-scaling-stroke"/>
              <path d="M0 25 14 29 24 24 41 47 56 43 75 58 89 56 105 68 123 61 141 75 156 78 171 70 191 86 205 83 224 88 238 85 255 92 272 90 291 96 306 91 325 98 343 96 360 101 377 99 390 103V112H0Z" fill="url(#loss-area)"/>
              <path d="M0 25 14 29 24 24 41 47 56 43 75 58 89 56 105 68 123 61 141 75 156 78 171 70 191 86 205 83 224 88 238 85 255 92 272 90 291 96 306 91 325 98 343 96 360 101 377 99 390 103" fill="none" stroke="#cdf59e" stroke-width="1.75" vector-effect="non-scaling-stroke"/>
            </svg>
            <div class="ticks" lang="en"><span>0</span><span>100</span><span>200</span><span>300</span><span>400</span><span>500</span></div>
          </div>
          <div class="mock-footer"><span>${icon('database', 12)} ${d('Fertigungshandbuch', 'Manufacturing handbook')}</span><span>${icon('box', 12)} SafeTensors</span></div>
        </div>
      </div>
    </div>
    <figcaption><span class="caption-line"></span>${d('Vorschau mit Beispieldaten. Die Kurve und die GPU-Werte sind simuliert.', 'Preview with sample data. The training curve and GPU metrics are simulated.')}</figcaption>
  </figure>`;
}

export function home(lang) {
  const d = (de, en) => t(lang, de, en);
  const capabilities = [
    ['models', 'layers', d('Modelle verwalten', 'Manage models'), d('Basismodelle auswählen und Fachprofile, Adapter und Versionen einem Projekt zuordnen.', 'Select base models and assign specialist profiles, adapters and revisions to a project.')],
    ['training', 'activity', d('Modelle spezialisieren', 'Specialize models'), d('Daten vorbereiten, Trainingsverfahren auswählen und Ergebnisse anhand definierter Aufgaben vergleichen.', 'Prepare datasets, choose a training method and compare results against defined tasks.')],
    ['knowledge', 'database', d('Fachwissen anbinden', 'Connect domain knowledge'), d('Interne Dokumente durchsuchen und Antworten auf nachvollziehbare Quellen stützen.', 'Search internal documents and ground answers in traceable sources.')],
    ['deployment', 'box', d('Modelle bereitstellen', 'Deploy models'), d('Geeignete Formate wählen und Modelle für die vorgesehene Laufzeit vorbereiten.', 'Choose suitable formats and prepare models for the target runtime.')],
  ];

  return `<section class="hero">
    <div class="frame hero-layout">
      <div class="hero-copy">
        <a class="product-status" href="${href(lang, 'download')}"><i></i>${d('Produkt in Entwicklung · Versionsstand', 'Product in development · Release status')}</a>
        <p class="product-line">${e(productLine)}</p>
        <h1>${e(homeMeta[lang].title)}</h1>
        <p class="hero-lead">${e(homeMeta[lang].lead)}</p>
        <p class="hero-extra">${d('Erkennt ein Modell, dass in einer CNC-Anfrage die Losgröße fehlt? Sieh dir an, wie du das Basismodell und eine angepasste Version vergleichst.', 'Can a model spot a missing batch size in a CNC inquiry? See how to compare a base model and an adapted version on the same task.')}</p>
        <div class="actions">
          <a class="button button-primary" href="${href(lang, 'training')}#evaluation-example">${d('Testfall ansehen', 'View the test case')} ${icon('arrow', 17)}</a>
          <a class="button button-secondary" href="${href(lang, 'docs')}">${d('Technische Dokumentation', 'Technical documentation')}</a>
        </div>
      </div>
      ${productPreview(lang)}
    </div>
  </section>
  <div class="deployment-band"><div class="frame deployment-inner">
    <span>${d('Vorgesehene Betriebsumgebungen', 'Planned environments')}</span>
    <div>${icon('grid', 19)} ${d('Windows-Desktop', 'Windows desktop')}</div>
    <div>${icon('chip', 19)} ${d('Eigener GPU-Server', 'Your own GPU server')}</div>
    <div>${icon('code', 19)} ${d('Server- und API-Architektur', 'Server and API architecture')}</div>
  </div></div>
  <section class="frame overview section-block" aria-labelledby="overview-heading">
    <div class="overview-heading"><h2 id="overview-heading">${d('Vom Basismodell<br>zum Einsatz.', 'From base model<br>to deployment.')}</h2><p>${d('Welche Daten stehen zur Verfügung? Wo soll das Modell laufen? Diese Fragen bestimmen die Wahl von Modell, Training und Bereitstellung.', 'What data is available? Where will the model run? These decisions guide model selection, training and deployment.')} <a class="text-link" href="${href(lang, 'platform')}">${d('Plattform entdecken', 'Explore the platform')} ${icon('arrow', 17)}</a></p></div>
    <div class="capabilities">${capabilities.map(([slug, symbol, title, copy]) => `<a href="${href(lang, slug)}" class="capability">
      <div class="capability-visual">${icon(symbol, 38)}</div>
      <div class="capability-copy"><h3 id="capability-${slug}">${e(title)} ${icon('arrow', 19)}</h3><p>${e(copy)}</p></div>
    </a>`).join('')}</div>
  </section>
  <section class="model-section" aria-labelledby="base-heading">
    <div class="frame model-layout">
      <div><h2 id="base-heading">${d('Ein Basismodell.<br>Unzählige Spezialisierungen.', 'One base model.<br>Countless specializations.')}</h2><p>${d('Gemeinsame Basisgewichte lassen sich mit eigenen LoRA-Adaptern, Wissensbereichen und Konfigurationen kombinieren. Jedes Projekt kann seine Spezialisierung unabhängig versionieren.', 'Shared base weights can be combined with dedicated LoRA adapters, knowledge collections and configurations. Each project can version its specialization independently.')}</p>
      <a class="text-link" href="${href(lang, 'models')}">${d('Modellarchitektur ansehen', 'See the model architecture')} ${icon('arrow', 17)}</a></div>
      ${baseDiagram(lang)}
    </div>
  </section>
  <section class="frame section-block paths" aria-labelledby="industry-heading"><div class="overview-heading"><h2 id="industry-heading">${d('Für technische Teams und Industrieunternehmen.', 'For engineering teams and industrial companies.')}</h2><p>${d('Von der CNC-Fertigung über Robotik bis zur API-Integration: Beispiele zeigen, wie sich Fachwissen und Modelle für konkrete Aufgaben kombinieren lassen.', 'From CNC manufacturing and robotics to API integration, see examples of how knowledge and models can work together on specific tasks.')}</p></div>
  <div class="path-links"><a href="${href(lang, 'use-cases')}">${icon('grid')} ${d('Anwendungsbereiche', 'Use cases')} ${icon('diagonal', 17)}</a><a href="${href(lang, 'security')}">${icon('shield')} ${d('Datenschutz und Datenkontrolle', 'Privacy and data control')} ${icon('diagonal', 17)}</a><a href="${href(lang, 'hardware')}">${icon('chip')} ${d('Hardware-Orientierung', 'Hardware sizing')} ${icon('diagonal', 17)}</a></div></section>
  <section class="frame closing"><div><h2>${d('Welche Aufgabe soll dein Modell lösen?', 'What task should your model handle?')}</h2><p>${d('Beschreibe kurz den Anwendungsfall, die erwartete Antwort und die geplante Hardware. Lass vertrauliche Daten weg.', 'Briefly describe your use case, the response you expect and your target hardware. Leave out confidential data.')}</p></div><a class="button button-primary" href="${href(lang, 'contact')}">${d('Produktanfrage', 'Product inquiry')} ${icon('arrow', 17)}</a></section>`;
}
