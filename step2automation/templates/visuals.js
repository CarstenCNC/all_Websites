const visuals = {
  cell: {
    name: 'kuka-keyence', width: 1440, height: 1080,
    de: 'KUKA-Roboter mit einem Aluminiumgehäuse im Greifer neben einer KEYENCE-Kamera',
    en: 'KUKA robot holding an aluminium housing beside a KEYENCE camera'
  },
  overview: {
    name: 'robot-cell', width: 1320, height: 880,
    de: 'Modell einer Roboterzelle mit Rollenbahn, CNC-Fräszentrum, Kameraprüfstation und Werkstückpalette',
    en: 'Robot cell model with a roller conveyor, CNC machining centre, camera inspection station and workpiece pallet'
  },
  tending: {
    name: 'kuka-cnc', width: 1320, height: 880,
    de: 'KUKA-Roboter führt ein zylindrisches Rohteil zum Spannfutter einer CNC-Drehmaschine',
    en: 'KUKA robot presenting a cylindrical blank to the chuck of a CNC lathe'
  },
  vision: {
    name: 'keyence-vision', width: 1320, height: 880,
    de: 'KEYENCE-Kamera mit Ringlicht über den Bohrungen eines gefrästen Gehäuses',
    en: 'KEYENCE camera with a ring light above the holes in a milled housing'
  }
};

function visual(id, lang, hero = false) {
  const { name, width, height, [lang]: alt } = visuals[id];
  const path = '/assets/visuals/' + name;
  const sizes = hero ? '(max-width: 760px) 100vw, min(55vw, 880px)' : '(max-width: 760px) 92vw, min(45vw, 620px)';
  return `<figure class="cell-visual">
    <img src="${path}-${width}.webp" srcset="${path}-${width / 2}.webp ${width / 2}w, ${path}-${width}.webp ${width}w"
      sizes="${sizes}" width="${width}" height="${height}" alt="${alt}" ${hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>
    <figcaption>${lang === 'de' ? 'KI-Visualisierung eines Anlagenkonzepts' : 'AI-generated illustration of a cell concept'}</figcaption>
  </figure>`;
}

module.exports = { visual, visuals };
