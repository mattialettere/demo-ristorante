// Ordine dal tavolo: menu, carrello, invio, stato degli ordini, chiamate al personale.
(function () {
  "use strict";
  var data = JSON.parse(document.getElementById("order-data").textContent);
  var key = "cart-" + data.table;
  var cart = load();            // { itemId: {qty, note} }
  var unavailable = {};
  var hideAllergens = {}, onlyTags = {};
  var items = {};
  data.menu.forEach(function (c) { c.items.forEach(function (i) { items[i.id] = i; }); });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var list = $(".menu-list"), chips = $(".sticky-chips"), bar = $(".cart-bar");
  var cartDlg = $("#cart"), toast = $("#toast");

  function money(c) {
    var t = (c / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return data.currency === "EUR" ? t + " €" : data.currency + " " + t;
  }
  function load() { try { return JSON.parse(sessionStorage.getItem(key)) || {}; } catch (e) { return {}; } }
  function save() { try { sessionStorage.setItem(key, JSON.stringify(cart)); } catch (e) {} }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function say(msg, bad) {
    toast.textContent = msg; toast.hidden = false; toast.classList.toggle("bad", !!bad);
    clearTimeout(say.t); say.t = setTimeout(function () { toast.hidden = true; }, 4500);
  }
  function api(path, body) {
    return fetch(path, body === undefined ? {} : {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 409 && j.closed) { sessionStorage.removeItem(key); location.hash = "#/tavolo"; }
        if (!r.ok) throw new Error(j.detail || "Qualcosa non ha funzionato. Riprova.");
        return j;
      });
    });
  }

  // ----- Menu -----
  function render() {
    list.innerHTML = ""; chips.innerHTML = "";
    data.menu.forEach(function (c) {
      var visible = c.items.filter(shown);
      if (!visible.length) return;
      var a = el("a", "chip", c.name); a.href = "#c" + c.id; chips.appendChild(a);
      var h = el("h2", "cat", c.name); h.id = "c" + c.id; list.appendChild(h);
      var ul = el("ul", "dishes");
      visible.forEach(function (it) { ul.appendChild(dish(it)); });
      list.appendChild(ul);
    });
    if (!list.children.length) list.appendChild(el("p", "notice", "Nessun piatto con questi filtri."));
    updateBar();
  }
  function shown(it) {
    if (it.allergens.some(function (a) { return hideAllergens[a]; })) return false;
    var need = Object.keys(onlyTags).filter(function (t) { return onlyTags[t]; });
    return need.every(function (t) { return it.tags.indexOf(t) >= 0; });
  }
  function dish(it) {
    var off = !it.available || unavailable[it.id];
    var li = el("li", "dish" + (off ? " off" : "")); li.dataset.id = it.id;
    if (it.image) { var img = el("img"); img.src = "/img/" + it.image; img.alt = ""; img.width = 88; img.height = 88; img.loading = "lazy"; li.appendChild(img); }
    var box = el("div", "dish-body");
    var head = el("p", "dish-head");
    head.appendChild(el("strong", "", it.name + (it.frozen ? " *" : "")));
    head.appendChild(el("span", "price", it.price));
    box.appendChild(head);
    if (it.description) box.appendChild(el("p", "desc", it.description));
    var meta = el("p", "meta");
    it.tags.forEach(function (t) { meta.appendChild(el("span", "tag", data.tags[t])); });
    if (off) meta.appendChild(el("span", "tag tag-off", "Esaurito"));
    if (meta.children.length) box.appendChild(meta);
    if (it.allergens.length) box.appendChild(el("p", "allergens", "Allergeni: " + it.allergens.map(function (a) { return data.allergens[a]; }).join(", ")));
    li.appendChild(box);
    var ctl = el("div", "dish-ctl");
    if (!off) ctl.appendChild(stepper(it));
    li.appendChild(ctl);
    return li;
  }
  function stepper(it) {
    var q = cart[it.id] ? cart[it.id].qty : 0;
    var wrap = el("div", "stepper");
    if (!q) {
      var add = el("button", "add", "+"); add.type = "button"; add.setAttribute("aria-label", "Aggiungi " + it.name);
      add.addEventListener("click", function () { change(it.id, 1); });
      wrap.appendChild(add);
      return wrap;
    }
    var minus = el("button", "", "−"); minus.type = "button"; minus.setAttribute("aria-label", "Togli uno: " + it.name);
    var out = el("output", "", String(q));
    var plus = el("button", "", "+"); plus.type = "button"; plus.setAttribute("aria-label", "Aggiungi uno: " + it.name);
    minus.addEventListener("click", function () { change(it.id, -1); });
    plus.addEventListener("click", function () { change(it.id, 1); });
    wrap.append(minus, out, plus);
    return wrap;
  }
  function change(id, d) {
    var line = cart[id] || { qty: 0, note: "" };
    line.qty = Math.max(0, Math.min(30, line.qty + d));
    if (line.qty) cart[id] = line; else delete cart[id];
    save();
    var li = list.querySelector('.dish[data-id="' + id + '"] .dish-ctl');
    if (li) { li.innerHTML = ""; li.appendChild(stepper(items[id])); }
    updateBar();
    if (cartDlg.open) renderCart();
  }
  function totals() {
    var n = 0, c = 0;
    Object.keys(cart).forEach(function (id) { if (items[id]) { n += cart[id].qty; c += cart[id].qty * items[id].price_cents; } });
    return { n: n, c: c };
  }
  function updateBar() {
    var t = totals();
    bar.hidden = !t.n;
    document.querySelectorAll(".cart-count").forEach(function (e) { e.textContent = t.n; });
    document.querySelectorAll(".cart-total").forEach(function (e) { e.textContent = money(t.c); });
  }

  // ----- Carrello -----
  function renderCart() {
    var ul = $(".cart-lines", cartDlg); ul.innerHTML = "";
    Object.keys(cart).forEach(function (id) {
      var it = items[id]; if (!it) { delete cart[id]; return; }
      var li = el("li", "cart-line");
      var info = el("div");
      info.appendChild(el("strong", "", it.name));
      info.appendChild(el("span", "small", money(it.price_cents * cart[id].qty)));
      var note = el("button", "link-btn", cart[id].note ? "Nota: " + cart[id].note : "+ Aggiungi nota");
      note.type = "button";
      note.addEventListener("click", function () { editNote(id); });
      info.appendChild(note);
      li.appendChild(info);
      li.appendChild(stepper(it));
      ul.appendChild(li);
    });
    if (!ul.children.length) cartDlg.close();
  }
  function editNote(id) {
    var dlg = $("#note-edit"), input = dlg.querySelector("input");
    dlg.querySelector("h2").textContent = items[id].name;
    input.value = cart[id].note || "";
    dlg.onclose = function () { if (cart[id]) { cart[id].note = input.value.trim().slice(0, 140); save(); renderCart(); } };
    dlg.showModal();
  }
  $(".cart-open").addEventListener("click", function () { renderCart(); $(".error", cartDlg).textContent = ""; cartDlg.showModal(); });
  $(".send", cartDlg).addEventListener("click", function () {
    var btn = this, err = $(".error", cartDlg);
    var lines = Object.keys(cart).map(function (id) { return { item_id: +id, qty: cart[id].qty, note: cart[id].note || "" }; });
    btn.disabled = true; err.textContent = "";
    api("/api/tavolo/ordine", { lines: lines, note: cartDlg.querySelector("textarea").value, covers: covers() })
      .then(function () {
        cart = {}; save(); cartDlg.querySelector("textarea").value = "";
        cartDlg.close(); render(); refresh();
        say("Ordine inviato! Lo vedi qui sotto mentre lo prepariamo.");
        $("#my-orders").scrollIntoView({ behavior: "smooth" });
      })
      .catch(function (e) { err.textContent = e.message; refresh(); })
      .finally(function () { btn.disabled = false; });
  });

  // ----- Filtri -----
  Object.keys(data.allergens).forEach(function (a) {
    var l = el("label", "check"); var c = el("input"); c.type = "checkbox";
    c.addEventListener("change", function () { hideAllergens[a] = c.checked; render(); });
    l.append(c, document.createTextNode(" " + data.allergens[a])); $(".filter-allergens").appendChild(l);
  });
  ["vegetariano", "vegano", "senza_glutine"].forEach(function (t) {
    var l = el("label", "check"); var c = el("input"); c.type = "checkbox";
    c.addEventListener("change", function () { onlyTags[t] = c.checked; render(); });
    l.append(c, document.createTextNode(" " + data.tags[t])); $(".filter-tags").appendChild(l);
  });

  // ----- Coperti -----
  function covers() { return +(sessionStorage.getItem(key + "-cv") || 0); }
  if (window.ASK_COVERS && !covers()) {
    var dlg = $("#covers"), out = dlg.querySelector("output"), n = 2;
    dlg.querySelectorAll("[data-d]").forEach(function (b) {
      b.addEventListener("click", function () { n = Math.max(1, Math.min(30, n + +b.dataset.d)); out.textContent = n; });
    });
    dlg.addEventListener("close", function () {
      sessionStorage.setItem(key + "-cv", String(n));
      api("/api/tavolo/coperti", { covers: n }).catch(function () {});
    });
    dlg.showModal();
  }

  // ----- Chiamate -----
  document.querySelectorAll("[data-call]").forEach(function (b) {
    b.addEventListener("click", function () {
      var kind = b.dataset.call;
      var ask = kind === "conto" ? "Chiedere il conto al personale?" : "Chiamare un cameriere al tavolo?";
      if (!window.confirm(ask)) return;
      api("/api/tavolo/chiama", { kind: kind })
        .then(function () { say(kind === "conto" ? "Richiesta inviata: arriviamo con il conto." : "Un cameriere arriva a breve."); })
        .catch(function (e) { say(e.message, true); });
    });
  });

  // ----- Stato degli ordini -----
  var STEPS = ["nuovo", "in_preparazione", "pronto", "servito"];
  var LABEL = { nuovo: "Ricevuto", in_preparazione: "In preparazione", pronto: "Pronto", servito: "Servito", annullato: "Annullato" };
  function refresh() {
    api("/api/tavolo/stato").then(function (st) {
      $("#paused").hidden = st.ordering;
      $(".send", cartDlg).disabled = !st.ordering;
      var changed = false, now = {};
      st.unavailable.forEach(function (id) { now[id] = true; if (!unavailable[id]) changed = true; });
      Object.keys(unavailable).forEach(function (id) { if (!now[id]) changed = true; });
      unavailable = now;
      Object.keys(cart).forEach(function (id) { if (unavailable[id]) { delete cart[id]; changed = true; say("Un piatto nel carrello è appena finito: l'abbiamo tolto.", true); } });
      if (changed) { save(); render(); }
      var box = $("#my-orders"), ul = $(".my-orders", box);
      box.hidden = !st.orders.length;
      ul.innerHTML = "";
      st.orders.slice().reverse().forEach(function (o) {
        var li = el("li", "my-order s-" + o.status);
        var head = el("p", "my-order-head");
        head.appendChild(el("strong", "", "Ordine delle " + o.time));
        head.appendChild(el("span", "badge", LABEL[o.status]));
        li.appendChild(head);
        if (o.status !== "annullato") {
          var prog = el("div", "progress"); var idx = STEPS.indexOf(o.status);
          STEPS.forEach(function (_, i) { prog.appendChild(el("span", i <= idx ? "on" : "")); });
          li.appendChild(prog);
        }
        li.appendChild(el("p", "small", o.lines.map(function (l) { return l.qty + "× " + l.name; }).join(" · ")));
        ul.appendChild(li);
      });
      if (st.bill) {
        $(".bill-total").textContent = st.bill.total;
        var bl = $(".bill-lines"); bl.innerHTML = "";
        st.bill.lines.forEach(function (l) { bl.appendChild(el("li", "", l.qty + "× " + l.name + " — " + l.total)); });
        if (st.bill.covers) bl.appendChild(el("li", "", "Coperto ×" + st.bill.covers + " — " + st.bill.cover_total));
        if (st.bill.discount_cents) bl.appendChild(el("li", "", "Sconto — −" + st.bill.discount));
        if (st.bill.paid_cents) {
          bl.appendChild(el("li", "", "Già pagato a parte — −" + st.bill.paid));
          bl.appendChild(el("li", "", "Da pagare — " + st.bill.remaining));
        }
      }
    }).catch(function () {});
  }

  render();
  refresh();
  setInterval(function () { if (!document.hidden) refresh(); }, 8000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) refresh(); });
})();
