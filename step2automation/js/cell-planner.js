(() => {
  const planner = document.querySelector('#cell-planner');
  if (!planner || !window.CellScene) return;

  const find = selector => planner.querySelector(selector);
  const canvas = find('[data-scene]');
  const selection = find('[data-selection]');
  const cost = find('[data-cost]');
  const include = find('[data-include]');
  const transfer = find('[data-action="transfer"]');
  const investment = document.getElementById('eco-investment');
  const status = find('[data-status]');
  const palette = [...planner.querySelectorAll('[data-add]')];
  const names = Object.fromEntries(palette.map(button => [button.dataset.add, button.dataset.label]));
  const isDE = document.documentElement.lang === 'de';
  const locale = isDE ? 'de-DE' : 'en-GB';
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const euro = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 });
  const words = isDE ? {
    empty: 'Keine Bauteile', added: 'hinzugefügt.', removed: 'entfernt.',
    limit: 'Maximal 20 Bauteile pro Entwurf.', missing: 'Preise fehlen',
    heading: 'Zellenentwurf (8 × 6 m, Koordinaten ab Flächenmitte)',
    prices: 'Eigene Stückpreise', total: 'Investitionsschätzung',
    transferred: 'In die Wirtschaftlichkeitsrechnung übernommen.'
  } : {
    empty: 'No components', added: 'added.', removed: 'removed.',
    limit: 'Maximum of 20 components per layout.', missing: 'Prices missing',
    heading: 'Cell layout (8 × 6 m, coordinates from floor centre)',
    prices: 'Your unit prices', total: 'Estimated investment',
    transferred: 'Applied to the project economics estimate.'
  };
  const step = 0.25;
  const maxItems = 20;
  const items = [];
  const serials = {};
  const unitPrices = new Map();
  let nextId = 1;
  let selectedId;
  let yaw = 35;
  let topView = false;
  let scene;
  let frame;
  let pointer;
  let draggedType;
  let touchDrag;
  let droppedButton;
  let preview;
  let lastSummary = '';

  function makeItem(type, x, z, rotation = 0) {
    const serial = (serials[type] || 0) + 1;
    serials[type] = serial;
    return { id: nextId++, type, serial, x, z, rotation };
  }
  items.push(makeItem('machine', 1.5, -1.25));
  items.push(makeItem('robot', -0.75, 0.5));
  items.push(makeItem('fence', -2.75, 0, 90));
  selectedId = items[1].id;

  const current = () => items.find(item => item.id === selectedId);
  const title = item => names[item.type] + ' ' + item.serial;
  const pose = item => 'X ' + number.format(item.x) + ' m · Z ' + number.format(item.z) + ' m · ' + item.rotation + '°';
  function bounds(item) {
    const [width, depth] = window.CellScene.sizes[item.type];
    return item.rotation % 180 === 0 ? [width / 2, depth / 2] : [depth / 2, width / 2];
  }
  function place(item, x, z) {
    const [halfWidth, halfDepth] = bounds(item);
    const snap = (value, limit) => {
      const end = Math.floor(limit / step);
      return Math.max(-end, Math.min(end, Math.round(value / step))) * step;
    };
    item.x = snap(x, 4 - halfWidth);
    item.z = snap(z, 3 - halfDepth);
  }

  // When adding by button, start at a clear position near the middle of the work area.
  function autoPlace(item) {
    const [halfWidth, halfDepth] = bounds(item);
    let bestDistance = Infinity;
    for (let x = -4; x <= 4; x += step * 2) {
      for (let z = -3; z <= 3; z += step * 2) {
        const distance = x * x + z * z;
        if (distance >= bestDistance || Math.abs(x) + halfWidth > 4 || Math.abs(z) + halfDepth > 3) continue;
        const clear = items.every(other => {
          const [w, d] = bounds(other);
          return Math.abs(x - other.x) > halfWidth + w + 0.05 || Math.abs(z - other.z) > halfDepth + d + 0.05;
        });
        if (clear) {
          bestDistance = distance;
          place(item, x, z);
        }
      }
    }
  }

  function draw() {
    frame = undefined;
    scene = window.CellScene.draw(canvas, preview ? [...items, preview] : items, preview ? preview.id : selectedId, yaw, topView);
  }
  function scheduleDraw() {
    if (frame === undefined) frame = requestAnimationFrame(draw);
  }
  function estimate() {
    const priced = items.filter(item => unitPrices.has(item.type));
    const cents = priced.reduce((sum, item) => sum + unitPrices.get(item.type), 0);
    return { amount: cents / 100, complete: items.length > 0 && priced.length === items.length, hasPrice: priced.length > 0 };
  }
  function summary() {
    if (!include.checked || !items.length) return '';
    const lines = [words.heading, ...items.map(item => title(item) + ' · ' + pose(item))];
    const placedTypes = new Set(items.map(item => item.type));
    const prices = [...placedTypes].filter(type => unitPrices.has(type)).map(type => names[type] + ' ' + euro.format(unitPrices.get(type) / 100));
    if (prices.length) lines.push(words.prices + ': ' + prices.join(', '));
    const { amount, complete } = estimate();
    if (complete) lines.push(words.total + ': ' + euro.format(amount));
    return lines.join('\n');
  }
  function notifyChange() {
    const value = summary();
    if (lastSummary === value) return;
    lastSummary = value;
    planner.dispatchEvent(new CustomEvent('cellplannerchange', { bubbles: true }));
  }
  function updateEstimate() {
    const { amount, complete, hasPrice } = estimate();
    const missing = hasPrice && !complete ? ' · ' + words.missing : '';
    find('[data-total]').textContent = (hasPrice ? euro.format(amount) : '—') + missing;
    transfer.disabled = !investment || !complete || amount < Number(investment.min) || amount > Number(investment.max);
  }
  function updateSelection() {
    const item = current();
    selection.value = item ? String(item.id) : '';
    find('[data-position]').textContent = item ? pose(item) : '—';
    cost.disabled = !item;
    cost.value = item && unitPrices.has(item.type) ? String(unitPrices.get(item.type) / 100) : '';
    for (const control of planner.querySelectorAll('[data-move], [data-action="rotate"], [data-action="remove"]')) {
      control.disabled = !item;
    }
    scheduleDraw();
  }
  function updateItems() {
    selection.replaceChildren(...items.map(item => new Option(title(item), String(item.id))));
    selection.disabled = items.length === 0;
    if (selection.disabled) selection.add(new Option(words.empty, ''));
    include.disabled = selection.disabled;
    if (include.disabled) include.checked = false;
    find('[data-count]').textContent = String(items.length);
    for (const button of palette) button.disabled = items.length >= maxItems;
    updateSelection();
    updateEstimate();
    notifyChange();
  }

  function add(type, point) {
    if (!Object.hasOwn(names, type)) return;
    if (items.length >= maxItems) {
      status.textContent = words.limit;
      return;
    }
    const item = makeItem(type, 0, 0);
    if (point) place(item, point.x, point.z);
    else autoPlace(item);
    items.push(item);
    selectedId = item.id;
    updateItems();
    status.textContent = title(item) + ' ' + words.added + (items.length === maxItems ? ' ' + words.limit : '');
  }
  function edit(action) {
    const item = current();
    if (!item) return;
    if (action === 'remove') {
      const index = items.indexOf(item);
      items.splice(index, 1);
      selectedId = items[Math.min(index, items.length - 1)]?.id;
      updateItems();
      status.textContent = title(item) + ' ' + words.removed;
      return;
    }
    if (action === 'rotate') item.rotation = (item.rotation + 90) % 360;
    const movement = { 'x-': [-step, 0], 'x+': [step, 0], 'z-': [0, -step], 'z+': [0, step] }[action] || [0, 0];
    place(item, item.x + movement[0], item.z + movement[1]);
    updateSelection();
    notifyChange();
    status.textContent = title(item) + ' · ' + pose(item);
  }

  selection.addEventListener('change', () => {
    selectedId = Number(selection.value);
    updateSelection();
  });
  planner.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    if (button === droppedButton && event.detail > 0) {
      droppedButton = undefined;
      return;
    }
    if (button.dataset.add) return add(button.dataset.add);
    const action = button.dataset.action;
    if (button.dataset.move || action === 'remove' || action === 'rotate') return edit(button.dataset.move || action);
    if (action === 'transfer') {
      investment.value = String(estimate().amount);
      investment.dispatchEvent(new Event('input', { bubbles: true }));
      const details = investment.closest('details');
      if (details) details.open = true;
      investment.focus();
      status.textContent = euro.format(estimate().amount) + ' · ' + words.transferred;
    }
    if (action === 'top') {
      topView = !topView;
      button.setAttribute('aria-pressed', String(topView));
    }
    if (action === 'turn-left') yaw -= 45;
    if (action === 'turn-right') yaw += 45;
    scheduleDraw();
  });
  cost.addEventListener('input', () => {
    const item = current();
    if (!item) return;
    if (cost.validity.valid && Number.isFinite(cost.valueAsNumber) && cost.valueAsNumber >= 0) {
      unitPrices.set(item.type, Math.round(cost.valueAsNumber * 100));
    } else {
      unitPrices.delete(item.type);
    }
    updateEstimate();
    notifyChange();
  });
  include.addEventListener('change', notifyChange);

  // Both native desktop drag and touch drag preview the model on the projected floor.
  function clearPreview() {
    preview = undefined;
    scheduleDraw();
  }
  function showPreview(type, event) {
    const point = scene.ground(event.clientX, event.clientY);
    preview = { id: -1, type, rotation: 0 };
    place(preview, point.x, point.z);
    scheduleDraw();
  }
  function overCanvas(event) {
    const rect = canvas.getBoundingClientRect();
    return event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom;
  }
  for (const button of palette) {
    button.addEventListener('pointerdown', event => {
      droppedButton = undefined;
      if (event.pointerType === 'mouse' || !event.isPrimary || button.disabled || !scene) return;
      button.draggable = false;
      touchDrag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      button.setPointerCapture(event.pointerId);
    });
    button.addEventListener('pointermove', event => {
      if (event.pointerId !== touchDrag?.id) return;
      if (!touchDrag.moved && Math.hypot(event.clientX - touchDrag.x, event.clientY - touchDrag.y) < 8) return;
      touchDrag.moved = true;
      if (overCanvas(event)) showPreview(button.dataset.add, event);
      else if (preview) clearPreview();
    });
    const endTouch = event => {
      if (event.pointerId !== touchDrag?.id) return;
      if (touchDrag.moved) {
        droppedButton = button;
        if (event.type === 'pointerup' && overCanvas(event)) {
          add(button.dataset.add, scene.ground(event.clientX, event.clientY));
        }
      }
      clearPreview();
      button.draggable = true;
      touchDrag = undefined;
    };
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(name, endTouch);
    button.addEventListener('dragstart', event => {
      draggedType = button.dataset.add;
      event.dataTransfer.effectAllowed = 'copy';
      event.dataTransfer.setData('text/plain', names[draggedType]);
    });
    button.addEventListener('dragend', () => {
      draggedType = undefined;
      clearPreview();
    });
  }
  canvas.addEventListener('dragover', event => {
    if (!draggedType || !scene) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    showPreview(draggedType, event);
  });
  canvas.addEventListener('dragleave', clearPreview);
  canvas.addEventListener('drop', event => {
    if (!draggedType || !scene) return;
    event.preventDefault();
    clearPreview();
    add(draggedType, scene.ground(event.clientX, event.clientY));
    draggedType = undefined;
  });

  // Keep the grab offset so a tall robot arm can be dragged by any visible part.
  canvas.addEventListener('pointerdown', event => {
    if (!scene || !event.isPrimary || event.button !== 0 || pointer) return;
    const id = scene.pick(event.clientX, event.clientY);
    const item = items.find(entry => entry.id === id);
    const point = scene.ground(event.clientX, event.clientY);
    pointer = { id: event.pointerId, item, startX: event.clientX, startY: event.clientY, yaw };
    if (item) {
      selectedId = item.id;
      updateSelection();
      pointer.offsetX = item.x - point.x;
      pointer.offsetZ = item.z - point.z;
      pointer.originalX = item.x;
      pointer.originalZ = item.z;
    }
    canvas.focus({ preventScroll: true });
    canvas.setPointerCapture(event.pointerId);
  });
  function movePointer(event) {
    if (event.pointerId !== pointer?.id) return;
    const deltaX = event.clientX - pointer.startX;
    if (!pointer.moved && Math.hypot(deltaX, event.clientY - pointer.startY) < 3) return;
    pointer.moved = true;
    if (pointer.item) {
      const point = scene.ground(event.clientX, event.clientY);
      place(pointer.item, point.x + pointer.offsetX, point.z + pointer.offsetZ);
      find('[data-position]').textContent = pose(pointer.item);
    } else {
      yaw = pointer.yaw + deltaX * 0.45;
    }
    scheduleDraw();
  }
  canvas.addEventListener('pointermove', movePointer);
  function endPointer(event) {
    if (event.pointerId !== pointer?.id) return;
    if (event.type === 'pointerup') movePointer(event);
    if (pointer.moved && pointer.item) {
      if (event.type === 'pointercancel') place(pointer.item, pointer.originalX, pointer.originalZ);
      find('[data-position]').textContent = pose(pointer.item);
      notifyChange();
    }
    pointer = undefined;
    scheduleDraw();
  }
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(name, endPointer);
  canvas.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const action = { ArrowLeft: 'x-', ArrowRight: 'x+', ArrowUp: 'z-', ArrowDown: 'z+', r: 'rotate', R: 'rotate', Delete: 'remove' }[event.key];
    if (!action || !current()) return;
    event.preventDefault();
    edit(action);
  });

  window.CellPlanner = { summary };
  find('.cp-workbench').hidden = false;
  updateItems();
  new ResizeObserver(scheduleDraw).observe(canvas);
})();
