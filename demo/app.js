// Demo statica del ristorante: la stessa app del server, ma tutta nel browser.
// I dati stanno in localStorage: restano su questo browser e si condividono tra le sue schede.
(function () {
  "use strict";
  var K = window.DEMO_CONST;
  var KEY = "risto-demo-v1", STAFF_KEY = "risto-demo-staff", TABLE_KEY = "risto-demo-tavolo", FLASH_KEY = "risto-demo-flash";
  var STAFF_MAX_AGE = 14 * 3600 * 1000, TABLE_MAX_AGE = 12 * 3600 * 1000;
  var D = null;                          // database in memoria

  // ---------- Archivio ----------
  function load() {
    try { D = JSON.parse(localStorage.getItem(KEY)); } catch (e) { D = null; }
    if (!D || !D.settings || D.version !== 2) { D = seed(); save(); }
    return D;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} }
  function ins(table, row) { D.seq[table] = (D.seq[table] || 0) + 1; row.id = D.seq[table]; D[table].push(row); return row; }
  function byId(table, id) { id = +id; return D[table].find(function (r) { return r.id === id; }) || null; }
  function bump() { D.settings.rev = String(+D.settings.rev + 1); }

  // ---------- Tempo ----------
  function pad(n) { return String(n).padStart(2, "0"); }
  function fmt(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()); }
  function now() { return new Date(); }
  function today() { return fmt(now()).slice(0, 10); }
  function parse(s) { return new Date(s.replace(" ", "T")); }
  function dayIso(d) { return fmt(d).slice(0, 10); }
  function addDays(iso, n) { var d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return dayIso(d); }
  function weekday(d) { return (d.getDay() + 6) % 7; }

  function Problem(message, status) { this.message = message; this.status = status || 400; }

  function money(cents, cur) {
    cents = Math.round(+cents || 0); cur = cur || "EUR";
    var neg = cents < 0, t = (Math.abs(cents) / 100).toFixed(2).split(".");
    var txt = (neg ? "-" : "") + t[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + t[1];
    var sym = { EUR: "€", USD: "$", GBP: "£", INR: "₹", CHF: "CHF" }[cur] || cur;
    return cur === "EUR" ? txt + " " + sym : sym + " " + txt;
  }

  // ---------- Dati iniziali della demo ----------
  function rnd(seedv) { var x = seedv; return function () { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }

  function seed() {
    var S = K.SEED, r = rnd(42);
    D = { version: 2, seq: {}, settings: {}, categories: [], items: [], tables: [], sessions: [], orders: [], order_items: [],
          calls: [], reservations: [], staff: [], haccp: [], haccp_equipment: [], audit: [], payments: [], payment_items: [] };
    Object.keys(K.DEFAULT_SETTINGS).forEach(function (k) { D.settings[k] = K.DEFAULT_SETTINGS[k]; });
    Object.keys(S.settings).forEach(function (k) {
      var v = S.settings[k]; D.settings[k] = typeof v === "object" ? JSON.stringify(v) : String(v);
    });
    D.settings.preview = "1";
    S.menu.forEach(function (cat, cpos) {
      var c = ins("categories", { name: cat.name, position: cpos, active: 1 });
      cat.items.forEach(function (it, ipos) {
        ins("items", { category_id: c.id, name: it.name, description: it.description || "", price_cents: Math.round(it.price * 100),
          allergens: (it.allergens || []).join(","), tags: (it.tags || []).join(","), station: it.station || cat.station || "cucina",
          available: 1, stock: null, frozen: it.frozen ? 1 : 0, image: "", position: ipos, active: 1 });
      });
    });
    S.tables.forEach(function (t) { ins("tables", { number: t.number, area: t.area || "Sala", seats: t.seats || 4, code: String(1000 + Math.floor(r() * 9000)).replace(/[01]/g, "7"), active: 1 }); });
    S.haccp_equipment.forEach(function (e) { ins("haccp_equipment", { name: e.name, min_c: e.min, max_c: e.max }); });
    ins("staff", { name: "Titolare", role: "admin", pin: "123456", active: 1 });
    ins("staff", { name: "Sala demo", role: "sala", pin: "1111", active: 1 });
    ins("staff", { name: "Cucina demo", role: "cucina", pin: "2222", active: 1 });

    // storico degli ultimi giorni, per avere report pieni
    var items = D.items, tables = D.tables, cover = +D.settings.cover_charge_cents;
    function pick(arr) { return arr[Math.floor(r() * arr.length)]; }
    var mains = items.filter(function (i) { return ["Primi", "Secondi", "Pizze"].indexOf(byId("categories", i.category_id).name) >= 0; });
    var drinks = items.filter(function (i) { return i.station === "bar"; });
    var others = items.filter(function (i) { return ["Antipasti", "Dolci", "Contorni"].indexOf(byId("categories", i.category_id).name) >= 0; });
    for (var back = 7; back >= 1; back--) {
      var day = addDays(today(), -back);
      if (weekday(new Date(day + "T12:00:00")) === 0) continue;             // lunedì chiuso
      var n = 6 + Math.floor(r() * 8);
      for (var k = 0; k < n; k++) {
        var t = pick(tables), people = 1 + Math.floor(r() * Math.min(5, t.seats));
        var dinner = r() > 0.4, h = dinner ? 19 + Math.floor(r() * 3) : 12 + Math.floor(r() * 2), m = Math.floor(r() * 60);
        var opened = day + " " + pad(h) + ":" + pad(m) + ":00";
        var closed = fmt(new Date(parse(opened).getTime() + (50 + r() * 50) * 60000));
        var sess = ins("sessions", { table_id: t.id, opened_at: opened, closed_at: closed, covers: people, status: "chiuso", bill_requested: 0,
          discount_cents: 0, total_cents: 0, pay_method: "", opened_by: "cliente", note: "", covers_paid: people });
        var src = r() > 0.35 ? "tavolo" : "staff";
        var o = ins("orders", { session_id: sess.id, table_id: t.id, source: src, status: "servito", note: "", staff: src === "staff" ? "Sala demo" : "",
          created_at: fmt(new Date(parse(opened).getTime() + 5 * 60000)), updated_at: closed });
        var lines = [];
        for (var p = 0; p < people; p++) { lines.push(pick(mains)); if (r() > 0.5) lines.push(pick(drinks)); if (r() > 0.6) lines.push(pick(others)); }
        var total = cover * people;
        lines.forEach(function (it) { total += it.price_cents; ins("order_items", { order_id: o.id, item_id: it.id, name: it.name, price_cents: it.price_cents, qty: 1, note: "", station: it.station, ready: 1, paid_qty: 1 }); });
        var method = r() > 0.45 ? "carta" : "contanti";
        sess.total_cents = total; sess.pay_method = method;
        ins("payments", { session_id: sess.id, cents: total, method: method, covers: people, kind: "saldo", at: closed, staff: "Titolare" });
      }
      D.haccp_equipment.forEach(function (e) {
        var temp = Math.round((e.min_c + (e.max_c - e.min_c) * (0.3 + r() * 0.4)) * 10) / 10;
        ins("haccp", { day: day, time: "09:" + pad(Math.floor(r() * 50)), equipment: e.name, temperature: temp, ok: 1, action: "", operator: "Cucina demo" });
      });
    }
    // oggi: due tavoli al lavoro e uno che chiede il conto
    function live(num, minutesAgo, list, status, covers, opts) {
      opts = opts || {};
      var t = D.tables.find(function (x) { return x.number === num; });
      var at = fmt(new Date(Date.now() - minutesAgo * 60000));
      var sess = ins("sessions", { table_id: t.id, opened_at: at, closed_at: null, covers: covers, status: "aperto", bill_requested: opts.bill ? 1 : 0,
        discount_cents: 0, total_cents: 0, pay_method: "", opened_by: "cliente", note: "", covers_paid: 0 });
      var o = ins("orders", { session_id: sess.id, table_id: t.id, source: "tavolo", status: status, note: opts.note || "", staff: "", created_at: at, updated_at: at });
      list.forEach(function (x) {
        var it = items.find(function (i) { return i.name === x[0]; });
        ins("order_items", { order_id: o.id, item_id: it.id, name: it.name, price_cents: it.price_cents, qty: x[1], note: x[2] || "", station: it.station, ready: status === "servito" || x[3] ? 1 : 0, paid_qty: 0 });
      });
      if (opts.bill) ins("calls", { table_id: t.id, session_id: sess.id, kind: "conto", created_at: fmt(new Date(Date.now() - 2 * 60000)), handled_at: null });
    }
    live(3, 18, [["Bruschette miste", 1, "", true], ["Cacio e pepe", 1], ["Tagliata di manzo", 1, "cottura media"], ["Vino rosso della casa ¼ l", 2, "", true]], "in_preparazione", 2);
    live(4, 3, [["Margherita", 2], ["Diavola", 1], ["Coca-Cola 33 cl", 3]], "nuovo", 3, { note: "Pizze tutte insieme" });
    live(7, 55, [["Tagliere di salumi e formaggi", 1], ["Tagliatelle al ragù", 3], ["Pollo alla brace", 2], ["Birra alla spina media", 4], ["Tiramisù della casa", 3]], "servito", 5, { bill: true });
    var res = [[0, "13:00", "Bianchi", 2, "confermata"], [0, "20:30", "Ferrari", 4, "confermata"], [0, "21:00", "Russo", 6, "richiesta", "Compleanno, torta nostra"],
               [1, "20:00", "Esposito", 2, "confermata"], [1, "20:45", "Romano", 8, "richiesta", "Seggiolone"], [2, "13:15", "Colombo", 3, "confermata"]];
    res.forEach(function (x) {
      ins("reservations", { name: x[2] + " (esempio)", phone: "+39 300 000 00" + pad(D.seq.reservations || 0), email: "", day: addDays(today(), x[0]), time: x[1],
        people: x[3], note: x[5] || "", status: x[4], table_id: null, source: x[4] === "richiesta" ? "sito" : "telefono", created_at: fmt(now()) });
    });
    // alcune prenotazioni hanno già il tavolo: sulla mappa sono gialle
    [["Ferrari", 5], ["Russo", 6], ["Esposito", 1], ["Bianchi", 8]].forEach(function (x) {
      var r = D.reservations.find(function (y) { return y.name.indexOf(x[0]) === 0; });
      var t = D.tables.find(function (y) { return y.number === x[1]; });
      if (r && t) r.table_id = t.id;
    });
    D.settings.rev = "1";
    return D;
  }

  // ---------- Regole (come app/logic.py) ----------
  function hours(s) { var raw = {}; try { raw = JSON.parse(s.hours || "{}"); } catch (e) {} var o = {}; for (var d = 0; d < 7; d++) o[d] = raw[String(d)] || []; return o; }
  function hoursRows(s) {
    var h = hours(s), td = weekday(now());
    return K.WEEKDAYS.map(function (name, d) { return { day: name, text: h[d].map(function (x) { return x[0] + "–" + x[1]; }).join(" · ") || "Chiuso", today: d === td }; });
  }
  function openNow(s) {
    var n = now(), t = pad(n.getHours()) + ":" + pad(n.getMinutes());
    return hours(s)[weekday(n)].some(function (x) { return (x[0] <= t && t < x[1]) || (x[1] < x[0] && (t >= x[0] || t < x[1])); });
  }
  function itemDict(r, cur) {
    return { id: r.id, category_id: r.category_id, name: r.name, description: r.description, price_cents: r.price_cents, price: money(r.price_cents, cur),
      allergens: r.allergens.split(",").filter(Boolean), tags: r.tags.split(",").filter(Boolean), station: r.station,
      available: !!r.available && (r.stock === null || r.stock > 0), stock: r.stock, frozen: !!r.frozen, image: r.image, active: !!r.active, position: r.position };
  }
  function sortPos(a, b) { return a.position - b.position || a.id - b.id; }
  function menu(s, hidden) {
    var cats = D.categories.filter(function (c) { return hidden || c.active; }).sort(sortPos);
    var items = D.items.filter(function (i) { return hidden || i.active; }).sort(sortPos);
    return cats.map(function (c) {
      return { id: c.id, name: c.name, active: !!c.active, position: c.position,
        items: items.filter(function (i) { return i.category_id === c.id; }).map(function (i) { return itemDict(i, s.currency); }) };
    }).filter(function (c) { return hidden || c.items.length; });
  }
  function tableByNumber(n) { return D.tables.find(function (t) { return t.number === n && t.active; }) || null; }
  function openSession(tid) {
    var list = D.sessions.filter(function (x) { return x.table_id === tid && x.status === "aperto"; });
    return list.length ? list[list.length - 1] : null;
  }
  function startSession(s, tid, covers, by) {
    var cur = openSession(tid);
    if (cur) return cur;
    var sess = ins("sessions", { table_id: tid, opened_at: fmt(now()), closed_at: null, covers: Math.max(0, Math.min(covers || 0, 99)), status: "aperto",
      bill_requested: 0, discount_cents: 0, total_cents: 0, pay_method: "", opened_by: by, note: "", covers_paid: 0 });
    bump();
    return sess;
  }
  function validOrders(sid) { return D.orders.filter(function (o) { return o.session_id === sid && o.status !== "annullato"; }); }
  function linesOf(oid) { return D.order_items.filter(function (l) { return l.order_id === oid; }); }
  function sessionLines(sid) {
    var map = {}, order = [];
    validOrders(sid).forEach(function (o) {
      linesOf(o.id).forEach(function (l) {
        var k = l.name + "|" + l.price_cents;
        if (!map[k]) { map[k] = { name: l.name, price_cents: l.price_cents, qty: 0, first: l.id }; order.push(map[k]); }
        map[k].qty += l.qty;
      });
    });
    order.sort(function (a, b) { return a.first - b.first; });
    return order.map(function (x) { return { name: x.name, price_cents: x.price_cents, qty: x.qty, total_cents: x.price_cents * x.qty }; });
  }
  function bill(s, sess, split) {
    var lines = sessionLines(sess.id), cover = +s.cover_charge_cents || 0, covers = sess.covers, cur = s.currency;
    var subtotal = lines.reduce(function (a, l) { return a + l.total_cents; }, 0), coverTotal = cover * covers;
    var discount = Math.min(sess.discount_cents, subtotal + coverTotal), total = subtotal + coverTotal - discount;
    var paid = D.payments.filter(function (p) { return p.session_id === sess.id; }).reduce(function (a, p) { return a + p.cents; }, 0);
    var remaining = Math.max(0, total - paid);
    split = Math.max(1, Math.min(+split || 1, 50));
    lines.forEach(function (l) { l.price = money(l.price_cents, cur); l.total = money(l.total_cents, cur); });
    return { lines: lines, covers: covers, cover_each: money(cover, cur), cover_each_cents: cover, cover_total_cents: coverTotal,
      cover_total: money(coverTotal, cur), subtotal: money(subtotal, cur), discount_cents: discount, discount: money(discount, cur),
      total_cents: total, total: money(total, cur), split: split, paid_cents: paid, paid: money(paid, cur),
      remaining_cents: remaining, remaining: money(remaining, cur), per_person: money(Math.ceil(remaining / split), cur) };
  }
  function splitRows(s, sid) {
    var out = [];
    validOrders(sid).forEach(function (o) {
      linesOf(o.id).forEach(function (l) {
        out.push({ id: l.id, name: l.name, note: l.note, price_cents: l.price_cents, price: money(l.price_cents, s.currency), qty: l.qty,
          paid: l.paid_qty, left: l.qty - l.paid_qty, time: o.created_at.slice(11, 16) });
      });
    });
    return out.sort(function (a, b) { return a.id - b.id; });
  }
  function paymentsOf(s, sid) {
    return D.payments.filter(function (p) { return p.session_id === sid; }).map(function (p) {
      return { id: p.id, time: p.at.slice(11, 16), method: K.PAY_METHODS[p.method] || p.method, cents: p.cents, amount: money(p.cents, s.currency),
        covers: p.covers, kind: p.kind, staff: p.staff,
        items: D.payment_items.filter(function (i) { return i.payment_id === p.id; }).map(function (i) {
          var l = byId("order_items", i.order_item_id); return { name: l.name, qty: i.qty, total: money(l.price_cents * i.qty, s.currency) };
        }) };
    });
  }
  function payItems(s, sid, picks, covers, method, staff) {
    if (!K.PAY_METHODS[method]) throw new Problem("Scegli come paga.");
    var sess = byId("sessions", sid);
    if (!sess || sess.status !== "aperto") throw new Problem("Il tavolo è già chiuso.", 409);
    var avail = {}; splitRows(s, sid).forEach(function (r) { avail[r.id] = r; });
    var cents = 0, chosen = [];
    Object.keys(picks).forEach(function (id) {
      var q = picks[id]; if (q <= 0) return;
      var row = avail[id];
      if (!row || q > row.left) throw new Problem("Qualche piatto risulta già pagato: ricarica la pagina.", 409);
      cents += row.price_cents * q; chosen.push([+id, q]);
    });
    covers = Math.max(0, covers || 0);
    if (covers > sess.covers - sess.covers_paid) throw new Problem("Coperti già pagati: ricarica la pagina.", 409);
    cents += covers * (+s.cover_charge_cents || 0);
    if (!chosen.length && !covers) throw new Problem("Seleziona almeno un piatto.");
    var p = ins("payments", { session_id: sid, cents: cents, method: method, covers: covers, kind: "parziale", at: fmt(now()), staff: staff });
    chosen.forEach(function (c) { D.payment_items.push({ payment_id: p.id, order_item_id: c[0], qty: c[1] }); byId("order_items", c[0]).paid_qty += c[1]; });
    sess.covers_paid += covers;
    audit(staff, "Pagamento separato " + money(cents, s.currency) + " (" + method + ")");
    bump();
    return p.id;
  }
  function undoPayment(s, sid, pid, staff) {
    var sess = byId("sessions", sid), p = byId("payments", pid);
    if (!sess || sess.status !== "aperto" || !p || p.session_id !== sid) throw new Problem("Pagamento non trovato o conto già chiuso.", 409);
    D.payment_items.filter(function (i) { return i.payment_id === pid; }).forEach(function (i) { var l = byId("order_items", i.order_item_id); l.paid_qty = Math.max(0, l.paid_qty - i.qty); });
    sess.covers_paid = Math.max(0, sess.covers_paid - p.covers);
    D.payment_items = D.payment_items.filter(function (i) { return i.payment_id !== pid; });
    D.payments = D.payments.filter(function (x) { return x.id !== pid; });
    audit(staff, "Annullato pagamento separato " + money(p.cents, s.currency));
    bump();
  }
  function closeSession(s, sid, method, staff) {
    var sess = byId("sessions", sid);
    if (!sess || sess.status !== "aperto") throw new Problem("Il tavolo è già chiuso.", 409);
    if (!K.PAY_METHODS[method]) throw new Problem("Metodo di pagamento non valido.");
    var b = bill(s, sess), at = fmt(now());
    if (b.remaining_cents > 0) ins("payments", { session_id: sid, cents: b.remaining_cents, method: method, covers: sess.covers - sess.covers_paid, kind: "saldo", at: at, staff: staff });
    var collected = b.paid_cents + b.remaining_cents;
    var methods = []; D.payments.forEach(function (p) { if (p.session_id === sid && methods.indexOf(p.method) < 0) methods.push(p.method); });
    validOrders(sid).concat(D.orders.filter(function (o) { return o.session_id === sid; })).forEach(function (o) {
      linesOf(o.id).forEach(function (l) { l.paid_qty = l.qty; l.ready = 1; });
      if (["nuovo", "in_preparazione", "pronto"].indexOf(o.status) >= 0) { o.status = "servito"; o.updated_at = at; }
    });
    D.calls.forEach(function (c) { if (c.session_id === sid && !c.handled_at) c.handled_at = at; });
    Object.assign(sess, { status: "chiuso", closed_at: at, total_cents: collected, covers_paid: sess.covers,
      pay_method: methods.length === 1 ? methods[0] : (methods.length ? "misto" : method) });
    audit(staff, "Chiuso conto tavolo " + byId("tables", sess.table_id).number + ": " + money(collected, s.currency) + " (" + method + ")");
    bump();
  }
  function cancelSession(s, sid, staff) {
    if (validOrders(sid).length) throw new Problem("Il tavolo ha ordini: chiudi il conto oppure annulla prima gli ordini.", 409);
    var sess = byId("sessions", sid), at = fmt(now());
    if (sess && sess.status === "aperto") { sess.status = "annullato"; sess.closed_at = at; }
    D.calls.forEach(function (c) { if (c.session_id === sid && !c.handled_at) c.handled_at = at; });
    audit(staff, "Liberato tavolo"); bump();
  }
  function moveSession(s, sid, to, staff) {
    var target = byId("tables", to);
    if (!target || !target.active) throw new Problem("Tavolo di destinazione non trovato.", 404);
    if (openSession(target.id)) throw new Problem("Il tavolo " + target.number + " è occupato.", 409);
    byId("sessions", sid).table_id = target.id;
    D.orders.forEach(function (o) { if (o.session_id === sid) o.table_id = target.id; });
    D.calls.forEach(function (c) { if (c.session_id === sid) c.table_id = target.id; });
    audit(staff, "Spostato conto sul tavolo " + target.number); bump();
  }
  function placeOrder(s, tid, lines, note, source, staff, sid, covers) {
    if (!lines || !lines.length) throw new Problem("Il carrello è vuoto.");
    if (lines.length > 60) throw new Problem("Troppe righe in un solo ordine.");
    var sess = openSession(tid);
    if (sid && (!sess || sess.id !== sid)) throw new Problem("Questo tavolo è stato chiuso. Inquadra di nuovo il QR o chiedi al personale.", 409);
    var prepared = lines.map(function (line) {
      var qty = parseInt(line.qty, 10);
      if (!(qty >= 1 && qty <= 30)) throw new Problem("Quantità non valida.");
      var it = byId("items", line.item_id);
      if (!it || !it.active) throw new Problem("Un piatto non è più nel menu: aggiorna la pagina.", 409);
      if (!it.available || (it.stock !== null && it.stock < qty)) throw new Problem("«" + it.name + "» non è più disponibile.", 409);
      return [it, qty, String(line.note || "").slice(0, 140).trim()];
    });
    if (!sess) {
      if (source === "tavolo" && s.staff_opens_tables === "1") throw new Problem("Il tavolo non è ancora aperto: chiedi al personale.", 409);
      sess = startSession(s, tid, covers, source === "tavolo" ? "cliente" : staff);
    }
    var at = fmt(now());
    var o = ins("orders", { session_id: sess.id, table_id: tid, source: source, status: "nuovo", note: String(note || "").slice(0, 300).trim(), staff: staff || "", created_at: at, updated_at: at });
    prepared.forEach(function (p) {
      var it = p[0];
      ins("order_items", { order_id: o.id, item_id: it.id, name: it.name, price_cents: it.price_cents, qty: p[1], note: p[2], station: it.station, ready: 0, paid_qty: 0 });
      if (it.stock !== null) { it.stock -= p[1]; it.available = it.stock > 0 ? 1 : 0; }
    });
    bump();
    return o.id;
  }
  function setOrderStatus(s, oid, status, staff) {
    var o = byId("orders", oid);
    if (!o) throw new Problem("Ordine non trovato.", 404);
    if (!K.ORDER_STATUS[status]) throw new Problem("Stato non valido.");
    if (o.status === "annullato") throw new Problem("L'ordine è annullato.", 409);
    var sess = byId("sessions", o.session_id);
    if (status === "annullato") {
      if (sess.status !== "aperto") throw new Problem("Il conto di questo tavolo è già chiuso.", 409);
      if (linesOf(oid).some(function (l) { return l.paid_qty > 0; })) throw new Problem("Qualcuno ha già pagato piatti di questo ordine: annulla prima quel pagamento.", 409);
      linesOf(oid).forEach(function (l) { var it = byId("items", l.item_id); if (it && it.stock !== null) { it.stock += l.qty; it.available = 1; } });
      audit(staff, "Annullato ordine #" + oid);
    }
    if (status === "pronto" || status === "servito") linesOf(oid).forEach(function (l) { l.ready = 1; });
    o.status = status; o.updated_at = fmt(now()); bump();
  }
  function setItemReady(lineId, ready) {
    var l = byId("order_items", lineId);
    if (!l) throw new Problem("Riga non trovata.", 404);
    var o = byId("orders", l.order_id);
    l.ready = ready ? 1 : 0;
    var left = linesOf(o.id).filter(function (x) { return !x.ready; }).length;
    if (!left && (o.status === "nuovo" || o.status === "in_preparazione")) o.status = "pronto";
    else if (left && (o.status === "nuovo" || o.status === "pronto")) o.status = "in_preparazione";
    o.updated_at = fmt(now()); bump();
  }
  function ordersView(s, filter) {
    var n = now();
    return D.orders.filter(filter).sort(function (a, b) { return a.id - b.id; }).map(function (o) {
      var lines = linesOf(o.id).sort(function (a, b) { return a.id - b.id; });
      return { id: o.id, table: byId("tables", o.table_id).number, table_id: o.table_id, session_id: o.session_id, status: o.status,
        status_text: K.ORDER_STATUS[o.status], source: o.source, staff: o.staff, note: o.note, time: o.created_at.slice(11, 16),
        minutes: Math.max(0, Math.floor((n - parse(o.created_at)) / 60000)),
        lines: lines.map(function (l) { return { id: l.id, name: l.name, qty: l.qty, note: l.note, station: l.station, ready: !!l.ready, total: money(l.price_cents * l.qty, s.currency) }; }),
        total: money(lines.reduce(function (a, l) { return a + l.price_cents * l.qty; }, 0), s.currency) };
    });
  }
  function liveState(s) {
    var orders = ordersView(s, function (o) { var se = byId("sessions", o.session_id); return se.status === "aperto" && ["nuovo", "in_preparazione", "pronto"].indexOf(o.status) >= 0; });
    var calls = D.calls.filter(function (c) { return !c.handled_at; }).map(function (c) {
      return { id: c.id, kind: c.kind, created_at: c.created_at, table_number: byId("tables", c.table_id).number, time: c.created_at.slice(11, 16) };
    });
    var tables = D.tables.filter(function (t) { return t.active; }).sort(function (a, b) { return a.number - b.number; }).map(function (t) {
      var sess = openSession(t.id), info = { id: t.id, number: t.number, area: t.area, seats: t.seats, state: "libero" };
      if (sess) {
        var b = bill(s, sess);
        Object.assign(info, { state: sess.bill_requested ? "conto" : "occupato", session_id: sess.id, covers: sess.covers, total: b.total,
          pending: D.orders.filter(function (o) { return o.session_id === sess.id && ["nuovo", "in_preparazione", "pronto"].indexOf(o.status) >= 0; }).length,
          minutes: Math.floor((now() - parse(sess.opened_at)) / 60000) });
      }
      return info;
    });
    var td = today(), resToday = D.reservations.filter(function (r) { return r.day === td && (r.status === "richiesta" || r.status === "confermata"); });
    return { rev: +s.rev, orders: orders, calls: calls, tables: tables, ordering_enabled: s.ordering_enabled === "1",
      reservations_today: resToday.length, people_today: resToday.reduce(function (a, r) { return a + r.people; }, 0),
      reservations_to_confirm: D.reservations.filter(function (r) { return r.status === "richiesta" && r.day >= td; }).length };
  }
  var ACTIVE_RES = ["richiesta", "confermata", "arrivata"];
  function at(day, hhmm) { return parse(day + " " + hhmm + ":00"); }
  function resMinutes(s) { return (+s.reservation_minutes || 120) * 60000; }
  function tableBusy(s, tid, day) {
    var dur = resMinutes(s), out = D.reservations.filter(function (r) { return r.table_id === tid && r.day === day && ACTIVE_RES.indexOf(r.status) >= 0; })
      .map(function (r) { var a = at(day, r.time); return [a, new Date(a.getTime() + dur)]; });
    if (day === today() && openSession(tid)) out.push([new Date(Date.now() - 12 * 3600000), new Date(Date.now() + dur)]);
    return out;
  }
  function tableTimes(s, tid, day, step) {
    step = step || 15;
    var dur = resMinutes(s), busy = tableBusy(s, tid, day), earliest = Date.now() + 30 * 60000, out = [];
    hours(s)[weekday(new Date(day + "T12:00:00"))].forEach(function (x) {
      for (var t = at(day, x[0]).getTime(), last = at(day, x[1]).getTime() - 30 * 60000; t <= last; t += step * 60000) {
        if (t >= earliest && !busy.some(function (b) { return b[0].getTime() < t + dur && b[1].getTime() > t; })) out.push(fmt(new Date(t)).slice(11, 16));
      }
    });
    return out;
  }
  function canArrive(s, day, hhmm) {
    var a = at(day, hhmm).getTime();
    if (a < Date.now() + 30 * 60000) return false;
    return hours(s)[weekday(new Date(day + "T12:00:00"))].some(function (x) { return at(day, x[0]).getTime() <= a && a <= at(day, x[1]).getTime() - 30 * 60000; });
  }
  function nextArrival(s) {
    for (var k = 0; k < 8; k++) {
      var d = addDays(today(), k), list = hours(s)[weekday(new Date(d + "T12:00:00"))];
      for (var i = 0; i < list.length; i++)
        for (var t = at(d, list[i][0]).getTime(), last = at(d, list[i][1]).getTime() - 30 * 60000; t <= last; t += 15 * 60000)
          if (t >= Date.now() + 30 * 60000) return [d, fmt(new Date(t)).slice(11, 16)];
    }
    return [today(), "20:00"];
  }
  function tableMap(s, day, hhmm) {
    var dur = resMinutes(s), start = at(day, hhmm).getTime(), end = start + dur, n = Date.now();
    return D.tables.filter(function (t) { return t.active; }).sort(function (a, b) { return a.area.localeCompare(b.area) || a.number - b.number; }).map(function (t) {
      var res = D.reservations.filter(function (r) { return r.table_id === t.id && r.day === day && ACTIVE_RES.indexOf(r.status) >= 0; })
        .map(function (r) { return r.time; }).sort();
      var state = "libero";
      if (openSession(t.id) && start < n + dur && end > n) state = "in_uso";
      else if (res.some(function (x) { var a = at(day, x).getTime(); return a < end && a + dur > start; })) state = "prenotato";
      return { id: t.id, number: t.number, area: t.area, seats: t.seats, state: state, booked: res };
    });
  }
  function addReservation(s, name, phone, email, day, time, people, note, source, tableId) {
    name = String(name).trim(); phone = String(phone).trim();
    if (name.length < 2 || name.length > 80 || phone.length < 5 || phone.length > 30) throw new Problem("Inserisci nome e telefono.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !/^\d{2}:\d{2}$/.test(time)) throw new Problem("Data o ora non valida.");
    if (source === "sito") {
      if (s.reservations_enabled !== "1") throw new Problem("Le prenotazioni online sono chiuse: chiamaci.", 409);
      if (parse(day + " " + time + ":00") < new Date(Date.now() + 30 * 60000)) throw new Problem("Scegli un orario almeno 30 minuti da adesso.");
      if (day > addDays(today(), +s.reservation_days_ahead)) throw new Problem("Data troppo lontana.");
      if (!(people >= 1 && people <= +s.reservation_max_people)) throw new Problem("Per più di " + s.reservation_max_people + " persone chiamaci.");
      var wd = weekday(new Date(day + "T12:00:00"));
      if (!hours(s)[wd].some(function (x) { return x[0] <= time && time < x[1]; })) throw new Problem("A quell'ora siamo chiusi: guarda gli orari.");
    }
    if (tableId) {
      var tb = byId("tables", tableId);
      if (!tb || !tb.active) throw new Problem("Tavolo non trovato.", 404);
      if (people > tb.seats) throw new Problem("Il tavolo " + tb.number + " ha " + tb.seats + " posti: scegline uno più grande.");
      if (tableTimes(s, tb.id, day, 5).indexOf(time) < 0) throw new Problem("Il tavolo " + tb.number + " non è libero a quell'ora: scegli un altro orario.", 409);
    }
    var r = ins("reservations", { name: name, phone: phone, email: String(email || "").trim().slice(0, 120), day: day, time: time, people: people,
      note: String(note || "").trim().slice(0, 500), status: source === "sito" ? "richiesta" : "confermata", table_id: tableId || null, source: source, created_at: fmt(now()) });
    bump();
    return r.id;
  }
  function report(s, start, end) {
    var cur = s.currency;
    var inRange = function (x) { return x && x.slice(0, 10) >= start && x.slice(0, 10) <= end; };
    var sessions = D.sessions.filter(function (x) { return x.status === "chiuso" && inRange(x.closed_at); }).sort(function (a, b) { return a.closed_at < b.closed_at ? -1 : 1; });
    var ids = {}; sessions.forEach(function (x) { ids[x.id] = 1; });
    var total = sessions.reduce(function (a, x) { return a + x.total_cents; }, 0), covers = sessions.reduce(function (a, x) { return a + x.covers; }, 0);
    var byMethod = {}, byDay = {}, byHour = {}, items = {}, channel = { tavolo: 0, staff: 0 }, split = {};
    sessions.forEach(function (x) { byDay[x.closed_at.slice(0, 10)] = (byDay[x.closed_at.slice(0, 10)] || 0) + x.total_cents; });
    D.payments.forEach(function (p) { if (ids[p.session_id]) { byMethod[p.method] = (byMethod[p.method] || 0) + p.cents; if (p.kind === "parziale") split[p.session_id] = 1; } });
    D.orders.forEach(function (o) {
      if (!ids[o.session_id] || o.status === "annullato") return;
      var h = +o.created_at.slice(11, 13); byHour[h] = (byHour[h] || 0) + 1;
      channel[o.source] = (channel[o.source] || 0) + 1;
      linesOf(o.id).forEach(function (l) { var it = items[l.name] || (items[l.name] = { qty: 0, cents: 0 }); it.qty += l.qty; it.cents += l.qty * l.price_cents; });
    });
    var cancelled = D.orders.filter(function (o) { return o.status === "annullato" && inRange(o.created_at); }).length;
    var res = {}; D.reservations.forEach(function (r) { if (r.day >= start && r.day <= end) res[K.RES_STATUS[r.status]] = (res[K.RES_STATUS[r.status]] || 0) + 1; });
    var hoursList = Object.keys(byHour).map(Number).sort(function (a, b) { return a - b; });
    var top = Math.max.apply(null, [1].concat(hoursList.map(function (h) { return byHour[h]; })));
    var days = Object.keys(byDay).sort();
    return { start: start, end: end, bills: sessions.length, total: money(total, cur), covers: covers,
      avg_bill: sessions.length ? money(Math.floor(total / sessions.length), cur) : "—", avg_cover: covers ? money(Math.floor(total / covers), cur) : "—",
      by_method: Object.keys(byMethod).sort(function (a, b) { return byMethod[b] - byMethod[a]; }).map(function (k) { return [K.PAY_METHODS[k] || k, money(byMethod[k], cur)]; }),
      by_day: days.map(function (d) { return [d, money(byDay[d], cur), byDay[d]]; }), max_day: Math.max.apply(null, [1].concat(days.map(function (d) { return byDay[d]; }))),
      items: Object.keys(items).sort(function (a, b) { return items[b].qty - items[a].qty; }).map(function (k) { return [k, items[k].qty, money(items[k].cents, cur)]; }),
      by_hour: hoursList.map(function (h) { return [h, byHour[h], Math.round(100 * byHour[h] / top)]; }),
      channel: channel, cancelled: cancelled, split_bills: Object.keys(split).length, reservations: res, sessions: sessions };
  }
  function audit(staff, action) { ins("audit", { at: fmt(now()), staff: staff || "—", action: String(action).slice(0, 300) }); }

  // ---------- Modelli ----------
  var env = new nunjucks.Environment(new nunjucks.PrecompiledLoader(window.nunjucksPrecompiled), { autoescape: true });
  if (!String.prototype.startswith) String.prototype.startswith = String.prototype.startsWith;
  Object.keys(K.GLOBALS).forEach(function (k) { env.addGlobal(k, K.GLOBALS[k]); });
  env.addGlobal("v", "demo1");
  env.addFilter("money", function (c, cur) { return money(parseInt(c, 10) || 0, cur); });
  env.addFilter("allergen_names", function (keys) { return (keys || []).map(function (k) { return K.GLOBALS.ALLERGENS[k] || k; }).join(", "); });
  env.addFilter("tojson_safe", function (v) { return new nunjucks.runtime.SafeString(JSON.stringify(v).replace(/</g, "\\u003c")); });
  env.addFilter("items", function (o) { return Object.keys(o || {}).map(function (k) { return [k, o[k]]; }); });
  env.addFilter("sl", function (v, a, b) { return v == null ? "" : v.slice(a, b == null ? undefined : b); });
  env.addFilter("format", function (f) {
    var args = Array.prototype.slice.call(arguments, 1);
    return String(f).replace(/%(0?)(\d*)(?:\.(\d+))?([dfs])/g, function (_, zero, width, prec, type) {
      var v = args.shift(), out;
      if (type === "f") out = (+v).toFixed(prec ? +prec : 6);
      else if (type === "d") out = String(Math.trunc(+v));
      else out = String(v);
      return width ? out.padStart(+width, zero ? "0" : " ") : out;
    });
  });
  function flashTake() { var f = sessionStorage.getItem(FLASH_KEY) || ""; sessionStorage.removeItem(FLASH_KEY); return f; }
  function page(tpl, ctx, status) {
    var s = D.settings;
    var base = { s: s, path: CUR.path, flash: flashTake(), hours: hoursRows(s), open_now: openNow(s) };
    return { html: env.render(tpl, Object.assign(base, ctx || {})), status: status || 200 };
  }
  function go(url, flash) { if (flash) sessionStorage.setItem(FLASH_KEY, flash); return { redirect: url }; }
  function json(body, status) { return { json: body, status: status || 200 }; }

  // ---------- Sessioni (al posto dei cookie) ----------
  function getJSON(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function setJSON(key, v) { if (v === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(v)); }

  function tableToken() {
    var data = getJSON(TABLE_KEY);
    if (!data || Date.now() - data.t > TABLE_MAX_AGE) return null;
    var t = byId("tables", data.tb);
    if (!t || !t.active || data.c !== t.code) return null;
    var sess = openSession(t.id);
    if (data.sid) { if (!sess || sess.id !== data.sid) return null; }
    else if (sess) { if (Date.now() - data.t > 3 * 3600 * 1000) return null; data.sid = sess.id; setJSON(TABLE_KEY, data); }
    return [t, data];
  }
  function joinTable(s, number, code, covers) {
    var t = tableByNumber(number);
    if (!t || (s.require_table_code === "1" && String(code).trim() !== t.code)) return go("/tavolo?n=" + number, "Tavolo o codice non validi: controlla il cartellino sul tavolo.");
    var sess = openSession(t.id);
    if (s.staff_opens_tables === "1" && !sess) return go("/tavolo?n=" + number, "Il tavolo non è ancora aperto: chiedi al personale.");
    setJSON(TABLE_KEY, { tb: t.id, c: t.code, sid: sess ? sess.id : 0, cv: Math.max(0, Math.min(covers || 0, 99)), t: Date.now() });
    return go("/ordina");
  }
  function tableClosed() { setJSON(TABLE_KEY, null); return json({ detail: "Il conto di questo tavolo è chiuso. Grazie e a presto!", closed: true }, 409); }

  var AREAS = { sala: ["admin", "sala"], cucina: ["admin", "sala", "cucina"], tavoli: ["admin", "sala"], ordini: ["admin", "sala"],
    prenotazioni: ["admin", "sala"], haccp: ["admin", "sala", "cucina"], disponibilita: ["admin", "sala", "cucina"], menu: ["admin"],
    report: ["admin"], impostazioni: ["admin"], registro: ["admin"] };
  function NeedLogin() {}
  function Forbidden() {}
  function staffOf(area) {
    var d = getJSON(STAFF_KEY);
    if (!d || Date.now() - d.t > STAFF_MAX_AGE) throw new NeedLogin();
    var st = byId("staff", d.id);
    if (!st || !st.active || st.pin !== d.pin) throw new NeedLogin();
    if (AREAS[area].indexOf(st.role) < 0) throw new Forbidden();
    return st;
  }
  function adminPage(st, tpl, ctx) { return page(tpl, Object.assign({ me: st, can: function (a) { return AREAS[a].indexOf(st.role) >= 0; } }, ctx || {})); }

  // ---------- Pagine e API (come app/main.py) ----------
  var R = [];
  function route(method, pattern, fn) { R.push([method, new RegExp("^" + pattern + "$"), fn]); }
  function int(v, d) { var n = parseInt(v, 10); return isNaN(n) ? (d === undefined ? 0 : d) : n; }
  function cents(v) { var n = parseFloat(String(v || "0").replace(",", ".")); if (isNaN(n)) throw new Problem("Valore non valido."); return Math.max(0, Math.round(n * 100)); }

  route("GET", "/", function () {
    var picks = []; menu(D.settings).forEach(function (c) { c.items.forEach(function (i) { if (i.tags.indexOf("consigliato") >= 0) picks.push(i); }); });
    return page("public/home.html", { picks: picks.slice(0, 4) });
  });
  route("GET", "/menu", function () { return page("public/menu.html", { menu: menu(D.settings) }); });
  function reserveCtx(extra) { return Object.assign({ ok: 0, error: "", form: {}, min_day: today(), max_day: addDays(today(), +D.settings.reservation_days_ahead) }, extra); }
  route("GET", "/prenota", function (q) { return page("public/prenota.html", reserveCtx({ ok: int(q.get("ok")) })); });
  route("POST", "/prenota", function (q, f) {
    if (f.get("website")) return go("/prenota?ok=1");
    try {
      addReservation(D.settings, f.get("name"), f.get("phone"), f.get("email"), f.get("day"), f.get("time"), int(f.get("people")), f.get("note"), "sito");
      return go("/prenota?ok=1");
    } catch (p) { if (!(p instanceof Problem)) throw p; return page("public/prenota.html", reserveCtx({ error: p.message, form: f.obj() }), p.status); }
  });
  route("GET", "/tavolo", function (q) { return page("public/tavolo.html", { number: q.get("n") || "" }); });
  route("POST", "/tavolo", function (q, f) {
    var n = parseInt(String(f.get("number") || "").trim(), 10);
    if (isNaN(n)) return go("/tavolo", "Scrivi il numero del tavolo.");
    return joinTable(D.settings, n, f.get("code") || "", int(f.get("covers")));
  });
  route("GET", "/t/(\\d+)", function (q, f, m) { return joinTable(D.settings, +m[1], q.get("c") || "", 0); });
  route("GET", "/ordina", function () {
    var found = tableToken();
    if (!found) { setJSON(TABLE_KEY, null); return go("/tavolo", "Inquadra il QR sul tavolo oppure inserisci numero e codice."); }
    var t = found[0], data = found[1], s = D.settings, sess = openSession(t.id);
    return page("public/ordina.html", { table: t, ask_covers: s.ask_covers === "1" && !data.cv && !(sess && sess.covers),
      data: { menu: menu(s), allergens: K.GLOBALS.ALLERGENS, tags: K.GLOBALS.TAGS, currency: s.currency, table: t.number,
        cover: money(+s.cover_charge_cents, s.currency), cover_cents: +s.cover_charge_cents } });
  });
  route("GET", "/api/tavolo/stato", function () {
    var found = tableToken(); if (!found) return tableClosed();
    var t = found[0], s = D.settings, sess = openSession(t.id);
    return json({ table: t.number, orders: sess ? ordersView(s, function (o) { return o.session_id === sess.id; }) : [],
      ordering: s.ordering_enabled === "1", bill_requested: !!(sess && sess.bill_requested), bill: sess ? bill(s, sess) : null,
      unavailable: D.items.filter(function (i) { return i.active && (!i.available || (i.stock !== null && i.stock <= 0)); }).map(function (i) { return i.id; }) });
  });
  route("POST", "/api/tavolo/ordine", function (q, f, m, body) {
    var found = tableToken(); if (!found) return tableClosed();
    var t = found[0], data = found[1], s = D.settings;
    if (s.ordering_enabled !== "1") throw new Problem("Gli ordini dal tavolo sono sospesi in questo momento: chiama il personale.", 409);
    var covers = int(body.covers) || data.cv || 0;
    var oid = placeOrder(s, t.id, body.lines || [], body.note || "", "tavolo", "", data.sid || null, covers);
    var sess = openSession(t.id);
    if (covers && !sess.covers) sess.covers = Math.min(covers, 99);
    data.sid = sess.id; setJSON(TABLE_KEY, data);
    return json({ order_id: oid }, 201);
  });
  route("POST", "/api/tavolo/coperti", function (q, f, m, body) {
    var found = tableToken(); if (!found) return tableClosed();
    var t = found[0], data = found[1], covers = Math.max(1, Math.min(int(body.covers, 1), 99)), sess = openSession(t.id);
    if (sess && !sess.covers) { sess.covers = covers; bump(); }
    data.cv = covers; setJSON(TABLE_KEY, data);
    return json({ ok: true });
  });
  route("POST", "/api/tavolo/chiama", function (q, f, m, body) {
    if (body.kind !== "cameriere" && body.kind !== "conto") throw new Problem("Richiesta non valida.");
    var found = tableToken(); if (!found) return tableClosed();
    var t = found[0], sess = openSession(t.id);
    if (body.kind === "conto" && !sess) throw new Problem("Non hai ancora ordinato nulla.", 409);
    if (!D.calls.some(function (c) { return c.table_id === t.id && c.kind === body.kind && !c.handled_at; }))
      ins("calls", { table_id: t.id, session_id: sess ? sess.id : null, kind: body.kind, created_at: fmt(now()), handled_at: null });
    if (body.kind === "conto") sess.bill_requested = 1;
    bump();
    return json({ ok: true });
  });

  route("GET", "/api/prenota/tavoli", function (q) {
    var s = D.settings, giorno = q.get("giorno") || "", ora = q.get("ora") || "", day;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(giorno) || !/^\d{2}:\d{2}$/.test(ora)) {
      var first = nextArrival(s);
      day = /^\d{4}-\d{2}-\d{2}$/.test(giorno) ? giorno : first[0];
      ora = day === first[0] ? first[1] : ((hours(s)[weekday(new Date(day + "T12:00:00"))][0] || ["20:00"])[0]);
    } else day = giorno;
    return json({ day: day, time: ora, minutes: +s.reservation_minutes || 120, open: canArrive(s, day, ora), tables: tableMap(s, day, ora) });
  });
  route("GET", "/api/prenota/tavoli/(\\d+)/orari", function (q, f, m) {
    var s = D.settings, t = byId("tables", +m[1]), day = /^\d{4}-\d{2}-\d{2}$/.test(q.get("giorno") || "") ? q.get("giorno") : today();
    if (!t || !t.active) throw new Problem("Tavolo non trovato.", 404);
    if (day > addDays(today(), +s.reservation_days_ahead)) return json({ day: day, times: [] });
    return json({ day: day, number: t.number, seats: t.seats, times: tableTimes(s, t.id, day) });
  });
  route("POST", "/api/prenota/tavolo", function (q, f, m, b) {
    if (b.website) return json({ ok: true });
    if (D.settings.table_booking !== "1") throw new Problem("La scelta del tavolo non è attiva: usa il modulo.", 409);
    var id = addReservation(D.settings, b.name || "", b.phone || "", b.email || "", String(b.day || ""), String(b.time || ""), int(b.people), b.note || "", "sito", int(b.table_id));
    return json({ ok: true, id: id }, 201);
  });
  route("POST", "/api/admin/prenotazioni", function (q, f, m, b) {
    var st = staffOf("prenotazioni");
    var id = addReservation(D.settings, b.name || "", b.phone || "", "", String(b.day || ""), String(b.time || ""), int(b.people), b.note || "", "telefono", int(b.table_id) || null);
    audit(st.name, "Prenotazione #" + id + " con tavolo dalla mappa");
    return json({ ok: true, id: id }, 201);
  });

  // personale
  route("GET", "/admin/login", function (q) {
    var names = D.staff.filter(function (x) { return x.active; }).map(function (x) { return x.name; });
    var nx = q.get("next") || "/admin";
    return page("admin/login.html", { names: names, next: nx.indexOf("/admin") === 0 ? nx : "/admin" });
  });
  route("POST", "/admin/login", function (q, f) {
    var nx = String(f.get("next") || "/admin"); if (nx.indexOf("/admin") !== 0) nx = "/admin";
    var st = D.staff.find(function (x) { return x.name === f.get("name") && x.active; });
    if (!st || st.pin !== String(f.get("pin") || "")) return go("/admin/login?next=" + encodeURIComponent(nx), "Nome o codice non corretti.");
    audit(st.name, "Accesso");
    setJSON(STAFF_KEY, { id: st.id, pin: st.pin, t: Date.now() });
    return go(nx);
  });
  route("POST", "/admin/logout", function () { setJSON(STAFF_KEY, null); return go("/admin/login", "Sei uscito."); });
  route("GET", "/admin", function () { var st = staffOf("haccp"); return go(st.role === "cucina" ? "/admin/cucina" : "/admin/sala"); });
  route("GET", "/admin/sala", function () { return adminPage(staffOf("sala"), "admin/sala.html"); });
  route("GET", "/admin/cucina", function (q) {
    var st = staffOf("cucina"), r = q.get("reparto") || "";
    return adminPage(st, "admin/cucina.html", { station: K.GLOBALS.STATIONS[r] ? r : "" });
  });
  route("GET", "/api/admin/stato", function (q) {
    staffOf("cucina");
    var rev = int(q.get("rev"), -1);
    if (+D.settings.rev === rev) return json({ rev: rev, same: true });
    return json(liveState(D.settings));
  });
  route("POST", "/api/admin/ordini/(\\d+)/stato", function (q, f, m, body) {
    var st = staffOf("cucina");
    if (body.status === "annullato" && st.role === "cucina") return json({ detail: "Solo la sala può annullare un ordine." }, 403);
    setOrderStatus(D.settings, +m[1], body.status, st.name); return json({ ok: true });
  });
  route("POST", "/api/admin/righe/(\\d+)/pronto", function (q, f, m, body) { staffOf("cucina"); setItemReady(+m[1], body.ready !== false); return json({ ok: true }); });
  route("POST", "/api/admin/chiamate/(\\d+)/fatto", function (q, f, m) {
    staffOf("sala"); var c = byId("calls", +m[1]); if (c) c.handled_at = fmt(now()); bump(); return json({ ok: true });
  });
  route("POST", "/api/admin/ordini-attivi", function (q, f, m, body) {
    var st = staffOf("sala"); D.settings.ordering_enabled = body.enabled ? "1" : "0";
    audit(st.name, "Ordini dal tavolo " + (body.enabled ? "attivati" : "sospesi")); bump(); return json({ ok: true });
  });
  route("POST", "/api/admin/piatti/(\\d+)/disponibile", function (q, f, m, body) {
    var st = staffOf("disponibilita"), it = byId("items", +m[1]);
    if (!it) return json({ detail: "Non trovato." }, 404);
    var available = !!body.available;
    if ("stock" in body) {
      var stock = body.stock === null || body.stock === "" ? null : Math.max(0, int(body.stock));
      it.stock = stock;
      if (stock !== null && stock > 0 && !("available" in body)) available = true;
      if (stock === 0) available = false;
    }
    it.available = available ? 1 : 0;
    audit(st.name, it.name + ": " + (available ? "disponibile" : "esaurito")); bump(); return json({ ok: true });
  });
  route("POST", "/api/admin/tavoli/(\\d+)/ordine", function (q, f, m, body) {
    var st = staffOf("tavoli");
    var oid = placeOrder(D.settings, +m[1], body.lines || [], body.note || "", "staff", st.name, null, int(body.covers));
    return json({ order_id: oid }, 201);
  });
  route("GET", "/admin/tavoli/(\\d+)", function (q, f, m) {
    var st = staffOf("tavoli"), s = D.settings, t = byId("tables", +m[1]);
    if (!t) return null;
    var sess = openSession(t.id), split = int(q.get("split"), 1);
    var free = D.tables.filter(function (x) { return x.active && x.id !== t.id && !openSession(x.id); }).sort(function (a, b) { return a.number - b.number; });
    return adminPage(st, "admin/tavolo.html", { t: t, sess: sess, split: split, bill: sess ? bill(s, sess, split) : null,
      split_rows: sess ? splitRows(s, sess.id) : [], payments: sess ? paymentsOf(s, sess.id) : [],
      orders: sess ? ordersView(s, function (o) { return o.session_id === sess.id; }) : [], just_paid: int(q.get("pagato")),
      free_tables: free, data: { menu: menu(s), table_id: t.id, currency: s.currency } });
  });
  route("POST", "/admin/tavoli/(\\d+)/([a-z-]+)", function (q, f, m) {
    var st = staffOf("tavoli"), s = D.settings, tid = +m[1], action = m[2], sess = openSession(tid), back = "/admin/tavoli/" + tid;
    try {
      if (action === "apri") { startSession(s, tid, int(f.get("covers")), st.name); return go(back, "Tavolo aperto."); }
      if (!sess) return go(back, "Il tavolo non è aperto.");
      if (action === "coperti") sess.covers = Math.max(0, Math.min(int(f.get("covers")), 99));
      else if (action === "sconto") { sess.discount_cents = cents(f.get("discount")); audit(st.name, "Sconto " + money(sess.discount_cents, s.currency)); }
      else if (action === "chiudi") { closeSession(s, sess.id, String(f.get("method") || ""), st.name); return go("/admin/sala", "Conto chiuso, tavolo libero."); }
      else if (action === "libera") { cancelSession(s, sess.id, st.name); return go("/admin/sala", "Tavolo liberato."); }
      else if (action === "sposta") { moveSession(s, sess.id, int(f.get("to")), st.name); return go("/admin/tavoli/" + int(f.get("to")), "Conto spostato."); }
      else if (action === "paga-piatti") {
        var picks = {}; f.keys().forEach(function (k) { if (k.indexOf("q_") === 0 && String(f.get(k)).trim()) picks[k.slice(2)] = int(f.get(k)); });
        var pid = payItems(s, sess.id, picks, int(f.get("covers")), String(f.get("method") || ""), st.name);
        return go(back + "?pagato=" + pid + "#dividi", "Pagamento registrato. Il resto del conto è ancora aperto.");
      } else if (action === "annulla-pagamento") { undoPayment(s, sess.id, int(f.get("payment_id")), st.name); return go(back + "#dividi", "Pagamento annullato: i piatti sono di nuovo da pagare."); }
      else if (action === "conto-richiesto") sess.bill_requested = 0;
      else return null;
      bump();
      return go(back, "Salvato.");
    } catch (p) { if (!(p instanceof Problem)) throw p; return go(back, p.message); }
  });
  route("GET", "/admin/tavoli/(\\d+)/preconto", function (q, f, m) {
    var st = staffOf("tavoli"), t = byId("tables", +m[1]), sess = t && openSession(t.id);
    if (!sess) return go("/admin/tavoli/" + m[1], "Il tavolo non ha un conto aperto.");
    return adminPage(st, "admin/preconto.html", { t: t, bill: bill(D.settings, sess, int(q.get("split"), 1)), when: fmt(now()).slice(0, 16) });
  });
  route("GET", "/admin/tavoli/(\\d+)/pagamenti/(\\d+)", function (q, f, m) {
    var st = staffOf("tavoli"), s = D.settings, p = byId("payments", +m[2]), t = byId("tables", +m[1]);
    if (!p || !t) return null;
    var pay = paymentsOf(s, p.session_id).find(function (x) { return x.id === p.id; });
    return adminPage(st, "admin/ricevuta.html", { t: t, pay: pay, cover_total: money(p.covers * +s.cover_charge_cents, s.currency) });
  });
  route("GET", "/admin/ordini/(\\d+)/comanda", function (q, f, m) {
    var st = staffOf("cucina"), o = ordersView(D.settings, function (x) { return x.id === +m[1]; })[0], r = q.get("reparto") || "";
    if (!o) return null;
    if (r) o.lines = o.lines.filter(function (l) { return l.station === r; });
    return adminPage(st, "admin/comanda.html", { o: o, station: K.GLOBALS.STATIONS[r] || "" });
  });
  route("GET", "/admin/ordini", function (q) {
    var st = staffOf("ordini"), s = D.settings, day = q.get("giorno") || today();
    var orders = ordersView(s, function (o) { return o.created_at.slice(0, 10) === day; }).reverse();
    var bills = D.sessions.filter(function (x) { return x.status === "chiuso" && x.closed_at.slice(0, 10) === day; })
      .sort(function (a, b) { return a.closed_at < b.closed_at ? 1 : -1; })
      .map(function (x) { return Object.assign({ number: byId("tables", x.table_id).number }, x); });
    return adminPage(st, "admin/ordini.html", { day: day, orders: orders, bills: bills });
  });
  route("GET", "/admin/menu", function () { return adminPage(staffOf("disponibilita"), "admin/menu.html", { menu: menu(D.settings, true) }); });
  route("GET", "/admin/menu/piatto/(\\d+)", function (q, f, m) {
    var st = staffOf("menu"), it = null;
    if (+m[1]) { var row = byId("items", +m[1]); if (!row) return null; it = itemDict(row, D.settings.currency); }
    return adminPage(st, "admin/piatto.html", { it: it, cats: D.categories.slice().sort(sortPos), cat_id: int(q.get("categoria")) });
  });
  route("POST", "/admin/menu/piatto/(\\d+)", function (q, f, m) {
    var st = staffOf("menu"), id = +m[1], back = "/admin/menu/piatto/" + id;
    try {
      if (f.get("delete")) { byId("items", id).active = 0; audit(st.name, "Tolto dal menu il piatto #" + id); bump(); return go("/admin/menu", "Piatto tolto dal menu."); }
      var name = String(f.get("name") || "").trim().slice(0, 100), price = cents(f.get("price"));
      if (!name) throw new Problem("Nome e prezzo sono obbligatori.");
      var stockRaw = String(f.get("stock") || "").trim(), station = String(f.get("station") || "cucina");
      var row = { category_id: int(f.get("category_id")), name: name, description: String(f.get("description") || "").trim().slice(0, 400), price_cents: price,
        allergens: f.getAll("allergens").filter(function (a) { return K.GLOBALS.ALLERGENS[a]; }).join(","),
        tags: f.getAll("tags").filter(function (a) { return K.GLOBALS.TAGS[a]; }).join(","),
        station: K.GLOBALS.STATIONS[station] ? station : "cucina", available: f.get("available") ? 1 : 0,
        stock: stockRaw ? Math.max(0, int(stockRaw)) : null, frozen: f.get("frozen") ? 1 : 0, position: int(f.get("position")), active: 1 };
      if (id) Object.assign(byId("items", id), row); else ins("items", Object.assign(row, { image: "" }));
      audit(st.name, "Modificato piatto «" + name + "»"); bump();
      return go("/admin/menu", "Piatto salvato.");
    } catch (p) { if (!(p instanceof Problem)) throw p; return go(back, p.message); }
  });
  route("POST", "/admin/menu/categorie", function (q, f) {
    var st = staffOf("menu"), action = f.get("action"), cid = int(f.get("id")), name = String(f.get("name") || "").trim().slice(0, 60);
    if (action === "add" && name) ins("categories", { name: name, position: D.categories.reduce(function (a, c) { return Math.max(a, c.position); }, 0) + 1, active: 1 });
    else if (action === "rename" && name) byId("categories", cid).name = name;
    else if (action === "toggle") { var c = byId("categories", cid); c.active = c.active ? 0 : 1; }
    else if (action === "up" || action === "down") {
      var cats = D.categories.slice().sort(sortPos), i = cats.findIndex(function (c) { return c.id === cid; }), j = action === "up" ? i - 1 : i + 1;
      if (j >= 0 && j < cats.length) { var tmp = cats[i]; cats[i] = cats[j]; cats[j] = tmp; }
      cats.forEach(function (c, pos) { c.position = pos; });
    }
    audit(st.name, "Categorie menu: " + action + " " + name); bump();
    return go("/admin/menu", "Categorie aggiornate.");
  });
  route("GET", "/admin/prenotazioni", function (q) {
    var st = staffOf("prenotazioni"), day = /^\d{4}-\d{2}-\d{2}$/.test(q.get("giorno") || "") ? q.get("giorno") : today();
    var rows = D.reservations.filter(function (r) { return r.day === day; }).sort(function (a, b) { return a.time < b.time ? -1 : a.time > b.time ? 1 : a.id - b.id; })
      .map(function (r) { var t = r.table_id && byId("tables", r.table_id); return Object.assign({ table_number: t ? t.number : null }, r); });
    var pending = D.reservations.filter(function (r) { return r.status === "richiesta" && r.day >= today(); }).sort(function (a, b) { return (a.day + a.time) < (b.day + b.time) ? -1 : 1; });
    return adminPage(st, "admin/prenotazioni.html", { day: day, rows: rows, pending: pending, today: today(),
      tables: D.tables.filter(function (t) { return t.active; }).sort(function (a, b) { return a.number - b.number; }),
      people: rows.filter(function (r) { return ["richiesta", "confermata", "arrivata"].indexOf(r.status) >= 0; }).reduce(function (a, r) { return a + r.people; }, 0),
      prev: addDays(day, -1), next: addDays(day, 1) });
  });
  route("POST", "/admin/prenotazioni", function (q, f) {
    var st = staffOf("prenotazioni"), day = String(f.get("day") || ""), back = "/admin/prenotazioni?giorno=" + day;
    try {
      if (f.get("action") === "add") { addReservation(D.settings, f.get("name"), f.get("phone"), "", day, String(f.get("time") || ""), int(f.get("people")), f.get("note"), "telefono"); return go(back, "Prenotazione aggiunta."); }
      var r = byId("reservations", int(f.get("id"))), status = String(f.get("status") || "");
      if (K.GLOBALS.RES_STATUS[status]) r.status = status;
      if (f.has("table_id")) r.table_id = int(f.get("table_id")) || null;
      audit(st.name, "Prenotazione #" + r.id + ": " + (status || "tavolo assegnato")); bump();
      return go(back, "Prenotazione aggiornata.");
    } catch (p) { if (!(p instanceof Problem)) throw p; return go(back, p.message); }
  });
  function range(q) {
    var a = q.get("dal") || today(), b = q.get("al") || a;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a) || !/^\d{4}-\d{2}-\d{2}$/.test(b)) { a = b = today(); }
    return b < a ? [b, a] : [a, b];
  }
  route("GET", "/admin/report", function (q) {
    var st = staffOf("report"), r = range(q), td = today(), first = td.slice(0, 8) + "01";
    return adminPage(st, "admin/report.html", { r: report(D.settings, r[0], r[1]),
      quick: { "Oggi": [td, td], "Ieri": [addDays(td, -1), addDays(td, -1)], "Ultimi 7 giorni": [addDays(td, -6), td], "Questo mese": [first, td] } });
  });
  function csv(rows) { return "\ufeff" + rows.map(function (r) { return r.map(function (c) { c = String(c == null ? "" : c); return /[;"\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(";"); }).join("\r\n") + "\r\n"; }
  function euro(c) { return (c / 100).toFixed(2).replace(".", ","); }
  route("GET", "/admin/report.csv", function (q) {
    staffOf("report"); var r = range(q), s = D.settings;
    var rows = [["Chiuso il", "Tavolo", "Coperti", "Sconto", "Totale", "Pagamenti"]];
    report(s, r[0], r[1]).sessions.forEach(function (x) {
      rows.push([x.closed_at, byId("tables", x.table_id).number, x.covers, euro(x.discount_cents), euro(x.total_cents),
        paymentsOf(s, x.id).map(function (p) { return p.method + " " + p.amount; }).join(" + ")]);
    });
    return { download: { name: "conti_" + r[0] + "_" + r[1] + ".csv", text: csv(rows) } };
  });
  route("GET", "/admin/haccp", function (q) {
    var st = staffOf("haccp"), month = (q.get("mese") || "").length === 7 ? q.get("mese") : today().slice(0, 7), td = today();
    return adminPage(st, "admin/haccp.html", { month: month, eq: D.haccp_equipment.slice(),
      logs: D.haccp.filter(function (l) { return l.day.slice(0, 7) === month; }).sort(function (a, b) { return (b.day + b.time) < (a.day + a.time) ? -1 : 1; }),
      done_today: D.haccp.filter(function (l) { return l.day === td; }).map(function (l) { return l.equipment; }),
      now_time: fmt(now()).slice(11, 16), today: td });
  });
  route("POST", "/admin/haccp", function (q, f) {
    var st = staffOf("haccp");
    function num(v) { var n = parseFloat(String(v || "").replace(",", ".")); if (isNaN(n)) throw new Problem("Scrivi una temperatura valida."); return n; }
    try {
      if (f.get("action") === "equipment") { if (st.role !== "admin") throw new Forbidden(); ins("haccp_equipment", { name: String(f.get("name") || "").trim().slice(0, 60), min_c: num(f.get("min")), max_c: num(f.get("max")) }); return go("/admin/haccp", "Apparecchio aggiunto."); }
      if (f.get("action") === "remove_equipment" && st.role === "admin") { D.haccp_equipment = D.haccp_equipment.filter(function (e) { return e.id !== int(f.get("id")); }); return go("/admin/haccp", "Apparecchio tolto (le registrazioni restano)."); }
      var eq = byId("haccp_equipment", int(f.get("equipment_id"))), temp = num(f.get("temperature"));
      var ok = eq.min_c <= temp && temp <= eq.max_c, action = String(f.get("action_taken") || "").trim().slice(0, 300);
      if (!ok && !action) return go("/admin/haccp", temp + " °C è fuori dai limiti di " + eq.name + ": scrivi l'azione correttiva.");
      ins("haccp", { day: today(), time: fmt(now()).slice(11, 16), equipment: eq.name, temperature: temp, ok: ok ? 1 : 0, action: action, operator: st.name });
      return go("/admin/haccp", "Temperatura registrata.");
    } catch (p) { if (!(p instanceof Problem)) throw p; return go("/admin/haccp", p.message); }
  });
  route("GET", "/admin/haccp.csv", function (q) {
    staffOf("haccp"); var mese = q.get("mese") || "";
    var rows = [["Data", "Ora", "Apparecchio", "Temperatura °C", "Conforme", "Azione correttiva", "Operatore"]];
    D.haccp.filter(function (l) { return l.day.slice(0, 7) === mese; }).sort(function (a, b) { return (a.day + a.time) < (b.day + b.time) ? -1 : 1; })
      .forEach(function (l) { rows.push([l.day, l.time, l.equipment, String(l.temperature).replace(".", ","), l.ok ? "Sì" : "No", l.action, l.operator]); });
    return { download: { name: "haccp_" + mese + ".csv", text: csv(rows) } };
  });
  var FIELDS = ["name", "tagline", "about", "address", "phone", "email", "whatsapp", "instagram", "facebook", "closed_note", "theme_primary", "theme_bg", "currency", "timezone"];
  var FLAGS = ["require_table_code", "staff_opens_tables", "ask_covers", "reservations_enabled", "table_booking", "preview"];
  route("GET", "/admin/impostazioni", function () {
    var st = staffOf("impostazioni"), h = hours(D.settings), edit = [];
    for (var d = 0; d < 7; d++) edit.push(h[d].concat([["", ""], ["", ""]]).slice(0, 2));
    return adminPage(st, "admin/impostazioni.html", { weekdays: K.WEEKDAYS, hours_edit: edit,
      tables: D.tables.slice().sort(function (a, b) { return a.number - b.number; }),
      staff_list: D.staff.slice().sort(function (a, b) { return b.active - a.active || a.role.localeCompare(b.role) || a.name.localeCompare(b.name); }) });
  });
  route("POST", "/admin/impostazioni", function (q, f) {
    var st = staffOf("impostazioni"), s = D.settings, part = String(f.get("part") || ""), anchor = "/admin/impostazioni#" + part.split("_")[0];
    try {
      if (part === "general") {
        FIELDS.forEach(function (k) { if (f.has(k)) s[k] = String(f.get(k) || "").trim().slice(0, 2000); });
        FLAGS.forEach(function (k) { s[k] = f.get(k) ? "1" : "0"; });
        s.cover_charge_cents = String(cents(f.get("cover")));
        ["reservation_max_people", "reservation_days_ahead", "reservation_minutes"].forEach(function (k) { s[k] = String(Math.max(1, int(f.get(k), 1))); });
        var hh = {};
        for (var d = 0; d < 7; d++) { var ranges = []; for (var i = 0; i < 2; i++) { var a = f.get("h" + d + "_" + i + "_a"), b = f.get("h" + d + "_" + i + "_b"); if (a && b) ranges.push([a, b]); } hh[d] = ranges; }
        s.hours = JSON.stringify(hh);
      } else if (part === "table_add") {
        var num = int(f.get("number"));
        if (!num || D.tables.some(function (t) { return t.number === num; })) throw new Problem("Esiste già.");
        ins("tables", { number: num, area: String(f.get("area") || "Sala").slice(0, 40), seats: int(f.get("seats"), 4), code: String(2000 + Math.floor(Math.random() * 7000)).replace(/[01]/g, "5"), active: 1 });
      } else if (part === "table_edit") {
        var t = byId("tables", int(f.get("id")));
        if (f.get("new_code")) t.code = String(2000 + Math.floor(Math.random() * 7000)).replace(/[01]/g, "5");
        else if (f.get("toggle")) { if (openSession(t.id)) throw new Problem("Il tavolo ha un conto aperto."); t.active = t.active ? 0 : 1; }
        else {
          var n2 = int(f.get("number"));
          if (D.tables.some(function (x) { return x.number === n2 && x.id !== t.id; })) throw new Problem("Esiste già.");
          t.number = n2; t.area = String(f.get("area") || "Sala").slice(0, 40); t.seats = int(f.get("seats"), 4);
        }
      } else if (part === "staff_add") {
        var pin = String(f.get("pin") || ""), role = String(f.get("role") || ""), nm = String(f.get("name") || "").trim().slice(0, 40);
        if (pin.length < 4) throw new Problem("Il codice deve avere almeno 4 caratteri.");
        if (!K.GLOBALS.ROLES[role]) throw new Problem("Ruolo non valido.");
        if (D.staff.some(function (x) { return x.name === nm; })) throw new Problem("Esiste già.");
        ins("staff", { name: nm, role: role, pin: pin, active: 1 });
      } else if (part === "staff_edit") {
        var p = byId("staff", int(f.get("id"))), admins = D.staff.filter(function (x) { return x.role === "admin" && x.active; }).length;
        if (f.get("toggle")) { if (p.role === "admin" && p.active && admins <= 1) throw new Problem("Serve almeno un titolare attivo."); p.active = p.active ? 0 : 1; }
        else if (f.get("pin")) { if (String(f.get("pin")).length < 4) throw new Problem("Il codice deve avere almeno 4 caratteri."); p.pin = String(f.get("pin")); }
      }
      audit(st.name, "Impostazioni: " + part); bump();
      return go(anchor, "Salvato.");
    } catch (e) { if (!(e instanceof Problem)) throw e; return go(anchor, e.message); }
  });
  function qrSvg(text) {
    var qr = qrcode(0, "M"); qr.addData(text); qr.make();
    return new nunjucks.runtime.SafeString(qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true }));
  }
  function siteBase() { return location.href.split("#")[0]; }
  route("GET", "/admin/qr", function () {
    var st = staffOf("impostazioni"), s = D.settings, base = siteBase();
    var cards = D.tables.filter(function (t) { return t.active; }).sort(function (a, b) { return a.number - b.number; }).map(function (t) {
      var url = base + "#/t/" + t.number + (s.require_table_code === "1" ? "?c=" + t.code : "");
      return { t: t, svg: qrSvg(url), url: url };
    });
    return adminPage(st, "admin/qr.html", { cards: cards, base: base });
  });
  route("GET", "/admin/registro", function () {
    return adminPage(staffOf("registro"), "admin/registro.html", { rows: D.audit.slice().reverse().slice(0, 300) });
  });

  // ---------- Motore: indirizzi nel "#", moduli, fetch ----------
  var CUR = { path: "/", query: "" };
  function split(route) {
    var anchor = "", i = route.indexOf("#");
    if (i >= 0) { anchor = route.slice(i + 1); route = route.slice(0, i); }
    var qi = route.indexOf("?");
    return { path: qi >= 0 ? route.slice(0, qi) : route, query: qi >= 0 ? route.slice(qi + 1) : "", anchor: anchor };
  }
  function FormLike(pairs) {
    this.p = pairs;
    this.get = function (k) { var x = pairs.find(function (e) { return e[0] === k; }); return x ? x[1] : null; };
    this.getAll = function (k) { return pairs.filter(function (e) { return e[0] === k; }).map(function (e) { return e[1]; }); };
    this.has = function (k) { return pairs.some(function (e) { return e[0] === k; }); };
    this.keys = function () { return pairs.map(function (e) { return e[0]; }); };
    this.obj = function () { var o = {}; pairs.forEach(function (e) { o[e[0]] = e[1]; }); return o; };
  }
  function handle(method, url, form, body) {
    load();
    var u = split(url);
    CUR = { path: u.path, query: u.query };
    var q = new URLSearchParams(u.query);
    for (var i = 0; i < R.length; i++) {
      if (R[i][0] !== method) continue;
      var m = u.path.match(R[i][1]);
      if (!m) continue;
      try {
        var res = R[i][2](q, form || new FormLike([]), m, body || {});
        save();
        if (res) return res;
        break;
      } catch (e) {
        save();
        if (e instanceof NeedLogin) return u.path.indexOf("/api/") === 0 ? json({ detail: "Accesso scaduto: entra di nuovo.", login: true }, 401) : go("/admin/login?next=" + encodeURIComponent(u.path));
        if (e instanceof Forbidden) return u.path.indexOf("/api/") === 0 ? json({ detail: "Non hai accesso." }, 403) : page("public/404.html", { message: "Non hai accesso a questa sezione." }, 403);
        if (e instanceof Problem) return json({ detail: e.message }, e.status);
        throw e;
      }
    }
    return u.path.indexOf("/api/") === 0 ? json({ detail: "Non trovato." }, 404) : page("public/404.html", {}, 404);
  }

  var realFetch = window.fetch.bind(window);
  window.fetch = function (url, opts) {
    url = String(url);
    if (url.indexOf("/api/") !== 0) return realFetch(url, opts);
    opts = opts || {};
    var body = {}; try { body = opts.body ? JSON.parse(opts.body) : {}; } catch (e) {}
    var res = handle((opts.method || "GET").toUpperCase(), url, null, body);
    if (res.redirect) res = json({ detail: "Accesso scaduto.", login: true }, 401);
    return Promise.resolve(new Response(JSON.stringify(res.json), { status: res.status, headers: { "Content-Type": "application/json" } }));
  };

  // timer e ascoltatori delle pagine: si fermano quando si cambia pagina
  var timers = [], listeners = [];
  var origSI = window.setInterval.bind(window), origST = window.setTimeout.bind(window);
  window.setInterval = function () { var id = origSI.apply(null, arguments); timers.push(id); return id; };
  window.setTimeout = function () { var id = origST.apply(null, arguments); timers.push(id); return id; };
  function cleanup() {
    timers.forEach(function (id) { clearInterval(id); clearTimeout(id); }); timers = [];
    listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); }); listeners = [];
  }

  function rewrite(html) {
    return html.replace(/(=")\/static\//g, "$1static/").replace(/href="\/(?!\/)/g, 'href="#/');
  }
  function show(res, anchor) {
    if (res.redirect) { navigate(res.redirect, true); return; }
    if (res.download) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([res.download.text], { type: "text/csv;charset=utf-8" }));
      a.download = res.download.name; document.body.appendChild(a); a.click(); a.remove();
      return;
    }
    cleanup();
    var doc = new DOMParser().parseFromString(rewrite(res.html), "text/html");
    document.title = doc.title;
    document.documentElement.lang = doc.documentElement.lang || "it";
    var head = document.head;
    Array.prototype.slice.call(head.querySelectorAll("[data-page]")).forEach(function (n) { n.remove(); });
    Array.prototype.forEach.call(doc.head.children, function (n) {
      if (n.tagName === "TITLE") return;
      var c = document.importNode(n, true); c.setAttribute("data-page", ""); head.appendChild(c);
    });
    var body = document.importNode(doc.body, true);
    var scripts = Array.prototype.slice.call(body.querySelectorAll("script"));
    scripts.forEach(function (s) { s.remove(); });
    var onload = body.getAttribute("onload"); body.removeAttribute("onload");
    document.body.replaceWith(body);
    addDemoUi();
    window.scrollTo(0, 0);
    // script delle pagine, nello stesso ordine del server
    var chain = Promise.resolve();
    scripts.forEach(function (old) {
      chain = chain.then(function () {
        return new Promise(function (done) {
          var s = document.createElement("script");
          Array.prototype.forEach.call(old.attributes, function (a) { if (a.name !== "defer") s.setAttribute(a.name, a.value); });
          if (old.src) { s.onload = s.onerror = function () { done(); }; s.src = old.getAttribute("src"); document.body.appendChild(s); }
          else { s.textContent = old.textContent; document.body.appendChild(s); done(); }
        });
      });
    });
    chain.then(function () {
      if (anchor) { var el = document.getElementById(anchor); if (el) el.scrollIntoView(); }
      if (onload && onload.indexOf("print") >= 0) origST(function () { window.print(); }, 500);
    });
  }
  function current() { return location.hash.indexOf("#/") === 0 ? location.hash.slice(1) : "/"; }
  var lastRoute = null;
  function navigate(url, replace) {
    var target = "#" + url;
    if (location.hash === target) { render(); return; }
    if (replace) { history.replaceState(null, "", target); render(); } else location.hash = target;
  }
  function render() {
    var r = current();
    lastRoute = r;
    var u = split(r);
    show(handle("GET", u.path + (u.query ? "?" + u.query : "")), u.anchor);
  }
  window.addEventListener("hashchange", function () {
    var h = location.hash;
    if (h.indexOf("#/") === 0) { render(); return; }
    // ancora interna (es. #cat-3): scorri senza cambiare pagina
    var el = document.getElementById(h.slice(1));
    history.replaceState(null, "", "#" + (lastRoute || "/"));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  });
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (e.defaultPrevented || (form.getAttribute("method") || "").toLowerCase() === "dialog") return;
    e.preventDefault();
    var action = form.getAttribute("action");
    var pairs = [];
    new FormData(form, e.submitter).forEach(function (v, k) { if (typeof v === "string") pairs.push([k, v]); });
    if ((form.getAttribute("method") || "get").toLowerCase() === "get") {
      var path = action ? action.replace(/^#/, "") : split(lastRoute || "/").path;
      navigate(path + "?" + new URLSearchParams(pairs).toString());
      return;
    }
    var res = handle("POST", action.replace(/^#/, ""), new FormLike(pairs));
    if (res.redirect) navigate(res.redirect); else show(res);
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href*='.csv']");
    if (!a) return;
    e.preventDefault();
    show(handle("GET", a.getAttribute("href").replace(/^#/, "")));
  });
  // form.submit() dei menu a tendina: passa dallo stesso percorso degli altri invii
  HTMLFormElement.prototype.submit = function () { this.requestSubmit(); };
  window.DEMO = { reload: render, go: function (u) { navigate(u); } };

  // ---------- Guida della demo ----------
  function addDemoUi() {
    var path = CUR.path;
    var ribbon = document.querySelector(".ribbon");
    if (ribbon) ribbon.textContent = "Demo · i dati restano solo in questo browser";
    var b = document.createElement("button");
    b.type = "button"; b.className = "demo-fab" + (path === "/ordina" ? " up" : ""); b.textContent = "Demo";
    b.setAttribute("aria-haspopup", "dialog");
    b.addEventListener("click", openGuide);
    document.body.appendChild(b);
    if (path === "/tavolo") {
      var box = document.createElement("div"); box.className = "demo-tables wrap narrow";
      box.innerHTML = "<p><strong>Demo:</strong> tocca un tavolo per simulare la scansione del suo QR.</p>";
      var list = document.createElement("div");
      D.tables.filter(function (t) { return t.active; }).sort(function (x, y) { return x.number - y.number; }).forEach(function (t) {
        var l = document.createElement("a"); l.href = "#/t/" + t.number + "?c=" + t.code; l.textContent = "Tavolo " + t.number; list.appendChild(l);
      });
      box.appendChild(list);
      var main = document.querySelector("main"); if (main) main.appendChild(box);
    }
    if (path === "/admin/login") {
      var hint = document.createElement("p"); hint.className = "demo-hint";
      hint.innerHTML = "Codici della demo: <b>Titolare 123456</b> · Sala demo 1111 · Cucina demo 2222";
      var f = document.querySelector(".login-box"); if (f) f.appendChild(hint);
    }
    var img = document.querySelector("input[type=file][name=image]");
    if (img) { var lab = img.closest("label"); if (lab) lab.remove(); }
  }
  function openGuide() {
    var d = document.createElement("dialog"); d.className = "demo-guide";
    d.innerHTML = '<form method="dialog"><h2>Demo del ristorante</h2>' +
      "<p>Tutto gira in questo browser: ordini, conti e prenotazioni restano qui e si condividono tra le schede aperte, non tra dispositivi diversi.</p>" +
      "<p><b>Prova così:</b> apri in una scheda il tavolo del cliente e in un'altra la sala. Ordina dal tavolo e guarda la comanda arrivare.</p>" +
      '<ul><li><a href="#/tavolo" target="_blank">Cliente al tavolo</a> (nuova scheda)</li><li><a href="#/admin/sala" target="_blank">Sala</a> · <a href="#/admin/cucina" target="_blank">Cucina</a> · <a href="#/admin/report" target="_blank">Report</a></li><li><a href="#/">Sito del ristorante</a></li></ul>' +
      "<p>Codici: <b>Titolare 123456</b>, Sala demo 1111, Cucina demo 2222.</p>" +
      '<p class="demo-actions"><button type="button" class="demo-reset">Ricomincia da capo</button><button value="close">Chiudi</button></p></form>';
    document.body.appendChild(d);
    d.querySelector(".demo-reset").addEventListener("click", function () {
      if (!confirm("Cancellare ordini, conti e modifiche della demo e ripartire dai dati di esempio?")) return;
      localStorage.removeItem(KEY); localStorage.removeItem(STAFF_KEY); localStorage.removeItem(TABLE_KEY);
      try { Object.keys(sessionStorage).forEach(function (k) { if (k.indexOf("cart-") === 0) sessionStorage.removeItem(k); }); } catch (e) {}
      d.close(); navigate("/");
    });
    d.querySelectorAll("a:not([target])").forEach(function (a) { a.addEventListener("click", function () { d.close(); }); });
    d.addEventListener("close", function () { d.remove(); });
    d.showModal();
  }

  // altre schede: quando cambiano i dati, le schermate in tempo reale si aggiornano da sole al prossimo controllo
  load();
  // ascoltatori aggiunti dagli script delle pagine: tenuti da parte per toglierli al cambio pagina
  var origDocAdd = document.addEventListener.bind(document), origWinAdd = window.addEventListener.bind(window);
  document.addEventListener = function (t, fn, o) { listeners.push([document, t, fn, o]); return origDocAdd(t, fn, o); };
  window.addEventListener = function (t, fn, o) { listeners.push([window, t, fn, o]); return origWinAdd(t, fn, o); };
  render();
})();
