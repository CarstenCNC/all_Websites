/* Progressive enhancement for the machine park. All 15 entries remain in the
   static HTML and visible when JavaScript is unavailable. */
(function () {
  "use strict";

  var inventory = document.querySelector("[data-machine-inventory]");
  if (!inventory) return;
  document.documentElement.classList.add("machine-filter-ready");

  var buttons = Array.prototype.slice.call(inventory.querySelectorAll("[data-filter]"));
  var cards = Array.prototype.slice.call(inventory.querySelectorAll("[data-machine-card]"));
  var groups = Array.prototype.slice.call(inventory.querySelectorAll("[data-machine-group]"));
  var count = inventory.querySelector("[data-visible-count]");
  var process = inventory.querySelector("[data-process-filter]");
  var axes = inventory.querySelector("[data-axis-filter]");
  var dimensions = Array.prototype.slice.call(inventory.querySelectorAll("[data-size-filter]"));
  var reset = inventory.querySelector("[data-filter-reset]");
  var empty = inventory.querySelector("[data-filter-empty]");
  var category = "all";

  function applyFilters() {
    var visible = 0;
    var visibleCategories = new Set();
    var requiredSize = dimensions.filter(function (field) {
      return field.validity.valid && field.valueAsNumber > 0;
    });
    cards.forEach(function (card) {
      var cardCategory = card.getAttribute("data-category");
      var matchesCategory = category === "all" || cardCategory === category;
      var matchesProcess = !process || !process.value
        || card.getAttribute("data-processes").split(" ").includes(process.value);
      var matchesAxes = !axes || !axes.value || card.getAttribute("data-axes") === axes.value;
      var matchesSize = requiredSize.every(function (field) {
        return Number(card.getAttribute("data-size-" + field.getAttribute("data-size-filter"))) >= field.valueAsNumber;
      });
      var show = matchesCategory && matchesProcess && matchesAxes && matchesSize;
      card.hidden = !show;
      if (show) {
        visible++;
        visibleCategories.add(cardCategory);
      }
    });
    groups.forEach(function (group) {
      group.hidden = !visibleCategories.has(group.getAttribute("data-machine-group"));
    });
    buttons.forEach(function (button) {
      var active = button.getAttribute("data-filter") === category;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (count && count.textContent !== String(visible)) count.textContent = String(visible);
    if (empty) empty.hidden = visible > 0;
  }

  function resetFilters() {
    category = "all";
    [process, axes].concat(dimensions).filter(Boolean).forEach(function (field) {
      field.value = "";
    });
    applyFilters();
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      category = button.getAttribute("data-filter");
      applyFilters();
    });
  });
  [process, axes].filter(Boolean).forEach(function (field) {
    field.addEventListener("change", applyFilters);
  });
  dimensions.forEach(function (field) {
    field.addEventListener("input", applyFilters);
  });
  if (reset) reset.addEventListener("click", resetFilters);

  window.addEventListener("hashchange", function () {
    var target = document.getElementById(location.hash.slice(1));
    if (target && target.hasAttribute("data-machine-card") && target.hidden) {
      resetFilters();
      target.scrollIntoView();
    }
  });
  applyFilters();
})();
