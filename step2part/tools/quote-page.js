const site = require("../site.config.json");
const limits = require("../services/inquiry/limits");

function renderOnline(t) {
  const enabled = site.inquiryEnabled === true && site.privacyApproved === true && site.hostingApproved === true;
  return `<section class="section alt" id="online-inquiry" hidden>
    <div class="container">
      <h2>${t("Bauteildaten online einreichen", "Submit part data online")}</h2>
      <p>${t("Erfassen Sie bis zu", "Enter up to")} ${limits.parts} ${t("Bauteile. STEP-Modelle und PDF-Zeichnungen sind je Bauteil möglich. Das Fertigungsteam prüft Ihre Anfrage.", "parts. You can provide a STEP model and a PDF drawing for each part. The manufacturing team reviews your request.")}</p>
      <form class="form-card" id="quote-form" action="/api/anfragen" method="post" enctype="multipart/form-data" data-enabled="${enabled}" data-max-parts="${limits.parts}" data-max-file-bytes="${limits.fileBytes}" data-max-combined-file-bytes="${limits.combinedFileBytes}">
        <div class="form-row">
          <div class="field"><label for="quote-name">${t("Name", "Name")} *</label><input id="quote-name" name="name" autocomplete="name" required maxlength="120"></div>
          <div class="field"><label for="quote-company">${t("Unternehmen", "Company")} *</label><input id="quote-company" name="company" autocomplete="organization" required maxlength="160"></div>
        </div>
        <div class="form-row">
          <div class="field"><label for="quote-email">E-Mail *</label><input id="quote-email" name="email" type="email" autocomplete="email" required maxlength="254"></div>
          <div class="field"><label for="quote-phone">${t("Telefon", "Phone")}</label><input id="quote-phone" name="phone" type="tel" autocomplete="tel" maxlength="60"></div>
        </div>
        <div class="field"><label for="quote-description">${t("Projektbeschreibung", "Project description")} *</label><textarea id="quote-description" name="description" required maxlength="3000"></textarea></div>
        <div class="field"><label for="quote-date">${t("Gewünschter Liefertermin", "Requested delivery date")}</label><input id="quote-date" name="deliveryDate" type="date"></div>
        <p id="quote-file-note" class="field-hint">${t("Maximal 8 MiB je Datei und 10 MiB für alle Dateien zusammen.", "Up to 8 MiB per file and 10 MiB for all files combined.")}</p>
        <div id="quote-parts"></div>
        <template id="quote-part-template">
          <fieldset class="field">
            <legend></legend>
            <div class="form-row">
              <label class="field">${t("Bauteilbezeichnung", "Part name")} *<input name="partName" required maxlength="120"></label>
              <label class="field">${t("Menge", "Quantity")} *<input name="quantity" type="number" step="1" min="1" max="9999999" required></label>
              <label class="field">${t("Werkstoff", "Material")}
                <select name="material">
                  <option value="">${t("Bitte abstimmen", "To be discussed")}</option>
                  <option value="aluminium">${t("Aluminium", "Aluminium")}</option>
                  <option value="steel">${t("Stahl", "Steel")}</option>
                  <option value="stainless-steel">${t("Edelstahl", "Stainless steel")}</option>
                </select>
              </label>
              <label class="field">${t("Oberfläche", "Surface treatment")}
                <select name="surface">
                  <option value="">${t("Bitte abstimmen", "To be discussed")}</option>
                  <option value="as-machined">${t("Unbehandelt", "As machined")}</option>
                  <option value="anodizing">${t("Eloxieren", "Anodizing")}</option>
                </select>
              </label>
            </div>
            <label class="field">${t("Toleranzanforderungen und Werkstoffsorte", "Tolerance requirements and material grade")}<input name="tolerances" maxlength="500"></label>
            <div class="form-row">
              <label class="field">${t("STEP-Modell", "STEP model")}<input name="model" type="file" accept=".stp,.step" aria-describedby="quote-file-note"></label>
              <label class="field">${t("PDF-Zeichnung", "PDF drawing")}<input name="drawing" type="file" accept=".pdf" aria-describedby="quote-file-note"></label>
            </div>
            <button type="button" class="btn btn-ghost" data-remove-part>${t("Bauteil entfernen", "Remove part")}</button>
          </fieldset>
        </template>
        <div class="actions"><button type="button" class="btn btn-ghost" id="quote-add-part">${t("Weiteres Bauteil hinzufügen", "Add another part")}</button></div>
        <p><a href="datenschutz.html">${t("Datenschutzhinweise zur Anfrage", "Privacy information for your request")}</a></p>
        <div class="actions"><button class="btn" type="submit">${t("Bauteilanfrage senden", "Submit part request")}</button></div>
        <p id="quote-status" role="status" tabindex="-1"></p>
      </form>
    </div>
  </section>`;
}

function renderContact(lang) {
  const en = lang === "en";
  const t = (de, english) => en ? english : de;
  const email = site.contactEmail;
  return `<section class="section">
    <div class="container">
      <div class="grid-2 wide">
        <form class="form-card reveal" action="mailto:${email}" method="post" enctype="text/plain">
          <h2>${t("Anfrage per E-Mail", "Request by email")}</h2>
          <div class="form-row">
            <div class="field"><label for="name">Name <span class="req">*</span></label><input id="name" name="name" autocomplete="name" required maxlength="120"></div>
            <div class="field"><label for="email">E-Mail <span class="req">*</span></label><input id="email" name="email" type="email" autocomplete="email" required maxlength="254"></div>
          </div>
          <div class="form-row">
            <div class="field"><label for="company">${t("Firma", "Company")}</label><input id="company" name="company" autocomplete="organization" maxlength="160"></div>
            <div class="field"><label for="phone">${t("Telefon", "Phone")}</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="60"></div>
          </div>
          <div class="field"><label for="topic">${t("Thema", "Topic")}</label><select id="topic" name="topic"><option value="cnc">${t("CNC-Bauteil / Angebot", "CNC part / quote")}</option><option value="automation">${t("Automatisierungsprojekt", "Automation project")}</option><option value="aerospace">${t("Luftfahrt / Inspektion", "Aerospace / inspection")}</option><option value="software">${t("Software / Digitalisierung", "Software / digital process")}</option></select></div>
          <div class="field"><label for="message">${t("Nachricht", "Message")} <span class="req">*</span></label><textarea id="message" name="message" required placeholder="${t("Bauteil, Werkstoff, Stückzahl, Zieltermin und Qualitätsanforderungen", "Part, material, quantity, target date and quality requirements")}"></textarea></div>
          <label class="checkbox"><input type="checkbox" required> <span>${t("Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden.", "I agree that my data may be used to process this request.")}</span></label>
          <p class="field-hint"><a href="datenschutz.html">${t("Datenschutzhinweise", "Privacy information")}</a></p>
          <div class="actions"><button class="btn" type="submit">${t("Anfrage per E-Mail öffnen", "Open email request")} <span class="arw">→</span></button></div>
          <p class="small">${t("Ihr E-Mail-Programm öffnet einen Entwurf. Vereinbaren Sie für vertrauliche Bauteildaten vorab einen geeigneten Übertragungsweg.", "Your email app opens a draft. Arrange a suitable transfer method before sharing confidential part data.")}</p>
        </form>
        <div class="reveal d1">
          <div class="card">
            <h2>${t("Direkter Kontakt", "Direct contact")}</h2>
            <p id="online-inquiry-link" hidden><a class="link" href="#online-inquiry">${t("Bauteildaten online einreichen", "Submit part data online")}</a></p>
            <div class="info-item"><span class="ic">@</span><div><b>E-Mail</b><a href="mailto:${email}">${email}</a></div></div>
            ${site.contactPhone ? `<div class="info-item"><span class="ic" aria-hidden="true">☎</span><div><b>${t("Telefon", "Phone")}</b><a href="tel:${site.contactPhone.replace(/[^+0-9]/g, "")}">${site.contactPhone}</a></div></div>` : ""}
            <div class="info-item"><span class="ic" aria-hidden="true">⌖</span><div><b>${t("Anschrift", "Address")}</b><span>${site.street}, ${site.postalCode} ${site.city}</span></div></div>
            <div class="info-item"><span class="ic" aria-hidden="true">STEP</span><div><b>${t("Angaben für ein Angebot", "What to include in a quote request")}</b><span>${t("STEP-Modell, PDF-Zeichnung, Stückzahl, Werkstoff und Zieltermin.", "STEP model, PDF drawing, quantity, material and target date.")}</span></div></div>
            <div class="info-item"><span class="ic" aria-hidden="true">QS</span><div><b>${t("Qualitätshinweise", "Quality notes")}</b><span>${t("Kritische Toleranzen, Oberflächen und gewünschte Prüfberichte angeben.", "Mark critical tolerances, surfaces and required reports.")}</span></div></div>
            <hr class="hr">
            <p class="small">${t("Wenn Sie Webmail nutzen, kopieren Sie die E-Mail-Adresse und ergänzen Sie Ihre Bauteildaten im Entwurf.", "If you use webmail, copy the email address and add your part details to the draft.")}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  ${renderOnline(t)}`;
}

module.exports = { renderContact };
