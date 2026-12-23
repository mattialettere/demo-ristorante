// Mappa dei tavoli: stato per giorno e ora, e prenotazione di un tavolo libero scegliendo l'orario.
(function () {
  "use strict";
  document.querySelectorAll(".tmap").forEach(function (box) {
    var staff = box.dataset.mode === "staff";
    var $ = function (s) { return box.querySelector(s); };
    var dayIn = $(".tmap-day"), timeIn = $(".tmap-time"), areas = $(".tmap-areas"), status = $(".tmap-status");
    var dlg = $(".tmap-dlg"), form = $(".tmap-form"), timesBox = $(".tmap-times"), timesMsg = $(".tmap-times-msg");
    var send = $(".tmap-send"), err = $(".tmap-error"), done = $(".tmap-done");
    var table = null, chosen = null, maxPeople = +box.dataset.people || 12, seq = 0, mapSeq = 0;
    var LABEL = { libero: "libero", in_uso: "in uso", prenotato: "prenotato", chiuso: "—" };

    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function getJSON(url) {
      return fetch(url, { cache: "no-store" }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.detail || "Errore"); return j; });
      });
    }
    function load() {
      status.textContent = "Caricamento…";
      var mine = ++mapSeq;
      var url = timeIn.value ? "/api/prenota/tavoli?giorno=" + dayIn.value + "&ora=" + timeIn.value
        : "/api/prenota/tavoli" + (staff ? "?giorno=" + dayIn.value : "");   // sul sito: il primo orario utile
      getJSON(url).then(function (m) {
        if (mine !== mapSeq) return;
        if (!timeIn.value) { timeIn.value = m.time; dayIn.value = m.day; }
        areas.innerHTML = "";
        var groups = {};
        m.tables.forEach(function (t) { (groups[t.area] = groups[t.area] || []).push(t); });
        Object.keys(groups).forEach(function (a) {
          areas.appendChild(el("h3", "tmap-area", a));
          var grid = el("div", "tmap-grid");
          groups[a].forEach(function (t) {
            var st = m.open || t.state === "in_uso" ? t.state : "chiuso";
            var b = el("button", "tbl t-" + st); b.type = "button";
            b.appendChild(el("strong", "", t.number));
            b.appendChild(el("span", "", t.seats + " posti"));
            b.appendChild(el("small", "", LABEL[st]));
            b.setAttribute("aria-label", "Tavolo " + t.number + ", " + t.seats + " posti, " + LABEL[st]);
            b.addEventListener("click", function () {
              if (st === "libero" || st === "chiuso") open(t);
              else status.textContent = "Tavolo " + t.number + ": " + (t.state === "in_uso" ? "in uso adesso." : "già prenotato a quell'ora" +
                (t.booked.length ? " (prenotazioni alle " + t.booked.join(", ") + ")" : "") + ".") + " Scegli un tavolo verde o un altro orario.";
            });
            grid.appendChild(b);
          });
          areas.appendChild(grid);
        });
        var free = m.tables.filter(function (t) { return t.state === "libero"; }).length;
        status.textContent = m.open ? free + " tavoli liberi alle " + m.time + " (un tavolo resta occupato circa " + Math.round(m.minutes / 6) / 10 + " ore)."
          : "A quell'ora non si può prenotare (chiuso o già passato): scegli un altro orario, oppure tocca un tavolo per vedere i suoi orari liberi.";
      }).catch(function (e) { status.textContent = e.message; });
    }
    function open(t) {
      table = t; chosen = null;
      dlg.querySelector("h2").textContent = "Tavolo " + t.number;
      $(".tmap-seats").textContent = t.area + " · " + t.seats + " posti";
      form.day.value = dayIn.value;
      form.people.max = Math.min(t.seats, staff ? 99 : maxPeople);
      if (+form.people.value > +form.people.max) form.people.value = form.people.max;
      err.textContent = ""; done.hidden = true; send.hidden = false;
      Array.prototype.forEach.call(form.elements, function (x) { if (x.name && x.name !== "day" && x.name !== "people") x.disabled = false; });
      times();
      dlg.showModal();
    }
    function times() {
      chosen = null; updateSend();
      timesBox.innerHTML = ""; timesMsg.textContent = "Caricamento…";
      var mine = ++seq;
      getJSON("/api/prenota/tavoli/" + table.id + "/orari?giorno=" + form.day.value).then(function (r) {
        if (mine !== seq) return;                      // è arrivata una risposta più nuova
        timesBox.innerHTML = "";
        timesMsg.textContent = r.times.length ? "" : "Nessun orario libero per questo tavolo in quel giorno.";
        r.times.forEach(function (h) {
          var b = el("button", "time", h); b.type = "button"; b.setAttribute("aria-pressed", String(h === timeIn.value));
          if (h === timeIn.value) chosen = h;
          b.addEventListener("click", function () {
            timesBox.querySelectorAll(".time").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
            chosen = h; updateSend();
          });
          timesBox.appendChild(b);
        });
        updateSend();
      }).catch(function (e) { timesMsg.textContent = e.message; });
    }
    function updateSend() {
      send.disabled = !chosen;
      send.textContent = chosen ? (staff ? "Prenota il tavolo " : "Richiedi il tavolo ") + table.number + " alle " + chosen : "Scegli un orario";
    }
    form.day.addEventListener("change", times);
    send.addEventListener("click", function () {
      err.textContent = "";
      if (!form.reportValidity()) return;
      var body = { table_id: table.id, day: form.day.value, time: chosen, people: +form.people.value, name: form.name.value,
                   phone: form.phone.value, email: form.email ? form.email.value : "", note: form.note.value, website: form.website.value };
      send.disabled = true;
      fetch(staff ? "/api/admin/prenotazioni" : "/api/prenota/tavolo", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.detail || "Errore"); return j; }); })
        .then(function () {
          send.hidden = true; done.hidden = false;
          done.textContent = staff ? "Prenotazione salvata: tavolo " + table.number + ", " + form.day.value + " alle " + chosen + "."
            : "Richiesta inviata: tavolo " + table.number + " il " + form.day.value.split("-").reverse().join("/") + " alle " + chosen + ". Ti richiamiamo per confermare.";
          if (staff) setTimeout(function () { window.DEMO.reload(); }, 1200); else { form.reset(); load(); }
        })
        .catch(function (e) { err.textContent = e.message; send.disabled = false; times(); });
    });
    dayIn.addEventListener("change", load);
    timeIn.addEventListener("change", load);
    load();
  });
})();
