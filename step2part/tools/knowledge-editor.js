"use strict";

const byId = id => document.getElementById(id);
const form = byId("article-form");
const selector = byId("knowledge-record");
const status = byId("editor-status");
const languages = ["de", "en"];
const labels = ["Überschrift", "Kurzantwort", "Technische Einordnung", "Hinweise für die Anfrage"];
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const relatedPattern = /^(?:[a-z0-9-]+\.html|(?:[a-z0-9-]+\/)+)$/;
const addValue = "new";
let articles = [];

for (const language of languages) {
  const fieldset = byId(language + "-fields");
  labels.forEach((text, index) => {
    const field = document.createElement("div");
    field.className = "field";
    const label = document.createElement("label");
    const input = document.createElement(index === 0 ? "input" : "textarea");
    input.id = input.name = language + "-" + index;
    input.required = true;
    label.htmlFor = input.id;
    label.textContent = text;
    field.append(label, input);
    fieldset.append(field);
  });
}

function showArticle(index) {
  const article = articles[index];
  selector.value = index;
  form.elements.slug.value = article?.slug || "";
  form.elements.slug.readOnly = Boolean(article);
  form.elements.related.value = article?.related || "";
  for (const language of languages) {
    labels.forEach((_, field) => {
      form.elements[language + "-" + field].value = article?.[language][field] || "";
    });
  }
}

function showOptions(index) {
  selector.replaceChildren(...articles.map((article, itemIndex) => new Option(article.de[0], itemIndex)));
  selector.add(new Option("Neuer Artikel", addValue));
  showArticle(index);
}

byId("knowledge-file").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const input = JSON.parse(await file.text());
    if (!Array.isArray(input) || !input.every(article => article &&
      typeof article.slug === "string" && slugPattern.test(article.slug) &&
      typeof article.related === "string" && relatedPattern.test(article.related) &&
      languages.every(language => Array.isArray(article[language]) && article[language].length === labels.length &&
        article[language].every(value => typeof value === "string" && value.trim()))
    ) || new Set(input.map(article => article.slug)).size !== input.length) {
      throw new Error("Ungültige Fachartikeldatei");
    }
    articles = input;
    showOptions(articles.length ? 0 : addValue);
    byId("editor").hidden = false;
    status.textContent = `${articles.length} Artikel geladen.`;
  } catch {
    byId("editor").hidden = true;
    status.textContent = "Die Datei konnte nicht als Fachartikelbestand gelesen werden.";
  }
});

selector.addEventListener("change", () => showArticle(selector.value));
byId("knowledge-add").addEventListener("click", () => {
  showArticle(addValue);
  form.elements.slug.focus();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const existing = articles[selector.value];
  const slug = form.elements.slug.value;
  const related = form.elements.related.value.trim();
  if (!slugPattern.test(slug) || !relatedPattern.test(related) || articles.some(article => article !== existing && article.slug === slug)) {
    status.textContent = "Wählen Sie einen eindeutigen URL-Pfad und eine interne Leistungsseite.";
    return;
  }
  const updated = { ...existing, slug, related };
  for (const language of languages) {
    updated[language] = labels.map((_, field) => form.elements[language + "-" + field].value.trim());
  }
  if (languages.some(language => updated[language].some(value => !value))) {
    status.textContent = "Füllen Sie alle Textfelder aus.";
    return;
  }
  if (JSON.stringify(existing) === JSON.stringify(updated)) {
    status.textContent = "Der Artikel ist unverändert.";
    return;
  }
  // An edited article needs a new editorial review before publication.
  delete updated.reviewed;
  delete updated.reviewedOn;
  const index = existing ? Number(selector.value) : articles.length;
  articles[index] = updated;
  showOptions(index);
  status.textContent = "Der Artikel ist als Entwurf übernommen. Exportieren Sie die Fachartikeldatei.";
});

byId("knowledge-export").addEventListener("click", () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(articles, null, 2) + "\n"], { type: "application/json" }));
  const link = document.createElement("a");
  link.download = "knowledge.json";
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
