// Schermate in tempo reale della dashboard: sala (tavoli, ordini, chiamate) e cucina/bar (KDS).
(function () {
  "use strict";
  var cfg = window.LIVE, rev = -1, known = null, knownCalls = null, audio = null, failures = 0;
  var $ = function (s) { return document.querySelector(s); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function post(path, body) {
    return fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.status === 401) location.hash = "#/admin/login";
          if (!r.ok) throw new Error(j.detail || "Errore");
          return j;
        });
      }).then(function () { rev = -1; poll(); }).catch(function (e) { alert(e.message); });
  }

  // ----- Suono -----
  function beep(times) {
    if (!audio) return;
    for (var i = 0; i < times; i++) {
      var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.28;
      o.frequency.value = 880; o.type = "sine"; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.4, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22); o.start(t); o.stop(t + 0.24);
    }
  }
  var soundBtn = $("#sound");
  soundBtn.addEventListener("click", function () {
    if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); }
    audio.resume(); beep(1);
    soundBtn.textContent = "🔔 Suono attivo"; soundBtn.disabled = true;
    try { localStorage.setItem("sound", "1"); } catch (e) {}
  });
  var full = $("#full");
  if (full) full.addEventListener("click", function () { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); });

  // ----- Ordini -----
  var NEXT = { nuovo: ["in_preparazione", "Inizia"], in_preparazione: ["pronto", "Pronto"], pronto: ["servito", "Servito"] };
  function orderCard(o, kds) {
    var lines = cfg.station ? o.lines.filter(function (l) { return l.station === cfg.station; }) : o.lines;
    if (!lines.length) return null;
    if (kds && cfg.station && lines.every(function (l) { return l.ready; })) return null;
    var card = el("article", "order s-" + o.status + (o.minutes >= 20 && o.status !== "pronto" ? " late" : ""));
    var head = el("header", "order-head");
    head.appendChild(el("strong", "tno", "Tavolo " + o.table));
    head.appendChild(el("span", "age", o.time + " · " + o.minutes + " min"));
    head.appendChild(el("span", "pill", o.status_text));
    card.appendChild(head);
    if (o.source === "staff") card.appendChild(el("p", "muted small", "Inserito da " + o.staff));
    var ul = el("ul", "lines");
    lines.forEach(function (l) {
      var li = el("li", l.ready ? "ready" : "");
      if (kds) {
        var b = el("button", "line-btn"); b.type = "button";
        b.setAttribute("aria-pressed", String(l.ready));
        b.appendChild(el("b", "", l.qty + "×")); b.appendChild(document.createTextNode(" " + l.name));
        if (l.note) b.appendChild(el("em", "", l.note));
        b.addEventListener("click", function () { post("/api/admin/righe/" + l.id + "/pronto", { ready: !l.ready }); });
        li.appendChild(b);
      } else {
        li.appendChild(el("b", "", l.qty + "×")); li.appendChild(document.createTextNode(" " + l.name));
        if (!cfg.station) li.appendChild(el("span", "st", l.station));
        if (l.note) li.appendChild(el("em", "", l.note));
      }
      ul.appendChild(li);
    });
    card.appendChild(ul);
    if (o.note) card.appendChild(el("p", "onote", "Nota: " + o.note));
    var act = el("div", "order-actions");
    var nx = NEXT[o.status];
    if (nx && !(kds && o.status === "pronto")) {
      var b = el("button", "btn btn-small", nx[1]); b.type = "button";
      b.addEventListener("click", function () { post("/api/admin/ordini/" + o.id + "/stato", { status: nx[0] }); });
      act.appendChild(b);
    }
    var pr = el("a", "btn btn-small btn-ghost", "Stampa"); pr.href = "#/admin/ordini/" + o.id + "/comanda" + (cfg.station ? "?reparto=" + cfg.station : ""); pr.target = "_blank";
    act.appendChild(pr);
    if (!kds && cfg.role !== "cucina") {
      var tb = el("a", "btn btn-small btn-ghost", "Tavolo"); tb.href = "#/admin/tavoli/" + o.table_id; act.appendChild(tb);
      var cx = el("button", "btn btn-small btn-danger", "Annulla"); cx.type = "button";
      cx.addEventListener("click", function () {
        if (confirm("Annullare l'ordine del tavolo " + o.table + "? Non entrerà nel conto.")) post("/api/admin/ordini/" + o.id + "/stato", { status: "annullato" });
      });
      act.appendChild(cx);
    }
    card.appendChild(act);
    return card;
  }

  function render(st) {
    var kds = cfg.mode === "cucina";
    var box = $("#orders"); box.innerHTML = "";
    var list = st.orders.filter(function (o) { return !kds || o.status !== "pronto"; });
    list.forEach(function (o) { var c = orderCard(o, kds); if (c) box.appendChild(c); });
    if (!box.children.length) box.appendChild(el("p", "empty", kds ? "Nessuna comanda da preparare." : "Nessun ordine in corso."));
    var cnt = $("#orders-count"); if (cnt) cnt.textContent = list.length ? "(" + list.length + ")" : "";

    // nuovi ordini / chiamate: suono
    var ids = {}; st.orders.forEach(function (o) {
      if (!cfg.station || o.lines.some(function (l) { return l.station === cfg.station; })) ids[o.id] = 1;
    });
    if (known) { var fresh = Object.keys(ids).filter(function (k) { return !known[k]; }).length; if (fresh) beep(2); }
    known = ids;

    if (kds) return;
    var calls = $("#calls"); calls.innerHTML = "";
    var cids = {};
    st.calls.forEach(function (c) {
      cids[c.id] = 1;
      var d = el("div", "call call-" + c.kind);
      d.appendChild(el("strong", "", "Tavolo " + c.table_number));
      d.appendChild(el("span", "", c.kind === "conto" ? "chiede il conto" : "chiama un cameriere"));
      d.appendChild(el("span", "muted", c.time));
      var b = el("button", "btn btn-small", "Fatto"); b.type = "button";
      b.addEventListener("click", function () { post("/api/admin/chiamate/" + c.id + "/fatto"); });
      d.appendChild(b);
      calls.appendChild(d);
    });
    if (knownCalls && Object.keys(cids).some(function (k) { return !knownCalls[k]; })) beep(3);
    knownCalls = cids;

    var tables = $("#tables"); tables.innerHTML = "";
    st.tables.forEach(function (t) {
      var a = el("a", "table t-" + t.state); a.href = "#/admin/tavoli/" + t.id;
      a.appendChild(el("strong", "", t.number));
      a.appendChild(el("span", "small", t.area + " · " + t.seats + " posti"));
      if (t.state !== "libero") {
        a.appendChild(el("span", "", (t.covers ? t.covers + " pers. · " : "") + t.total));
        a.appendChild(el("span", "small", t.minutes + " min" + (t.pending ? " · " + t.pending + " in corso" : "")));
      }
      tables.appendChild(a);
    });
    var ord = $("#ordering"); if (ord) ord.checked = st.ordering_enabled;
    var res = $("#res-today");
    if (res) {
      res.innerHTML = "";
      var link = el("a", "", "Oggi: " + st.reservations_today + " prenotazioni, " + st.people_today + " persone" +
        (st.reservations_to_confirm ? " · " + st.reservations_to_confirm + " da confermare" : ""));
      link.href = "#/admin/prenotazioni"; res.appendChild(link);
    }
  }

  var ordering = $("#ordering");
  if (ordering) ordering.addEventListener("change", function () {
    var on = ordering.checked;
    if (!on && !confirm("Sospendere gli ordini dal telefono? I clienti vedranno un avviso.")) { ordering.checked = true; return; }
    post("/api/admin/ordini-attivi", { enabled: on });
  });

  function poll() {
    fetch("/api/admin/stato?rev=" + rev, { cache: "no-store" }).then(function (r) {
      if (r.status === 401) { location.hash = "#/admin/login"; return; }
      return r.json();
    }).then(function (st) {
      if (!st) return;
      failures = 0; $("#conn").className = "conn on"; $("#conn").title = "Collegato";
      if (st.same) return;
      rev = st.rev; render(st);
    }).catch(function () {
      failures++; if (failures > 1) { $("#conn").className = "conn off"; $("#conn").title = "Collegamento assente: riprovo"; }
    });
  }
  // il minutaggio delle comande cresce anche se non cambia nulla
  setInterval(function () { rev = -1; }, 60000);
  poll();
  setInterval(poll, 3000);
  try { if (localStorage.getItem("sound") === "1") soundBtn.textContent = "🔔 Riattiva suono"; } catch (e) {}
})();
