// Ordine inserito dal personale per un tavolo.
(function () {
  "use strict";
  var data = JSON.parse(document.getElementById("staff-data").textContent);
  var cart = {}, items = {};
  var box = document.getElementById("staff-menu"), cartBox = document.getElementById("staff-cart");
  var search = document.getElementById("staff-search");
  data.menu.forEach(function (c) { c.items.forEach(function (i) { items[i.id] = i; }); });
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function renderMenu() {
    var q = search.value.trim().toLowerCase();
    box.innerHTML = "";
    data.menu.forEach(function (c) {
      var list = c.items.filter(function (i) { return !q || i.name.toLowerCase().indexOf(q) >= 0; });
      if (!list.length) return;
      box.appendChild(el("h3", "", c.name));
      var grid = el("div", "pick-grid");
      list.forEach(function (i) {
        var b = el("button", "pick" + (i.available ? "" : " off")); b.type = "button"; b.disabled = !i.available;
        b.appendChild(el("span", "", i.name)); b.appendChild(el("small", "", i.available ? i.price : "Esaurito"));
        b.addEventListener("click", function () { add(i.id, 1); });
        grid.appendChild(b);
      });
      box.appendChild(grid);
    });
  }
  function add(id, d) {
    var l = cart[id] || { qty: 0, note: "" };
    l.qty = Math.max(0, l.qty + d);
    if (l.qty) cart[id] = l; else delete cart[id];
    renderCart();
  }
  function renderCart() {
    var ul = cartBox.querySelector("ul"); ul.innerHTML = "";
    Object.keys(cart).forEach(function (id) {
      var li = el("li", "cart-row");
      li.appendChild(el("span", "", cart[id].qty + "× " + items[id].name));
      var note = el("input"); note.placeholder = "nota"; note.value = cart[id].note; note.maxLength = 140;
      note.addEventListener("input", function () { cart[id].note = note.value; });
      var minus = el("button", "btn btn-small btn-ghost", "−"); minus.type = "button";
      minus.addEventListener("click", function () { add(id, -1); });
      var plus = el("button", "btn btn-small btn-ghost", "+"); plus.type = "button";
      plus.addEventListener("click", function () { add(id, 1); });
      li.append(note, minus, plus);
      ul.appendChild(li);
    });
    cartBox.hidden = !ul.children.length;
  }
  search.addEventListener("input", renderMenu);
  document.getElementById("staff-send").addEventListener("click", function () {
    var btn = this; btn.disabled = true;
    var lines = Object.keys(cart).map(function (id) { return { item_id: +id, qty: cart[id].qty, note: cart[id].note }; });
    fetch("/api/admin/tavoli/" + data.table_id + "/ordine", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lines: lines, note: document.getElementById("staff-note").value })
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.detail || "Errore"); }); })
      .then(function () { window.DEMO.reload(); })
      .catch(function (e) { alert(e.message); btn.disabled = false; });
  });
  renderMenu();
})();
