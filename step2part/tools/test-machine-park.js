const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { validate, renderPage } = require("./generate-machine-content.js");

const root = path.resolve(__dirname, "..");
const sharedLayout = fs.readFileSync(path.join(root, "js", "layout.js"), "utf8");
const data = JSON.parse(fs.readFileSync(path.join(root, "data", "machines.json"), "utf8"));
validate(data);

function read(relative) {
  return fs.readFileSync(path.join(root, relative), "utf8");
}

function occurrences(source, value) {
  return source.split(value).length - 1;
}

function assertUniqueDomIds(source, label) {
  const ids = Array.from(source.matchAll(/\sid="([^"]+)"/g), (match) => match[1]);
  assert.strictEqual(new Set(ids).size, ids.length, `${label} contains duplicate DOM ids`);
}

function assertLocalReferencesExist(source, pageUrl, label) {
  const baseMatch = source.match(/<base href="([^"]+)"/);
  const baseUrl = baseMatch ? new URL(baseMatch[1], pageUrl) : new URL(pageUrl);
  const references = Array.from(source.matchAll(/\s(?:href|src)="([^"]+)"/g), (match) => match[1]);
  references.forEach((reference) => {
    if (/^(?:https?:|mailto:|tel:|data:|#)/.test(reference)) return;
    const resolved = new URL(reference.replace(/&amp;/g, "&"), baseUrl);
    let relative = decodeURIComponent(resolved.pathname).replace(/^\//, "");
    if (!relative || relative.endsWith("/")) relative += "index.html";
    assert.ok(fs.existsSync(path.join(root, relative)), `${label} has missing local reference: ${reference}`);
  });
}

const de = read(path.join("maschinenpark", "index.html"));
const en = read(path.join("en", "maschinenpark", "index.html"));
const homeDe = read("index.html");
const homeEn = read(path.join("en", "index.html"));
const contactDe = read("kontakt.html");
const contactEn = read(path.join("en", "kontakt.html"));
const layout = read(path.join("js", "layout.js"));

assert.strictEqual(data.machines.length, 15, "central inventory must contain 15 entries");
assert.strictEqual(data.machines.filter((item) => item.category === "manufacturing").length, 10);
assert.strictEqual(data.machines.filter((item) => item.category === "robotics").length, 5);
assert.strictEqual(data.machines.filter((item) => item.model === "Hermle C800U").length, 2);
assert.strictEqual(data.machines.filter((item) => item.model === "Hermle C800V").length, 2);
assert.strictEqual(data.machines.filter((item) => item.model === "KUKA KR210 Ultra").length, 5);
assert.strictEqual(occurrences(de, " data-machine-card "), 15, "German page must contain 15 static machine cards");
assert.strictEqual(occurrences(en, " data-machine-card "), 15, "English page must contain 15 static machine cards");
assert.strictEqual(occurrences(homeDe, " data-machine-card "), 3, "German homepage must contain three preview cards");
assert.strictEqual(occurrences(homeEn, " data-machine-card "), 3, "English homepage must contain three preview cards");
assertUniqueDomIds(de, "German machine park");
assertUniqueDomIds(en, "English machine park");
assertUniqueDomIds(homeDe, "German homepage");
assertUniqueDomIds(homeEn, "English homepage");
assertLocalReferencesExist(de, "https://example.test/maschinenpark/", "German machine park");
assertLocalReferencesExist(en, "https://example.test/en/maschinenpark/", "English machine park");
assertLocalReferencesExist(homeDe, "https://example.test/", "German homepage");
assertLocalReferencesExist(homeEn, "https://example.test/en/", "English homepage");

const { files } = require("./machine-photos.js");
const { isPublic } = require("./routes.js");
assert.ok(!isPublic("assets/machines/not-cleared.webp"));
for (const photo of [data.roboticsOverview, ...data.machines.map(machine => machine.image)]) {
  if (photo.src) {
    for (const text of [...Object.values(photo.caption), ...Object.values(photo.alt)]) {
      assert.doesNotMatch(text, /\w\?\w| \? |\uFFFD/u, "Check UTF-8 in the photo record");
    }
  }
  for (const file of files(photo)) assert.ok(isPublic(file), file);
}
for (const html of [de, en]) {
  assert.strictEqual(occurrences(html, 'class="robotics-overview"'), 1);
  assert.strictEqual(occurrences(html, 'class="machine-photo-pending"'), data.machines.filter(m => !m.image.src).length);
  assert.ok(html.includes('image/avif') && html.includes('400w'));
}
for (const html of [homeDe, homeEn]) {
  const hero = html.match(/<figure class="growth-hero__photo">[\s\S]*?<\/figure>/)[0];
  assert.ok(hero.includes('fetchpriority="high"') && !hero.includes('loading="lazy"'));
  assert.ok(hero.includes('fadal-vmc-15-xt.webp') && hero.includes('image/avif'));
}

assert.ok(!/machine-types\/|cnc-milling-\d+\.webp|Pexels/.test(de + en + homeDe + homeEn));
for (const [html, lang] of [[de, "de"], [en, "en"], [homeDe, "de"], [homeEn, "en"]]) {
  const featuredProcesses = new Set();
  for (const match of html.matchAll(/<article class="machine-card[^"]*" id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)) {
    const [, id, card] = match;
    const machine = data.machines.find((item) => item.id === id);
    const process = machine.processes[0];
    featuredProcesses.add(process);
    if (html === homeDe || html === homeEn) continue;
    if (!machine.image.src) {
      assert.ok(!card.includes("<img") && card.includes(lang === "de" ? "Originalfoto folgt" : "Original photo to follow"));
    } else {
      assert.ok(card.includes(machine.image.src) && card.includes(machine.image.alt[lang]));
      assert.ok(card.includes(`width="${machine.image.width}" height="${machine.image.height}"`));
    }
  }
  assert.equal(featuredProcesses.size, 3, "Milling, turning and robotics must be represented");
}

for (const machine of data.machines) {
  assert.strictEqual(occurrences(de, `id="${machine.id}" data-machine-card`), 1, `${machine.id} missing or duplicated on German page`);
  assert.strictEqual(occurrences(en, `id="${machine.id}" data-machine-card`), 1, `${machine.id} missing or duplicated on English page`);
  assert.ok(de.includes(`kontakt.html?maschine=${machine.id}`), `${machine.id} lacks a German inquiry link`);
  assert.ok(en.includes(`kontakt.html?maschine=${machine.id}`), `${machine.id} lacks an English inquiry link`);
  assert.ok(de.includes(`href="maschinenpark/#${machine.id}"`), `${machine.id} lacks a stable direct link`);
  assert.strictEqual(occurrences(contactDe, `<option value="${machine.id}">`), 1, `${machine.id} missing from German inquiry form`);
  assert.strictEqual(occurrences(contactEn, `<option value="${machine.id}">`), 1, `${machine.id} missing from English inquiry form`);
}

for (const machine of data.pendingMachines) {
  for (const html of [de, en, homeDe, homeEn, contactDe, contactEn]) {
    assert.ok(!html.includes(machine.id), `${machine.id} must stay internal until approved`);
  }
}

const configurations = data.machines.map((machine) => machine.configuration).filter((config) => config?.publicationApproved === true);
for (const html of [de, en]) {
  assert.ok(html.includes('data-process-filter'));
  assert.ok(html.includes('data-processes="milling"') && html.includes('data-processes="turning"'));
  assert.strictEqual(html.includes('data-axis-filter'), configurations.some((config) => config.axes != null));
  assert.strictEqual(html.includes('data-size-filter='), configurations.some((config) => config.workingEnvelopeMm != null));
}

// Test that technical filters follow approved evidence using an in-memory fixture.
const proposed = structuredClone(data);
const fixture = proposed.machines[0];
fixture.configuration = {
  source: "client-confirmation",
  reviewedOn: "2026-09-09",
  publicationApproved: false,
  axes: 4,
  workingEnvelopeMm: { x: 90, y: 80, z: 70 }
};
assert.ok(!renderPage(proposed, "en").includes('data-size-x="90"'), "draft values must stay internal");
fixture.configuration.publicationApproved = true;
fixture.configuration.source = "dmg-mori-dmu75-monoblock-2nd";
assert.throws(() => validate(proposed), /requires a confirmed source/);
fixture.configuration.source = "client-confirmation";
validate(proposed);
const sample = renderPage(proposed, "en");
fixture.image.credit = "Factory photographer";
for (const modify of [
  image => { image.rightsStatus = "not-cleared"; },
  image => { delete image.approval; },
  image => { delete image.alt.en; },
  image => { delete image.caption.de; },
  image => { image.src = "assets/machines/../unknown.webp"; }
]) {
  const draft = structuredClone(proposed);
  modify(draft.machines[0].image);
  assert.throws(() => validate(draft), /photo approval/);
}
const duplicate = structuredClone(proposed);
duplicate.machines[1].image = fixture.image;
assert.throws(() => validate(duplicate), /Duplicate inventory photo/);
for (const lang of ["de", "en"]) {
  const card = renderPage(proposed, lang).split(`id="${fixture.id}" data-machine-card`)[1].split("</article>")[0];
  assert.ok(card.includes('class="machine-photo"') && card.includes(`alt="${fixture.image.alt[lang]}"`));
  assert.ok(card.includes("Factory photographer") && !card.includes("machine-illustration"));
}

assert.ok(sample.includes('data-axis-filter') && sample.includes('data-axes="4"'));
assert.ok(sample.includes('data-size-filter="x"') && sample.includes('data-size-x="90"'));

assert.ok(de.includes('"numberOfItems": 15'), "German ItemList must declare 15 items");
assert.ok(en.includes('"numberOfItems": 15'), "English ItemList must declare 15 items");
assert.ok(de.includes('<link rel="canonical" href="https://www.step2part.de/maschinenpark/">'));
assert.ok(read("maschinenpark.html").includes('url=maschinenpark/'), "legacy German URL must redirect");
assert.ok(read(path.join("en", "maschinenpark.html")).includes('url=maschinenpark/'), "legacy English URL must redirect");
assert.ok(layout.includes('direct: "maschinenpark/"'), "machine park must be a direct main navigation item");
assert.ok(contactDe.includes('id="anfrageformular"') && contactDe.includes('js/contact.js'));
assert.ok(!de.includes("hero-machining.png") && !homeDe.includes("hero-machining.png"), "unverified generic visual must not represent the machine park");
assert.ok(!/(TODO|Bild folgt|image coming soon)/i.test(de + en), "no public construction placeholders");
for (const brand of ["step2industries", "step2elox", "step2calc", "step2automation"]) {
  const href = require("../../scripts/group-ui.cjs").website(brand, "de");
  if (href) assert.ok(homeDe.split('<footer id="site-footer">')[1].includes('href="' + href + '"'), brand + " footer link");
}
assert.ok(!/groupPending|Domain ausstehend|Domain pending/.test(sharedLayout), "group footer must not show domain placeholder labels");
assert.ok(!/(2000\s*x\s*900|210\s*kg|±\s*0[,.]005)/i.test(de + en), "unverified technical values must not appear on machine park pages");

const allPublicHtml = fs.readdirSync(root, { recursive: true })
  .filter((entry) => String(entry).endsWith(".html") && !String(entry).startsWith(".artifacts"))
  .map((entry) => read(String(entry)))
  .join("\n");
assert.ok(!/(KUKA KR\s*150|KR\s*150\/210)/i.test(allPublicHtml), "older, unconfirmed robot models must not remain public");
assert.ok(!/(210\s*kg|2000\s*[×x]\s*900\s*[×x]\s*800|±\s*0[,.]005\s*mm|24\/7)/i.test(allPublicHtml), "unverified legacy machine values must not remain public");

for (const script of ["js/layout.js", "js/effects.js", "js/machine-park.js", "js/contact.js", "tools/generate-machine-content.js", "tools/serve.js"]) {
  execFileSync(process.execPath, ["--check", path.join(root, script)], { stdio: "pipe" });
}

console.log("Machine park checks passed: 15 inventory entries, static HTML, navigation, schema, redirects and inquiry references.");
