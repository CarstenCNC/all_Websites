const trainingCopy = {
  de: {
    settings: 'Trainingsparameter',
    preview: 'Produktvorschau',
    summary: 'Konfigurationsübersicht',
    demo: 'Die Vorschau berechnet eine Beispielkonfiguration im Browser. Sie startet kein Training und verbindet sich mit keiner GPU.',
    model: 'Basismodell',
    params: 'Parameteranzahl',
    method: 'Trainingsmethode',
    epochs: 'Epochen',
    rate: 'Learning Rate',
    rank: 'LoRA Rank',
    batch: 'Batchgröße pro GPU',
    context: 'Kontextlänge in Tokens',
    gpu: 'GPU-Ziel',
    precision: 'Präzision / Quantisierung',
    target: 'Exportformat',
    local: 'Lokaler Worker · 24 GB (Beispiel)',
    remote48: 'Remote-Worker · 48 GB (Beispiel)',
    remote80: 'Remote-Worker · 80 GB (Beispiel)',
    example: 'Beispielmodell',
    billions: 'Mrd.',
    full: 'Full Fine-Tuning (SFT)',
    continued: 'Continued Pretraining (Vollgewichte)',
    adapter: 'LoRA-Adapter (SafeTensors)',
    weights: 'Modellgewichte (SafeTensors)',
    gguf: 'GGUF (nach Konvertierung)',
    package: 'WERK-AI-Modellpaket',
    updated: 'Beispielkonfiguration aktualisiert.',
    compatibility: 'Exportziele setzen ein kompatibles Basismodell, die passende Laufzeit und ausreichende Lizenzrechte voraus.',
  },
  en: {
    settings: 'Training parameters',
    preview: 'Product preview',
    summary: 'Configuration summary',
    demo: 'The preview assembles an example configuration in the browser. It runs locally without starting a training job or connecting to a GPU.',
    model: 'Base model',
    params: 'Parameter count',
    method: 'Training method',
    epochs: 'Epochs',
    rate: 'Learning rate',
    rank: 'LoRA rank',
    batch: 'Batch size per GPU',
    context: 'Context length in tokens',
    gpu: 'GPU target',
    precision: 'Precision / quantization',
    target: 'Export format',
    local: 'Local worker · 24 GB (example)',
    remote48: 'Remote worker · 48 GB (example)',
    remote80: 'Remote worker · 80 GB (example)',
    example: 'Example model',
    billions: 'B',
    full: 'Full fine-tuning (SFT)',
    continued: 'Continued pretraining (all weights)',
    adapter: 'LoRA adapter (SafeTensors)',
    weights: 'Model weights (SafeTensors)',
    gguf: 'GGUF (after conversion)',
    package: 'WERK-AI model package',
    updated: 'Example configuration updated.',
    compatibility: 'Export targets depend on the base model, runtime compatibility, and applicable license rights.',
  },
};

const hardwareCopy = {
  de: {
    model: 'Modellgröße',
    precision: 'Präzision / Quantisierung',
    workload: 'Verfahren',
    scenario: 'Rechenbeispiel',
    inference: 'Inferenz',
    full: 'Full Fine-Tuning',
    continued: 'Continued Pretraining',
    settings: 'Szenario eingeben',
    estimate: 'Geschätzte Zwischensumme',
    weights: 'Basisgewichte',
    trainable: 'Zusätzlicher Trainingszustand',
    formula: 'Annahmen und Rechenweg',
    assumptions: 'Basisgewichte = Parameteranzahl × Bitbreite ÷ 8. Das Beispiel nimmt ein dichtes Modell und einheitlich gespeicherte Gewichte an.',
    optimizer: 'Für Volltraining rechnen wir mit 18 Byte pro trainierbarem Parameter (6 Byte Gewichte, 4 Byte Gradienten, 8 Byte AdamW-Zustände). Bei LoRA und QLoRA nimmt das Beispiel 1 % trainierbare Adapterparameter an und addiert dafür dieselben 18 Byte pro Adapterparameter. Die Adaptergröße hängt vom Rank und von den ausgewählten Schichten ab.',
    limits: 'Die Zwischensumme lässt Aktivierungen, KV-Cache, Quantisierungsmetadaten und temporäre Puffer offen. Kontextlänge, Batchgröße, Laufzeit, Verteilung auf GPUs und CPU-Offloading beeinflussen den tatsächlichen VRAM-Bedarf. Die Rechnung liefert keine garantierte Hardwareanforderung.',
    unit: '1 GB = 10⁹ Byte. 1 GiB = 2³⁰ Byte.',
    hf: 'Hugging Face zur Speichernutzung beim Training',
    peft: 'Hugging Face zur QLoRA-Quantisierung',
    nvidia: 'NVIDIA zu KV-Cache und Inferenzspeicher',
  },
  en: {
    model: 'Model size',
    precision: 'Precision / quantization',
    workload: 'Workload',
    scenario: 'Worked example',
    inference: 'Inference',
    full: 'Full fine-tuning',
    continued: 'Continued pretraining',
    settings: 'Define a scenario',
    estimate: 'Estimated subtotal',
    weights: 'Base weights',
    trainable: 'Additional resident training state',
    formula: 'Assumptions and calculation',
    assumptions: 'Base weights = parameter count × bit width ÷ 8. This example assumes a dense model and uniform weight storage.',
    optimizer: 'Full training uses 18 bytes per trainable parameter (6 bytes for weights, 4 for gradients, and 8 for AdamW states). For LoRA and QLoRA, the example assumes trainable adapter parameters equal to 1% of the base model and adds the same 18 bytes per adapter parameter. The adapter size depends on rank and target layers.',
    limits: 'The subtotal excludes activations, the KV cache, quantization metadata, and temporary buffers. Context length, batch size, runtime, GPU sharding, and CPU offloading affect real VRAM usage. Use the result for orientation and validate the target workload on actual hardware.',
    unit: '1 GB = 10⁹ bytes. 1 GiB = 2³⁰ bytes.',
    hf: 'Hugging Face on training memory',
    peft: 'Hugging Face on QLoRA quantization',
    nvidia: 'NVIDIA on KV cache and inference memory',
  },
};

const contactCopy = {
  de: {
    title: 'Produktanfrage',
    details: 'Die Felder für Name, E-Mail, Thema und Nachricht sind erforderlich.',
    name: 'Name',
    email: 'Geschäftliche E-Mail-Adresse',
    company: 'Unternehmen (optional)',
    topic: 'Thema',
    product: 'Produkt kennenlernen',
    early: 'Interesse an Early Access',
    deployment: 'Integration und Bereitstellung',
    other: 'Sonstiges',
    message: 'Nachricht',
    messageHint: '10–3000 Zeichen. Bitte schicke keine vertraulichen Projekt- oder Trainingsdaten.',
    privacy: 'Ich habe die Datenschutzerklärung zur Kenntnis genommen.',
    privacyLink: 'Datenschutzerklärung öffnen',
    send: 'Anfrage absenden',
    initial: 'Das Formular benötigt JavaScript und einen aktivierten Anfrage-Endpunkt.',
    checking: 'Verfügbarkeit des Formulars wird geprüft.',
    unavailable: 'Das Anfrageformular ist derzeit nicht aktiviert.',
    ready: 'Das Anfrageformular ist verfügbar.',
    sending: 'Anfrage wird gespeichert.',
    success: 'Deine Anfrage wurde entgegengenommen.',
    invalid: 'Prüfe deine Eingaben und versuche es erneut.',
    large: 'Die Anfrage ist zu groß. Kürze deine Nachricht und versuche es erneut.',
    limited: 'Zu viele Anfragen in kurzer Zeit. Versuche es später erneut.',
    failure: 'Die Anfrage konnte nicht gespeichert werden. Versuche es später erneut.',
  },
  en: {
    title: 'Product inquiry',
    details: 'Name, email, topic, and message are required.',
    name: 'Name',
    email: 'Business email address',
    company: 'Company (optional)',
    topic: 'Topic',
    product: 'Explore the product',
    early: 'Early access interest',
    deployment: 'Integration and deployment',
    other: 'Other',
    message: 'Message',
    messageHint: '10–3,000 characters. Please keep confidential project and training data out of your message.',
    privacy: 'I have read the privacy policy.',
    privacyLink: 'Open the privacy policy',
    send: 'Send inquiry',
    initial: 'The form requires JavaScript and an enabled inquiry endpoint.',
    checking: 'Checking form availability.',
    unavailable: 'The inquiry form is currently disabled.',
    ready: 'The inquiry form is available.',
    sending: 'Saving your inquiry.',
    success: 'Your inquiry has been received.',
    invalid: 'Check the form fields and try again.',
    large: 'The request is too large. Shorten your message and try again.',
    limited: 'Too many requests in a short time. Try again later.',
    failure: 'Your inquiry could not be saved. Try again later.',
  },
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function options(choices, selected) {
  return choices.map((choice) => {
    const [value, label] = Array.isArray(choice) ? choice : [choice, choice];
    return `<option value="${escapeHTML(value)}"${String(value) === String(selected) ? ' selected' : ''}>${escapeHTML(label)}</option>`;
  }).join('');
}

function select(id, name, label, choices, selected, attributes = '') {
  return `<label class="widget-field" for="${id}-${name}">
    <span>${label}</span>
    <select id="${id}-${name}" name="${name}" ${attributes}>${options(choices, selected)}</select>
  </label>`;
}

function resultRow(key, label, value, hidden = false) {
  return `<div data-result-row="${key}"${hidden ? ' hidden' : ''}><dt>${label}</dt><dd data-result="${key}">${value}</dd></div>`;
}

function trainingWidget(lang) {
  const c = trainingCopy[lang];
  const number = new Intl.NumberFormat(lang);
  const modelOptions = [7, 14, 27, 70].map((size) => [size, `${c.example} · ${size}B`]);
  return `<section class="interactive-widget training-widget" data-widget="training" aria-labelledby="training-settings">
    <div class="widget-controls">
      <p class="widget-eyebrow"><span aria-hidden="true"></span>${c.preview}</p>
      <h3 id="training-settings">${c.settings}</h3>
      <p class="widget-intro">${c.demo}</p>
      <fieldset class="widget-fields" aria-labelledby="training-settings" disabled>
        ${select('training', 'model', c.model, modelOptions, 27)}
        ${select('training', 'method', c.method, [['qlora', 'QLoRA'], ['lora', 'LoRA'], ['full', c.full], ['continued', c.continued]], 'qlora')}
        ${select('training', 'epochs', c.epochs, [1, 2, 3, 4, 5], 3)}
        ${select('training', 'rate', c.rate, ['1e-5', '5e-5', '1e-4', '2e-4', '3e-4'], '2e-4')}
        ${select('training', 'rank', c.rank, [8, 16, 32, 64, 128], 32)}
        ${select('training', 'batch', c.batch, [1, 2, 4, 8, 16], 2)}
        ${select('training', 'context', c.context, [1024, 2048, 4096, 8192].map((value) => [value, number.format(value)]), 4096)}
        ${select('training', 'gpu', c.gpu, [['local24', c.local], ['remote48', c.remote48], ['remote80', c.remote80]], 'local24')}
        ${select('training', 'precision', c.precision, [['nf4', 'NF4 · 4 bit'], ['bf16', 'BF16 · 16 bit'], ['fp16', 'FP16 · 16 bit']], 'nf4')}
        ${select('training', 'export', c.target, [['adapter', c.adapter], ['weights', c.weights], ['gguf', c.gguf], ['package', c.package]], 'adapter')}
      </fieldset>
    </div>
    <aside class="widget-readout" aria-labelledby="training-summary">
      <h3 id="training-summary">${c.summary}</h3>
      <dl class="widget-results" data-billion="${c.billions}">
        ${resultRow('model', c.model, `${c.example} · 27B`)}
        ${resultRow('params', c.params, `27 ${c.billions}`)}
        ${resultRow('method', c.method, 'QLoRA')}
        ${resultRow('epochs', c.epochs, '3')}
        ${resultRow('rate', c.rate, '2e-4')}
        ${resultRow('rank', c.rank, '32')}
        ${resultRow('batch', c.batch, '2')}
        ${resultRow('context', c.context, number.format(4096))}
        ${resultRow('gpu', c.gpu, c.local)}
        ${resultRow('precision', c.precision, 'NF4 · 4 bit')}
        ${resultRow('export', c.target, c.adapter)}
      </dl>
      <p class="widget-readout-note">${c.compatibility}</p>
      <p class="widget-sr" role="status" data-announcement="${c.updated}"></p>
    </aside>
  </section>`;
}

function hardwareWidget(lang) {
  const c = hardwareCopy[lang];
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 });
  const sizes = [3, 7, 8, 14, 27, 32, 70, 120].map((size) => [size, `${size} ${trainingCopy[lang].billions}`]);
  return `<section class="interactive-widget hardware-widget" data-widget="hardware" aria-labelledby="hardware-settings">
    <div class="widget-controls">
      <p class="widget-eyebrow"><span aria-hidden="true"></span>${c.scenario}</p>
      <h3 id="hardware-settings">${c.settings}</h3>
      <fieldset class="widget-fields" aria-labelledby="hardware-settings" disabled>
        ${select('hardware', 'model', c.model, sizes, 27)}
        ${select('hardware', 'workload', c.workload, [['inference', c.inference], ['lora', 'LoRA'], ['qlora', 'QLoRA'], ['full', c.full], ['continued', c.continued]], 'qlora')}
        ${select('hardware', 'precision', c.precision, [[4, '4 bit'], [8, '8 bit'], [16, '16 bit'], [32, '32 bit']], 4)}
      </fieldset>
      <details class="widget-method">
        <summary>${c.formula}</summary>
        <p>${c.assumptions}</p>
        <p>${c.optimizer}</p>
        <p>${c.unit}</p>
        <ul class="widget-sources">
          <li><a href="https://huggingface.co/docs/transformers/v4.57.1/en/model_memory_anatomy#anatomy-of-models-memory">${c.hf}</a></li>
          <li><a href="https://huggingface.co/docs/peft/developer_guides/quantization">${c.peft}</a></li>
          <li><a href="https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization">${c.nvidia}</a></li>
        </ul>
      </details>
    </div>
    <aside class="widget-readout" aria-labelledby="hardware-summary">
      <h3 id="hardware-summary">${c.estimate}</h3>
      <div class="widget-estimate" role="status" aria-atomic="true"><strong data-result="total">${number.format(18.36)} GB</strong> <span data-result="gib">${number.format(17.1)} GiB</span></div>
      <dl class="widget-results">
        ${resultRow('weights', c.weights, `${number.format(13.5)} GB`)}
        ${resultRow('state', c.trainable, `${number.format(4.86)} GB`)}
      </dl>
      <p class="widget-readout-note">${c.limits}</p>
    </aside>
  </section>`;
}

function contactWidget(lang, privacyUrl, contactAvailable) {
  const c = contactCopy[lang];
  if (!contactAvailable) return `<aside class="notice"><p>${c.unavailable}</p></aside>`;
  const messages = ['checking', 'unavailable', 'ready', 'sending', 'success', 'invalid', 'large', 'limited', 'failure']
    .map((key) => `data-${key}="${escapeHTML(c[key])}"`)
    .join(' ');
  const topics = [['product', c.product], ['early-access', c.early], ['deployment', c.deployment], ['other', c.other]];
  return `<section class="interactive-widget contact-widget" aria-labelledby="contact-title">
    <div class="widget-controls">
      <h3 id="contact-title">${c.title}</h3>
      <p class="widget-intro" id="contact-details">${c.details}</p>
      <form class="widget-contact-form" data-widget="contact" action="/api/contact" method="post" aria-describedby="contact-details contact-status" ${messages}>
        <fieldset disabled>
          <div class="widget-fields">
            <label class="widget-field" for="contact-name"><span>${c.name}</span><input id="contact-name" name="name" autocomplete="name" minlength="2" maxlength="100" required></label>
            <label class="widget-field" for="contact-email"><span>${c.email}</span><input id="contact-email" name="email" type="email" inputmode="email" autocomplete="email" maxlength="254" required></label>
            <label class="widget-field" for="contact-company"><span>${c.company}</span><input id="contact-company" name="company" autocomplete="organization" maxlength="120"></label>
            ${select('contact', 'topic', c.topic, topics, 'product', 'required')}
            <label class="widget-field widget-field-wide" for="contact-message">
              <span>${c.message}</span>
              <textarea rows="5" id="contact-message" name="message" minlength="10" maxlength="3000" aria-describedby="contact-message-hint" required></textarea>
              <span class="widget-hint" id="contact-message-hint">${c.messageHint}</span>
            </label>
            <div class="widget-field-wide widget-privacy">
              <label for="contact-privacy"><input id="contact-privacy" name="privacy" type="checkbox" required> ${c.privacy}</label>
              <a href="${escapeHTML(privacyUrl)}">${c.privacyLink}</a>
            </div>
            <div hidden><label for="contact-website">Website</label><input id="contact-website" type="text" name="website" tabindex="-1" autocomplete="off"></div>
          </div>
          <button type="submit" class="widget-submit">${c.send}</button>
        </fieldset>
      </form>
      <p class="widget-status" id="contact-status" role="status" aria-atomic="true">${c.initial}</p>
    </div>
  </section>`;
}

export function renderWidget(id, lang, { privacyUrl = lang === 'en' ? '/en/privacy/' : '/datenschutz/', contactAvailable = true } = {}) {
  if (id === 'training') return trainingWidget(lang);
  if (id === 'hardware') return hardwareWidget(lang);
  if (id === 'contact') return contactWidget(lang, privacyUrl, contactAvailable);
  return '';
}
