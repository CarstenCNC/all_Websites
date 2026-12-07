const fs = require("fs");
const path = require("path");
const site = require("../site.config.json");

const root = path.resolve(__dirname, "..");
const dataPath = path.join(root, "data", "machines.json");
const processes = {
  milling: { de: "CNC-Fräsen", en: "CNC milling" },
  turning: { de: "CNC-Drehen", en: "CNC turning" },
  "industrial-robotics": { de: "Industrierobotik", en: "Industrial robotics" }
};
const axes = ["x", "y", "z"];
const statuses = {
  existing: { de: "Im Bestand", en: "In inventory" },
  commissioning: { de: "In Inbetriebnahme", en: "Being commissioned" },
  planned: { de: "Geplante Erweiterung", en: "Planned addition" }
};

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function displayName(machine, lang) {
  if (lang !== "en") return machine.publicName;
  return machine.publicName
    .replace(" mit Beladeroboter", " with loading robot")
    .replace(" – Maschine ", " – Machine ")
    .replace(" – Roboter ", " – Robot ");
}

function validate(data) {
  if (data?.schemaVersion !== 2 || !Array.isArray(data.machines) || !Array.isArray(data.pendingMachines)) {
    throw new Error("machines.json: expected schema version 2, machines and pendingMachines");
  }
  const sources = [data.inventorySource, ...data.referenceSources];
  const sourceIds = new Set(sources.map((source) => source.id));
  if (sourceIds.size !== sources.length || sourceIds.has(undefined)) throw new Error("Machine evidence needs unique source IDs");
  const confirmedSources = new Set(sources.filter((source) => source.status === "confirmed").map((source) => source.id));
  const validDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value))
    && new Date(value).toISOString().slice(0, 10) === value;
  const ids = new Set();
  for (const machine of [...data.machines, ...data.pendingMachines]) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(machine.id) || ids.has(machine.id)) throw new Error(`Invalid or duplicate machine id: ${machine.id}`);
    ids.add(machine.id);
    if (!machine.manufacturer || !machine.model || machine.quantity !== 1 || !["manufacturing", "robotics"].includes(machine.category)) {
      throw new Error(`Incomplete inventory fields for ${machine.id}`);
    }
    if (!Array.isArray(machine.sourceRefs) || !machine.sourceRefs.length || machine.sourceRefs.some((source) => !sourceIds.has(source))) {
      throw new Error(`Missing or unknown inventory source for ${machine.id}`);
    }
    if (!Array.isArray(machine.processes) || machine.processes.some((process) => !Object.hasOwn(processes, process))) {
      throw new Error(`Invalid process on ${machine.id}`);
    }
  }
  for (const machine of data.pendingMachines) {
    if (machine.publicationApproved !== false) throw new Error(`Unexpected publication approval on pending ${machine.id}`);
  }
  data.machines.forEach((machine, index) => {
    if (machine.position !== index + 1) throw new Error(`Unexpected position for ${machine.id}`);
    if (!machine.publicName || !machine.description?.de || !machine.description?.en) {
      throw new Error(`Incomplete public content for ${machine.id}`);
    }
    if (!machine.image || !Array.isArray(machine.verifiedTechnicalData) || !Array.isArray(machine.services)) {
      throw new Error(`Incomplete evidence fields for ${machine.id}`);
    }
    if (machine.publicationApproved !== true || !Object.hasOwn(statuses, machine.inventoryStatus)
      || !validDate(machine.reviewedOn) || !machine.sourceRefs.some((source) => confirmedSources.has(source))) {
      throw new Error(`Public machine ${machine.id} needs confirmed inventory evidence and publication approval`);
    }
    machine.verifiedTechnicalData.forEach((fact) => {
      if (fact.status !== "confirmed" || !confirmedSources.has(fact.source)) throw new Error(`Unverified technical fact on ${machine.id}`);
    });
    if (machine.image.src && (machine.image.rightsStatus !== "cleared" || !machine.image.alt?.de || !machine.image.alt?.en)) {
      throw new Error(`Image clearance and bilingual alt text required for ${machine.id}`);
    }
    const config = machine.configuration;
    if (config?.publicationApproved === true) {
      if (!confirmedSources.has(config.source) || !validDate(config.reviewedOn)) {
        throw new Error(`Public configuration on ${machine.id} requires a confirmed source and review date`);
      }
      if (config.axes != null && (!Number.isInteger(config.axes) || config.axes < 1)) {
        throw new Error(`Invalid axis count on ${machine.id}`);
      }
      for (const [key, directions] of [["travelMm", axes], ["workingEnvelopeMm", axes], ["tableMm", ["x", "y"]]]) {
        if (config[key] != null && !directions.every((direction) => Number.isFinite(config[key][direction]) && config[key][direction] > 0)) {
          throw new Error(`Invalid ${key} on ${machine.id}`);
        }
      }
      for (const key of ["maxWorkpieceKg", "spindleRpm", "toolMagazineSlots"]) {
        if (config[key] != null && (!Number.isFinite(config[key]) || config[key] < 0)) throw new Error(`Invalid ${key} on ${machine.id}`);
      }
      for (const key of ["control", "automation", "availability"]) {
        if (config[key] != null && !(config[key].de && config[key].en)) throw new Error(`Missing bilingual ${key} on ${machine.id}`);
      }
    }
  });
}

function publicConfiguration(machine) {
  return machine.configuration?.publicationApproved === true ? machine.configuration : {};
}

const copy = {
  de: {
    lang: "de",
    base: "../",
    css: "css/style.css",
    layout: "js/layout.js",
    effects: "js/effects.js",
    machineJs: "js/machine-park.js",
    canonical: "/maschinenpark/",
    alternate: "/en/maschinenpark/",
    home: "Start",
    title: "Maschinenpark | CNC-Fertigung & Robotik | step2part",
    meta: "Der Maschinenpark von step2part in Varel: CNC-Fräsmaschinen, Drehmaschine mit Beladeroboter und KUKA-Industrieroboter mit direktem Anfragebezug.",
    eyebrow: "Technische Ausstattung",
    h1: "Unser Maschinenpark",
    lead: "CNC-Fertigung und Robotik: unsere technische Ausstattung im Überblick. Für Ihr Bauteil oder Ihr Automatisierungsprojekt prüfen wir, welche technische Umsetzung zu Ihren Anforderungen passt.",
    primaryCta: "Fertigung anfragen",
    secondaryCta: "Alle Maschinen entdecken",
    overview: "Bestandsübersicht",
    overviewLead: "Die Übersicht zeigt bestätigte Maschinen und Roboter. Welche Anlage für Ihr Projekt eingesetzt werden kann, klären wir mit Ihrer Anfrage.",
    manufacturingCount: "Fertigungsmaschinen",
    robotCount: "Industrieroboter",
    totalCount: "Anlagen in der Übersicht",
    filtersLabel: "Maschinenpark filtern",
    all: "Alle",
    manufacturing: "Fertigungsmaschinen",
    robotics: "Robotik",
    result: "Einträge sichtbar",
    process: "Bearbeitungsverfahren",
    axisCount: "Achsenanzahl",
    workpieceSize: "Benötigter Bearbeitungsraum in mm",
    sizeHint: "Geben Sie das benötigte Maß je Achse ein. Wir prüfen die Eignung anhand von Zeichnung und Aufspannung.",
    emptyResults: "Keine Anlage entspricht den gewählten Filtern.",
    reset: "Filter zurücksetzen",
    statusLabel: "Bestandsstatus",
    manufacturingTitle: "CNC-Fertigung / Fertigungsmaschinen",
    manufacturingLead: "Die Eignung für Ihr Bauteil hängt von Geometrie, Werkstoff, Aufspannung und Bearbeitung ab.",
    roboticsTitle: "Robotik",
    roboticsLead: "Für Automatisierungsaufgaben prüfen wir Reichweite, Bauteilgewicht, Greifer und Einbindung in den Prozess.",
    position: "Bestand",
    graphicLabel: "Bauartillustration",
    details: "Hinweise zum Einsatz",
    inquiryManufacturing: "Bauteil anfragen",
    inquiryAutomation: "Automatisierungsprojekt anfragen",
    permalink: "Direktlink zu diesem Bestandseintrag",
    serviceHeading: "Verbindung zu unseren Leistungen",
    serviceLead: "Der Maschinenpark ist kein Verkaufsangebot. Er bildet die technische Grundlage, auf der wir Fertigungs- und Automatisierungsanfragen prüfen.",
    services: [
      ["cnc-fraesen.html", "CNC-Fertigung", "Bauteile und Bearbeitungsaufgaben technisch einordnen."],
      ["zerspanung.html", "Lohnfertigung", "Vom Einzelteil bis zur wiederkehrenden Fertigungsaufgabe."],
      ["roboterzellen.html", "Maschinenbeschickung", "Belade- und Handhabungsaufgaben projektbezogen planen."],
      ["automatisierung.html", "Automatisierung", "Robotik, Steuerung und Prozessintegration verbinden."]
    ],
    evidenceTitle: "Bearbeitungsgrenzen für Ihr Bauteil prüfen",
    evidenceText: "Zeichnung oder 3D-Modell liefern die Grundlage für die Auswahl der Maschine und die Planung der Aufspannung. Legen Sie für die Anfrage auch Werkstoff, Stückzahl und kritische Toleranzen bei.",
    distinctionText: "Die Zusätze „Maschine 1/2“ und „Roboter 1–5“ unterscheiden die einzelnen Anlagen in dieser Übersicht.",
    ctaTitle: "Welche Anforderungen stellt Ihr Bauteil?",
    ctaText: "Senden Sie uns Zeichnung, STEP-Modell oder die Aufgabenstellung Ihres Automatisierungsprojekts. Wir prüfen die passende technische Umsetzung.",
    ctaButton: "Anfrage mit Maschinenbezug starten"
  },
  en: {
    lang: "en",
    base: "../",
    css: "../css/style.css",
    layout: "../js/layout.js",
    effects: "../js/effects.js",
    machineJs: "../js/machine-park.js",
    canonical: "/en/maschinenpark/",
    alternate: "/maschinenpark/",
    home: "Home",
    title: "Machine park | CNC production & robotics | step2part",
    meta: "Explore step2part's machine park in Varel, Germany, with CNC mills, a CNC lathe with robot loading and KUKA industrial robots.",
    eyebrow: "Technical equipment",
    h1: "Our machine park",
    lead: "CNC production and robotics: an overview of our technical equipment. For your part or automation project, we assess which technical implementation matches your requirements.",
    primaryCta: "Request manufacturing",
    secondaryCta: "Discover all machines",
    overview: "Inventory overview",
    overviewLead: "This overview lists confirmed machines and robots. We assess equipment availability when you send us your project requirements.",
    manufacturingCount: "production machines",
    robotCount: "industrial robots",
    totalCount: "equipment listings",
    filtersLabel: "Filter machine park",
    all: "All",
    manufacturing: "Production machines",
    robotics: "Robotics",
    result: "entries visible",
    process: "Manufacturing process",
    axisCount: "Axis count",
    workpieceSize: "Required working envelope in mm",
    sizeHint: "Enter the required dimension for each axis. We assess suitability from your drawing and the workholding setup.",
    emptyResults: "No equipment matches the selected filters.",
    reset: "Reset filters",
    statusLabel: "Inventory status",
    manufacturingTitle: "CNC production / production machines",
    manufacturingLead: "Equipment selection depends on part geometry, material, workholding and the required machining operations.",
    roboticsTitle: "Robotics",
    roboticsLead: "For automation projects, we assess reach, part weight, grippers and integration into the production process.",
    position: "Inventory",
    graphicLabel: "Machine type illustration",
    details: "Application notes",
    inquiryManufacturing: "Enquire about a part",
    inquiryAutomation: "Request an automation project",
    permalink: "Direct link to this inventory entry",
    serviceHeading: "Connected to our services",
    serviceLead: "The machine park is not a sales listing. It is the technical basis on which we assess manufacturing and automation requests.",
    services: [
      ["cnc-fraesen.html", "CNC production", "Assess parts and machining tasks technically."],
      ["zerspanung.html", "Contract manufacturing", "From one-off parts to recurring production work."],
      ["roboterzellen.html", "Machine tending", "Plan loading and handling tasks for the project."],
      ["automatisierung.html", "Automation", "Connect robotics, controls and process integration."]
    ],
    evidenceTitle: "Assess machining limits for your part",
    evidenceText: "A drawing or 3D model helps us select the machine and plan the workholding. Include your material, quantity and critical tolerances in the request.",
    distinctionText: "The labels “Machine 1/2” and “Robot 1–5” distinguish individual units in this overview.",
    ctaTitle: "What does your part require?",
    ctaText: "Send us a drawing, STEP model or the brief for your automation project. We will assess the appropriate technical implementation.",
    ctaButton: "Start a request with machine reference"
  }
};

const illustrations = {
  milling: { file: "mill", de: "Bauart einer CNC-Fräsmaschine", en: "Typical CNC milling machine" },
  turning: { file: "lathe", de: "Bauart einer CNC-Drehmaschine", en: "Typical CNC lathe" },
  "industrial-robotics": { file: "robot", de: "Bauart eines Industrieroboters", en: "Typical industrial robot" }
};

function renderVisual(machine, t, compact) {
  if (machine.image.src && machine.image.rightsStatus === "cleared") {
    const alt = machine.image.alt?.[t.lang] || machine.publicName;
    const srcset = machine.image.srcset ? ` srcset="${esc(machine.image.srcset)}"` : "";
    return `<figure class="machine-photo${compact ? " machine-photo--compact" : ""}"><img src="${esc(machine.image.src)}"${srcset} sizes="${compact ? "(min-width: 680px) 33vw, 94vw" : "(min-width: 1080px) 33vw, (min-width: 760px) 50vw, 94vw"}" loading="lazy" decoding="async" alt="${esc(alt)}"><figcaption>${esc(machine.image.credit || "step2part")}</figcaption></figure>`;
  }
  const illustration = illustrations[machine.processes[0]];
  if (!illustration) return "";
  const assetBase = t.lang === "en" ? "../assets/" : "assets/";
  return `<figure class="machine-illustration">
    <img src="${assetBase}machine-types/${illustration.file}.webp" width="840" height="560" loading="lazy" decoding="async" alt="${esc(illustration[t.lang])}">
    <figcaption>${esc(t.graphicLabel)}</figcaption>
  </figure>`;
}

function renderVerified(machine, t, compact) {
  const en = t.lang === "en";
  const config = publicConfiguration(machine);
  const dimensions = (value, positions) => value && positions.map((position) => value[position]).join(" × ") + " mm";
  const facts = [
    [en ? "Manufacturer" : "Hersteller", machine.manufacturer],
    [en ? "Process" : "Verfahren", machine.processes.map((process) => processes[process][t.lang]).join(", ") || null],
    [t.axisCount, config.axes]
  ];
  if (!compact) facts.push(
    [t.statusLabel, statuses[machine.inventoryStatus][t.lang]],
    [en ? "Control" : "Steuerung", config.control?.[t.lang]],
    [en ? "Travel X/Y/Z" : "Verfahrwege X/Y/Z", dimensions(config.travelMm, axes)],
    [en ? "Table X/Y" : "Tisch X/Y", dimensions(config.tableMm, ["x", "y"])],
    [en ? "Usable envelope X/Y/Z" : "Nutzbarer Bearbeitungsraum X/Y/Z", dimensions(config.workingEnvelopeMm, axes)],
    [en ? "Max. workpiece weight" : "Max. Werkstückgewicht", config.maxWorkpieceKg == null ? null : `${config.maxWorkpieceKg} kg`],
    [en ? "Spindle speed" : "Spindeldrehzahl", config.spindleRpm == null ? null : `${config.spindleRpm} ${en ? "rpm" : "min⁻¹"}`],
    [en ? "Tool magazine slots" : "Werkzeugmagazinplätze", config.toolMagazineSlots],
    [en ? "Automation" : "Automatisierung", config.automation?.[t.lang]],
    [en ? "Availability" : "Verfügbarkeit", config.availability?.[t.lang]]
  );
  machine.verifiedTechnicalData.forEach((fact) => facts.push([fact.label[t.lang], fact.value[t.lang]]));
  const confirmedFacts = facts.filter(([, value]) => value != null);
  if (!confirmedFacts.length) return "";
  return `<dl class="machine-facts">${confirmedFacts.map(([label, value]) => `
    <div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}
  </dl>`;
}

function renderMachine(machine, t, compact = false) {
  const inquiryLabel = machine.inquiryType === "automation" ? t.inquiryAutomation : t.inquiryManufacturing;
  const topic = machine.inquiryType === "automation" ? "automation" : "manufacturing";
  const config = publicConfiguration(machine);
  const dimensions = config.workingEnvelopeMm ? axes.map((axis) => ` data-size-${axis}="${config.workingEnvelopeMm[axis]}"`).join("") : "";
  const constraints = compact ? "" : ` data-processes="${esc(machine.processes.join(" "))}"${config.axes ? ` data-axes="${config.axes}"` : ""}${dimensions}`;
  const name = esc(displayName(machine, t.lang));
  const detailUrl = `maschinenpark/#${esc(machine.id)}`;
  return `<article class="machine-card${compact ? " machine-card--compact" : ""}" id="${esc(machine.id)}" data-machine-card data-category="${esc(machine.category)}"${constraints}>
    ${renderVisual(machine, t, compact)}
    <div class="machine-card__body">
      <div class="machine-card__meta">${esc(t.position)} ${String(machine.position).padStart(2, "0")}</div>
      <h3>${compact ? name : `<a href="${detailUrl}" aria-label="${esc(t.permalink)} · ${name}">${name}</a>`}</h3>
      ${renderVerified(machine, t, compact)}${compact ? "" : `
      <details class="machine-notes"><summary>${esc(t.details)}</summary><p>${esc(machine.description[t.lang])}</p></details>`}
      <div class="machine-card__action">${compact
        ? `<a class="machine-card__link" href="${detailUrl}" aria-label="${t.lang === "de" ? "Im Maschinenpark ansehen" : "View in machine park"} · ${name}">${t.lang === "de" ? "Im Maschinenpark ansehen" : "View in machine park"} <span aria-hidden="true">→</span></a>`
        : `<a class="machine-card__link" href="kontakt.html?maschine=${encodeURIComponent(machine.id)}&amp;thema=${topic}#anfrageformular" aria-label="${esc(inquiryLabel)} · ${name}">${esc(inquiryLabel)} <span aria-hidden="true">→</span></a>`}</div>
    </div>
  </article>`;
}

function renderFilters(machines, t) {
  const supportedProcesses = new Set(machines.flatMap((machine) => machine.processes));
  const configurations = machines.map(publicConfiguration);
  const axisCounts = [...new Set(configurations.map((config) => config.axes).filter(Boolean))].sort((a, b) => a - b);
  const hasWorkingEnvelope = configurations.some((config) => config.workingEnvelopeMm);
  return `<div class="machine-filter-fields">
    ${supportedProcesses.size ? `<label class="field">${esc(t.process)}
      <select data-process-filter><option value="">${esc(t.all)}</option>${Object.keys(processes)
        .filter((process) => supportedProcesses.has(process))
        .map((process) => `<option value="${process}">${esc(processes[process][t.lang])}</option>`).join("")}</select>
    </label>` : ""}
    ${axisCounts.length ? `<label class="field">${esc(t.axisCount)}
      <select data-axis-filter><option value="">${esc(t.all)}</option>${axisCounts.map((count) => `<option value="${count}">${count}</option>`).join("")}</select>
    </label>` : ""}
    ${hasWorkingEnvelope ? `<fieldset class="machine-size-filter" aria-describedby="machine-size-hint">
      <legend>${esc(t.workpieceSize)}</legend>
      <div>${axes.map((axis) => `<label class="field">${axis.toUpperCase()} <input type="number" min="0" step="any" inputmode="decimal" data-size-filter="${axis}"></label>`).join("")}</div>
      <p class="field-hint" id="machine-size-hint">${esc(t.sizeHint)}</p>
    </fieldset>` : ""}
  </div>`;
}

function renderSchema(machines, t) {
  const itemListElement = machines.map((machine, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Thing",
      "@id": `${site.siteUrl}${t.canonical}#${machine.id}`,
      name: displayName(machine, t.lang),
      url: `${site.siteUrl}${t.canonical}#${machine.id}`
    }
  }));
  return JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: t.h1, numberOfItems: machines.length, itemListElement }, null, 2).replace(/</g, "\\u003c");
}

function renderPage(data, lang) {
  const t = copy[lang];
  const manufacturing = data.machines.filter((machine) => machine.category === "manufacturing");
  const robotics = data.machines.filter((machine) => machine.category === "robotics");
  const total = data.machines.length;
  const manufacturingShare = total ? Math.round(manufacturing.length * 100 / total) : 0;
  const roboticsShare = total ? 100 - manufacturingShare : 0;
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <base href="${t.base}">
  <title>${esc(t.title)}</title>
  <meta name="description" content="${esc(t.meta)}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="preload" href="${t.base}assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="canonical" href="${t.canonical}">
  <link rel="alternate" hreflang="de" href="/maschinenpark/">
  <link rel="alternate" hreflang="en" href="/en/maschinenpark/">
  <link rel="alternate" hreflang="x-default" href="/maschinenpark/">
  <link rel="stylesheet" href="${t.css}">
  <link rel="stylesheet" href="${t.base}css/machine-park.css">
  <script type="application/ld+json">
${renderSchema([...manufacturing, ...robotics], t)}
  </script>
</head>
<body>
<header id="site-header"></header>
<main>
  <section class="machine-hero">
    <div class="hero-grid-lines"></div>
    <div class="container machine-hero__grid">
      <div class="machine-hero__copy reveal in">
        <nav class="breadcrumb"><a href="index.html">${esc(t.home)}</a><span class="sep">/</span><span>${esc(t.h1)}</span></nav>
        <span class="eyebrow">${esc(t.eyebrow)}</span>
        <h1>${esc(t.h1)}</h1>
        <p class="lead">${esc(t.lead)}</p>
        <div class="actions"><a class="btn btn-lg" href="kontakt.html#anfrageformular">${esc(t.primaryCta)} <span class="arw">→</span></a><a class="btn btn-secondary btn-lg" href="maschinenpark/#bestand">${esc(t.secondaryCta)}</a></div>
      </div>
      <div class="inventory-console reveal in d1" role="group" aria-label="${esc(t.overview)}">
        <div class="inventory-console__head"><span>step2part</span><span>${esc(t.overview)}</span></div>
        <div class="inventory-console__total">${total}</div>
        <div class="inventory-console__label">${esc(t.totalCount)}</div>
        <div class="inventory-console__bars"><span style="--bar:${manufacturingShare}%"></span><span style="--bar:${roboticsShare}%"></span></div>
        <div class="inventory-console__split"><span><b>${manufacturing.length}</b>${esc(t.manufacturingCount)}</span><span><b>${robotics.length}</b>${esc(t.robotCount)}</span></div>
      </div>
    </div>
  </section>

  <section class="section-sm alt" id="bestand">
    <div class="container">
      <div class="inventory-summary reveal">
        <div><span class="eyebrow">${esc(t.overview)}</span><p>${esc(t.overviewLead)}</p></div>
        <dl><div><dt>${manufacturing.length}</dt><dd>${esc(t.manufacturingCount)}</dd></div><div><dt>${robotics.length}</dt><dd>${esc(t.robotCount)}</dd></div><div><dt>${total}</dt><dd>${esc(t.totalCount)}</dd></div></dl>
      </div>
    </div>
  </section>

  <section class="section machine-inventory" data-machine-inventory>
    <div class="container">
      <div class="machine-toolbar" role="group" aria-label="${esc(t.filtersLabel)}" data-machine-filters>
        <div class="machine-filters" role="group" aria-label="${esc(t.filtersLabel)}">
          <button type="button" class="filter-button active" data-filter="all" aria-pressed="true">${esc(t.all)} <span>${total}</span></button>
          <button type="button" class="filter-button" data-filter="manufacturing" aria-pressed="false">${esc(t.manufacturing)} <span>${manufacturing.length}</span></button>
          <button type="button" class="filter-button" data-filter="robotics" aria-pressed="false">${esc(t.robotics)} <span>${robotics.length}</span></button>
        </div>
        ${renderFilters(data.machines, t)}
        <div class="machine-filter-feedback">
          <p class="machine-result" aria-live="polite"><strong data-visible-count>${total}</strong> ${esc(t.result)}</p>
          <button type="button" class="filter-button" data-filter-reset>${esc(t.reset)}</button>
        </div>
      </div>
      <p class="machine-empty" data-filter-empty hidden>${esc(t.emptyResults)}</p>

      <section class="machine-group" data-machine-group="manufacturing" aria-labelledby="fertigungsmaschinen-heading"${manufacturing.length ? "" : " hidden"}>
        <div class="section-head reveal"><h2 id="fertigungsmaschinen-heading">${esc(t.manufacturingTitle)}</h2><p class="lead">${esc(t.manufacturingLead)}</p></div>
        <div class="machine-grid">${manufacturing.map((machine) => renderMachine(machine, t)).join("\n")}</div>
      </section>

      <section class="machine-group" data-machine-group="robotics" aria-labelledby="robotik-heading"${robotics.length ? "" : " hidden"}>
        <div class="section-head reveal"><h2 id="robotik-heading">${esc(t.roboticsTitle)}</h2><p class="lead">${esc(t.roboticsLead)}</p></div>
        <div class="machine-grid">${robotics.map((machine) => renderMachine(machine, t)).join("\n")}</div>
      </section>
    </div>
  </section>

  <section class="section alt">
    <div class="container">
      <div class="section-head center mx-auto reveal"><span class="eyebrow">step2part</span><h2>${esc(t.serviceHeading)}</h2><p class="lead mx-auto">${esc(t.serviceLead)}</p></div>
      <div class="grid-4 machine-services">${t.services.map((service, index) => `<a class="card hoverable card-topline" href="${service[0]}"><span class="machine-service-index">0${index + 1}</span><h3>${esc(service[1])}</h3><p>${esc(service[2])}</p><span class="link">${t.lang === "de" ? "Leistung ansehen" : "View service"} <span class="arw">→</span></span></a>`).join("\n")}</div>
    </div>
  </section>

  <section class="section machine-evidence">
    <div class="container grid-2 wide">
      <div class="reveal"><span class="eyebrow">${t.lang === "de" ? "Datenqualität" : "Data quality"}</span><h2>${esc(t.evidenceTitle)}</h2><p class="lead">${esc(t.evidenceText)}</p></div>
      <aside class="evidence-note reveal d1"><span class="evidence-note__mark" aria-hidden="true">i</span><p>${esc(t.distinctionText)}</p></aside>
    </div>
  </section>

  <section class="cta">
    <div class="container"><h2>${esc(t.ctaTitle)}</h2><p>${esc(t.ctaText)}</p><div class="actions" style="justify-content:center"><a href="kontakt.html#anfrageformular" class="btn btn-light btn-lg">${esc(t.ctaButton)} <span class="arw">→</span></a></div></div>
  </section>
</main>
<footer id="site-footer"></footer>
<script defer src="${t.layout}"></script>
<script defer src="${t.machineJs}"></script>
<script defer src="${t.effects}"></script>
</body>
</html>
`;
}

function replaceMarked(source, marker, content, fallbackPattern) {
  const start = `<!-- ${marker}:START -->`;
  const end = `<!-- ${marker}:END -->`;
  const block = `${start}\n${content}\n${end}`;
  const markedPattern = new RegExp(`${start.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\s\\S]*?${end.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`);
  if (markedPattern.test(source)) return source.replace(markedPattern, block);
  if (!fallbackPattern || !fallbackPattern.test(source)) throw new Error(`Could not place ${marker}`);
  return source.replace(fallbackPattern, `${block}\n$&`);
}

function renderHomePreview(data, lang) {
  const t = copy[lang];
  const featured = ["cnc-dmu-75-monoblock-01", "cnc-spinner-pd-400-loader-01", "robot-kuka-kr210-ultra-01"];
  const selected = featured.map((id) => data.machines.find((machine) => machine.id === id)).filter(Boolean);
  const title = lang === "de" ? "Einblick in unseren Maschinenpark" : "A look inside our machine park";
  const lead = lang === "de"
    ? "Ausgewählte Maschinen aus CNC-Fertigung und Robotik. In der Übersicht finden Sie alle veröffentlichten Maschinen mit direktem Anfragebezug."
    : "Selected equipment for CNC production and industrial robotics. Browse the full machine park for individual listings and enquiry links.";
  const label = lang === "de" ? "Ausstattung" : "Equipment";
  const button = lang === "de" ? "Gesamten Maschinenpark ansehen" : "View the complete machine park";
  return `<section class="section machine-preview" id="maschinenpark">
    <div class="container">
      <div class="machine-preview__head reveal"><div class="section-head"><span class="eyebrow">${esc(label)}</span><h2>${esc(title)}</h2><p class="lead">${esc(lead)}</p></div><a class="btn btn-secondary" href="maschinenpark/">${esc(button)} <span class="arw">→</span></a></div>
      <div class="machine-preview-grid">${selected.map((machine) => renderMachine(machine, t, true)).join("\n")}</div>
    </div>
  </section>`;
}

function sanitizeHomeClaims(html, data, lang) {
  const inventory = data.machines.filter((machine) => machine.inventoryStatus === "existing");
  const productionCount = inventory.filter((machine) => machine.category === "manufacturing").length;
  const kukaCount = inventory.filter((machine) => machine.model === "KUKA KR210 Ultra").length;
  const badges = lang === "de"
    ? [`${productionCount} Fertigungsmaschinen`, `${kukaCount} KUKA KR210 Ultra`, `${inventory.length} Bestandspositionen`, "CNC-Fertigung &amp; Robotik"]
    : [`${productionCount} production machines`, `${kukaCount} KUKA KR210 Ultra`, `${inventory.length} inventory items`, "CNC production &amp; robotics"];
  html = html.replace(/<ul class="badges">[\s\S]*?<\/ul>/, (group) => /Bestandspositionen|inventory items/.test(group)
    ? `<ul class="badges">${badges.map((badge) => `<li>${badge}</li>`).join("")}</ul>` : group);

  const labels = lang === "de"
    ? ["Fertigungsmaschinen", "KUKA KR210 Ultra", "Bestandspositionen", "Kategorien"]
    : ["production machines", "KUKA KR210 Ultra", "inventory items", "categories"];
  const values = [productionCount, kukaCount, inventory.length, new Set(inventory.map((machine) => machine.category)).size];
  const stats = `<section class="section-sm alt">
    <div class="container"><div class="stats">${values.map((value, index) => `<div class="stat reveal${index ? ` d${index}` : ""}"><div class="num"><span data-count="${value}">0</span></div><div class="lbl">${labels[index]}</div></div>`).join("")}</div></div>
  </section>`;
  html = html.replace(/<section class="section-sm alt">[\s\S]*?<\/section>/g, (section) => (
    section.includes('<div class="stats">') && /Bestandspositionen|inventory items/.test(section) ? stats : section
  ));

  if (lang === "de") {
    html = html
      .replace("Roboterzellen, SPS und OPC UA für autonome, mannlose Fertigung rund um die Uhr.", "Robotik und Maschinenbeschickung für projektbezogen geplante Automatisierungsabläufe.")
      .replace("<li><strong>Mannlose Fertigung</strong> – Roboterzellen ermöglichen wirtschaftliche Serien und kurze Lieferzeiten.</li>", "<li><strong>Maschinenbeschickung</strong> – Robotik kann wiederkehrende Handhabungsaufgaben in abgestimmten Prozessen übernehmen.</li>")
      .replace("<li><strong>Höchste Präzision</strong> – 5-Achs-Simultanbearbeitung und taktile/optische Messtechnik.</li>", "<li><strong>Prüfbare Qualität</strong> – Fertigungs- und Prüfplanung richten sich nach Zeichnung und Projektanforderung.</li>")
      .replace("KUKA KR 150/210", "KUKA KR210 Ultra")
      .replace("Vollautomatische Zelle mit Roboter-, Kamera-, CNC- und SPS-Kommunikation über OPC UA. Ziel: 24/7-Betrieb ohne Bediener.", "Automatisierungskonzept mit Roboter-, Kamera-, CNC- und SPS-Kommunikation über definierte Schnittstellen.");
  } else {
    html = html
      .replace("Robot cells, PLC and OPC UA for autonomous manufacturing.", "Robotics and machine tending for project-specific automation workflows.")
      .replace("Machining in automated cells with monitoring.", "Machining with a project-specific production and inspection plan.");
  }
  return html;
}

function updateHome(data, lang) {
  const file = path.join(root, lang === "de" ? "index.html" : path.join("en", "index.html"));
  let html = fs.readFileSync(file, "utf8");
  html = sanitizeHomeClaims(html, data, lang);
  const fallback = lang === "de" ? /\s*<!-- PROJEKTE PREVIEW -->/ : /\s*<section class="cta">/;
  html = replaceMarked(html, "MACHINE_PREVIEW", renderHomePreview(data, lang), fallback);
  html = html.replace(/href="maschinenpark\.html"/g, 'href="maschinenpark/"');
  fs.writeFileSync(file, html, "utf8");
}

function renderMachineOptions(data, lang) {
  const prompt = lang === "de" ? "Kein bestimmter Maschinenbezug" : "No specific machine reference";
  return `<div class="field"><label for="machine-reference">${lang === "de" ? "Maschinenbezug (optional)" : "Machine reference (optional)"}</label><select id="machine-reference" name="maschine"><option value="">${prompt}</option>${data.machines.map((machine) => `<option value="${esc(machine.id)}">${String(machine.position).padStart(2, "0")} · ${esc(displayName(machine, lang))}</option>`).join("")}</select><p class="field-hint">${lang === "de" ? "Bei einer Anfrage aus dem Maschinenpark wird der gewählte Bestandseintrag hier automatisch übernommen." : "When coming from the machine park, the selected inventory item is carried into this form automatically."}</p></div>`;
}

function updateContact(data, lang) {
  const file = path.join(root, lang === "de" ? "kontakt.html" : path.join("en", "kontakt.html"));
  let html = fs.readFileSync(file, "utf8");
  html = html.replace(/<form class="form-card reveal"/, '<form id="anfrageformular" class="form-card reveal"');
  html = replaceMarked(html, "MACHINE_OPTIONS", renderMachineOptions(data, lang), /\s*<div class="field"><label for="message">/);
  const src = lang === "de" ? "js/contact.js" : "../js/contact.js";
  if (!html.includes(src)) html = html.replace(/<script defer src="([^\"]*js\/effects\.js)"><\/script>/, `<script defer src="${src}"></script>\n<script defer src="$1"></script>`);
  fs.writeFileSync(file, html, "utf8");
}

function replaceSectionContaining(html, needle, replacement) {
  let changed = false;
  const result = html.replace(/<section\b[\s\S]*?<\/section>/g, (section) => {
    if (!changed && section.includes(needle)) {
      changed = true;
      return replacement;
    }
    return section;
  });
  return result;
}

function sanitizeRelatedPages() {
  const safeSections = {
    machiningDe: `<section class="section alt"><div class="container"><div class="grid-2 wide"><div><span class="eyebrow">Technische Einordnung</span><h2>Ausstattung passend zum Bauteil prüfen</h2><p class="lead">Belastbare Bearbeitungsbereiche und Toleranzen ergeben sich aus der konkreten Maschine, ihrer Ausstattung, der Aufspannung und der validierten Prozessplanung. Wir gleichen diese Angaben deshalb mit Ihrer Zeichnung ab.</p></div><div class="card"><h3>Transparenter Maschinenbezug</h3><p>Alle bestätigten Bestandspositionen finden Sie einzeln und ohne pauschale Leistungswerte im Maschinenpark.</p><a class="link" href="maschinenpark/">Maschinenpark ansehen <span class="arw">→</span></a></div></div></div></section>`,
    machiningEn: `<section class="section alt"><div class="container"><div class="grid-2 wide"><div><span class="eyebrow">Technical assessment</span><h2>Match equipment to the part</h2><p class="lead">Reliable working ranges and tolerances depend on the actual machine, its configuration, workholding and a validated process plan. We therefore assess them against your drawing.</p></div><div class="card"><h3>Transparent machine reference</h3><p>Every confirmed inventory item is listed individually and without blanket performance figures in the machine park.</p><a class="link" href="maschinenpark/">View machine park <span class="arw">→</span></a></div></div></div></section>`,
    robotDe: `<section class="section alt"><div class="container"><div class="grid-2 wide"><div><span class="eyebrow">Bestand und Projektprüfung</span><h2>Fünf KUKA KR210 Ultra, einzeln dokumentiert</h2><p class="lead">Reichweite, Nenntraglast, Steuerung, Greifer, Einbindung und Betriebsstatus werden für jeden Roboter separat geprüft, bevor daraus eine Projektaussage entsteht.</p></div><div class="card"><h3>Keine pauschale Nutzlastzusage</h3><p>Eine Modellangabe ersetzt weder die Prüfung der konkreten Variante noch die Ermittlung der zulässigen Bauteilmasse in der Anwendung.</p><a class="link" href="maschinenpark/#robotik-heading">Robotikbestand ansehen <span class="arw">→</span></a></div></div></div></section>`,
    robotEn: `<section class="section alt"><div class="container"><div class="grid-2 wide"><div><span class="eyebrow">Inventory and project review</span><h2>Five KUKA KR210 Ultra, documented individually</h2><p class="lead">Reach, rated payload, controller, gripper, integration and operating status are checked separately for each robot before any project statement is made.</p></div><div class="card"><h3>No blanket payload commitment</h3><p>A model name replaces neither verification of the actual variant nor calculation of permissible part mass in the application.</p><a class="link" href="maschinenpark/#robotik-heading">View robotics inventory <span class="arw">→</span></a></div></div></div></section>`,
    qualityDe: `<section class="section alt"><div class="container"><div class="grid-2 wide"><div><span class="eyebrow">Projektbezogene Qualität</span><h2>Toleranzen aus Prozess und Prüfung ableiten</h2><p class="lead">Verbindliche Bauteiltoleranzen werden nicht aus einer pauschalen Maschinenpräzision abgeleitet. Zeichnung, Werkstoff, Aufspannung, Bearbeitungsfolge und Prüfkonzept werden gemeinsam bewertet.</p></div><div class="card"><h3>Nachweis vor Aussage</h3><p>Messumfang, Prüfmittel und Dokumentation stimmen wir für das konkrete Projekt ab.</p></div></div></div></section>`,
    qualityEn: `<section class="section alt"><div class="container"><div class="grid-2 wide"><div><span class="eyebrow">Project-specific quality</span><h2>Derive tolerances from process and inspection</h2><p class="lead">Binding part tolerances are not inferred from a blanket machine accuracy figure. Drawing, material, workholding, process sequence and inspection concept are assessed together.</p></div><div class="card"><h3>Evidence before claims</h3><p>Inspection scope, equipment and documentation are agreed for the specific project.</p></div></div></div></section>`
  };

  const files = [
    ["zerspanung.html", "2000 × 900 × 800", safeSections.machiningDe],
    [path.join("en", "zerspanung.html"), "up to 2000 x 900 x 800", safeSections.machiningEn],
    ["roboterzellen.html", "bis 210 kg", safeSections.robotDe],
    [path.join("en", "roboterzellen.html"), "up to 210 kg", safeSections.robotEn],
    ["qualitaet.html", "bis ± 0,005", safeSections.qualityDe],
    [path.join("en", "qualitaet.html"), "down to ± 0.005", safeSections.qualityEn]
  ];
  files.forEach(([relative, needle, replacement]) => {
    const file = path.join(root, relative);
    const html = fs.readFileSync(file, "utf8");
    fs.writeFileSync(file, replaceSectionContaining(html, needle, replacement), "utf8");
  });

  const textReplacements = {
    "automatisierung.html": [
      ["Automatisierung | Roboterzellen, SPS &amp; Vision für mannlose Fertigung – step2part", "Automatisierung | Roboterzellen, SPS &amp; Vision | step2part"],
      ["Autonome Fertigung rund um die Uhr: Roboterzellen, Steuerungstechnik und Vision-Systeme von step2part. Mannlose Schichten, kürzere Lieferzeiten und gleichbleibende Qualität.", "Automatisierung mit Robotik, Steuerungstechnik und Vision-Systemen: step2part plant und integriert Abläufe passend zur konkreten Fertigungsaufgabe."],
      ["Roboterzellen, Steuerungstechnik und Bildverarbeitung greifen bei uns ineinander. So läuft die Zerspanung auch in der mannlosen Schicht wiederholgenau weiter – für kürzere Lieferzeiten und gleichbleibende Qualität.", "Roboterzellen, Steuerungstechnik und Bildverarbeitung werden für die konkrete Aufgabenstellung zu einem prüfbaren Automatisierungsablauf verbunden."],
      ["Roboterhandling und automatische Beladung von CNC-Maschinen, Palettensysteme und Teilehandling für den 24/7-Betrieb.", "Roboterhandling und automatische Beladung von CNC-Maschinen werden passend zum vorgesehenen Prozess geplant."],
      ["<li><strong>Mannlose Schicht</strong> – Maschinen produzieren nachts und am Wochenende weiter, ohne dass ein Bediener anwesend sein muss.</li>", "<li><strong>Geplanter Automatisierungsgrad</strong> – Ablauf, Überwachung und Störfallkonzept werden für die konkrete Anwendung definiert.</li>"],
      ["<p style=\"color:#a9bdd4\">Unsere vollautomatische Zelle vereint Roboter-, Kamera-, CNC- und SPS-Kommunikation über OPC UA. Ziel ist der durchgehende 24/7-Betrieb ohne Bediener: Der Roboter belädt die Maschine, die Kamera prüft, die Steuerung orchestriert den gesamten Ablauf.</p>", "<p style=\"color:var(--text-on-dark-muted)\">Das Konzept verbindet Roboter-, Kamera-, CNC- und SPS-Kommunikation über definierte Schnittstellen. Der tatsächliche Automatisierungsgrad wird für den jeweiligen Prozess ausgelegt und validiert.</p>"],
      ["<li>KUKA KR 150</li><li>KUKA KR 210</li>", "<li>KUKA KR210 Ultra</li>"]
    ],
    [path.join("en", "automatisierung.html")]: [
      ["Robot cells, control technology and vision systems for unattended manufacturing and stable production processes.", "Robot cells, control technology and vision systems for project-specific, verifiable automation processes."],
      ["Robot cells, controls and machine vision work together. This keeps machining repeatable even during unattended shifts.", "Robot cells, controls and machine vision are combined into a verifiable workflow for the specific task."],
      ["<li>24/7</li>", "<li>Project-specific operation</li>"],
      ["KUKA KR 150/210, project-dependent", "5 KUKA KR210 Ultra in the confirmed inventory"],
      ["unattended shift, stable quality", "validated project-specific workflow"]
    ],
    "projekte.html": [["für 24/7-Fertigung", "für einen projektbezogen definierten Automatisierungsablauf"]],
    [path.join("en", "projekte.html")]: [["for 24/7 manufacturing", "for a project-specific automation workflow"]],
    "roboterzellen.html": [["<h3>Mannlose Schicht</h3>", "<h3>Definierter Automatisierungsgrad</h3>"], ["Ablauf, Sensorik und Störfallbehandlung für Laufzeiten ohne Bedienereingriff.", "Ablauf, Sensorik und Störfallbehandlung werden passend zur vorgesehenen Betriebsart ausgelegt."]],
    [path.join("en", "roboterzellen.html")]: [["<h3>Unattended shift</h3>", "<h3>Defined automation level</h3>"], ["Sequences, sensors and fault reactions for unattended runtime.", "Sequences, sensors and fault reactions are designed for the intended operating mode."]],
    "ueber-uns.html": [["Robotik, SPS, Vision und mannlose Prozessketten.", "Robotik, SPS und Vision für projektbezogen geplante Prozessketten."]],
    [path.join("en", "ueber-uns.html")]: [["Robotics, PLC, vision and unattended process chains.", "Robotics, PLC and vision for project-specific process chains."]]
  };
  Object.entries(textReplacements).forEach(([relative, replacements]) => {
    const file = path.join(root, relative);
    let html = fs.readFileSync(file, "utf8");
    replacements.forEach(([from, to]) => { html = html.replace(from, to); });
    html = html.replace(/#a9bdd4/gi, "var(--text-on-dark-muted)");
    fs.writeFileSync(file, html, "utf8");
  });

  const automationFile = path.join(root, "automatisierung.html");
  let automation = fs.readFileSync(automationFile, "utf8");
  const safeAutomationStats = `<section class="section-sm alt"><div class="container"><div class="stats"><div class="stat reveal"><div class="num">5</div><div class="lbl">KUKA KR210 Ultra im Bestand</div></div><div class="stat reveal d1"><div class="num">15</div><div class="lbl">eindeutige Bestandspositionen</div></div><div class="stat reveal d2"><div class="num">1</div><div class="lbl">Spinner mit Beladeroboter</div></div><div class="stat reveal d3"><div class="num">0</div><div class="lbl">ungeprüfte Roboterdaten veröffentlicht</div></div></div></div></section>`;
  automation = replaceSectionContaining(automation, "max. Roboter-Traglast", safeAutomationStats);
  fs.writeFileSync(automationFile, automation, "utf8");
}

function writeRedirect(lang) {
  const isEn = lang === "en";
  const file = path.join(root, isEn ? path.join("en", "maschinenpark.html") : "maschinenpark.html");
  const target = "maschinenpark/";
  const title = isEn ? "Machine park moved | step2part" : "Maschinenpark weitergeleitet | step2part";
  const text = isEn ? "Continue to the machine park" : "Weiter zum Maschinenpark";
  fs.writeFileSync(file, `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="robots" content="noindex,follow">
  <meta http-equiv="refresh" content="0; url=${target}">
  <link rel="canonical" href="${site.siteUrl}${isEn ? "/en/maschinenpark/" : "/maschinenpark/"}">
  <script defer src="${isEn ? "../" : ""}js/legacy-route.js"></script>
</head>
<body><p><a href="${target}">${text}</a></p></body>
</html>
`, "utf8");
}

function run() {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  validate(data);
  fs.mkdirSync(path.join(root, "maschinenpark"), { recursive: true });
  fs.mkdirSync(path.join(root, "en", "maschinenpark"), { recursive: true });
  fs.writeFileSync(path.join(root, "maschinenpark", "index.html"), renderPage(data, "de"), "utf8");
  fs.writeFileSync(path.join(root, "en", "maschinenpark", "index.html"), renderPage(data, "en"), "utf8");
  writeRedirect("de");
  writeRedirect("en");
  updateHome(data, "de");
  updateHome(data, "en");
  updateContact(data, "de");
  updateContact(data, "en");
  sanitizeRelatedPages();
  require("./finalize-pages.js").run();
  console.log("Generated machine park pages, home previews, legacy redirects and inquiry options from data/machines.json.");
}

if (require.main === module) run();

module.exports = { run, validate, renderPage };
