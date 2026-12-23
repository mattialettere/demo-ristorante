// Conto diviso per piatti: totale della persona aggiornato mentre si scelgono i piatti.
(function () {
  "use strict";
  var form = document.querySelector(".split-form");
  if (!form) return;
  var btn = form.querySelector(".split-pay"), cur = form.dataset.currency;
  function money(c) {
    var t = (c / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return cur === "EUR" ? t + " €" : cur + " " + t;
  }
  function update() {
    var total = 0, any = false;
    form.querySelectorAll(".qty-pick").forEach(function (q) {
      var input = q.querySelector("input"), n = Math.max(0, Math.min(+input.max, +input.value || 0));
      if (String(n) !== input.value) input.value = n;
      total += n * +q.dataset.price;
      if (n && input.name !== "covers") any = true;
      q.closest("tr").classList.toggle("picked", n > 0);
    });
    btn.disabled = !any && !total;
    btn.textContent = total ? "Incassa " + money(total) + " da questa persona" : "Seleziona i piatti";
  }
  form.querySelectorAll(".qty-pick").forEach(function (q) {
    var input = q.querySelector("input");
    q.querySelectorAll("[data-d]").forEach(function (b) {
      b.addEventListener("click", function () { input.value = (+input.value || 0) + +b.dataset.d; update(); });
    });
    input.addEventListener("input", update);
  });
  form.addEventListener("submit", function (e) {
    if (!confirm(btn.textContent + "?")) e.preventDefault();
  });
  update();
})();
