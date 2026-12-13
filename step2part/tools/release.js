const fs = require("fs");
const path = require("path");
const site = require("../site.config.json");
const root = path.resolve(__dirname, "..");
const netlify = process.argv.includes("--netlify");
const preview = process.argv.includes("--preview");
const errors = [];
if (netlify && (preview || !process.argv.includes("--package"))) errors.push("Netlify release requires a production package.");
for (const key of ["siteUrl", "companyName", "contactEmail", "street", "postalCode", "city", "managingDirector", "registerCourt", "registerNumber", "vatId"]) {
  if (!site[key] || /placeholder|example|\[|\]/i.test(site[key])) errors.push(`Missing confirmed configuration: ${key}`);
}
if (!/^https:\/\/[a-z0-9.-]+$/i.test(site.siteUrl)) errors.push("siteUrl must be a HTTPS origin without trailing slash");
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.contactEmail)) errors.push("Invalid contactEmail");
for (const file of ["index.html", "en/index.html", "maschinenpark/index.html", "en/maschinenpark/index.html"]) {
  if (!fs.existsSync(path.join(root, file))) errors.push(`Missing deployment route: ${file}`);
}
if (!preview) {
  if (!site.contactPhone || !/^\+[\d -]+$/.test(site.contactPhone)) errors.push("Missing confirmed configuration: contactPhone");
  if (!site.addressVerifiedOn || !site.addressSource) errors.push("Missing address confirmation");
  for (const key of ["companyDataApproved", "legalApproved", "privacyApproved", "hostingApproved"]) if (site[key] !== true) errors.push(`Production approval missing: ${key}`);
  for (const file of ["impressum.html", "datenschutz.html", "agb.html", "en/impressum.html", "en/datenschutz.html", "en/agb.html"]) {
    if (/\[Rechtsform\]|\[legal form\]|\[PLZ Ort\]|\[placeholder\]|Platzhalter|placeholder|<meta name="legal-status" content="draft">/i.test(fs.readFileSync(path.join(root, file), "utf8"))) errors.push(`Unapproved legal content: ${file}`);
  }
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
if (process.argv.includes("--package")) {
  const { isPublic } = require("./routes");
  const parent = path.join(fs.realpathSync(root), "release");
  fs.mkdirSync(parent, { recursive: true });
  if (netlify && fs.realpathSync(parent) !== parent) throw new Error("Release directory must be inside the project.");
  const out = fs.mkdtempSync(path.join(parent, "site-"));
  function copy(source, target) {
    if (!isPublic(path.relative(root, source).split(path.sep).join("/"))) return;
    if (fs.statSync(source).isDirectory()) {
      const index = path.join(source, "index.html");
      if (!preview && fs.existsSync(index) && /<meta name="content-status" content="draft">/.test(fs.readFileSync(index, "utf8"))) return;
      fs.mkdirSync(target, { recursive: true });
      for (const child of fs.readdirSync(source)) copy(path.join(source, child), path.join(target, child));
    } else fs.writeFileSync(target, fs.readFileSync(source));
  }
  for (const name of fs.readdirSync(root)) {
    if (name !== "legal" && isPublic(name)) copy(path.join(root, name), path.join(out, name));
  }
  // A clean checkout has no generated local PDF copies. Always package the shared originals.
  require("../../scripts/terms.cjs").writeAssets(out);
  // Source data, tools, Git and legal approval config never enter the webroot.
  const destination = netlify ? require("./prepare-netlify-release").prepare(out) : out;
  console.log(`Complete DE/EN static package: ${destination}`);
} else console.log("Release configuration checks passed.");
