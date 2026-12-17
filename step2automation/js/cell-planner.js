(() => {
  const planner = document.querySelector('#cell-planner');
  const catalog = window.CellCatalog;
  if (!planner || !window.CellScene || !catalog) return;

  const find = selector => planner.querySelector(selector);
  const canvas = find('[data-scene]');
  const selection = find('[data-selection]');
  const properties = find('[data-options]');
  const models = find('[data-models]');
  const inspect = find('[data-inspect]');
  const detail = find('[data-detail]');
  const dialog = find('.cp-detail');
  const widthInput = find('[data-area-x]');
  const depthInput = find('[data-area-z]');
  const cost = find('[data-cost]');
  const include = find('[data-include]');
  const transfer = find('[data-action="transfer"]');
  const investment = document.getElementById('eco-investment');
  const status = find('[data-status]');
  const palette = [...planner.querySelectorAll('[data-add]')];
  const names = Object.fromEntries(palette.map(button => [button.dataset.add, button.dataset.label]));
  const lang = document.documentElement.lang;
  const isDE = lang === 'de';
  const locale = isDE ? 'de-DE' : 'en-GB';
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const euro = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 });
  const words = isDE ? {
    empty: 'Keine Bauteile', added: 'hinzugefügt.', removed: 'entfernt.',
    limit: 'Maximal 20 Bauteile pro Entwurf.', missing: 'Preise fehlen',
    heading: 'Zellenentwurf', origin: 'Koordinaten ab Flächenmitte',
    unitPrice: 'Stückpreis', total: 'Investitionsschätzung',
    noFit: 'passt in dieser Ausrichtung nicht auf die Planungsfläche.',
    dimensions: 'Geben Sie 3 bis 40 m in Schritten von 0,25 m ein.',
    invalid: 'Bitte prüfen Sie die Eingabe.', resized: 'Planungsfläche angepasst.',
    transferred: 'In die Wirtschaftlichkeitsrechnung übernommen.'
  } : {
    empty: 'No components', added: 'added.', removed: 'removed.',
    limit: 'Maximum of 20 components per layout.', missing: 'Prices missing',
    heading: 'Cell layout', origin: 'coordinates from floor centre',
    unitPrice: 'Unit price', total: 'Estimated investment',
    noFit: 'does not fit on the planning floor in this orientation.',
    dimensions: 'Enter 3 to 40 m in steps of 0.25 m.',
    invalid: 'Please check the value.', resized: 'Planning floor resized.',
    transferred: 'Applied to the project economics estimate.'
  };
  const step = 0.25;
  const maxItems = 20;
  const items = [];
  const serials = {};
  const unitPrices = new Map();
  let area = { width: 8, depth: 6 };
  let nextId = 1;
  let selectedId;
  let yaw = 26;
  let topView = false;
  let scene;
  let frame;
  let pointer;
  let draggedType;
  let touchDrag;
  let droppedButton;
  let preview;
  let lastSummary = '';

  function makeItem(type, x, z, rotation = 0, options = catalog.defaults(type)) {
    const serial = (serials[type] || 0) + 1;
    serials[type] = serial;
    return { id: nextId++, type, serial, x, z, rotation, options };
  }
  items.push(makeItem('machine', 1.5, -1.25));
  items.push(makeItem('kuka', -0.75, 0.5, 0, {model: 'quantec'}));
  items.push(makeItem('keyence', 1.75, 1.75));
  items.push(makeItem('fence', -2.75, 0, 90));
  selectedId = items[1].id;

  const current = () => items.find(item => item.id === selectedId);
  const title = item => names[item.type] + ' ' + item.serial;
  const pickerLabel = item => ['kuka','keyence'].includes(item.type)
    ? title(item) + ' · ' + catalog.modelName(item) : title(item);
  const pose = item => 'X ' + number.format(item.x) + ' m · Z ' + number.format(item.z) + ' m · ' + item.rotation + '°';
  const areaSize = () => number.format(area.width) + ' × ' + number.format(area.depth) + ' m';
  function bounds(item) {
    const [width, depth] = catalog.size(item);
    return item.rotation % 180 === 0 ? [width / 2, depth / 2] : [depth / 2, width / 2];
  }
  function fits(item, floor = area) {
    const [halfWidth, halfDepth] = bounds(item);
    return halfWidth * 2 <= floor.width && halfDepth * 2 <= floor.depth;
  }
  function place(item, x, z) {
    const [halfWidth, halfDepth] = bounds(item);
    const increment = ['fence', 'gate'].includes(item.type) ? 0.05 : step;
    const snap = (value, limit) => {
      const end = Math.floor(limit / increment + 1e-8);
      const ticks = Math.max(-end, Math.min(end, Math.round(value / increment)));
      return Math.round(ticks * increment * 100) / 100;
    };
    item.x = snap(x, area.width / 2 - halfWidth);
    item.z = snap(z, area.depth / 2 - halfDepth);
  }

  // When adding by button, start at a clear position near the middle of the work area.
  function autoPlace(item) {
    const [halfWidth, halfDepth] = bounds(item);
    const maxX = Math.floor((area.width / 2 - halfWidth) / step) * step;
    const maxZ = Math.floor((area.depth / 2 - halfDepth) / step) * step;
    const obstacles = items.map(other => ({ x: other.x, z: other.z, bounds: bounds(other) }));
    let bestDistance = Infinity;
    for (let x = -maxX; x <= maxX; x += step) {
      for (let z = -maxZ; z <= maxZ; z += step) {
        const distance = x * x + z * z;
        if (distance >= bestDistance) continue;
        const clear = obstacles.every(other => {
          const [w, d] = other.bounds;
          return Math.abs(x - other.x) > halfWidth + w + 0.05 || Math.abs(z - other.z) > halfDepth + d + 0.05;
        });
        if (clear) {
          bestDistance = distance;
          item.x = x;
          item.z = z;
        }
      }
    }
  }

  function draw() {
    frame = undefined;
    scene = window.CellScene.draw(canvas, preview ? [...items, preview] : items, preview ? preview.id : selectedId, yaw, topView, area);
  }
  function scheduleDraw() {
    if (frame === undefined) frame = requestAnimationFrame(draw);
  }
  function estimate() {
    const prices = items.map(item => unitPrices.get(catalog.key(item)));
    const priced = prices.filter(price => price !== undefined);
    const cents = priced.reduce((sum, price) => sum + price, 0);
    return { amount: cents / 100, complete: items.length > 0 && priced.length === items.length, hasPrice: priced.length > 0 };
  }
  function summary() {
    if (!include.checked || !items.length) return '';
    const lines = [words.heading + ' (' + areaSize() + ', ' + words.origin + ')'];
    for (const item of items) {
      const line = [title(item), catalog.describe(item, lang), pose(item)];
      const cents = unitPrices.get(catalog.key(item));
      if (cents !== undefined) line.push(words.unitPrice + ' ' + euro.format(cents / 100));
      lines.push(line.filter(Boolean).join(' · '));
    }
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
  // The same native radio group works in the editor and in the larger 3D view.
  const thumbnailObserver = new ResizeObserver(entries => {
    for (const {target, contentRect} of entries) {
      if (!contentRect.width) continue;
      const {type, model} = target.dataset;
      window.CellScene.detail(target, {type, options:{model}});
    }
  });
  for (const icon of planner.querySelectorAll('[data-icon]')) {
    const type = icon.closest('[data-add]').dataset.add;
    icon.dataset.type = type;
    icon.dataset.model = catalog.defaults(type).model;
    thumbnailObserver.observe(icon);
  }
  function modelChoices(item, field) {
    models.hidden = inspect.hidden = find('[data-model-hint]').hidden = !field;
    if (!field || models.dataset.type !== item.type) {
      for (const icon of models.querySelectorAll('canvas')) thumbnailObserver.unobserve(icon);
      models.replaceChildren();
      delete models.dataset.type;
      if (!field) return;
      models.dataset.type = item.type;
      for (const {value, label, spec} of field.values) {
        const row = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'cp-model';
        input.value = value;
        input.dataset.option = field.key;
        const icon = document.createElement('canvas');
        icon.dataset.type = item.type;
        icon.dataset.model = value;
        icon.setAttribute('aria-hidden', 'true');
        thumbnailObserver.observe(icon);
        const text = document.createElement('span');
        const name = document.createElement('strong');
        name.textContent = label;
        text.append(name, spec);
        row.append(input, icon, text);
        models.append(row);
      }
    }
    for (const input of models.querySelectorAll('input')) input.checked = input.value === item.options.model;
    find('[data-model-name]').textContent = item.type.toUpperCase() + ' ' + catalog.modelName(item);
    find('#cp-detail-title').textContent = names[item.type] + ' · ' + catalog.describe(item,lang);
    if (dialog.open) scheduleDetail();
  }
  function updateProperties(item) {
    const options = item ? catalog.fields(item, lang) : [];
    modelChoices(item, options.find(field => field.illustrated));
    const fields = options.filter(field => !field.illustrated);
    const hint = find('[data-payload-hint]');
    hint.hidden = item?.type !== 'robot' && item?.type !== 'kuka';
    const retained = new Set();
    for (const [index, field] of fields.entries()) {
      let wrapper = Array.from(properties.children).find(label => label.dataset.field === field.key);
      const tag = field.values ? 'SELECT' : 'INPUT';
      if (!wrapper || wrapper.lastElementChild.tagName !== tag) {
        wrapper = document.createElement('label');
        wrapper.dataset.field = field.key;
        wrapper.append(document.createTextNode(field.label), document.createElement(tag));
      }
      wrapper.firstChild.textContent = field.label;
      const control = wrapper.lastElementChild;
      control.dataset.option = field.key;
      if (field.values) {
        const sameChoices = control.options.length === field.values.length && field.values.every(({ value, label }, i) =>
          control.options[i].value === String(value) && control.options[i].text === label);
        if (!sameChoices) control.replaceChildren(...field.values.map(({ value, label }) => new Option(label, value)));
      } else {
        control.type = 'number';
        control.inputMode = 'decimal';
        control.min = field.min;
        control.max = field.max;
        control.step = field.step;
        control.required = true;
      }
      control.value = String(item.options[field.key]);
      if (item.type === 'robot' && field.key === 'payload') control.setAttribute('aria-describedby', hint.id);
      else control.removeAttribute('aria-describedby');
      if (properties.children[index] !== wrapper) properties.insertBefore(wrapper, properties.children[index] || null);
      retained.add(wrapper);
    }
    for (const wrapper of Array.from(properties.children)) {
      if (!retained.has(wrapper)) wrapper.remove();
    }
    find('[data-variant]').textContent = item ? catalog.describe(item, lang) : '—';
  }
  function updateSelection() {
    const item = current();
    selection.value = item ? String(item.id) : '';
    find('[data-position]').textContent = item ? pose(item) : '—';
    cost.disabled = !item;
    const cents = item ? unitPrices.get(catalog.key(item)) : undefined;
    cost.value = cents === undefined ? '' : String(cents / 100);
    updateProperties(item);
    for (const control of planner.querySelectorAll('[data-move], [data-action="rotate"], [data-action="remove"]')) {
      control.disabled = !item;
    }
    scheduleDraw();
  }
  function updateItems() {
    selection.replaceChildren(...items.map(item => new Option(pickerLabel(item), String(item.id))));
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
    const options = catalog.defaults(type);
    if (!fits({ type, rotation: 0, options })) {
      status.textContent = names[type] + ' ' + words.noFit;
      return;
    }
    const item = makeItem(type, 0, 0, 0, options);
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
    if (action === 'rotate') {
      const rotation = (item.rotation + 90) % 360;
      if (!fits({ ...item, rotation })) {
        status.textContent = title(item) + ' ' + words.noFit;
        return;
      }
      item.rotation = rotation;
    }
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
  planner.addEventListener('change', ({ target }) => {
    const item = current();
    if (!item || !target.dataset.option) return;
    const key = target.dataset.option;
    const options = target.validity.valid && catalog.change(item, key, target.value);
    if (!options || !fits({ ...item, options })) {
      status.textContent = options ? title(item) + ' ' + words.noFit : words.invalid;
      if (target.type === 'radio') modelChoices(item, catalog.fields(item,lang)[0]);
      else target.value = String(item.options[key]);
      return;
    }
    item.options = options;
    selection.selectedOptions[0].textContent = pickerLabel(item);
    place(item, item.x, item.z);
    updateSelection();
    updateEstimate();
    notifyChange();
    status.textContent = title(item) + ' · ' + catalog.describe(item, lang);
  });
  function resize() {
    widthInput.setCustomValidity('');
    depthInput.setCustomValidity('');
    const floor = { width: widthInput.valueAsNumber, depth: depthInput.valueAsNumber };
    for (const input of [widthInput, depthInput]) {
      const value = input.valueAsNumber;
      if (!Number.isFinite(value) || value < 3 || value > 40 || !Number.isInteger(value / step)) {
        status.textContent = words.dimensions;
        input.focus();
        input.reportValidity();
        return;
      }
    }
    const oversized = items.find(item => !fits(item, floor));
    if (oversized) {
      status.textContent = title(oversized) + ' ' + words.noFit;
      const input = bounds(oversized)[0] * 2 > floor.width ? widthInput : depthInput;
      input.setCustomValidity(status.textContent);
      input.focus();
      input.reportValidity();
      return;
    }
    area = floor;
    for (const item of items) place(item, item.x, item.z);
    find('[data-area-size]').textContent = areaSize();
    updateSelection();
    notifyChange();
    status.textContent = words.resized + ' ' + areaSize();
  }
  for (const input of [widthInput, depthInput]) {
    input.addEventListener('input', () => {
      widthInput.setCustomValidity('');
      depthInput.setCustomValidity('');
    });
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter') {
        event.preventDefault();
        resize();
      }
    });
  }
  planner.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    if (button === droppedButton && event.detail > 0) {
      droppedButton = undefined;
      return;
    }
    if (button.dataset.add) return add(button.dataset.add);
    const action = button.dataset.action;
    if (!action && !button.dataset.move) return;
    if (action === 'resize') return resize();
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
      unitPrices.set(catalog.key(item), Math.round(cost.valueAsNumber * 100));
    } else {
      unitPrices.delete(catalog.key(item));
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
    preview = { id: -1, type, rotation: 0, options: catalog.defaults(type) };
    if (!fits(preview)) {
      clearPreview();
      return;
    }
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

  // Orbiting the close-up never changes the position or rotation in the plan.
  let azimuth, elevation, detailDrag, detailFrame;
  function scheduleDetail() {
    if (!dialog.open || detailFrame) return;
    detailFrame = requestAnimationFrame(() => {
      detailFrame = undefined;
      if (dialog.open) window.CellScene.detail(detail, current(), azimuth, elevation);
    });
  }
  function orbit(dx, dy) {
    azimuth += dx;
    elevation = Math.min(70, Math.max(-20, elevation + dy));
    scheduleDetail();
  }
  inspect.addEventListener('click', () => {
    azimuth = 24;
    elevation = 16;
    find('[data-detail-options]').append(models);
    dialog.showModal();
    detail.focus({preventScroll:true});
    scheduleDetail();
  });
  find('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    properties.before(models);
    detailDrag = undefined;
  });
  for (const button of dialog.querySelectorAll('[data-orbit]')) {
    button.addEventListener('click', () => orbit(Number(button.dataset.orbit), 0));
  }
  detail.addEventListener('keydown', event => {
    const delta = {ArrowLeft:[-15,0], ArrowRight:[15,0], ArrowUp:[0,10], ArrowDown:[0,-10]}[event.key];
    if (!delta) return;
    event.preventDefault();
    orbit(...delta);
  });
  detail.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    detail.setPointerCapture(event.pointerId);
    detailDrag = event;
  });
  detail.addEventListener('pointermove', event => {
    if (event.pointerId !== detailDrag?.pointerId) return;
    orbit((event.clientX - detailDrag.clientX) * .55, (event.clientY - detailDrag.clientY) * .35);
    detailDrag = event;
  });
  detail.addEventListener('lostpointercapture', () => { detailDrag = undefined; });
  new ResizeObserver(scheduleDetail).observe(detail);
  window.CellPlanner = { summary };
  find('.cp-workbench').hidden = false;
  updateItems();
  new ResizeObserver(scheduleDraw).observe(canvas);
})();
