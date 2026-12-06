const fs = require("node:fs");
const path = require("node:path");

const websiteMetrics = [
  "trackedSessions", "organicSessions", "aiReferralSessions", "servicePageViews", "machineParkViews",
  "enquiryClicks", "uploadEvents", "completedEnquiries", "sessionsWithCompletedEnquiry"
];
const salesMetrics = ["receivedEnquiries", "reviewedEnquiries", "qualifiedEnquiries"];
const channels = {
  organic: "Organische Suche",
  "ai-referral": "Erkennbarer KI-Verweis",
  direct: "Direkt",
  referral: "Andere Verweise",
  paid: "Bezahlt",
  other: "Sonstige",
  unknown: "Unbekannt"
};
const numbers = new Intl.NumberFormat("de-DE");
const percentages = new Intl.NumberFormat("de-DE", { style: "percent", maximumFractionDigits: 1 });
const absent = "Nicht erhoben";

function expectFields(value, fields, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)
    || Object.keys(value).length !== fields.length || fields.some((field) => !Object.hasOwn(value, field))) {
    throw new Error(`${label}: erwartete Felder ${fields.join(", ")}`);
  }
}

function count(value, label) {
  if (value !== null && (!Number.isSafeInteger(value) || value < 0)) throw new Error(`${label}: ganze Zahl ab 0 oder null erwartet`);
}

function name(value, label) {
  if (typeof value !== "string" || !value.trim() || value.length > 120 || /[\r\n]/.test(value)) {
    throw new Error(`${label}: einzeilige Bezeichnung mit bis zu 120 Zeichen erwartet`);
  }
}

function bound(subtotal, total, label) {
  if (subtotal !== null && total !== null && subtotal > total) throw new Error(`${label}: Teilmenge überschreitet Grundgesamtheit`);
}

function validateRows(rows, label, labels, counts) {
  if (rows === null) return;
  if (!Array.isArray(rows)) throw new Error(`${label}: Liste oder null erwartet`);
  const keys = new Set();
  for (const [index, row] of rows.entries()) {
    const rowLabel = `${label}[${index}]`;
    expectFields(row, [...labels, ...counts], rowLabel);
    labels.forEach((key) => name(row[key], `${rowLabel}.${key}`));
    counts.forEach((key) => count(row[key], `${rowLabel}.${key}`));
    const id = JSON.stringify(labels.map((key) => row[key].trim().toLowerCase()));
    if (keys.has(id)) throw new Error(`${rowLabel}: doppelte Dimensionen`);
    keys.add(id);
  }
}

function validate(report) {
  expectFields(report, ["schemaVersion", "example", "period", "website", "search", "geo", "sales"], "Bericht");
  if (report.schemaVersion !== 1 || typeof report.example !== "boolean") {
    throw new Error("Bericht: schemaVersion 1 und boolesches example erwartet");
  }
  expectFields(report.period, ["from", "toExclusive"], "period");
  for (const date of Object.values(report.period)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
      throw new Error("period: gültiges Datum im Format JJJJ-MM-TT erwartet");
    }
  }
  if (report.period.from >= report.period.toExclusive) throw new Error("period: Ende muss nach Beginn liegen");

  if (report.website !== null) {
    const website = report.website;
    expectFields(website, ["source", ...websiteMetrics, "acquisition"], "website");
    name(website.source, "website.source");
    websiteMetrics.forEach((key) => count(website[key], `website.${key}`));
    for (const key of ["organicSessions", "aiReferralSessions", "sessionsWithCompletedEnquiry"]) {
      bound(website[key], website.trackedSessions, `website.${key}`);
    }
    bound(website.sessionsWithCompletedEnquiry, website.completedEnquiries, "website.sessionsWithCompletedEnquiry");
    validateRows(website.acquisition, "website.acquisition", ["channel", "source"], ["sessions"]);
    for (const row of website.acquisition ?? []) {
      if (!Object.hasOwn(channels, row.channel)) throw new Error("website.acquisition: unbekannter Kanal");
      bound(row.sessions, website.trackedSessions, "website.acquisition.sessions");
    }
    if (website.acquisition && website.acquisition.every((row) => row.sessions !== null)) {
      bound(website.acquisition.reduce((total, row) => total + row.sessions, 0), website.trackedSessions, "website.acquisition");
    }
  }

  validateRows(report.search, "search", ["platform", "searchType", "segment"], ["impressions", "clicks"]);
  validateRows(report.geo, "geo", ["system", "method", "segment"], ["observations", "mentions", "links"]);
  for (const row of report.geo ?? []) {
    bound(row.mentions, row.observations, "geo.mentions");
    bound(row.links, row.observations, "geo.links");
  }

  if (report.sales !== null) {
    const sales = report.sales;
    expectFields(sales, ["source", ...salesMetrics], "sales");
    name(sales.source, "sales.source");
    salesMetrics.forEach((key) => count(sales[key], `sales.${key}`));
    bound(sales.reviewedEnquiries, sales.receivedEnquiries, "sales.reviewedEnquiries");
    bound(sales.qualifiedEnquiries, sales.reviewedEnquiries, "sales.qualifiedEnquiries");
    bound(sales.qualifiedEnquiries, sales.receivedEnquiries, "sales.qualifiedEnquiries");
  }
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function number(value) {
  return value === null ? absent : numbers.format(value);
}

function share(label, numerator, denominator) {
  if (numerator === null || denominator === null || denominator === 0) {
    return `<p><strong>${label}</strong> · Keine auswertbare Grundgesamtheit</p>`;
  }
  const proportion = numerator / denominator;
  return `<div class="share"><p><strong>${label}</strong><br>${percentages.format(proportion)} · ${number(numerator)} von ${number(denominator)}</p><meter min="0" max="1" value="${proportion}" aria-label="${label}"></meter></div>`;
}

function section(id, title, source, body) {
  return `<section class="panel" aria-labelledby="${id}"><h2 id="${id}">${title}</h2><p class="source">${esc(source)}</p>${body}</section>`;
}

function kpis(items) {
  return `<dl class="kpis">${items.map(([label, count]) => `<div><dt>${label}</dt><dd>${number(count)}</dd></div>`).join("")}</dl>`;
}

function table(label, columns, rows) {
  if (!rows?.length) return `<p>${rows === null ? absent : "Für den Zeitraum liegen keine Zeilen vor."}</p>`;
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${label}"><table><caption>${label}</caption><thead><tr>${columns
    .map((column) => `<th scope="col">${column}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row
      .map((value, index) => index === 0 ? `<th scope="row">${esc(value)}</th>` : `<td>${esc(value)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function render(report) {
  validate(report);
  const { period, website, search, geo, sales } = report;
  const websiteStats = website ? kpis([
    ["Erfasste Sitzungen", website.trackedSessions], ["Organische Sitzungen", website.organicSessions],
    ["Erkennbare KI-Verweissitzungen", website.aiReferralSessions], ["Aufrufe der Leistungsseiten", website.servicePageViews],
    ["Aufrufe des Maschinenparks", website.machineParkViews], ["Klicks zur Anfrage", website.enquiryClicks],
    ["Datei-Uploads", website.uploadEvents], ["Abgeschlossene Anfragen", website.completedEnquiries]
  ]) + share("Anfragequote der erfassten Sitzungen", website.sessionsWithCompletedEnquiry, website.trackedSessions)
    + table("Herkunft der erfassten Sitzungen", ["Kanal", "Quelle", "Sitzungen"], website.acquisition?.map((row) => [
      channels[row.channel], row.source, number(row.sessions)
    ]) ?? null) : `<p>${absent}</p>`;
  const salesStats = sales ? kpis([
    ["Eingegangene Anfragen", sales.receivedEnquiries], ["Bewertete Anfragen", sales.reviewedEnquiries],
    ["Qualifizierte Anfragen", sales.qualifiedEnquiries]
  ]) + share("Qualifiziert unter bewerteten Anfragen", sales.qualifiedEnquiries, sales.reviewedEnquiries) : `<p>${absent}</p>`;
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
  <title>Digitale Vertriebsentwicklung | step2part</title>
  <style>
    *{box-sizing:border-box}body{margin:0;background:#f3f5f2;color:#253127;font:1rem/1.5 system-ui,sans-serif}
    main{max-width:76rem;margin:auto;padding:clamp(1rem,4vw,3rem)}header{border-top:5px solid #477537;padding-block:1.75rem}
    h1,h2,p{margin:0}h1{font-size:clamp(1.65rem,5vw,2.7rem);line-height:1.1}h2{font-size:1.35rem}
    .period,.source{margin:.5rem 0 1rem;color:#4f5b50}.badge{display:inline-block;margin-bottom:.75rem;padding:.2rem .65rem;background:#d8e6d2;font-weight:650}
    .sample{padding:.75rem;border-left:3px solid #477537;background:#e4eedf}.panel{margin:0 0 1.25rem;padding:clamp(1rem,2.5vw,2rem);background:#fff;border:1px solid #d5ddd3;border-radius:10px}
    .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%, 9.25rem),1fr));gap:.75rem;margin:.75rem 0 1.25rem}
    .kpis div{padding:.7rem 1rem;border-left:2px solid #7a9c6d;background:#f3f6f1}.kpis dt{color:#425044}.kpis dd{margin:0;font-size:1.35rem;font-weight:700;font-variant-numeric:tabular-nums}
    .share{margin:0 0 1rem}.share meter{width:min(100%,24rem);height:1.125rem;accent-color:#477537}
    .table-wrap{overflow:auto}.table-wrap:focus-visible{outline:2px solid #477537;outline-offset:3px}
    table{width:100%;border-collapse:collapse;text-align:left}caption{text-align:left;font-weight:bold;margin-bottom:.3rem}
    td,th{padding:.5rem .65rem;border-bottom:1px solid #e0e5df;overflow-wrap:anywhere}thead th{background:#edf1eb}
  </style>
</head>
<body>
<main>
  <header><span class="badge">step2part · Intern</span><h1>Digitale Vertriebsentwicklung</h1>
    <p class="period">Zeitraum ab <time datetime="${period.from}">${period.from}</time> bis vor <time datetime="${period.toExclusive}">${period.toExclusive}</time></p>
    ${report.example ? '<p class="sample">Beispieldaten für die lokale Vorschau.</p>' : ''}
  </header>
  ${section("website", "Website", website?.source ?? "Aggregierte Website-Analyse", websiteStats)}
  ${section("search", "Suchmaschinen", "Suchstatistiken je Plattform, Suchtyp und Segment", table("Sichtbarkeit in der Suche", [
    "Plattform", "Suchtyp", "Segment", "Impressionen", "Klicks"
  ], search?.map((row) => [row.platform, row.searchType, row.segment, number(row.impressions), number(row.clicks)]) ?? null))}
  ${section("geo", "Generative Suche", "Externe Beobachtungen je System, Methode und Segment", table("Erwähnungen und Links", [
    "System", "Methode", "Segment", "Beobachtungen", "Mit Erwähnung", "Mit Link"
  ], geo?.map((row) => [row.system, row.method, row.segment, number(row.observations), number(row.mentions), number(row.links)]) ?? null))}
  ${section("sales", "Anfragen und Qualifizierung", sales?.source ?? "Aggregierte Vertriebsdaten", salesStats)}
</main>
</body>
</html>
`;
}

if (require.main === module) {
  try {
    const [input, output, ...extra] = process.argv.slice(2);
    if (!input || !output || extra.length || path.extname(input).toLowerCase() !== ".json" || path.extname(output).toLowerCase() !== ".html") {
      throw new Error("Aufruf: node tools/build-growth-dashboard.js <eingabe.json> <ausgabe.html>");
    }
    const report = JSON.parse(fs.readFileSync(input, "utf8").replace(/^\uFEFF/, ""));
    fs.writeFileSync(output, render(report), "utf8");
    console.log(`Interner Bericht erstellt: ${path.resolve(output)}`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { render };
