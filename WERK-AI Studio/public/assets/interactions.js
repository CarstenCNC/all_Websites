function selectChoice(select, value) {
  const allowed = Array.from(select.options).some((option) => option.value === value && !option.disabled);
  if (allowed) select.value = value;
}

function restrictChoices(select, allowed, fallback) {
  for (const option of select.options) {
    option.disabled = !allowed.includes(option.value);
  }
  if (!select.value || select.selectedOptions[0].disabled) selectChoice(select, fallback);
  select.disabled = allowed.length === 1;
}

function byName(widget, name) {
  return widget.querySelector(`[name="${name}"]`);
}

function result(widget, name) {
  return widget.querySelector(`[data-result="${name}"]`);
}

function initTraining(widget) {
  const fields = Object.fromEntries(Array.from(widget.querySelectorAll('select')).map((select) => [select.name, select]));
  const summary = widget.querySelector('[data-billion]');
  const announcement = widget.querySelector('[data-announcement]');
  widget.querySelector('fieldset').disabled = false;

  function update(event) {
    const method = fields.method.value;
    const usesAdapter = method === 'qlora' || method === 'lora';
    const precision = method === 'qlora' ? ['nf4'] : ['bf16', 'fp16'];
    const exports = ['weights', 'gguf', 'package'];
    if (usesAdapter) exports.unshift('adapter');

    fields.rank.disabled = !usesAdapter;
    restrictChoices(fields.precision, precision, precision[0]);
    restrictChoices(fields.export, exports, exports[0]);
    widget.querySelector('[data-result-row="rank"]').hidden = !usesAdapter;

    for (const [name, select] of Object.entries(fields)) {
      result(widget, name).textContent = select.selectedOptions[0].label;
    }
    result(widget, 'params').textContent = `${fields.model.value} ${summary.dataset.billion}`;
    if (event) announcement.textContent = announcement.dataset.announcement;
  }

  widget.addEventListener('change', update);
  update();
}

function initHardware(widget) {
  const model = byName(widget, 'model');
  const workload = byName(widget, 'workload');
  const precision = byName(widget, 'precision');
  const number = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 2 });
  const gigabytes = (value) => `${number.format(value)} GB`;
  const trainingBytesPerParameter = 18;
  const adapterParameterShare = 0.01;
  widget.querySelector('fieldset').disabled = false;

  function update() {
    if (workload.value === 'inference') {
      restrictChoices(precision, ['4', '8', '16', '32'], '4');
    } else {
      const bits = workload.value === 'qlora' ? '4' : '16';
      restrictChoices(precision, [bits], bits);
    }

    const parameterBillions = Number(model.value);
    const bytesPerBaseParameter = Number(precision.value) / 8;
    const weights = parameterBillions * bytesPerBaseParameter;

    let state = 0;
    if (workload.value === 'lora' || workload.value === 'qlora') {
      state = parameterBillions * adapterParameterShare * trainingBytesPerParameter;
    } else if (workload.value !== 'inference') {
      state = parameterBillions * (trainingBytesPerParameter - bytesPerBaseParameter);
    }

    const total = weights + state;
    result(widget, 'total').textContent = gigabytes(total);
    result(widget, 'gib').textContent = `${number.format(total * 1e9 / 2 ** 30)} GiB`;
    result(widget, 'weights').textContent = gigabytes(weights);
    result(widget, 'state').textContent = gigabytes(state);
    widget.querySelector('[data-result-row="state"]').hidden = workload.value === 'inference';
  }

  widget.addEventListener('change', update);
  update();
}

async function initContact(form) {
  const fields = form.querySelector('fieldset');
  const status = document.getElementById('contact-status');
  const topic = form.elements.namedItem('topic');
  const requestedTopic = new URLSearchParams(location.search).get('topic');
  let sending = false;

  function show(message, state) {
    status.dataset.state = state;
    status.textContent = form.dataset[message];
  }

  if (requestedTopic) selectChoice(topic, requestedTopic);
  const selectedTopic = topic.value;
  for (const option of topic.options) option.defaultSelected = option.value === selectedTopic;
  form.addEventListener('input', (event) => event.target.removeAttribute('aria-invalid'));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending || fields.disabled) return;

    const data = Object.fromEntries(new FormData(form));
    data.privacy = data.privacy === 'on';
    for (const control of form.querySelectorAll('[aria-invalid]')) control.removeAttribute('aria-invalid');
    sending = true;
    fields.disabled = true;
    show('sending', 'pending');
    let blocked = false;
    let focusTarget = null;

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      const payload = await response.json();

      if (response.status === 201 && payload.ok === true) {
        form.reset();
        show('success', 'success');
      } else if (response.status === 400 && payload.error === 'validation') {
        const invalidFields = Array.isArray(payload.fields) ? payload.fields : Object.keys(payload.fields ?? {});
        for (const name of invalidFields) {
          const field = form.elements.namedItem(name);
          if (!field || field.type === 'hidden' || name === 'website') continue;
          field.setAttribute('aria-invalid', 'true');
          focusTarget ??= field;
        }
        show('invalid', 'error');
      } else if (response.status === 429) {
        show('limited', 'error');
      } else if (response.status === 413) {
        show('large', 'error');
      } else if (response.status === 503 && payload.error === 'unavailable') {
        blocked = true;
        show('unavailable', 'error');
      } else {
        show('failure', 'error');
      }
    } catch {
      show('failure', 'error');
    } finally {
      sending = false;
      fields.disabled = blocked;
      focusTarget?.focus();
    }
  });

  show('checking', 'pending');
  try {
    const response = await fetch(form.action, {
      credentials: 'same-origin',
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    const payload = response.ok ? await response.json() : {};
    if (payload.enabled === true) {
      fields.disabled = false;
      show('ready', 'ready');
    } else {
      show('unavailable', 'pending');
    }
  } catch {
    show('unavailable', 'pending');
  }
}

for (const widget of document.querySelectorAll('[data-widget]')) {
  if (widget.dataset.widget === 'training') initTraining(widget);
  if (widget.dataset.widget === 'hardware') initHardware(widget);
  if (widget.dataset.widget === 'contact') initContact(widget);
}
