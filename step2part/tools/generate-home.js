const fs = require("node:fs");
const path = require("node:path");
const { figure } = require("./machine-photos");
const inventory = require("../data/machines.json");
const group = require("../../scripts/group-ui.cjs");

const copy = {
  de: {
    title: "CNC-Zerspanung in Varel | Lohnfertigung bei step2part",
    description: "CNC-Lohnfertigung in Varel, Niedersachsen. Fräs- und Drehteile vom Prototyp bis zur Kleinserie anfragen, mit Zeichnung, STEP-Modell und gewünschtem Finish.",
    heading: "CNC-Fräs- und Drehteile nach Zeichnung",
    slogan: "CNC-Lohnfertigung · Varel in Friesland",
    lead: "Die step2part GmbH fertigt Präzisionsbauteile für die Industrie in Norddeutschland. Vom Prototyp bis zur Kleinserie prüfen wir, wie sich Ihr Teil drehen oder auf drei oder fünf Achsen fräsen lässt.",
    ask: "Jetzt Bauteil anfragen",
    machines: "Maschinenpark entdecken",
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
    technologyLead: "Beispiel Aluminiumhalter mit Passbohrung. Für die Kalkulation zählen neben dem STEP-Modell auch die Toleranz nach dem Eloxieren und die Losgröße. Bei wiederkehrenden Aufträgen prüfen wir zusätzlich, ob ein Roboter das Teil greifen und in die Maschine einlegen kann.",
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
    title: "Precision CNC machining in Varel, Germany | step2part",
    description: "Request a quote for CNC milled and turned parts from Varel, Germany. Send your drawing or STEP model, quantity and finish for a prototype or small batch.",
    heading: "CNC milled and turned parts made to drawing",
    slogan: "Contract machining · Varel, Germany",
    lead: "At step2part GmbH in Lower Saxony, we machine precision components for industry. From prototypes to small batches, we assess turning, 3-axis milling and 5-axis milling against your part geometry.",
    ask: "Request a quote",
    machines: "Explore the machine park",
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
    technologyLead: "Consider an aluminium bracket with a precision bore. To estimate its cost, we need the STEP model, the bore tolerance after anodising and the batch size. For repeat orders, we also check whether a robot could grip the part and load it into the machine.",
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
  const hero = inventory.machines.find(machine => machine.id === "cnc-fadal-vmc-15-xt-01" && machine.publicationApproved);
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
      ${figure(hero?.image, lang, "growth-hero__photo", "(max-width: 767px) 92vw, (max-width: 1391px) 41vw, 560px", true)}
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
      <div>
        <p class="lead">${t.technologyLead}</p>
        <div class="actions">
          <a class="text-link" href="weitere-verfahren.html#eloxieren">${lang === "en" ? "Specify the finish" : "Eloxal abstimmen"}</a>
          <a class="text-link" href="kalkulation.html">${lang === "en" ? "STEP costing" : "STEP-Kalkulation"}</a>
          <a class="text-link" href="roboterzellen.html">${lang === "en" ? "Machine tending" : "Maschinenbeschickung"}</a>
        </div>
        <a class="text-link" href="technologien/">${t.technologyLink}</a>
      </div>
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
