/* Carries a transparent machine reference from the machine park into the
   existing mailto form without making JavaScript mandatory. */
(function () {
  "use strict";

  var form = document.getElementById("anfrageformular");
  var machine = document.getElementById("machine-reference");
  if (!form || !machine || !("URLSearchParams" in window)) return;
  var en = document.documentElement.lang === "en";

  // A mailto POST is interpreted differently by mail clients. Build a standard
  // encoded subject/body URI and keep the native form as the no-script fallback.
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var fields = [
      ["name", en ? "Name" : "Name"], ["email", "E-Mail"],
      ["company", en ? "Company" : "Firma"], ["phone", en ? "Phone" : "Telefon"],
      ["topic", en ? "Topic" : "Thema"], ["machine-reference", en ? "Machine" : "Maschine"],
      ["message", en ? "Message" : "Nachricht"]
    ];
    var body = fields.map(function (field) {
      var input = document.getElementById(field[0]);
      var value = input.tagName === "SELECT" ? input.options[input.selectedIndex].text : input.value;
      return field[1] + ": " + value.trim();
    }).join("\r\n\r\n");
    var topicInput = document.getElementById("topic");
    var subject = (en ? "Project request: " : "Projektanfrage: ") + topicInput.options[topicInput.selectedIndex].text;
    var href = form.action.split("?")[0] + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    var status = document.getElementById("mail-status");
    if (!status) {
      status = document.createElement("p");
      status.id = "mail-status";
      status.className = "small";
      status.setAttribute("role", "status");
      form.appendChild(status);
    }
    status.textContent = en ? "Your request has not been sent. Send the prepared draft in your email app. " : "Ihre Anfrage wurde noch nicht gesendet. Senden Sie den vorbereiteten Entwurf in Ihrem E-Mail-Programm. ";
    var retry = document.createElement("a");
    retry.href = href;
    retry.textContent = en ? "Open draft again" : "Entwurf erneut öffnen";
    status.appendChild(retry);
    retry.click();
  });

  var params = new URLSearchParams(location.search);
  var machineId = params.get("maschine");
  var topic = params.get("thema");

  if (machineId && Array.prototype.some.call(machine.options, function (option) { return option.value === machineId; })) {
    machine.value = machineId;
  }

  if (topic) {
    var topicSelect = document.getElementById("topic");
    if (Array.prototype.some.call(topicSelect.options, function (option) { return option.value === topic; })) {
      topicSelect.value = topic;
    }
  }

  var quote = document.getElementById("quote-form");
  if (!quote || quote.dataset.enabled !== "true" || !window.fetch || !window.crypto?.randomUUID) return;

  var section = document.getElementById("online-inquiry");
  var partList = document.getElementById("quote-parts");
  var template = document.getElementById("quote-part-template");
  var addPartButton = document.getElementById("quote-add-part");
  var quoteStatus = document.getElementById("quote-status");
  var maxParts = Number(quote.dataset.maxParts);
  var maxFileBytes = Number(quote.dataset.maxFileBytes);
  var maxCombinedFileBytes = Number(quote.dataset.maxCombinedFileBytes);
  var requestId = crypto.randomUUID();

  function local(de, english) {
    return en ? english : de;
  }

  function updatePartLabels() {
    var parts = Array.from(partList.children);
    parts.forEach(function (part, index) {
      var label = local("Bauteil ", "Part ") + (index + 1);
      part.querySelector("legend").textContent = label;
      var remove = part.querySelector("[data-remove-part]");
      remove.hidden = parts.length === 1;
      remove.setAttribute("aria-label", local("Entfernen: ", "Remove: ") + label);
    });
    addPartButton.disabled = parts.length >= maxParts;
  }

  function addPart(focus) {
    if (partList.children.length >= maxParts) return;
    var part = template.content.firstElementChild.cloneNode(true);
    partList.appendChild(part);
    updatePartLabels();
    if (focus) part.querySelector('[name="partName"]').focus();
  }

  function showQuoteStatus(message, focus) {
    quoteStatus.textContent = message;
    if (focus) quoteStatus.focus();
  }

  function prepareRequest() {
    var fields = new FormData(quote);
    var entries = new FormData();
    var fileBytes = 0;
    var parts = Array.from(partList.children).map(function (part, index) {
      var values = {};
      part.querySelectorAll("input, select").forEach(function (input) {
        if (input.type !== "file") {
          values[input.name] = input.value.trim();
          return;
        }
        var file = input.files[0];
        if (!file) return;
        if (file.size > maxFileBytes) {
          throw new Error(local("Eine Datei überschreitet 8 MiB.", "A file exceeds 8 MiB."));
        }
        fileBytes += file.size;
        entries.append(input.name + "-" + index, file);
      });
      return values;
    });
    if (fileBytes > maxCombinedFileBytes) {
      throw new Error(local("Die Dateien überschreiten zusammen 10 MiB.", "The files exceed 10 MiB in total."));
    }
    entries.append("request", JSON.stringify({
      requestId: requestId,
      language: en ? "en" : "de",
      machine: machine.value,
      name: fields.get("name"),
      company: fields.get("company"),
      email: fields.get("email"),
      phone: fields.get("phone"),
      description: fields.get("description"),
      deliveryDate: fields.get("deliveryDate"),
      parts: parts
    }));
    return entries;
  }

  function enableOnlineInquiry() {
    addPart(false);
    addPartButton.addEventListener("click", function () {
      requestId = crypto.randomUUID();
      addPart(true);
    });
    partList.addEventListener("click", function (event) {
      var remove = event.target.closest("[data-remove-part]");
      if (!remove || partList.children.length <= 1) return;
      var part = remove.closest("fieldset");
      var next = part.nextElementSibling || part.previousElementSibling;
      part.remove();
      requestId = crypto.randomUUID();
      updatePartLabels();
      next.querySelector('[name="partName"]').focus();
    });
    quote.addEventListener("input", function () { requestId = crypto.randomUUID(); });
    machine.addEventListener("change", function () { requestId = crypto.randomUUID(); });
    quote.addEventListener("submit", async function (event) {
      event.preventDefault();
      var submit = quote.querySelector('button[type="submit"]');
      if (submit.disabled) return;
      var body;
      try {
        body = prepareRequest();
      } catch (error) {
        showQuoteStatus(error.message, true);
        return;
      }

      // Keep the sent snapshot stable while the server validates and scans it.
      var controls = Array.from(quote.elements).filter(function (control) {
        return control.tagName !== "FIELDSET" && !control.disabled;
      });
      controls.forEach(function (control) { control.disabled = true; });
      showQuoteStatus(local("Ihre Anfrage wird verarbeitet …", "Processing your request …"));
      quote.setAttribute("aria-busy", "true");
      try {
        var response = await fetch(quote.action, { method: "POST", body: body, redirect: "error", credentials: "omit" });
        var result = response.status === 201 ? await response.json() : null;
        if (result && /^[a-f0-9-]{36}$/.test(result.reference || "")) {
          quote.reset();
          partList.replaceChildren();
          addPart(false);
          requestId = crypto.randomUUID();
          showQuoteStatus(local("Ihre Anfrage ist eingegangen. Referenz: ", "Your request has been received. Reference: ") + result.reference, true);
        } else if (response.status === 400 || response.status === 413 || response.status === 415 || response.status === 422) {
          showQuoteStatus(local("Bitte prüfen Sie die Angaben und verwenden Sie passende STEP- oder PDF-Dateien innerhalb der Größenlimits.", "Check your details and use valid STEP or PDF files within the size limits."), true);
        } else {
          showQuoteStatus(local("Der Eingang konnte nicht bestätigt werden. Versuchen Sie es erneut oder kontaktieren Sie uns per E-Mail.", "Receipt could not be confirmed. Retry or contact us by email."), true);
        }
      } catch {
        showQuoteStatus(local("Der Eingang konnte nicht bestätigt werden. Versuchen Sie es erneut oder kontaktieren Sie uns per E-Mail.", "Receipt could not be confirmed. Retry or contact us by email."), true);
      } finally {
        controls.forEach(function (control) { control.disabled = false; });
        updatePartLabels();
        quote.removeAttribute("aria-busy");
      }
    });
    section.hidden = false;
    const jump = document.getElementById("online-inquiry-link");
    const target = new URL(window.location.href);
    target.hash = "online-inquiry";
    jump.querySelector("a").href = target.href;
    jump.hidden = false;
  }

  fetch(quote.action, { cache: "no-store", credentials: "omit", redirect: "error" })
    .then(function (response) { return response.ok ? response.json() : null; })
    .then(function (result) { if (result?.available === true) enableOnlineInquiry(); })
    .catch(function () { /* Keep the email form available if intake is offline. */ });
})();
