const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { render } = require("./build-growth-dashboard");
const examplePath = path.resolve(__dirname, "../docs/analytics-snapshot.example.json");
const example = require(examplePath);

const page = render(example);
for (const heading of ["Website", "Suchmaschinen", "Generative Suche", "Anfragen und Qualifizierung"]) {
  assert.ok(page.includes(`>${heading}</h2>`));
}
assert.ok(page.includes("Beispieldaten für die lokale Vorschau."));
assert.ok(page.includes("5\u00a0% · 6 von 120"));
assert.ok(page.includes("50\u00a0% · 4 von 8"));
assert.ok(page.includes(">Datei-Uploads</dt><dd>Nicht erhoben</dd>"));
assert.ok(!/<script\b|\s(?:src|href)="/.test(page), "report must work offline");

const change = (adjust) => {
  const report = structuredClone(example);
  adjust(report);
  return report;
};
assert.throws(() => render(change((report) => { report.period.from = "2026-02-30"; })), /Datum/);
assert.throws(() => render(change((report) => { report.website.organicSessions = 121; })), /Teilmenge/);
assert.throws(() => render(change((report) => { report.website.acquisition.push(report.website.acquisition[0]); })), /doppelte Dimensionen/);
assert.throws(() => render(change((report) => { report.geo[0].links = 11; })), /Teilmenge/);
assert.throws(() => render(change((report) => { report.sales.qualifiedEnquiries = 9; })), /Teilmenge/);
assert.throws(() => render(change((report) => { report.sales.email = "qa@example.invalid"; })), /erwartete Felder/);
assert.ok(render(change((report) => { report.website.source = "<script>test</script>"; })).includes("&lt;script&gt;test&lt;/script&gt;"));
const empty = render(change((report) => {
  report.example = false;
  for (const key of ["website", "search", "geo", "sales"]) report[key] = null;
}));
assert.ok(!empty.includes("Beispieldaten"));
assert.ok(empty.includes("Nicht erhoben"));
assert.ok(!empty.includes("<meter"));

const temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "step2part-dashboard-test-"));
const output = path.join(temporaryDirectory, "test-report.html");
try {
  const result = spawnSync(process.execPath, [path.join(__dirname, "build-growth-dashboard.js"), examplePath, output], { encoding: "utf8" });
  assert.strictEqual(result.status, 0, result.stderr);
  assert.strictEqual(fs.readFileSync(output, "utf8"), page);
} finally {
  if (fs.existsSync(output)) fs.unlinkSync(output);
  fs.rmdirSync(temporaryDirectory);
}

console.log("Growth dashboard checks passed: source separation, denominators, missing values, validation, escaping and CLI output.");
