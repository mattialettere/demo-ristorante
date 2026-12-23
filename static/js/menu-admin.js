// Disponibilità e scorte dal menu della dashboard.
(function () {
  "use strict";
  function send(row, body) {
    fetch("/api/admin/piatti/" + row.dataset.id + "/disponibile", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    }).then(function (r) { if (!r.ok) throw new Error(); window.DEMO.reload(); })
      .catch(function () { alert("Non salvato: riprova."); });
  }
  document.querySelectorAll(".menu-table tr[data-id]").forEach(function (row) {
    var avail = row.querySelector(".avail"), stock = row.querySelector(".stock");
    avail.addEventListener("change", function () { send(row, { available: avail.checked }); });
    stock.addEventListener("change", function () {
      send(row, stock.value === "" ? { available: avail.checked, stock: null } : { stock: +stock.value });
    });
  });
})();
