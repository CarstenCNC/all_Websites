const fs = require("node:fs");
const path = require("node:path");
const group = require("../../scripts/group-ui.cjs");

const copy = {
  de: {
    title: "CNC-Zerspanung &amp; Lohnfertigung Varel | step2part GmbH",
    description: "step2part fertigt Präzisionsbauteile in Varel. Fragen Sie CNC-Fräs- und Drehteile nach Zeichnung an, vom Prototyp bis zur Kleinserie.",
    heading: "CNC-Zerspanung und Präzisionsfertigung aus Niedersachsen",
    slogan: "Präzision trifft Innovation.",
    lead: "Die step2part GmbH ist Ihr Fertigungspartner in Varel für 3- und 5-Achs-Fräsen, CNC-Drehen, Präzisionsbauteile und industrielle Sonderteile. Wir verbinden CNC-Lohnfertigung mit CAD/CAM, Robotik und eigener Kalkulationssoftware.",
    ask: "Jetzt Bauteil anfragen",
    machines: "Maschinenpark entdecken",
    photoAlt: "Ein rotierender Fräser trägt Metall von der Oberseite eines eingespannten Werkstücks ab. Neben dem Werkzeug fliegen Späne.",
    photoCredit: "Symbolfoto",
    competence: "Fertigungskompetenzen",
    services: [
      ["cnc-fraesen.html", "CNC-Fräsen", "Für prismatische Bauteile, Taschen, Bohrungen und bearbeitete Funktionsflächen."],
      ["cnc-drehen.html", "CNC-Drehen", "Für rotationssymmetrische Bauteile mit Durchmessern, Absätzen und Gewinden."],
      ["cnc-fraesen.html#5-achs", "5-Achs-Bearbeitung", "Für Geometrien mit mehreren Bearbeitungsseiten und anspruchsvollen Werkzeugzugängen."],
      ["prototypen-serie.html", "Prototypen und Einzelteile", "Vom Funktionsmuster bis zum präzisen industriellen Sonderteil."],
      ["prototypen-serie.html", "Kleinserien", "Für wiederkehrende Bauteile mit abgestimmtem Spann- und Prüfkonzept."],
      ["weitere-verfahren.html#eloxieren", "Eloxieren und Oberflächen", "Anforderungen an Passungen, Sichtflächen und Oberflächenbehandlung gemeinsam abstimmen."]
    ],
    technology: "Software und Robotik für die Fertigung",
    technologyLead: "Wir nutzen CAD/CAM für die Fertigungsvorbereitung. step2calc unterstützt die Bauteilkalkulation auf Basis von STEP-Modellen. Roboter können wiederholbare Aufgaben wie die Maschinenbeschickung übernehmen, wenn sich das Projekt dafür eignet.",
    technologyLink: "Technologien entdecken",
    process: "Ablauf Ihrer Bauteilanfrage",
    steps: [
      ["Bauteildaten bereitstellen", "Teilen Sie Stückzahl, Werkstoff und Lieferbedarf mit. Stimmen Sie den Übertragungsweg für STEP-Datei und Zeichnung mit uns ab."],
      ["Bauteildaten prüfen", "Wir klären Geometrie, Zeichnungsstand, Toleranzen und offene Anforderungen."],
      ["Aufwand kalkulieren", "Bearbeitung, Rüstaufwand, Prüfung und vereinbarte Oberflächenleistungen fließen in die Kalkulation ein."],
      ["Angebot abstimmen", "Sie erhalten ein auf den geklärten Lieferumfang bezogenes Angebot."],
      ["Bauteil fertigen", "Nach Beauftragung planen wir Bearbeitung, Werkzeuge und Aufspannungen."],
      ["Prüfen und liefern", "Wir richten die Prüfung und Lieferung an den vereinbarten Projektanforderungen aus."]
    ],
    resources: [
      ["branchen/", "Branchen", "Luftfahrt, Maschinenbau, Anlagenbau und Automatisierung stellen unterschiedliche Anforderungen an Bauteile und Dokumentation."],
      ["qualitaet.html", "Qualität und Prüfung", "Toleranzen, Bezugssysteme und benötigte Prüfunterlagen klären wir anhand Ihrer Zeichnung."],
      ["wissen/", "Fachwissen", "Welche Angaben braucht eine CNC-Anfrage? Unser Leitfaden hilft bei der Vorbereitung."]
    ],
    cta: "Ihr Bauteil für ein Angebot vorbereiten",
    ctaText: "Teilen Sie uns Geometrie, Werkstoff, Stückzahl und Wunschtermin mit. Wir klären die Fertigungsanforderungen und den Weg für Ihre technischen Unterlagen."
  },
  en: {
    title: "CNC Contract Machining in Varel | step2part GmbH",
    description: "step2part machines precision components in Varel, Germany. Request CNC milled and turned parts made to drawing, from prototypes to small batches.",
    heading: "CNC machining and precision manufacturing in Lower Saxony",
    slogan: "Precision meets innovation.",
    lead: "step2part GmbH is a manufacturing partner in Varel, Germany, for 3- and 5-axis milling, CNC turning, precision components and custom industrial parts. We combine contract machining with CAD/CAM, robotics and in-house costing software.",
    ask: "Request a quote",
    machines: "Explore the machine park",
    photoAlt: "A rotating milling cutter removes metal from the top of a clamped workpiece, sending chips flying beside the tool.",
    photoCredit: "Illustrative photograph",
    competence: "Machining capabilities",
    services: [
      ["cnc-fraesen.html", "CNC milling", "For prismatic components, pockets, bores and machined functional surfaces."],
      ["cnc-drehen.html", "CNC turning", "For rotationally symmetric parts with diameters, shoulders and threads."],
      ["cnc-fraesen.html#5-achs", "5-axis machining", "For parts with multiple machining faces and demanding tool access."],
      ["prototypen-serie.html", "Prototypes and one-off parts", "From functional prototypes to precision custom industrial parts."],
      ["prototypen-serie.html", "Low-volume manufacturing", "For repeat parts with an agreed workholding and inspection plan."],
      ["weitere-verfahren.html#eloxieren", "Anodising and surface finishing", "Agree on fits, cosmetic surfaces and finishing requirements early."]
    ],
    technology: "Software and robotics in manufacturing",
    technologyLead: "We use CAD/CAM for process planning. step2calc supports part costing from STEP models. Robots can handle repeatable tasks such as machine tending where the project supports it.",
    technologyLink: "Explore the technologies",
    process: "How a part enquiry works",
    steps: [
      ["Provide part information", "Share quantity, material and delivery needs. Agree with us on how to transfer your STEP files and drawings."],
      ["Review part requirements", "We clarify geometry, drawing revision, tolerances and open requirements."],
      ["Estimate manufacturing effort", "The estimate covers machining, setup, inspection and agreed finishing operations."],
      ["Agree on the quotation", "Your quote reflects the scope confirmed during the technical review."],
      ["Manufacture the part", "After order placement, we plan machining, tooling and workholding."],
      ["Inspect and deliver", "Inspection and delivery follow the agreed project requirements."]
    ],
    resources: [
      ["branchen/", "Industries", "Aerospace, machine building, plant engineering and automation have distinct component and documentation requirements."],
      ["qualitaet.html", "Quality and inspection", "We review tolerances, datums and inspection documentation against your drawing."],
      ["wissen/", "Technical guidance", "What information should a CNC enquiry contain? Use our guide to prepare your request."]
    ],
    cta: "Prepare your part for a quote",
    ctaText: "Share the geometry, material, quantity and target date. We will clarify the manufacturing requirements and how to transfer your technical documents."
  }
};

function cards(items) {
  return items.map(([link, title, description]) => `<a class="card growth-card" href="${link}"><h3>${title}</h3><p>${description}</p></a>`).join("\n        ");
}

function render(lang) {
  const t = copy[lang];
  const assets = lang === "en" ? "../" : "";
  const enquiry = "kontakt.html#anfrageformular";
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t.title}</title>
  <meta name="description" content="${t.description}">
  <link rel="icon" href="${assets}favicon.ico">
  <link rel="preload" href="${assets}assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${assets}css/style.css">
</head>
<body class="home-page">
<header id="site-header"></header>
<main>
  <section class="growth-hero">
    <div class="container growth-hero__grid">
      <div>
        <p class="growth-slogan">${t.slogan}</p>
        <h1>${t.heading}</h1>
        <p class="lead">${t.lead}</p>
        <div class="actions">
          <a class="btn" href="${enquiry}">${t.ask}</a>
          <a class="btn btn-secondary" href="maschinenpark/">${t.machines}</a>
        </div>
      </div>
      <figure class="growth-hero__photo">
        <img src="${assets}assets/cnc-milling-960.webp"
          srcset="${assets}assets/cnc-milling-640.webp 640w, ${assets}assets/cnc-milling-960.webp 960w, ${assets}assets/cnc-milling-1600.webp 1600w"
          sizes="(max-width: 767px) 92vw, (max-width: 1391px) 41vw, 560px"
          width="1600" height="1472" fetchpriority="high" alt="${t.photoAlt}">
        <figcaption>${t.photoCredit} · Daniel Smyth / Pexels</figcaption>
      </figure>
    </div>
  </section>
  <section class="section" id="kompetenzen">
    <div class="container">
      <h2>${t.competence}</h2>
      <div class="grid-3 growth-card-grid">
        ${cards(t.services)}
      </div>
    </div>
  </section>
  <section class="section alt">
    <div class="container growth-aside">
      <h2>${t.technology}</h2>
      <div><p class="lead">${t.technologyLead}</p><a class="text-link" href="technologien/">${t.technologyLink}</a></div>
    </div>
  </section>
  <section class="section">
    <div class="container">
      <h2>${t.process}</h2>
      <ol class="growth-steps grid-3">
        ${t.steps.map(([title, description]) => `<li><h3>${title}</h3><p>${description}</p></li>`).join("\n        ")}
      </ol>
    </div>
  </section>
  <!-- MACHINE_PREVIEW:START -->
  <!-- MACHINE_PREVIEW:END -->
  <section class="section">
    <div class="container">
      <h2>${lang === "en" ? "Industries, quality and technical guidance" : "Branchen, Qualität und Fachwissen"}</h2>
      <div class="grid-3 growth-card-grid">
        ${cards(t.resources)}
      </div>
    </div>
  </section>
  ${group.section("step2part", lang)}
  <section class="cta">
    <div class="container">
      <h2>${t.cta}</h2>
      <p>${t.ctaText}</p>
      <a class="btn btn-light" href="${enquiry}">${t.ask}</a>
    </div>
  </section>
</main>
<footer id="site-footer"></footer>
<script defer src="${assets}js/layout.js"></script>
</body>
</html>
`;
}

function run() {
  const root = path.resolve(__dirname, "..");
  fs.writeFileSync(path.join(root, "index.html"), render("de"));
  fs.writeFileSync(path.join(root, "en", "index.html"), render("en"));
}

module.exports = { run };
