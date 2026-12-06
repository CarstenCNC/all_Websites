(() => {
  const form = document.getElementById("machine-rate-form");
  if (!form) return;

  const costs = document.getElementById("machine-rate-cost");
  const hours = document.getElementById("machine-rate-hours");
  const result = document.getElementById("machine-rate-result");
  const currency = new Intl.NumberFormat(document.documentElement.lang, {
    style: "currency",
    currency: "EUR"
  });

  form.addEventListener("input", () => {
    result.value = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const hourlyRate = costs.valueAsNumber / hours.valueAsNumber;
    result.value = Number.isFinite(hourlyRate)
      ? `${result.dataset.resultLabel} ${currency.format(hourlyRate)} / h`
      : result.dataset.errorLabel;
  });

  form.closest(".machine-rate").hidden = false;
})();
