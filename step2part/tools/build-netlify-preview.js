const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { prepare: preparePublicPreview } = require("./prepare-all-inkl-preview");
const { prepare: prepareNetlifyPreview } = require("./prepare-netlify-preview");

const root = path.resolve(__dirname, "..");
const readme = `# step2part Netlify-Vorschau

Dieser Branch stellt die öffentliche Vorschau der step2part-Website bereit. \`public/\` enthält die statischen Dateien ohne interne Entwürfe. Netlify liefert die Dateien aus diesem Verzeichnis direkt aus.

Für Aktualisierungen im lokalen Website-Projekt \`node tools/build-netlify-preview.js\` ausführen und die erzeugten Dateien als neuen Stand dieses Branches übernehmen.
`;
const config = `[build]
  publish = "public"

[build.processing.html]
  pretty_urls = false
`;

function build() {
  execFileSync(process.execPath, [path.join(root, "tools/generate-pages.js")], { cwd: root, stdio: "inherit" });
  fs.mkdirSync(path.join(root, "release"), { recursive: true });
  const release = fs.realpathSync(path.join(root, "release"));
  const workspace = fs.realpathSync(root);
  if (path.dirname(release) !== workspace) throw new Error("Release directory must be inside the project.");
  const target = path.join(release, "netlify-git-preview");
  const scratch = fs.mkdtempSync(path.join(release, ".netlify-preview-"));
  const candidate = path.join(scratch, "candidate");
  const previous = path.join(scratch, "previous");
  const tempRoot = fs.realpathSync(os.tmpdir());
  let temporary;
  let keepScratch = false;

  try {
    temporary = fs.mkdtempSync(path.join(tempRoot, "step2part-public-preview-"));
    const intermediate = path.join(temporary, "public-preview");
    preparePublicPreview(root, intermediate);
    fs.mkdirSync(candidate);
    prepareNetlifyPreview(path.join(intermediate, "webroot"), path.join(candidate, "public"));
    fs.writeFileSync(path.join(candidate, "README.md"), readme);
    fs.writeFileSync(path.join(candidate, "netlify.toml"), config);

    if (fs.existsSync(target)) {
      if (fs.realpathSync(target) !== target || !fs.existsSync(path.join(target, "README.md")) ||
          fs.readFileSync(path.join(target, "README.md"), "utf8") !== readme) {
        throw new Error("Existing path is not a generated Netlify preview: " + target);
      }
      fs.renameSync(target, previous);
    }

    try {
      fs.renameSync(candidate, target);
    } catch (error) {
      if (fs.existsSync(previous)) {
        keepScratch = true;
        fs.renameSync(previous, target);
        keepScratch = false;
      }
      throw error;
    }
    console.log("Branch-ready Netlify preview: " + target);
  } finally {
    if (temporary && path.dirname(fs.realpathSync(temporary)) === tempRoot) {
      fs.rmSync(temporary, { recursive: true, force: true });
    }
    if (!keepScratch && path.dirname(fs.realpathSync(scratch)) === release) {
      fs.rmSync(scratch, { recursive: true, force: true });
    }
  }
}

if (require.main === module) {
  try {
    build();
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
