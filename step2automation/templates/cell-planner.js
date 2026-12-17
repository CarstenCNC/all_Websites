const copy = {
  de: {
    title: 'Automatisierungszelle in 3D planen',
    intro: 'Ziehen Sie Bauteile in die Zelle oder fügen Sie sie per Klick hinzu. Wählen Sie einen KUKA-Roboter oder eine KEYENCE-Kamera aus, um das Modell zu wechseln.',
    palette: 'Bauteile', add: 'hinzufügen', area: 'Fläche', view: 'Ansicht',
    types: { kuka: 'KUKA-Roboter', keyence: 'KEYENCE-Kamera', robot: 'Roboter / Cobot', machine: 'Maschine', fence: 'Schutzzaun', gate: 'Schutztür', conveyor: 'Förderband', pallet: 'Palettenstation', safety: 'Sicherheit' },
    inspect: '3D-Detail', close: 'Schließen', orbit: 'Zum Drehen das Modell ziehen oder die Pfeiltasten nutzen.',
    modelHint: 'Vereinfachte Planungsmodelle mit vergrößerten Kameraköpfen. Maße und Arbeitsräume bitte anhand der Herstellerdaten prüfen.',
    width: 'Breite X (m)', depth: 'Tiefe Z (m)', resize: 'Fläche anpassen',
    limits: 'Je Achse sind 3 bis 40 m in Schritten von 0,25 m möglich.',
    orbitLeft: 'Ansicht nach links drehen', orbitRight: 'Ansicht nach rechts drehen', top: 'Draufsicht',
    scene: '3D-Ansicht der Automatisierungszelle', placed: 'Bauteile im Layout',
    sceneHint: 'Bauteil ziehen zum Verschieben. Freie Fläche ziehen zum Drehen.',
    keyboard: 'Pfeiltasten verschieben das gewählte Bauteil, R dreht es, Entf entfernt es.',
    selection: 'Bauteil bearbeiten', move: 'Bauteil um 0,25 m verschieben',
    rotate: 'Um 90° drehen', remove: 'Entfernen',
    properties: 'Ausführung', payloadHint: 'Die erforderliche Traglast umfasst Werkstück und Greifer.',
    planningHint: 'Die Modelle zeigen Richtmaße. Die Auslegung der Schutzeinrichtungen erfolgt anhand einer Risikobeurteilung der konkreten Anlage.',
    cost: 'Bauteilkosten schätzen', unit: 'Stückpreis dieser Ausführung (€)',
    costHint: 'Der Stückpreis gilt für alle Bauteile mit identischen Einstellungen. Sobald jede Ausführung einen Preis hat, können Sie die Summe in die Wirtschaftlichkeitsrechnung übernehmen.',
    total: 'Summe der Bauteile', transfer: 'Summe als Investition übernehmen',
    include: 'Zellenlayout der Projektanfrage beifügen',
    noScript: 'Aktivieren Sie JavaScript, um die Automatisierungszelle zu konfigurieren.'
  },
  en: {
    title: 'Plan your automation cell in 3D',
    intro: 'Drag components into the cell or click to add them. Select a KUKA robot or KEYENCE camera to change its model.',
    palette: 'Components', add: 'Add', area: 'Floor', view: 'View',
    types: { kuka: 'KUKA robot', keyence: 'KEYENCE camera', robot: 'Robot / cobot', machine: 'Machine', fence: 'Safety fence', gate: 'Guard door', conveyor: 'Conveyor', pallet: 'Pallet station', safety: 'Safety devices' },
    inspect: '3D detail', close: 'Close', orbit: 'Drag the model or use the arrow keys to rotate it.',
    modelHint: 'Simplified planning models with enlarged camera heads. Check dimensions and working envelopes against manufacturer data.',
    width: 'Width X (m)', depth: 'Depth Z (m)', resize: 'Resize floor',
    limits: 'Each side can measure 3 to 40 m in steps of 0.25 m.',
    orbitLeft: 'Turn view left', orbitRight: 'Turn view right', top: 'Top view',
    scene: '3D view of the automation cell', placed: 'Components in layout',
    sceneHint: 'Drag a component to move it. Drag the floor to turn the view.',
    keyboard: 'Arrow keys move the selected component, R rotates it and Delete removes it.',
    selection: 'Edit component', move: 'Move component by 0.25 m',
    rotate: 'Rotate 90°', remove: 'Remove',
    properties: 'Configuration', payloadHint: 'The required payload includes the workpiece and gripper.',
    planningHint: 'Models show nominal dimensions. Selecting protective measures requires a risk assessment of the actual installation.',
    cost: 'Estimate component costs', unit: 'Unit price for this configuration (€)',
    costHint: 'The unit price applies to every component with identical settings. Once each configuration has a price, you can use the total in the payback estimate.',
    total: 'Component total', transfer: 'Use total as investment',
    include: 'Include the cell layout in my project inquiry',
    noScript: 'Enable JavaScript to configure your automation cell.'
  }
};

const icons = {
  inspect: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  robot: '<path d="M3 21h13m-11 0v-3h9v3M7 17l-3-7 2-3 5 1 4-5 3 2-4 6-5 1 2 5"/><circle cx="7" cy="10" r="2"/><circle cx="16" cy="4.5" r="2"/><path d="m18 5 2 2 2-1m-2 1-1 3"/>',
  machine: '<path d="M2.5 5h19v14h-19zM3 16h18M4 20.5h15"/><path d="M5 7.5h9v6H5zM9.5 8v5M17 8h2m-2 3h2m-2 2.5h1"/>',
  fence: '<path d="M3 3v18m18-18v18M3 5h18M3 17h18M7 5v12m5-12v12m5-12v12M3 9h18M3 13h18"/>',
  gate: '<path d="M3 21V3h18v18M6 20V6h12v14m-12-1 12-2M14 12h2"/>',
  safety: '<path d="M3 5h3v14H3zM18 5h3v14h-3zM9 8h6m-6 4h6m-6 4h6M2 21h5m10 0h5"/>',
  conveyor: '<rect x="2" y="7" width="20" height="8" rx="4"/><circle cx="6" cy="11" r="1"/><circle cx="12" cy="11" r="1"/><circle cx="18" cy="11" r="1"/><path d="M5 15v5m14-5v5M4 20h3m10 0h3"/>',
  pallet: '<path d="m3 8 9-5 9 5-9 5-9-5Zm0 0v9l9 5 9-5V8M12 13v9m-9-8 9 5 9-5M7 6l10 5"/>',
  turnLeft: '<path d="m8 4-4 4 4 4M4 8h9a6 6 0 1 1-5.7 8"/>',
  turnRight: '<path d="m16 4 4 4-4 4m4-4h-9a6 6 0 1 0 5.7 8"/>',
  top: '<path d="M4 4h16v16H4zM4 9h6V4m3 11h7v5"/>',
  remove: '<path d="M4 6h16M9 6V3h6v3m-9 0 1 15h10l1-15M10 10v7m4-7v7"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
}

function cellPlanner(lang, canInquire = true) {
  const t = copy[lang];
  const palette = Object.entries(t.types).map(([type, label]) => {
    const addLabel = lang === 'de' ? `${label} ${t.add}` : `${t.add} ${label.toLowerCase()}`;
    const branded = type === 'kuka' || type === 'keyence';
    const [brand, part] = label.split(/[- ]/);
    return `<button class="cp-part" type="button" draggable="true" data-add="${type}" data-label="${label}" aria-label="${addLabel}">
      ${branded ? `<canvas data-icon aria-hidden="true"></canvas><span><strong>${brand}</strong> ${part}</span>` : icon(type) + `<span>${label}</span>`}<span class="cp-plus" aria-hidden="true">+</span>
    </button>`;
  }).join('');
  const directions = ['x-', 'x+', 'z-', 'z+'].map(direction => {
    const axis = direction[0].toUpperCase();
    const sign = direction[1] === '-' ? '−' : '+';
    const label = `${axis}${sign} · ${t.move}`;
    return `<button type="button" class="cp-step" data-move="${direction}" aria-label="${label}" title="${label}">${axis}${sign}</button>`;
  }).join('');
  return `<section class="cell-planner" id="cell-planner" data-lang="${lang}" aria-labelledby="cp-heading">
    <h2 id="cp-heading">${t.title}</h2>
    <noscript><p>${t.noScript}</p></noscript>
    <div class="cp-workbench" hidden>
      <p class="cp-intro">${t.intro}</p>
      <div class="cp-frame">
        <div class="cp-workspace">
          <div class="cp-library" role="group" aria-labelledby="cp-palette-label">
            <h3 id="cp-palette-label">${t.palette}</h3>
            <div class="cp-parts">${palette}</div>
          </div>
          <div class="cp-viewport">
            <div class="cp-viewbar">
              <details class="cp-floor">
                <summary class="cp-size">${t.area} <strong data-area-size>8 × 6 m</strong></summary>
                <div class="cp-floor-fields">
                  <label>${t.width}<input type="number" min="3" max="40" step="0.25" value="8" required inputmode="decimal" aria-describedby="cp-area-limits" data-area-x></label>
                  <label>${t.depth}<input type="number" min="3" max="40" step="0.25" value="6" required inputmode="decimal" aria-describedby="cp-area-limits" data-area-z></label>
                  <button type="button" class="btn btn-small" data-action="resize">${t.resize}</button>
                </div>
                <p id="cp-area-limits">${t.limits}</p>
              </details>
              <div class="cp-views" role="group" aria-label="${t.view}">
                <button type="button" data-action="turn-left" aria-label="${t.orbitLeft}" title="${t.orbitLeft}">${icon('turnLeft')}</button>
                <button type="button" data-action="turn-right" aria-label="${t.orbitRight}" title="${t.orbitRight}">${icon('turnRight')}</button>
                <button type="button" data-action="top" aria-pressed="false">${icon('top')}${t.top}</button>
              </div>
            </div>
            <canvas tabindex="0" data-scene width="800" height="420" aria-label="${t.scene}" aria-describedby="cp-hint cp-keys"></canvas>
            <div class="cp-caption">
              <div><span class="cp-count">${t.placed} <b data-count>0</b></span>
                <span id="cp-hint">${t.sceneHint}</span></div>
              <button type="button" class="cp-inspect" data-inspect hidden>${icon('inspect')}<span data-model-name></span> · ${t.inspect}</button>
              <span class="cp-sr" id="cp-keys">${t.keyboard}</span>
            </div>
          </div>
        </div>
        <div class="cp-editor">
          <label class="cp-picker">${t.selection}<select data-selection></select></label>
          <div class="cp-edit-actions">
            <div class="cp-axes" role="group" aria-label="${t.move}">${directions}</div>
            <button type="button" data-action="rotate">${icon('turnRight')}${t.rotate}</button>
            <button type="button" data-action="remove">${icon('remove')}${t.remove}</button>
          </div>
          <span class="cp-position" data-position></span>
          <div class="cp-properties" role="group" aria-labelledby="cp-properties-title">
            <header><h3 id="cp-properties-title">${t.properties}</h3><span data-variant></span></header>
            <div class="cp-models" data-models hidden></div>
            <div class="cp-properties-body" data-options></div>
            <p id="cp-payload-hint" data-payload-hint hidden>${t.payloadHint}</p>
            <p data-model-hint hidden>${t.modelHint}</p>
          </div>
        </div>
        <details class="cp-costs">
          <summary>${t.cost}</summary>
          <div class="cp-cost-body">
            <p>${t.costHint}</p>
            <div class="cp-prices">
              <label>${t.unit}<input type="number" min="0" max="1000000000" step="0.01" inputmode="decimal" data-cost></label>
              <div class="cp-estimate"><span>${t.total}</span><strong data-total>—</strong></div>
              <button type="button" class="btn btn-secondary btn-small" data-action="transfer" disabled>${t.transfer}</button>
            </div>
          </div>
        </details>
      </div>
      <p class="cp-planning-hint">${t.planningHint}</p>
      <label class="cp-include"${canInquire ? '' : ' hidden'}><input type="checkbox" data-include> <span>${t.include}</span></label>
      <p class="cp-feedback" role="status" data-status></p>
      <dialog class="cp-detail" aria-labelledby="cp-detail-title">
        <header><h3 id="cp-detail-title"></h3><button type="button" data-close>${t.close}</button></header>
        <canvas tabindex="0" data-detail aria-labelledby="cp-detail-title" aria-describedby="cp-orbit"></canvas>
        <div class="cp-views">
          <button type="button" data-orbit="-30" aria-label="${t.orbitLeft}">${icon('turnLeft')}</button>
          <span id="cp-orbit">${t.orbit}</span>
          <button type="button" data-orbit="30" aria-label="${t.orbitRight}">${icon('turnRight')}</button>
        </div>
        <div data-detail-options></div>
        <p>${t.modelHint}</p>
      </dialog>
    </div>
  </section>`;
}

module.exports = { cellPlanner };
