(() => {
  const layoutSummary = () => window.CellPlanner?.summary() || '';
  const emailLink = document.querySelector('[data-inquiry-email]');
  if (emailLink) {
    const recipient = emailLink.href;
    const updateEmail = () => {
      const summary = layoutSummary();
      emailLink.href = summary
        ? recipient + '?subject=' + encodeURIComponent(emailLink.dataset.subject) + '&body=' + encodeURIComponent(summary.replace(/\r?\n/g, '\r\n'))
        : recipient;
    };
    document.addEventListener('cellplannerchange', updateEmail);
    updateEmail();
  }
  const request = document.querySelector('#project-request');
  if (request) {
    const status = document.querySelector('#request-status');
    const button = request.querySelector('button[type="submit"]');
    const messages = request.dataset;
    const attachments = request.elements.attachments;
    let reference;
    let markedField;
    let describedBy;
    const fieldError = document.createElement('small');
    fieldError.id = 'request-field-error';
    fieldError.className = 'request-field-error';

    function clearFieldError() {
      if (!markedField) return;
      markedField.removeAttribute('aria-invalid');
      if (describedBy) markedField.setAttribute('aria-describedby', describedBy);
      else markedField.removeAttribute('aria-describedby');
      fieldError.remove();
      markedField = undefined;
    }

    function guardDraft(event) {
      event.preventDefault();
      event.returnValue = true;
    }

    const fieldIsValid = () => {
      const files = Array.from(attachments.files);
      const maximum = 5 * 1024 * 1024;
      const valid = files.length <= 3 && files.every(file => /\.(pdf|jpe?g|png|webp)$/i.test(file.name) && file.size > 0 && file.size <= maximum)
        && files.reduce((total, file) => total + file.size, 0) <= maximum * 2;
      attachments.setCustomValidity(valid ? '' : messages.files);
      return valid;
    };

    function draftChanged() {
      reference = undefined;
      window.addEventListener('beforeunload', guardDraft);
    }

    document.addEventListener('cellplannerchange', draftChanged);
    request.addEventListener('input', ({ target }) => {
      draftChanged();
      if (target === markedField) clearFieldError();
      if (target === attachments) fieldIsValid();
    });
    fetch(request.action, { cache: 'no-store', signal: AbortSignal.timeout(6000) })
      .then(async response => {
        if (!response.ok || !(await response.json()).available || !crypto.randomUUID) throw new Error();
        status.textContent = messages.ready;
        button.disabled = false;
      })
      .catch(() => { status.textContent = messages.unavailable; });

    request.addEventListener('submit', async event => {
      event.preventDefault();
      if (button.disabled) return;
      if (!fieldIsValid()) {
        attachments.reportValidity();
        return;
      }
      const payload = new FormData(request);
      const summary = layoutSummary();
      if (summary) payload.set('cellLayout', summary);
      if (!attachments.files.length) payload.delete('attachments');
      reference ??= crypto.randomUUID();
      payload.set('requestId', reference);
      const controls = [...request.querySelectorAll('fieldset')];
      const planner = document.querySelector('#cell-planner');
      planner.inert = true;
      clearFieldError();
      button.disabled = true;
      controls.forEach(group => { group.disabled = true; });
      status.textContent = messages.pending;
      let invalidField;
      try {
        const response = await fetch(request.action, {
          method: 'POST', body: payload, signal: AbortSignal.timeout(45000)
        });
        const result = await response.json();
        if (response.status === 201 && result.reference === reference) {
          status.textContent = (result.preview ? messages.synthetic : messages.success) + ' ' + result.reference;
          request.reset();
          reference = undefined;
          window.removeEventListener('beforeunload', guardDraft);
        } else if (result.error === 'invalid_field') {
          invalidField = request.elements.namedItem(result.field);
          status.textContent = messages.invalid;
        } else if (result.error === 'reference_conflict') {
          reference = undefined;
          status.textContent = messages.conflict;
        } else if (['attachment_type', 'attachment_size', 'attachment_count', 'attachment_rejected', 'request_too_large'].includes(result.error)) {
          status.textContent = messages.files;
          invalidField = attachments;
        } else {
          status.textContent = messages.failed;
        }
      } catch {
        status.textContent = messages.failed;
      } finally {
        planner.inert = false;
        controls.forEach(group => { group.disabled = false; });
        button.disabled = false;
        const errorContainer = invalidField?.closest('.field');
        if (errorContainer) {
          markedField = invalidField;
          describedBy = invalidField.getAttribute('aria-describedby');
          fieldError.textContent = status.textContent;
          errorContainer.append(fieldError);
          invalidField.setAttribute('aria-describedby', [describedBy, fieldError.id].filter(Boolean).join(' '));
          invalidField.setAttribute('aria-invalid', 'true');
          invalidField.focus();
        }
      }
    });
  }

  const economy = document.querySelector('#economy-form');
  const output = economy.querySelector('output');
  const locale = document.documentElement.lang === 'de' ? 'de-DE' : 'en-GB';
  const euro = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const decimal = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  economy.addEventListener('input', () => { output.textContent = ''; });
  economy.addEventListener('submit', event => {
    event.preventDefault();
    const values = Array.from(new FormData(economy).values(), Number);
    const [investment, days, shifts, labourHours, labourCost, machineHours, machineMargin, runningCost] = values;
    const annual = days * shifts * (labourHours * labourCost + machineHours * machineMargin) - runningCost;
    const payoff = annual > 0
      ? economy.dataset.payback + ': ' + decimal.format(investment / annual) + ' ' + economy.dataset.years
      : economy.dataset.unprofitable;
    output.textContent = economy.dataset.annual + ': ' + euro.format(annual) + '. ' + payoff;
  });
  economy.querySelectorAll('input, button').forEach(control => { control.disabled = false; });
})();
