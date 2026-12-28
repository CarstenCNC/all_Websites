const fs = require("node:fs");
const path = require("node:path");

function isCleared(photo) {
  return photo?.rightsStatus === "cleared" && photo.approval && photo.source && photo.credit &&
    photo.alt?.de && photo.alt.en && photo.caption?.de && photo.caption.en &&
    /^assets\/machines\/[a-z0-9-]+\.webp$/.test(photo.src) &&
    Number.isInteger(photo.width) && photo.width > 400 && Number.isInteger(photo.height) && photo.height > 0;
}

// Only the web renditions of approved photos belong in the static package.
function files(photo) {
  if (!isCleared(photo)) return [];
  const stem = photo.src.slice(0, -5);
  return [photo.src, stem + "-400.webp", stem + ".avif", stem + "-400.avif"];
}

function validatePhotos(data) {
  const seen = new Set();
  function check(photo, id) {
    if (!photo?.src) return;
    if (!isCleared(photo)) throw new Error(`Incomplete photo approval, dimensions or bilingual text: ${id}`);
    for (const file of files(photo)) {
      if (seen.has(file)) throw new Error(`Duplicate inventory photo: ${file}`);
      if (!fs.existsSync(path.join(__dirname, "..", file))) throw new Error(`Missing web rendition: ${file}`);
      seen.add(file);
    }
  }
  check(data.roboticsOverview, "robotics");
  for (const machine of data.machines) check(machine.image, machine.id);
}

function esc(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function figure(photo, lang, className, sizes, hero = false) {
  if (!isCleared(photo)) return "";
  const [webp, smallWebp, avif, smallAvif] = files(photo).map(file => (lang === "en" ? "../" : "") + file);
  const priority = hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<figure class="${className}">
      <picture>
        <source type="image/avif" srcset="${smallAvif} 400w, ${avif} ${photo.width}w" sizes="${sizes}">
        <img src="${webp}" srcset="${smallWebp} 400w, ${webp} ${photo.width}w" sizes="${sizes}"
          width="${photo.width}" height="${photo.height}" ${priority} alt="${esc(photo.alt[lang])}">
      </picture>
      <figcaption>${esc(photo.caption[lang])} · ${esc(photo.credit)}</figcaption>
    </figure>`;
}

module.exports = { files, validatePhotos, figure };
