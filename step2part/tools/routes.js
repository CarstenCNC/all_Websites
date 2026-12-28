const fs = require("node:fs");
const path = require("node:path");
const photos = require("./machine-photos");
const inventory = require("../data/machines.json");
const photoFiles = new Set([
  ...photos.files(inventory.roboticsOverview),
  ...inventory.machines.filter(machine => machine.publicationApproved).flatMap(machine => photos.files(machine.image))
]);
const redirects = require("../data/redirects.json");
const { platformPages } = require("./generate-platform");
const legacyPages = require("../data/legacy-pages.json");
const terms = require("../../scripts/terms.cjs");

const bilingual = Object.entries(redirects).filter(([from]) => !from.endsWith(".xml") && from !== "/datenschutzerklaerung/");
const allRedirects = {
  ...redirects,
  ...Object.fromEntries(bilingual.map(([from, to]) => ["/en" + from, "/en" + to]))
};
const publicPages = [
  ...legacyPages,
  "404.html",
  "maschinenpark.html",
  "maschinenpark/index.html",
  ...platformPages().map(page => page.route + "/index.html")
];
const publicFiles = new Set([
  ...publicPages,
  ...publicPages.map(file => "en/" + file),
  ...terms.files.map(file => "legal/terms/" + file),
  "favicon.ico", "robots.txt", "sitemap.xml"
]);
const publicDirectories = new Set(["assets", "css", "js"]);
for (const file of publicFiles) {
  const parts = file.split("/");
  parts.pop();
  while (parts.length) {
    publicDirectories.add(parts.join("/"));
    parts.pop();
  }
}

function isPublic(relative) {
  if (relative === "assets/machines") return true;
  if (relative.startsWith("assets/machines/")) return photoFiles.has(relative);
  return publicFiles.has(relative) || publicDirectories.has(relative) ||
    /^(?:assets|css|js)\/(?:[\w-]+\/)*[\w.-]+\.(?:png|webp|avif|jpeg|jpg|svg|ico|woff2|txt|css|js)$/.test(relative) ||
    relative === "assets/brand" || relative === "assets/fonts" || relative === "assets/machine-types";
}

function nginxRedirects() {
  return Object.entries(allRedirects).map(([from, to]) => `location = ${from} { return 301 ${to}$is_args$args; }`).join("\n");
}

function writeNginxRoutes() {
  const file = path.join(__dirname, "..", "deployment", "nginx-site.conf");
  const before = fs.readFileSync(file, "utf8");
  const block = "# ROUTES:START\n" + nginxRedirects() + "\n# ROUTES:END";
  if (!/# ROUTES:START[\s\S]*?# ROUTES:END/.test(before)) throw new Error("Missing nginx route markers");
  fs.writeFileSync(file, before.replace(/# ROUTES:START[\s\S]*?# ROUTES:END/, () => block));
}

module.exports = { allRedirects, isPublic, nginxRedirects, writeNginxRoutes };
