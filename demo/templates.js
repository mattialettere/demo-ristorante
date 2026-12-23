(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/base.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!doctype html>\n<html lang=\"it\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"robots\" content=\"noindex, nofollow\">\n<title>";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
output += t_1;
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</title>\n<style>:root{--primary:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"theme_primary"), env.opts.autoescape);
output += "}</style>\n<link rel=\"stylesheet\" href=\"/static/css/admin.css?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\">\n</head>\n<body class=\"";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body_class"))(env, context, frame, runtime, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
output += t_3;
output += "\">\n";
if(runtime.contextOrFrameLookup(context, frame, "me")) {
output += "<header class=\"bar\">\n  <a class=\"logo\" href=\"/admin\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</a>\n  <nav class=\"tabs\" aria-label=\"Sezioni\">\n";
var t_5;
t_5 = [["sala","/admin/sala","Sala"],["cucina","/admin/cucina","Cucina e bar"],["ordini","/admin/ordini","Storico"],["prenotazioni","/admin/prenotazioni","Prenotazioni"],["disponibilita","/admin/menu","Menu"],["haccp","/admin/haccp","HACCP"],["report","/admin/report","Report"],["impostazioni","/admin/impostazioni","Impostazioni"]];
frame.set("items", t_5, true);
if(frame.topLevel) {
context.setVariable("items", t_5);
}
if(frame.topLevel) {
context.addExport("items", t_5);
}
frame = frame.push();
var t_8 = runtime.contextOrFrameLookup(context, frame, "items");
if(t_8) {t_8 = runtime.fromIterator(t_8);
var t_6;
if(runtime.isArray(t_8)) {
var t_7 = t_8.length;
for(t_6=0; t_6 < t_8.length; t_6++) {
var t_9 = t_8[t_6][0];
frame.set("[object Object]", t_8[t_6][0]);
var t_10 = t_8[t_6][1];
frame.set("[object Object]", t_8[t_6][1]);
var t_11 = t_8[t_6][2];
frame.set("[object Object]", t_8[t_6][2]);
frame.set("loop.index", t_6 + 1);
frame.set("loop.index0", t_6);
frame.set("loop.revindex", t_7 - t_6);
frame.set("loop.revindex0", t_7 - t_6 - 1);
frame.set("loop.first", t_6 === 0);
frame.set("loop.last", t_6 === t_7 - 1);
frame.set("loop.length", t_7);
if((lineno = 20, colno = 49, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, [t_9]))) {
output += "      <a href=\"";
output += runtime.suppressValue(t_10, env.opts.autoescape);
output += "\"";
if((lineno = 21, colno = 47, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "path")),"startswith"), "path[\"startswith\"]", context, [t_10]))) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_11, env.opts.autoescape);
output += "</a>\n";
;
}
;
}
} else {
t_6 = -1;
var t_7 = runtime.keys(t_8).length;
for(var t_12 in t_8) {
t_6++;
var t_13 = t_8[t_12];
frame.set("area", t_12);
frame.set("href", t_13);
frame.set("loop.index", t_6 + 1);
frame.set("loop.index0", t_6);
frame.set("loop.revindex", t_7 - t_6);
frame.set("loop.revindex0", t_7 - t_6 - 1);
frame.set("loop.first", t_6 === 0);
frame.set("loop.last", t_6 === t_7 - 1);
frame.set("loop.length", t_7);
if((lineno = 20, colno = 49, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, [t_12]))) {
output += "      <a href=\"";
output += runtime.suppressValue(t_13, env.opts.autoescape);
output += "\"";
if((lineno = 21, colno = 47, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "path")),"startswith"), "path[\"startswith\"]", context, [t_13]))) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_11, env.opts.autoescape);
output += "</a>\n";
;
}
;
}
}
}
frame = frame.pop();
output += "  </nav>\n  <form method=\"post\" action=\"/admin/logout\" class=\"who\">\n    <span>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "me")),"name"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ROLES")),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "me")),"role")), env.opts.autoescape);
output += "</span>\n    <button class=\"btn btn-small btn-ghost\">Esci</button>\n  </form>\n</header>\n";
;
}
if(runtime.contextOrFrameLookup(context, frame, "flash")) {
output += "<p class=\"flash\" role=\"status\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "flash"), env.opts.autoescape);
output += "</p>";
;
}
output += "<main class=\"main\">";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_15,t_14) {
if(t_15) { cb(t_15); return; }
output += t_14;
output += "</main>\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_17,t_16) {
if(t_17) { cb(t_17); return; }
output += t_16;
output += "</body>\n</html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 10;
var output = "";
try {
var frame = frame.push(true);
output += "Dashboard";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body_class(env, context, frame, runtime, cb) {
var lineno = 10;
var colno = 16;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 31;
var colno = 22;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 32;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_body_class: b_body_class,
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/comanda.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!doctype html>\n<html lang=\"it\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Comanda ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "o")),"id"), env.opts.autoescape);
output += "</title><link rel=\"stylesheet\" href=\"/static/css/print.css?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\"></head>\n<body onload=\"window.print()\">\n<div class=\"ticket\">\n  <p class=\"big\">TAVOLO ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "o")),"table"), env.opts.autoescape);
output += "</p>\n  <p>Comanda n. ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "o")),"id"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "o")),"time"), env.opts.autoescape);
if(runtime.contextOrFrameLookup(context, frame, "station")) {
output += " · ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "station"), env.opts.autoescape);
;
}
output += "</p>\n  <p>";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "o")),"source") == "tavolo"?"Dal telefono":"Inserita da " + "" + runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "o")),"staff")), env.opts.autoescape);
output += "</p>\n  <table>\n";
frame = frame.push();
var t_3 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "o")),"lines");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("l", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "<tr><td class=\"qty\">";
output += runtime.suppressValue(runtime.memberLookup((t_4),"qty"), env.opts.autoescape);
output += "×</td><td><strong>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"name"), env.opts.autoescape);
output += "</strong>";
if(runtime.memberLookup((t_4),"note")) {
output += "<br>→ ";
output += runtime.suppressValue(runtime.memberLookup((t_4),"note"), env.opts.autoescape);
;
}
output += "</td></tr>";
;
}
}
frame = frame.pop();
output += "  </table>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "o")),"note")) {
output += "<p><strong>Nota:</strong> ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "o")),"note"), env.opts.autoescape);
output += "</p>";
;
}
output += "</div>\n</body></html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/cucina.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/cucina.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body_class"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_11,t_10) {
if(t_11) { cb(t_11); return; }
output += t_10;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Cucina e bar";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body_class(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "kds";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"live-head\">\n  <h1>";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "station")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "STATIONS")),runtime.contextOrFrameLookup(context, frame, "station")):"Tutti i reparti"), env.opts.autoescape);
output += "</h1>\n  <div class=\"live-tools\">\n    <nav class=\"seg\" aria-label=\"Reparto\">\n      <a href=\"/admin/cucina\"";
if(!runtime.contextOrFrameLookup(context, frame, "station")) {
output += " aria-current=\"page\"";
;
}
output += ">Tutti</a>\n";
frame = frame.push();
var t_14 = env.getFilter("items").call(context, runtime.contextOrFrameLookup(context, frame, "STATIONS"));
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_12;
if(runtime.isArray(t_14)) {
var t_13 = t_14.length;
for(t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12][0];
frame.set("[object Object]", t_14[t_12][0]);
var t_16 = t_14[t_12][1];
frame.set("[object Object]", t_14[t_12][1]);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<a href=\"/admin/cucina?reparto=";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "station") == t_15) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_16, env.opts.autoescape);
output += "</a>";
;
}
} else {
t_12 = -1;
var t_13 = runtime.keys(t_14).length;
for(var t_17 in t_14) {
t_12++;
var t_18 = t_14[t_17];
frame.set("k", t_17);
frame.set("label", t_18);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<a href=\"/admin/cucina?reparto=";
output += runtime.suppressValue(t_17, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "station") == t_17) {
output += " aria-current=\"page\"";
;
}
output += ">";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += "</a>";
;
}
}
}
frame = frame.pop();
output += "    </nav>\n    <button class=\"btn btn-small btn-ghost\" id=\"sound\" type=\"button\">🔔 Attiva suono</button>\n    <button class=\"btn btn-small btn-ghost\" id=\"full\" type=\"button\">Schermo intero</button>\n    <span class=\"conn\" id=\"conn\"></span>\n  </div>\n</div>\n<p class=\"muted small\">Tocca un piatto quando è pronto. Quando tutti i piatti di una comanda sono pronti, la sala lo vede subito.</p>\n<div class=\"kds-grid\" id=\"orders\"></div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 19;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<script>window.LIVE = {mode: \"cucina\", station: \"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "station"), env.opts.autoescape);
output += "\", role: \"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "me")),"role"), env.opts.autoescape);
output += "\"};</script>\n<script src=\"/static/js/live.js?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\" defer></script>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_body_class: b_body_class,
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/haccp.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/haccp.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "HACCP";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"live-head\"><h1>Registro temperature HACCP</h1>\n  <a class=\"btn btn-small btn-ghost\" href=\"/admin/haccp.csv?mese=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "month"), env.opts.autoescape);
output += "\">Scarica il mese (CSV)</a></div>\n<p class=\"muted small\">Supporto alla registrazione prevista dal piano di autocontrollo del locale: i limiti e la frequenza li decide il piano HACCP.</p>\n\n<section class=\"panel\">\n  <h2>Registra adesso (";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "now_time"), env.opts.autoescape);
output += ")</h2>\n  <div class=\"haccp-grid\">\n";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "eq");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("e", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "    <form class=\"haccp-card form\" method=\"post\" action=\"/admin/haccp\">\n      <input type=\"hidden\" name=\"equipment_id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"id"), env.opts.autoescape);
output += "\">\n      <p><strong>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"name"), env.opts.autoescape);
output += "</strong><br><span class=\"muted small\">limiti ";
output += runtime.suppressValue(runtime.memberLookup((t_11),"min_c"), env.opts.autoescape);
output += " / ";
output += runtime.suppressValue(runtime.memberLookup((t_11),"max_c"), env.opts.autoescape);
output += " °C</span>\n";
if(runtime.inOperator(runtime.memberLookup((t_11),"name"),runtime.contextOrFrameLookup(context, frame, "done_today"))) {
output += "<span class=\"pill pill-ok\">fatto oggi</span>";
;
}
else {
output += "<span class=\"pill pill-warn\">da fare oggi</span>";
;
}
output += "</p>\n      <label>Temperatura °C<input name=\"temperature\" inputmode=\"decimal\" required></label>\n      <label>Azione correttiva (se fuori limite)<input name=\"action_taken\" maxlength=\"300\"></label>\n      <button class=\"btn btn-small\">Registra</button>\n    </form>\n";
;
}
}
frame = frame.pop();
output += "  </div>\n</section>\n\n<section class=\"panel\">\n  <div class=\"cat-head\"><h2>Registrazioni</h2>\n    <form class=\"inline\" method=\"get\"><input type=\"month\" name=\"mese\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "month"), env.opts.autoescape);
output += "\" aria-label=\"Mese\"><button class=\"btn btn-small btn-ghost\">Vai</button></form></div>\n";
if(runtime.contextOrFrameLookup(context, frame, "logs")) {
output += "  <table class=\"list\"><thead><tr><th>Data</th><th>Ora</th><th>Apparecchio</th><th class=\"num\">°C</th><th>Esito</th><th>Azione</th><th>Operatore</th></tr></thead><tbody>\n";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "logs");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("l", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<tr class=\"";
output += runtime.suppressValue((runtime.memberLookup((t_15),"ok")?"":"alert"), env.opts.autoescape);
output += "\"><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"day"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"time"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"equipment"), env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"temperature"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((runtime.memberLookup((t_15),"ok")?"Conforme":"Fuori limite"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"action"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"operator"), env.opts.autoescape);
output += "</td></tr>";
;
}
}
frame = frame.pop();
output += "  </tbody></table>\n";
;
}
else {
output += "<p class=\"muted\">Nessuna registrazione nel mese.</p>";
;
}
output += "</section>\n\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "me")),"role") == "admin") {
output += "<section class=\"panel\">\n  <h2>Apparecchi</h2>\n  <table class=\"list\"><tbody>";
frame = frame.push();
var t_18 = runtime.contextOrFrameLookup(context, frame, "eq");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("e", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "<tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_19),"name"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_19),"min_c"), env.opts.autoescape);
output += " / ";
output += runtime.suppressValue(runtime.memberLookup((t_19),"max_c"), env.opts.autoescape);
output += " °C</td>\n    <td><form method=\"post\" action=\"/admin/haccp\" onsubmit=\"return confirm('Togliere ";
output += runtime.suppressValue(runtime.memberLookup((t_19),"name"), env.opts.autoescape);
output += "?')\"><input type=\"hidden\" name=\"action\" value=\"remove_equipment\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_19),"id"), env.opts.autoescape);
output += "\"><button class=\"btn btn-small btn-ghost\">Togli</button></form></td></tr>";
;
}
}
frame = frame.pop();
output += "</tbody></table>\n  <form class=\"inline\" method=\"post\" action=\"/admin/haccp\">\n    <input type=\"hidden\" name=\"action\" value=\"equipment\">\n    <label>Nome<input name=\"name\" required maxlength=\"60\"></label>\n    <label>Min °C<input name=\"min\" inputmode=\"decimal\" required class=\"short\"></label>\n    <label>Max °C<input name=\"max\" inputmode=\"decimal\" required class=\"short\"></label>\n    <button class=\"btn btn-small\">Aggiungi</button>\n  </form>\n</section>\n";
;
}
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/impostazioni.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/impostazioni.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Impostazioni";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<h1>Impostazioni</h1>\n<nav class=\"quick\"><a href=\"#general\">Locale e ordini</a><a href=\"#table\">Tavoli e QR</a><a href=\"#staff\">Personale</a><a href=\"/admin/registro\">Registro attività</a></nav>\n\n<form class=\"panel form\" id=\"general\" method=\"post\" action=\"/admin/impostazioni\">\n  <input type=\"hidden\" name=\"part\" value=\"general\">\n  <h2>Locale</h2>\n  <div class=\"two\">\n    <label>Nome<input name=\"name\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "\" required maxlength=\"80\"></label>\n    <label>Frase sotto il nome<input name=\"tagline\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"tagline"), env.opts.autoescape);
output += "\" maxlength=\"160\"></label>\n  </div>\n  <label>Chi siamo<textarea name=\"about\" rows=\"3\" maxlength=\"2000\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"about"), env.opts.autoescape);
output += "</textarea></label>\n  <div class=\"two\">\n    <label>Indirizzo<input name=\"address\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"address"), env.opts.autoescape);
output += "\"></label>\n    <label>Telefono<input name=\"phone\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"phone"), env.opts.autoescape);
output += "\"></label>\n    <label>Email<input name=\"email\" type=\"email\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"email"), env.opts.autoescape);
output += "\"></label>\n    <label>Instagram (link)<input name=\"instagram\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"instagram"), env.opts.autoescape);
output += "\"></label>\n  </div>\n  <label>Avviso in home (chiusure, ferie)<input name=\"closed_note\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"closed_note"), env.opts.autoescape);
output += "\" maxlength=\"300\"></label>\n  <div class=\"three\">\n    <label>Colore principale<input type=\"color\" name=\"theme_primary\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"theme_primary"), env.opts.autoescape);
output += "\"></label>\n    <label>Colore di fondo<input type=\"color\" name=\"theme_bg\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"theme_bg"), env.opts.autoescape);
output += "\"></label>\n    <label>Valuta<select name=\"currency\">";
frame = frame.push();
var t_10 = ["EUR","CHF","GBP","USD","INR"];
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("c", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "<option";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"currency") == t_11) {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(t_11, env.opts.autoescape);
output += "</option>";
;
}
}
frame = frame.pop();
output += "</select></label>\n  </div>\n\n  <h2>Orari</h2>\n  <table class=\"list hours-edit\"><tbody>\n";
frame = frame.push();
var t_14 = (lineno = 29, colno = 19, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "range"), "range", context, [7]));
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("d", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<tr><th>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "weekdays")),t_15), env.opts.autoescape);
output += "</th>\n";
frame = frame.push();
var t_18 = (lineno = 30, colno = 21, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "range"), "range", context, [2]));
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("i", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "<td><input type=\"time\" name=\"h";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "_";
output += runtime.suppressValue(t_19, env.opts.autoescape);
output += "_a\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hours_edit")),t_15)),t_19)),0), env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "weekdays")),t_15), env.opts.autoescape);
output += " turno ";
output += runtime.suppressValue(t_19 + 1, env.opts.autoescape);
output += " apertura\"> – <input type=\"time\" name=\"h";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "_";
output += runtime.suppressValue(t_19, env.opts.autoescape);
output += "_b\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "hours_edit")),t_15)),t_19)),1), env.opts.autoescape);
output += "\" aria-label=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "weekdays")),t_15), env.opts.autoescape);
output += " turno ";
output += runtime.suppressValue(t_19 + 1, env.opts.autoescape);
output += " chiusura\"></td>";
;
}
}
frame = frame.pop();
output += "</tr>";
;
}
}
frame = frame.pop();
output += "  </tbody></table>\n  <p class=\"muted small\">Lascia vuoto per “chiuso”. Due turni al giorno, es. pranzo e cena.</p>\n\n  <h2>Ordini dal tavolo</h2>\n  <label>Coperto a persona (";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"currency"), env.opts.autoescape);
output += ")<input name=\"cover\" inputmode=\"decimal\" value=\"";
output += runtime.suppressValue(env.getFilter("format").call(context, "%.2f",env.getFilter("int").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"cover_charge_cents")) / 100), env.opts.autoescape);
output += "\" class=\"short\"></label>\n  <div class=\"checks col\">\n    <label><input type=\"checkbox\" name=\"require_table_code\" value=\"1\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"require_table_code") == "1") {
output += " checked";
;
}
output += "> Chiedi il codice del tavolo a chi scrive il numero a mano (il QR lo contiene già). Consigliato: impedisce ordini da fuori.</label>\n    <label><input type=\"checkbox\" name=\"staff_opens_tables\" value=\"1\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"staff_opens_tables") == "1") {
output += " checked";
;
}
output += "> I clienti ordinano solo dopo che il personale ha aperto il tavolo</label>\n    <label><input type=\"checkbox\" name=\"ask_covers\" value=\"1\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"ask_covers") == "1") {
output += " checked";
;
}
output += "> Chiedi “quanti siete?” al primo accesso (per il coperto)</label>\n  </div>\n\n  <h2>Prenotazioni dal sito</h2>\n  <div class=\"checks col\"><label><input type=\"checkbox\" name=\"reservations_enabled\" value=\"1\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"reservations_enabled") == "1") {
output += " checked";
;
}
output += "> Accetta richieste di prenotazione</label>\n    <label><input type=\"checkbox\" name=\"table_booking\" value=\"1\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"table_booking") == "1") {
output += " checked";
;
}
output += "> I clienti possono scegliere il tavolo dalla mappa (verde libero, rosso in uso, giallo prenotato)</label></div>\n  <div class=\"three\">\n    <label>Un tavolo prenotato resta occupato (minuti)<input type=\"number\" name=\"reservation_minutes\" min=\"30\" step=\"15\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"reservation_minutes"), env.opts.autoescape);
output += "\"></label>\n    <label>Persone massime per richiesta<input type=\"number\" name=\"reservation_max_people\" min=\"1\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"reservation_max_people"), env.opts.autoescape);
output += "\"></label>\n    <label>Giorni di anticipo massimi<input type=\"number\" name=\"reservation_days_ahead\" min=\"1\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"reservation_days_ahead"), env.opts.autoescape);
output += "\"></label>\n  </div>\n\n  <h2>Pubblicazione</h2>\n  <div class=\"checks col\"><label><input type=\"checkbox\" name=\"preview\" value=\"1\"";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"preview") == "1") {
output += " checked";
;
}
output += "> Modalità anteprima: fascia “contenuti di esempio” e sito escluso da Google</label></div>\n  <button class=\"btn btn-big\">Salva impostazioni</button>\n</form>\n\n<section class=\"panel\" id=\"table\">\n  <div class=\"cat-head\"><h2>Tavoli</h2><a class=\"btn btn-small\" href=\"/admin/qr\" target=\"_blank\">Stampa i QR dei tavoli</a></div>\n  <table class=\"list\"><thead><tr><th>Numero</th><th>Zona</th><th>Posti</th><th>Codice</th><th></th></tr></thead><tbody>\n";
frame = frame.push();
var t_22 = runtime.contextOrFrameLookup(context, frame, "tables");
if(t_22) {t_22 = runtime.fromIterator(t_22);
var t_21 = t_22.length;
for(var t_20=0; t_20 < t_22.length; t_20++) {
var t_23 = t_22[t_20];
frame.set("t", t_23);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
output += "    <tr class=\"";
output += runtime.suppressValue((!runtime.memberLookup((t_23),"active")?"cancelled":""), env.opts.autoescape);
output += "\">\n      <td colspan=\"3\"><form class=\"inline\" method=\"post\" action=\"/admin/impostazioni\"><input type=\"hidden\" name=\"part\" value=\"table_edit\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_23),"id"), env.opts.autoescape);
output += "\">\n        <input name=\"number\" type=\"number\" min=\"1\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_23),"number"), env.opts.autoescape);
output += "\" class=\"short\" aria-label=\"Numero\">\n        <input name=\"area\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_23),"area"), env.opts.autoescape);
output += "\" class=\"short\" aria-label=\"Zona\">\n        <input name=\"seats\" type=\"number\" min=\"1\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_23),"seats"), env.opts.autoescape);
output += "\" class=\"short\" aria-label=\"Posti\">\n        <button class=\"btn btn-small btn-ghost\">Salva</button></form></td>\n      <td><code>";
output += runtime.suppressValue(runtime.memberLookup((t_23),"code"), env.opts.autoescape);
output += "</code></td>\n      <td><form class=\"inline\" method=\"post\" action=\"/admin/impostazioni\"><input type=\"hidden\" name=\"part\" value=\"table_edit\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_23),"id"), env.opts.autoescape);
output += "\">\n        <button class=\"btn btn-small btn-ghost\" name=\"new_code\" value=\"1\" onclick=\"return confirm('Nuovo codice: il vecchio QR del tavolo ";
output += runtime.suppressValue(runtime.memberLookup((t_23),"number"), env.opts.autoescape);
output += " smette di funzionare e va ristampato.')\">Nuovo codice</button>\n        <button class=\"btn btn-small btn-ghost\" name=\"toggle\" value=\"1\">";
output += runtime.suppressValue((runtime.memberLookup((t_23),"active")?"Disattiva":"Riattiva"), env.opts.autoescape);
output += "</button></form></td>\n    </tr>\n";
;
}
}
frame = frame.pop();
output += "  </tbody></table>\n  <form class=\"inline\" method=\"post\" action=\"/admin/impostazioni\">\n    <input type=\"hidden\" name=\"part\" value=\"table_add\">\n    <label>Numero<input name=\"number\" type=\"number\" min=\"1\" required class=\"short\"></label>\n    <label>Zona<input name=\"area\" value=\"Sala\" class=\"short\"></label>\n    <label>Posti<input name=\"seats\" type=\"number\" min=\"1\" value=\"4\" class=\"short\"></label>\n    <button class=\"btn btn-small\">Aggiungi tavolo</button>\n  </form>\n</section>\n\n<section class=\"panel\" id=\"staff\">\n  <h2>Personale</h2>\n  <p class=\"muted small\">Titolare: tutto. Sala: sala, tavoli, prenotazioni, storico, disponibilità, HACCP. Cucina: schermo cucina, disponibilità, HACCP.</p>\n  <table class=\"list\"><thead><tr><th>Nome</th><th>Ruolo</th><th>Nuovo codice</th><th></th></tr></thead><tbody>\n";
frame = frame.push();
var t_26 = runtime.contextOrFrameLookup(context, frame, "staff_list");
if(t_26) {t_26 = runtime.fromIterator(t_26);
var t_25 = t_26.length;
for(var t_24=0; t_24 < t_26.length; t_24++) {
var t_27 = t_26[t_24];
frame.set("p", t_27);
frame.set("loop.index", t_24 + 1);
frame.set("loop.index0", t_24);
frame.set("loop.revindex", t_25 - t_24);
frame.set("loop.revindex0", t_25 - t_24 - 1);
frame.set("loop.first", t_24 === 0);
frame.set("loop.last", t_24 === t_25 - 1);
frame.set("loop.length", t_25);
output += "    <tr class=\"";
output += runtime.suppressValue((!runtime.memberLookup((t_27),"active")?"cancelled":""), env.opts.autoescape);
output += "\"><td>";
output += runtime.suppressValue(runtime.memberLookup((t_27),"name"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "ROLES")),runtime.memberLookup((t_27),"role")), env.opts.autoescape);
output += "</td>\n      <td><form class=\"inline\" method=\"post\" action=\"/admin/impostazioni\"><input type=\"hidden\" name=\"part\" value=\"staff_edit\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_27),"id"), env.opts.autoescape);
output += "\">\n        <input name=\"pin\" type=\"password\" minlength=\"4\" autocomplete=\"new-password\" class=\"short\" aria-label=\"Nuovo codice per ";
output += runtime.suppressValue(runtime.memberLookup((t_27),"name"), env.opts.autoescape);
output += "\"><button class=\"btn btn-small btn-ghost\">Cambia</button></form></td>\n      <td><form method=\"post\" action=\"/admin/impostazioni\"><input type=\"hidden\" name=\"part\" value=\"staff_edit\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_27),"id"), env.opts.autoescape);
output += "\">\n        <button class=\"btn btn-small btn-ghost\" name=\"toggle\" value=\"1\">";
output += runtime.suppressValue((runtime.memberLookup((t_27),"active")?"Disattiva":"Riattiva"), env.opts.autoescape);
output += "</button></form></td></tr>\n";
;
}
}
frame = frame.pop();
output += "  </tbody></table>\n  <form class=\"inline\" method=\"post\" action=\"/admin/impostazioni\">\n    <input type=\"hidden\" name=\"part\" value=\"staff_add\">\n    <label>Nome<input name=\"name\" required maxlength=\"40\"></label>\n    <label>Ruolo<select name=\"role\">";
frame = frame.push();
var t_30 = env.getFilter("items").call(context, runtime.contextOrFrameLookup(context, frame, "ROLES"));
if(t_30) {t_30 = runtime.fromIterator(t_30);
var t_28;
if(runtime.isArray(t_30)) {
var t_29 = t_30.length;
for(t_28=0; t_28 < t_30.length; t_28++) {
var t_31 = t_30[t_28][0];
frame.set("[object Object]", t_30[t_28][0]);
var t_32 = t_30[t_28][1];
frame.set("[object Object]", t_30[t_28][1]);
frame.set("loop.index", t_28 + 1);
frame.set("loop.index0", t_28);
frame.set("loop.revindex", t_29 - t_28);
frame.set("loop.revindex0", t_29 - t_28 - 1);
frame.set("loop.first", t_28 === 0);
frame.set("loop.last", t_28 === t_29 - 1);
frame.set("loop.length", t_29);
output += "<option value=\"";
output += runtime.suppressValue(t_31, env.opts.autoescape);
output += "\"";
if(t_31 == "sala") {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(t_32, env.opts.autoescape);
output += "</option>";
;
}
} else {
t_28 = -1;
var t_29 = runtime.keys(t_30).length;
for(var t_33 in t_30) {
t_28++;
var t_34 = t_30[t_33];
frame.set("k", t_33);
frame.set("label", t_34);
frame.set("loop.index", t_28 + 1);
frame.set("loop.index0", t_28);
frame.set("loop.revindex", t_29 - t_28);
frame.set("loop.revindex0", t_29 - t_28 - 1);
frame.set("loop.first", t_28 === 0);
frame.set("loop.last", t_28 === t_29 - 1);
frame.set("loop.length", t_29);
output += "<option value=\"";
output += runtime.suppressValue(t_33, env.opts.autoescape);
output += "\"";
if(t_33 == "sala") {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(t_34, env.opts.autoescape);
output += "</option>";
;
}
}
}
frame = frame.pop();
output += "</select></label>\n    <label>Codice (min. 4)<input name=\"pin\" type=\"password\" minlength=\"4\" required autocomplete=\"new-password\" class=\"short\"></label>\n    <button class=\"btn btn-small\">Aggiungi</button>\n  </form>\n</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/login.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/login.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body_class"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Accesso";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body_class(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "login";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<form class=\"panel login-box form\" method=\"post\" action=\"/admin/login\">\n  <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</h1>\n  <p class=\"muted\">Area del personale</p>\n  <input type=\"hidden\" name=\"next\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "next"), env.opts.autoescape);
output += "\">\n  <label>Chi sei<select name=\"name\" required>";
frame = frame.push();
var t_12 = runtime.contextOrFrameLookup(context, frame, "names");
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_11 = t_12.length;
for(var t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10];
frame.set("n", t_13);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
output += "<option>";
output += runtime.suppressValue(t_13, env.opts.autoescape);
output += "</option>";
;
}
}
frame = frame.pop();
output += "</select></label>\n  <label>Codice<input name=\"pin\" type=\"password\" required autocomplete=\"current-password\" inputmode=\"numeric\" autofocus></label>\n  <button class=\"btn btn-big\">Entra</button>\n  <p class=\"muted small\"><a href=\"/\">← Sito pubblico</a></p>\n</form>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_body_class: b_body_class,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/menu.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/menu.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Menu";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"live-head\">\n  <h1>Menu</h1>\n";
if((lineno = 5, colno = 11, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, ["menu"]))) {
output += "<a class=\"btn\" href=\"/admin/menu/piatto/0\">+ Nuovo piatto</a>";
;
}
output += "</div>\n<p class=\"muted small\">“Esaurito” toglie subito il piatto dagli ordini dei clienti. Con una scorta (es. 8 porzioni) il piatto si esaurisce da solo quando finisce.</p>\n";
frame = frame.push();
var t_12 = runtime.contextOrFrameLookup(context, frame, "menu");
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_11 = t_12.length;
for(var t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10];
frame.set("c", t_13);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
output += "<section class=\"panel";
if(!runtime.memberLookup((t_13),"active")) {
output += " dim";
;
}
output += "\">\n  <div class=\"cat-head\">\n    <h2>";
output += runtime.suppressValue(runtime.memberLookup((t_13),"name"), env.opts.autoescape);
if(!runtime.memberLookup((t_13),"active")) {
output += " <span class=\"pill\">Nascosta</span>";
;
}
output += "</h2>\n";
if((lineno = 12, colno = 13, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, ["menu"]))) {
output += "    <form class=\"inline\" method=\"post\" action=\"/admin/menu/categorie\">\n      <input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_13),"id"), env.opts.autoescape);
output += "\">\n      <button class=\"btn btn-small btn-ghost\" name=\"action\" value=\"up\" aria-label=\"Sposta su\">↑</button>\n      <button class=\"btn btn-small btn-ghost\" name=\"action\" value=\"down\" aria-label=\"Sposta giù\">↓</button>\n      <button class=\"btn btn-small btn-ghost\" name=\"action\" value=\"toggle\">";
output += runtime.suppressValue((runtime.memberLookup((t_13),"active")?"Nascondi":"Mostra"), env.opts.autoescape);
output += "</button>\n      <input name=\"name\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_13),"name"), env.opts.autoescape);
output += "\" aria-label=\"Nome categoria\" class=\"short\">\n      <button class=\"btn btn-small btn-ghost\" name=\"action\" value=\"rename\">Rinomina</button>\n      <a class=\"btn btn-small btn-ghost\" href=\"/admin/menu/piatto/0?categoria=";
output += runtime.suppressValue(runtime.memberLookup((t_13),"id"), env.opts.autoescape);
output += "\">+ Piatto</a>\n    </form>\n";
;
}
output += "  </div>\n  <table class=\"list menu-table\">\n    <thead><tr><th>Piatto</th><th>Reparto</th><th class=\"num\">Prezzo</th><th>Scorta</th><th>Disponibile</th>";
if((lineno = 25, colno = 117, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, ["menu"]))) {
output += "<th></th>";
;
}
output += "</tr></thead>\n    <tbody>\n";
frame = frame.push();
var t_16 = env.getFilter("selectattr").call(context, runtime.memberLookup((t_13),"items"),"active");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("it", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "      <tr data-id=\"";
output += runtime.suppressValue(runtime.memberLookup((t_17),"id"), env.opts.autoescape);
output += "\">\n        <td><strong>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"name"), env.opts.autoescape);
output += "</strong>";
if(runtime.memberLookup((t_17),"allergens")) {
output += "<br><span class=\"muted small\">";
output += runtime.suppressValue(env.getFilter("allergen_names").call(context, runtime.memberLookup((t_17),"allergens")), env.opts.autoescape);
output += "</span>";
;
}
output += "</td>\n        <td>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "STATIONS")),runtime.memberLookup((t_17),"station")), env.opts.autoescape);
output += "</td>\n        <td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"price"), env.opts.autoescape);
output += "</td>\n        <td><input class=\"stock\" type=\"number\" min=\"0\" placeholder=\"∞\" value=\"";
output += runtime.suppressValue(((runtime.memberLookup((t_17),"stock") != null)?runtime.memberLookup((t_17),"stock"):""), env.opts.autoescape);
output += "\" aria-label=\"Scorta di ";
output += runtime.suppressValue(runtime.memberLookup((t_17),"name"), env.opts.autoescape);
output += "\"></td>\n        <td><label class=\"switch\"><input type=\"checkbox\" class=\"avail\" ";
if(runtime.memberLookup((t_17),"available")) {
output += "checked";
;
}
output += "> <span>";
output += runtime.suppressValue((runtime.memberLookup((t_17),"available")?"Sì":"Esaurito"), env.opts.autoescape);
output += "</span></label></td>\n";
if((lineno = 34, colno = 17, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, ["menu"]))) {
output += "<td><a href=\"/admin/menu/piatto/";
output += runtime.suppressValue(runtime.memberLookup((t_17),"id"), env.opts.autoescape);
output += "\">Modifica</a></td>";
;
}
output += "      </tr>\n";
;
}
}
frame = frame.pop();
output += "    </tbody>\n  </table>\n</section>\n";
;
}
}
frame = frame.pop();
if((lineno = 41, colno = 9, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "can"), "can", context, ["menu"]))) {
output += "<form class=\"panel inline\" method=\"post\" action=\"/admin/menu/categorie\">\n  <input type=\"hidden\" name=\"action\" value=\"add\">\n  <label>Nuova categoria<input name=\"name\" required maxlength=\"60\"></label>\n  <button class=\"btn btn-small\">Aggiungi</button>\n</form>\n";
;
}
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 49;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<script src=\"/static/js/menu-admin.js?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\" defer></script>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/ordini.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/ordini.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Storico";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"live-head\">\n  <h1>Storico del giorno</h1>\n  <form class=\"inline\" method=\"get\"><label>Giorno<input type=\"date\" name=\"giorno\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "day"), env.opts.autoescape);
output += "\"></label><button class=\"btn btn-small btn-ghost\">Vai</button></form>\n</div>\n<section class=\"panel\">\n  <h2>Conti chiusi (";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "bills")), env.opts.autoescape);
output += ")</h2>\n";
if(runtime.contextOrFrameLookup(context, frame, "bills")) {
output += "  <table class=\"list\"><thead><tr><th>Ora</th><th>Tavolo</th><th>Persone</th><th>Pagamento</th><th class=\"num\">Totale</th></tr></thead><tbody>\n";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "bills");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("b", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "<tr><td>";
output += runtime.suppressValue(env.getFilter("sl").call(context, runtime.memberLookup((t_11),"closed_at"),11,16), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"number"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"covers"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "PAY_METHODS")),runtime.memberLookup((t_11),"pay_method")) || "Diviso"), env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((t_11),"total_cents"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"currency")), env.opts.autoescape);
output += "</td></tr>";
;
}
}
frame = frame.pop();
output += "  </tbody></table>\n";
;
}
else {
output += "<p class=\"muted\">Nessun conto chiuso.</p>";
;
}
output += "</section>\n<section class=\"panel\">\n  <h2>Ordini (";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "orders")), env.opts.autoescape);
output += ")</h2>\n";
if(runtime.contextOrFrameLookup(context, frame, "orders")) {
output += "  <table class=\"list\"><thead><tr><th>Ora</th><th>Tavolo</th><th>Piatti</th><th>Da</th><th>Stato</th><th class=\"num\">Importo</th></tr></thead><tbody>\n";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "orders");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("o", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "    <tr class=\"";
output += runtime.suppressValue((runtime.memberLookup((t_15),"status") == "annullato"?"cancelled":""), env.opts.autoescape);
output += "\"><td>";
output += runtime.suppressValue(runtime.memberLookup((t_15),"time"), env.opts.autoescape);
output += "</td><td><a href=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((t_15),"table_id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"table"), env.opts.autoescape);
output += "</a></td>\n    <td>";
frame = frame.push();
var t_18 = runtime.memberLookup((t_15),"lines");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("l", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += runtime.suppressValue(runtime.memberLookup((t_19),"qty"), env.opts.autoescape);
output += "× ";
output += runtime.suppressValue(runtime.memberLookup((t_19),"name"), env.opts.autoescape);
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")) {
output += ", ";
;
}
;
}
}
frame = frame.pop();
output += "</td>\n    <td>";
output += runtime.suppressValue((runtime.memberLookup((t_15),"source") == "tavolo"?"Telefono":runtime.memberLookup((t_15),"staff")), env.opts.autoescape);
output += "</td><td><span class=\"pill\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"status_text"), env.opts.autoescape);
output += "</span></td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"total"), env.opts.autoescape);
output += "</td></tr>\n";
;
}
}
frame = frame.pop();
output += "  </tbody></table>\n";
;
}
else {
output += "<p class=\"muted\">Nessun ordine.</p>";
;
}
output += "</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/piatto.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/piatto.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"name"):"Nuovo piatto"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<p><a href=\"/admin/menu\">← Menu</a></p>\n<h1>";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"name"):"Nuovo piatto"), env.opts.autoescape);
output += "</h1>\n<form class=\"panel form\" method=\"post\" action=\"/admin/menu/piatto/";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"id"):0), env.opts.autoescape);
output += "\" enctype=\"multipart/form-data\">\n  <div class=\"two\">\n    <label>Nome<input name=\"name\" required maxlength=\"100\" value=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"name"):""), env.opts.autoescape);
output += "\"></label>\n    <label>Prezzo (";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"currency"), env.opts.autoescape);
output += ")<input name=\"price\" required inputmode=\"decimal\" value=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?env.getFilter("format").call(context, "%.2f",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"price_cents") / 100):""), env.opts.autoescape);
output += "\"></label>\n  </div>\n  <label>Descrizione<textarea name=\"description\" rows=\"3\" maxlength=\"400\">";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"description"):""), env.opts.autoescape);
output += "</textarea></label>\n  <div class=\"two\">\n    <label>Categoria<select name=\"category_id\">";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "cats");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("c", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "<option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_11),"id"), env.opts.autoescape);
output += "\"";
if((runtime.contextOrFrameLookup(context, frame, "it") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"category_id") == runtime.memberLookup((t_11),"id")) || (!runtime.contextOrFrameLookup(context, frame, "it") && runtime.contextOrFrameLookup(context, frame, "cat_id") == runtime.memberLookup((t_11),"id"))) {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_11),"name"), env.opts.autoescape);
output += "</option>";
;
}
}
frame = frame.pop();
output += "</select></label>\n    <label>Reparto (dove arriva la comanda)<select name=\"station\">";
frame = frame.push();
var t_14 = env.getFilter("items").call(context, runtime.contextOrFrameLookup(context, frame, "STATIONS"));
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_12;
if(runtime.isArray(t_14)) {
var t_13 = t_14.length;
for(t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12][0];
frame.set("[object Object]", t_14[t_12][0]);
var t_16 = t_14[t_12][1];
frame.set("[object Object]", t_14[t_12][1]);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<option value=\"";
output += runtime.suppressValue(t_15, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "it") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"station") == t_15) {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(t_16, env.opts.autoescape);
output += "</option>";
;
}
} else {
t_12 = -1;
var t_13 = runtime.keys(t_14).length;
for(var t_17 in t_14) {
t_12++;
var t_18 = t_14[t_17];
frame.set("k", t_17);
frame.set("label", t_18);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "<option value=\"";
output += runtime.suppressValue(t_17, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "it") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"station") == t_17) {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += "</option>";
;
}
}
}
frame = frame.pop();
output += "</select></label>\n  </div>\n  <fieldset><legend>Allergeni (Reg. UE 1169/2011)</legend>\n    <div class=\"checks\">";
frame = frame.push();
var t_21 = env.getFilter("items").call(context, runtime.contextOrFrameLookup(context, frame, "ALLERGENS"));
if(t_21) {t_21 = runtime.fromIterator(t_21);
var t_19;
if(runtime.isArray(t_21)) {
var t_20 = t_21.length;
for(t_19=0; t_19 < t_21.length; t_19++) {
var t_22 = t_21[t_19][0];
frame.set("[object Object]", t_21[t_19][0]);
var t_23 = t_21[t_19][1];
frame.set("[object Object]", t_21[t_19][1]);
frame.set("loop.index", t_19 + 1);
frame.set("loop.index0", t_19);
frame.set("loop.revindex", t_20 - t_19);
frame.set("loop.revindex0", t_20 - t_19 - 1);
frame.set("loop.first", t_19 === 0);
frame.set("loop.last", t_19 === t_20 - 1);
frame.set("loop.length", t_20);
output += "<label><input type=\"checkbox\" name=\"allergens\" value=\"";
output += runtime.suppressValue(t_22, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "it") && runtime.inOperator(t_22,runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"allergens"))) {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(t_23, env.opts.autoescape);
output += "</label>";
;
}
} else {
t_19 = -1;
var t_20 = runtime.keys(t_21).length;
for(var t_24 in t_21) {
t_19++;
var t_25 = t_21[t_24];
frame.set("k", t_24);
frame.set("label", t_25);
frame.set("loop.index", t_19 + 1);
frame.set("loop.index0", t_19);
frame.set("loop.revindex", t_20 - t_19);
frame.set("loop.revindex0", t_20 - t_19 - 1);
frame.set("loop.first", t_19 === 0);
frame.set("loop.last", t_19 === t_20 - 1);
frame.set("loop.length", t_20);
output += "<label><input type=\"checkbox\" name=\"allergens\" value=\"";
output += runtime.suppressValue(t_24, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "it") && runtime.inOperator(t_24,runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"allergens"))) {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(t_25, env.opts.autoescape);
output += "</label>";
;
}
}
}
frame = frame.pop();
output += "</div>\n  </fieldset>\n  <fieldset><legend>Etichette</legend>\n    <div class=\"checks\">";
frame = frame.push();
var t_28 = env.getFilter("items").call(context, runtime.contextOrFrameLookup(context, frame, "TAGS"));
if(t_28) {t_28 = runtime.fromIterator(t_28);
var t_26;
if(runtime.isArray(t_28)) {
var t_27 = t_28.length;
for(t_26=0; t_26 < t_28.length; t_26++) {
var t_29 = t_28[t_26][0];
frame.set("[object Object]", t_28[t_26][0]);
var t_30 = t_28[t_26][1];
frame.set("[object Object]", t_28[t_26][1]);
frame.set("loop.index", t_26 + 1);
frame.set("loop.index0", t_26);
frame.set("loop.revindex", t_27 - t_26);
frame.set("loop.revindex0", t_27 - t_26 - 1);
frame.set("loop.first", t_26 === 0);
frame.set("loop.last", t_26 === t_27 - 1);
frame.set("loop.length", t_27);
output += "<label><input type=\"checkbox\" name=\"tags\" value=\"";
output += runtime.suppressValue(t_29, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "it") && runtime.inOperator(t_29,runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"tags"))) {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(t_30, env.opts.autoescape);
output += "</label>";
;
}
} else {
t_26 = -1;
var t_27 = runtime.keys(t_28).length;
for(var t_31 in t_28) {
t_26++;
var t_32 = t_28[t_31];
frame.set("k", t_31);
frame.set("label", t_32);
frame.set("loop.index", t_26 + 1);
frame.set("loop.index0", t_26);
frame.set("loop.revindex", t_27 - t_26);
frame.set("loop.revindex0", t_27 - t_26 - 1);
frame.set("loop.first", t_26 === 0);
frame.set("loop.last", t_26 === t_27 - 1);
frame.set("loop.length", t_27);
output += "<label><input type=\"checkbox\" name=\"tags\" value=\"";
output += runtime.suppressValue(t_31, env.opts.autoescape);
output += "\"";
if(runtime.contextOrFrameLookup(context, frame, "it") && runtime.inOperator(t_31,runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"tags"))) {
output += " checked";
;
}
output += "> ";
output += runtime.suppressValue(t_32, env.opts.autoescape);
output += "</label>";
;
}
}
}
frame = frame.pop();
output += "</div>\n  </fieldset>\n  <div class=\"two\">\n    <label>Scorta (porzioni, vuoto = illimitata)<input name=\"stock\" type=\"number\" min=\"0\" value=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it") && (runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"stock") != null)?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"stock"):""), env.opts.autoescape);
output += "\"></label>\n    <label>Ordine nella categoria<input name=\"position\" type=\"number\" value=\"";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "it")?runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"position"):99), env.opts.autoescape);
output += "\"></label>\n  </div>\n  <div class=\"checks\">\n    <label><input type=\"checkbox\" name=\"available\" value=\"1\"";
if(!runtime.contextOrFrameLookup(context, frame, "it") || runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"available")) {
output += " checked";
;
}
output += "> Disponibile</label>\n    <label><input type=\"checkbox\" name=\"frozen\" value=\"1\"";
if(runtime.contextOrFrameLookup(context, frame, "it") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"frozen")) {
output += " checked";
;
}
output += "> Prodotto surgelato o abbattuto (asterisco nel menu)</label>\n  </div>\n  <label>Foto (facoltativa)<input type=\"file\" name=\"image\" accept=\"image/*\"></label>\n";
if(runtime.contextOrFrameLookup(context, frame, "it") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"image")) {
output += "<img src=\"/img/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "it")),"image"), env.opts.autoescape);
output += "\" alt=\"\" width=\"120\" height=\"120\" class=\"thumb\"><label class=\"checks\"><input type=\"checkbox\" name=\"remove_image\" value=\"1\"> Togli la foto</label>";
;
}
output += "  <div class=\"row\">\n    <button class=\"btn\">Salva</button>\n";
if(runtime.contextOrFrameLookup(context, frame, "it")) {
output += "<button class=\"btn btn-danger\" name=\"delete\" value=\"1\" onclick=\"return confirm('Togliere il piatto dal menu? Resta negli ordini e nei report passati.')\">Togli dal menu</button>";
;
}
output += "  </div>\n</form>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/preconto.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!doctype html>\n<html lang=\"it\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Preconto tavolo ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"number"), env.opts.autoescape);
output += "</title><link rel=\"stylesheet\" href=\"/static/css/print.css?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\"></head>\n<body onload=\"window.print()\">\n<div class=\"ticket\">\n  <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</h1>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"address")) {
output += "<p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"address"), env.opts.autoescape);
output += "</p>";
;
}
output += "  <p class=\"big\">PRECONTO · Tavolo ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"number"), env.opts.autoescape);
output += "</p>\n  <p>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "when"), env.opts.autoescape);
output += "</p>\n  <table>\n";
frame = frame.push();
var t_3 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"lines");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("l", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "<tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"qty"), env.opts.autoescape);
output += "× ";
output += runtime.suppressValue(runtime.memberLookup((t_4),"name"), env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((t_4),"total"), env.opts.autoescape);
output += "</td></tr>";
;
}
}
frame = frame.pop();
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"covers")) {
output += "<tr><td>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"covers"), env.opts.autoescape);
output += "× Coperto</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"cover_total"), env.opts.autoescape);
output += "</td></tr>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"discount_cents")) {
output += "<tr><td>Sconto</td><td class=\"num\">−";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"discount"), env.opts.autoescape);
output += "</td></tr>";
;
}
output += "    <tr class=\"tot\"><td>TOTALE</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"total"), env.opts.autoescape);
output += "</td></tr>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"split") > 1) {
output += "<tr><td>Diviso per ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"split"), env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"per_person"), env.opts.autoescape);
output += "</td></tr>";
;
}
output += "  </table>\n  <p class=\"small\">Documento non fiscale. Lo scontrino viene emesso al pagamento.</p>\n</div>\n</body></html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/prenotazioni.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/prenotazioni.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Prenotazioni";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"live-head\">\n  <h1>Prenotazioni</h1>\n  <form class=\"inline\" method=\"get\">\n    <a class=\"btn btn-small btn-ghost\" href=\"?giorno=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "prev"), env.opts.autoescape);
output += "\" aria-label=\"Giorno prima\">←</a>\n    <input type=\"date\" name=\"giorno\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "day"), env.opts.autoescape);
output += "\" onchange=\"this.form.submit()\" aria-label=\"Giorno\">\n    <a class=\"btn btn-small btn-ghost\" href=\"?giorno=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "next"), env.opts.autoescape);
output += "\" aria-label=\"Giorno dopo\">→</a>\n  </form>\n</div>\n\n";
if(runtime.contextOrFrameLookup(context, frame, "pending")) {
output += "<section class=\"panel warn\">\n  <h2>Da confermare (";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "pending")), env.opts.autoescape);
output += ")</h2>\n  <p class=\"muted small\">Richieste arrivate dal sito: chiama il cliente, poi conferma o annulla.</p>\n  <table class=\"list\"><tbody>\n";
frame = frame.push();
var t_12 = runtime.contextOrFrameLookup(context, frame, "pending");
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_11 = t_12.length;
for(var t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10];
frame.set("r", t_13);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
output += "    <tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_13),"day"), env.opts.autoescape);
output += " ";
output += runtime.suppressValue(runtime.memberLookup((t_13),"time"), env.opts.autoescape);
output += "</td><td><strong>";
output += runtime.suppressValue(runtime.memberLookup((t_13),"name"), env.opts.autoescape);
output += "</strong> · ";
output += runtime.suppressValue(runtime.memberLookup((t_13),"people"), env.opts.autoescape);
output += " pers.<br><a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((t_13),"phone"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_13),"phone"), env.opts.autoescape);
output += "</a>";
if(runtime.memberLookup((t_13),"note")) {
output += "<br><em>";
output += runtime.suppressValue(runtime.memberLookup((t_13),"note"), env.opts.autoescape);
output += "</em>";
;
}
output += "</td>\n    <td><form class=\"inline\" method=\"post\" action=\"/admin/prenotazioni\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_13),"id"), env.opts.autoescape);
output += "\"><input type=\"hidden\" name=\"day\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "day"), env.opts.autoescape);
output += "\">\n      <button class=\"btn btn-small\" name=\"status\" value=\"confermata\">Conferma</button>\n      <button class=\"btn btn-small btn-ghost\" name=\"status\" value=\"annullata\">Annulla</button></form></td></tr>\n";
;
}
}
frame = frame.pop();
output += "  </tbody></table>\n</section>\n";
;
}
output += "\n<section class=\"panel\">\n  <h2>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "day"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(env.getFilter("length").call(context, runtime.contextOrFrameLookup(context, frame, "rows")), env.opts.autoescape);
output += " prenotazioni, ";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "people"), env.opts.autoescape);
output += " persone</h2>\n";
if(runtime.contextOrFrameLookup(context, frame, "rows")) {
output += "  <table class=\"list\">\n    <thead><tr><th>Ora</th><th>Cliente</th><th>Persone</th><th>Tavolo</th><th>Stato</th></tr></thead>\n    <tbody>\n";
frame = frame.push();
var t_16 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("r", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "      <tr class=\"";
output += runtime.suppressValue((runtime.inOperator(runtime.memberLookup((t_17),"status"),["annullata","no_show"])?"cancelled":""), env.opts.autoescape);
output += "\">\n        <td><strong>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"time"), env.opts.autoescape);
output += "</strong></td>\n        <td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"name"), env.opts.autoescape);
output += "<br><a href=\"tel:";
output += runtime.suppressValue(runtime.memberLookup((t_17),"phone"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_17),"phone"), env.opts.autoescape);
output += "</a>";
if(runtime.memberLookup((t_17),"note")) {
output += "<br><em>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"note"), env.opts.autoescape);
output += "</em>";
;
}
output += "<br><span class=\"muted small\">da ";
output += runtime.suppressValue(runtime.memberLookup((t_17),"source"), env.opts.autoescape);
output += "</span></td>\n        <td>";
output += runtime.suppressValue(runtime.memberLookup((t_17),"people"), env.opts.autoescape);
output += "</td>\n        <td><form class=\"inline\" method=\"post\" action=\"/admin/prenotazioni\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_17),"id"), env.opts.autoescape);
output += "\"><input type=\"hidden\" name=\"day\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "day"), env.opts.autoescape);
output += "\">\n          <select name=\"table_id\" onchange=\"this.form.submit()\" aria-label=\"Tavolo per ";
output += runtime.suppressValue(runtime.memberLookup((t_17),"name"), env.opts.autoescape);
output += "\"><option value=\"\">—</option>";
frame = frame.push();
var t_20 = runtime.contextOrFrameLookup(context, frame, "tables");
if(t_20) {t_20 = runtime.fromIterator(t_20);
var t_19 = t_20.length;
for(var t_18=0; t_18 < t_20.length; t_18++) {
var t_21 = t_20[t_18];
frame.set("t", t_21);
frame.set("loop.index", t_18 + 1);
frame.set("loop.index0", t_18);
frame.set("loop.revindex", t_19 - t_18);
frame.set("loop.revindex0", t_19 - t_18 - 1);
frame.set("loop.first", t_18 === 0);
frame.set("loop.last", t_18 === t_19 - 1);
frame.set("loop.length", t_19);
output += "<option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_21),"id"), env.opts.autoescape);
output += "\"";
if(runtime.memberLookup((t_17),"table_id") == runtime.memberLookup((t_21),"id")) {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(runtime.memberLookup((t_21),"number"), env.opts.autoescape);
output += " (";
output += runtime.suppressValue(runtime.memberLookup((t_21),"seats"), env.opts.autoescape);
output += ")</option>";
;
}
}
frame = frame.pop();
output += "</select></form></td>\n        <td><form class=\"inline\" method=\"post\" action=\"/admin/prenotazioni\"><input type=\"hidden\" name=\"id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_17),"id"), env.opts.autoescape);
output += "\"><input type=\"hidden\" name=\"day\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "day"), env.opts.autoescape);
output += "\">\n          <select name=\"status\" onchange=\"this.form.submit()\" aria-label=\"Stato\">";
frame = frame.push();
var t_24 = env.getFilter("items").call(context, runtime.contextOrFrameLookup(context, frame, "RES_STATUS"));
if(t_24) {t_24 = runtime.fromIterator(t_24);
var t_22;
if(runtime.isArray(t_24)) {
var t_23 = t_24.length;
for(t_22=0; t_22 < t_24.length; t_22++) {
var t_25 = t_24[t_22][0];
frame.set("[object Object]", t_24[t_22][0]);
var t_26 = t_24[t_22][1];
frame.set("[object Object]", t_24[t_22][1]);
frame.set("loop.index", t_22 + 1);
frame.set("loop.index0", t_22);
frame.set("loop.revindex", t_23 - t_22);
frame.set("loop.revindex0", t_23 - t_22 - 1);
frame.set("loop.first", t_22 === 0);
frame.set("loop.last", t_22 === t_23 - 1);
frame.set("loop.length", t_23);
output += "<option value=\"";
output += runtime.suppressValue(t_25, env.opts.autoescape);
output += "\"";
if(runtime.memberLookup((t_17),"status") == t_25) {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(t_26, env.opts.autoescape);
output += "</option>";
;
}
} else {
t_22 = -1;
var t_23 = runtime.keys(t_24).length;
for(var t_27 in t_24) {
t_22++;
var t_28 = t_24[t_27];
frame.set("k", t_27);
frame.set("label", t_28);
frame.set("loop.index", t_22 + 1);
frame.set("loop.index0", t_22);
frame.set("loop.revindex", t_23 - t_22);
frame.set("loop.revindex0", t_23 - t_22 - 1);
frame.set("loop.first", t_22 === 0);
frame.set("loop.last", t_22 === t_23 - 1);
frame.set("loop.length", t_23);
output += "<option value=\"";
output += runtime.suppressValue(t_27, env.opts.autoescape);
output += "\"";
if(runtime.memberLookup((t_17),"status") == t_27) {
output += " selected";
;
}
output += ">";
output += runtime.suppressValue(t_28, env.opts.autoescape);
output += "</option>";
;
}
}
}
frame = frame.pop();
output += "</select></form></td>\n      </tr>\n";
;
}
}
frame = frame.pop();
output += "    </tbody>\n  </table>\n";
;
}
else {
output += "<p class=\"muted\">Nessuna prenotazione.</p>";
;
}
output += "</section>\n\n<section class=\"panel\">\n  <h2>Prenota scegliendo il tavolo</h2>\n  <p class=\"muted small\">Verde libero, rosso in uso adesso, giallo già prenotato a quell'ora. Tocca un tavolo verde per scegliere l'orario.</p>\n";
var t_29;
t_29 = "staff";
frame.set("tmap_mode", t_29, true);
if(frame.topLevel) {
context.setVariable("tmap_mode", t_29);
}
if(frame.topLevel) {
context.addExport("tmap_mode", t_29);
}
var t_30;
t_30 = runtime.contextOrFrameLookup(context, frame, "day");
frame.set("tmap_day", t_30, true);
if(frame.topLevel) {
context.setVariable("tmap_day", t_30);
}
if(frame.topLevel) {
context.addExport("tmap_day", t_30);
}
var t_31;
t_31 = runtime.contextOrFrameLookup(context, frame, "today");
frame.set("min_day", t_31, true);
if(frame.topLevel) {
context.setVariable("min_day", t_31);
}
if(frame.topLevel) {
context.addExport("min_day", t_31);
}
var t_32;
t_32 = "";
frame.set("max_day", t_32, true);
if(frame.topLevel) {
context.setVariable("max_day", t_32);
}
if(frame.topLevel) {
context.addExport("max_day", t_32);
}
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("public/_tavoli.html", false, "admin/prenotazioni.html", false, function(t_34,t_33) {
if(t_34) { cb(t_34); return; }
callback(null,t_33);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_36,t_35) {
if(t_36) { cb(t_36); return; }
callback(null,t_35);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "</section>\n\n<form class=\"panel form\" method=\"post\" action=\"/admin/prenotazioni\">\n  <h2>Aggiungi senza tavolo (telefono o di persona)</h2>\n  <input type=\"hidden\" name=\"action\" value=\"add\">\n  <div class=\"three\">\n    <label>Giorno<input type=\"date\" name=\"day\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "day"), env.opts.autoescape);
output += "\" required></label>\n    <label>Ora<input type=\"time\" name=\"time\" value=\"20:00\" required></label>\n    <label>Persone<input type=\"number\" name=\"people\" min=\"1\" max=\"200\" value=\"2\" required></label>\n  </div>\n  <div class=\"two\">\n    <label>Nome<input name=\"name\" required maxlength=\"80\"></label>\n    <label>Telefono<input name=\"phone\" type=\"tel\" required maxlength=\"30\"></label>\n  </div>\n  <label>Note<input name=\"note\" maxlength=\"500\"></label>\n  <button class=\"btn\">Aggiungi confermata</button>\n</form>\n";
cb(null, output);
});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 72;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<script src=\"/static/js/tavoli.js?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\" defer></script>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/qr.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!doctype html>\n<html lang=\"it\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>QR dei tavoli · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</title><link rel=\"stylesheet\" href=\"/static/css/print.css?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\"></head>\n<body class=\"qr-page\">\n<div class=\"no-print bar-print\">\n  <p><a href=\"/admin/impostazioni#table\">← Impostazioni</a> · Stampa su A4 e ritaglia: un cartellino per tavolo.\n  I QR puntano a <strong>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "base"), env.opts.autoescape);
output += "</strong>: stampali dopo aver collegato il dominio definitivo.</p>\n  <button onclick=\"window.print()\">Stampa</button>\n</div>\n<div class=\"qr-grid\">\n";
frame = frame.push();
var t_3 = runtime.contextOrFrameLookup(context, frame, "cards");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("c", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "  <div class=\"qr-card\">\n    <p class=\"qr-name\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</p>\n    <div class=\"qr\">";
output += runtime.suppressValue(runtime.memberLookup((t_4),"svg"), env.opts.autoescape);
output += "</div>\n    <p class=\"qr-table\">Tavolo ";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((t_4),"t")),"number"), env.opts.autoescape);
output += "</p>\n    <p class=\"qr-help\">Inquadra per vedere il menu e ordinare</p>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"require_table_code") == "1") {
output += "<p class=\"qr-code\">Codice tavolo: <strong>";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((t_4),"t")),"code"), env.opts.autoescape);
output += "</strong></p>";
;
}
output += "  </div>\n";
;
}
}
frame = frame.pop();
output += "</div>\n</body></html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/registro.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/registro.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Registro attività";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<h1>Registro attività</h1>\n<p class=\"muted small\">Ultime 300 azioni del personale: accessi, annullamenti, sconti, chiusure conto, modifiche.</p>\n<section class=\"panel\"><table class=\"list\"><thead><tr><th>Quando</th><th>Chi</th><th>Cosa</th></tr></thead><tbody>\n";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "rows");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("r", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "<tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"at"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"staff"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_11),"action"), env.opts.autoescape);
output += "</td></tr>";
;
}
}
frame = frame.pop();
output += "</tbody></table></section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/report.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/report.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Report";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"live-head\">\n  <h1>Report</h1>\n  <form class=\"inline\" method=\"get\">\n    <label>Dal<input type=\"date\" name=\"dal\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"start"), env.opts.autoescape);
output += "\"></label>\n    <label>Al<input type=\"date\" name=\"al\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"end"), env.opts.autoescape);
output += "\"></label>\n    <button class=\"btn btn-small\">Mostra</button>\n    <a class=\"btn btn-small btn-ghost\" href=\"/admin/report.csv?dal=";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"start"), env.opts.autoescape);
output += "&al=";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"end"), env.opts.autoescape);
output += "\">Scarica CSV</a>\n  </form>\n</div>\n<p class=\"quick\">";
frame = frame.push();
var t_10 = env.getFilter("items").call(context, runtime.contextOrFrameLookup(context, frame, "quick"));
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_8;
if(runtime.isArray(t_10)) {
var t_9 = t_10.length;
for(t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8][0];
frame.set("[object Object]", t_10[t_8][0]);
var t_12 = t_10[t_8][1];
frame.set("[object Object]", t_10[t_8][1]);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "<a href=\"?dal=";
output += runtime.suppressValue(runtime.memberLookup((t_12),0), env.opts.autoescape);
output += "&al=";
output += runtime.suppressValue(runtime.memberLookup((t_12),1), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_11, env.opts.autoescape);
output += "</a>";
;
}
} else {
t_8 = -1;
var t_9 = runtime.keys(t_10).length;
for(var t_13 in t_10) {
t_8++;
var t_14 = t_10[t_13];
frame.set("label", t_13);
frame.set("ab", t_14);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "<a href=\"?dal=";
output += runtime.suppressValue(runtime.memberLookup((t_14),0), env.opts.autoescape);
output += "&al=";
output += runtime.suppressValue(runtime.memberLookup((t_14),1), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(t_13, env.opts.autoescape);
output += "</a>";
;
}
}
}
frame = frame.pop();
output += "</p>\n\n<div class=\"kpis\">\n  <div class=\"kpi\"><span>Incasso</span><strong>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"total"), env.opts.autoescape);
output += "</strong></div>\n  <div class=\"kpi\"><span>Conti</span><strong>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"bills"), env.opts.autoescape);
output += "</strong></div>\n  <div class=\"kpi\"><span>Coperti</span><strong>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"covers"), env.opts.autoescape);
output += "</strong></div>\n  <div class=\"kpi\"><span>Scontrino medio</span><strong>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"avg_bill"), env.opts.autoescape);
output += "</strong></div>\n  <div class=\"kpi\"><span>Spesa per persona</span><strong>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"avg_cover"), env.opts.autoescape);
output += "</strong></div>\n  <div class=\"kpi\"><span>Ordini da telefono / personale</span><strong>";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"channel")),"tavolo"), env.opts.autoescape);
output += " / ";
output += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"channel")),"staff"), env.opts.autoescape);
output += "</strong></div>\n</div>\n<p class=\"muted small\">Calcolato sui conti chiusi nel periodo. Conti divisi per piatti: ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"split_bills"), env.opts.autoescape);
output += ". Ordini annullati: ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"cancelled"), env.opts.autoescape);
output += ".</p>\n\n<div class=\"cols\">\n  <section class=\"panel\">\n    <h2>Per metodo di pagamento</h2>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"by_method")) {
output += "<table class=\"list\"><tbody>";
frame = frame.push();
var t_17 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"by_method");
if(t_17) {t_17 = runtime.fromIterator(t_17);
var t_15;
if(runtime.isArray(t_17)) {
var t_16 = t_17.length;
for(t_15=0; t_15 < t_17.length; t_15++) {
var t_18 = t_17[t_15][0];
frame.set("[object Object]", t_17[t_15][0]);
var t_19 = t_17[t_15][1];
frame.set("[object Object]", t_17[t_15][1]);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += "<tr><td>";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(t_19, env.opts.autoescape);
output += "</td></tr>";
;
}
} else {
t_15 = -1;
var t_16 = runtime.keys(t_17).length;
for(var t_20 in t_17) {
t_15++;
var t_21 = t_17[t_20];
frame.set("k", t_20);
frame.set("v", t_21);
frame.set("loop.index", t_15 + 1);
frame.set("loop.index0", t_15);
frame.set("loop.revindex", t_16 - t_15);
frame.set("loop.revindex0", t_16 - t_15 - 1);
frame.set("loop.first", t_15 === 0);
frame.set("loop.last", t_15 === t_16 - 1);
frame.set("loop.length", t_16);
output += "<tr><td>";
output += runtime.suppressValue(t_20, env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(t_21, env.opts.autoescape);
output += "</td></tr>";
;
}
}
}
frame = frame.pop();
output += "</tbody></table>\n";
;
}
else {
output += "<p class=\"muted\">Nessun dato.</p>";
;
}
if(env.getFilter("length").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"by_day")) > 1) {
output += "    <h2>Per giorno</h2>\n    <div class=\"bars\">";
frame = frame.push();
var t_24 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"by_day");
if(t_24) {t_24 = runtime.fromIterator(t_24);
var t_22;
if(runtime.isArray(t_24)) {
var t_23 = t_24.length;
for(t_22=0; t_22 < t_24.length; t_22++) {
var t_25 = t_24[t_22][0];
frame.set("[object Object]", t_24[t_22][0]);
var t_26 = t_24[t_22][1];
frame.set("[object Object]", t_24[t_22][1]);
var t_27 = t_24[t_22][2];
frame.set("[object Object]", t_24[t_22][2]);
frame.set("loop.index", t_22 + 1);
frame.set("loop.index0", t_22);
frame.set("loop.revindex", t_23 - t_22);
frame.set("loop.revindex0", t_23 - t_22 - 1);
frame.set("loop.first", t_22 === 0);
frame.set("loop.last", t_22 === t_23 - 1);
frame.set("loop.length", t_23);
output += "<div class=\"bar-row\"><span>";
output += runtime.suppressValue(env.getFilter("sl").call(context, t_25,8,null), env.opts.autoescape);
output += "/";
output += runtime.suppressValue(env.getFilter("sl").call(context, t_25,5,7), env.opts.autoescape);
output += "</span><i style=\"width:";
output += runtime.suppressValue(env.getFilter("round").call(context, (100 * t_27 / runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"max_day"))), env.opts.autoescape);
output += "%\"></i><b>";
output += runtime.suppressValue(t_26, env.opts.autoescape);
output += "</b></div>";
;
}
} else {
t_22 = -1;
var t_23 = runtime.keys(t_24).length;
for(var t_28 in t_24) {
t_22++;
var t_29 = t_24[t_28];
frame.set("d", t_28);
frame.set("txt", t_29);
frame.set("loop.index", t_22 + 1);
frame.set("loop.index0", t_22);
frame.set("loop.revindex", t_23 - t_22);
frame.set("loop.revindex0", t_23 - t_22 - 1);
frame.set("loop.first", t_22 === 0);
frame.set("loop.last", t_22 === t_23 - 1);
frame.set("loop.length", t_23);
output += "<div class=\"bar-row\"><span>";
output += runtime.suppressValue(env.getFilter("sl").call(context, t_28,8,null), env.opts.autoescape);
output += "/";
output += runtime.suppressValue(env.getFilter("sl").call(context, t_28,5,7), env.opts.autoescape);
output += "</span><i style=\"width:";
output += runtime.suppressValue(env.getFilter("round").call(context, (100 * t_27 / runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"max_day"))), env.opts.autoescape);
output += "%\"></i><b>";
output += runtime.suppressValue(t_29, env.opts.autoescape);
output += "</b></div>";
;
}
}
}
frame = frame.pop();
output += "</div>\n";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"by_hour")) {
output += "    <h2>Ordini per ora</h2>\n    <div class=\"bars\">";
frame = frame.push();
var t_32 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"by_hour");
if(t_32) {t_32 = runtime.fromIterator(t_32);
var t_30;
if(runtime.isArray(t_32)) {
var t_31 = t_32.length;
for(t_30=0; t_30 < t_32.length; t_30++) {
var t_33 = t_32[t_30][0];
frame.set("[object Object]", t_32[t_30][0]);
var t_34 = t_32[t_30][1];
frame.set("[object Object]", t_32[t_30][1]);
var t_35 = t_32[t_30][2];
frame.set("[object Object]", t_32[t_30][2]);
frame.set("loop.index", t_30 + 1);
frame.set("loop.index0", t_30);
frame.set("loop.revindex", t_31 - t_30);
frame.set("loop.revindex0", t_31 - t_30 - 1);
frame.set("loop.first", t_30 === 0);
frame.set("loop.last", t_30 === t_31 - 1);
frame.set("loop.length", t_31);
output += "<div class=\"bar-row\"><span>";
output += runtime.suppressValue(env.getFilter("format").call(context, "%02d",t_33), env.opts.autoescape);
output += ":00</span><i style=\"width:";
output += runtime.suppressValue(t_35, env.opts.autoescape);
output += "%\"></i><b>";
output += runtime.suppressValue(t_34, env.opts.autoescape);
output += "</b></div>";
;
}
} else {
t_30 = -1;
var t_31 = runtime.keys(t_32).length;
for(var t_36 in t_32) {
t_30++;
var t_37 = t_32[t_36];
frame.set("h", t_36);
frame.set("n", t_37);
frame.set("loop.index", t_30 + 1);
frame.set("loop.index0", t_30);
frame.set("loop.revindex", t_31 - t_30);
frame.set("loop.revindex0", t_31 - t_30 - 1);
frame.set("loop.first", t_30 === 0);
frame.set("loop.last", t_30 === t_31 - 1);
frame.set("loop.length", t_31);
output += "<div class=\"bar-row\"><span>";
output += runtime.suppressValue(env.getFilter("format").call(context, "%02d",t_36), env.opts.autoescape);
output += ":00</span><i style=\"width:";
output += runtime.suppressValue(t_35, env.opts.autoescape);
output += "%\"></i><b>";
output += runtime.suppressValue(t_37, env.opts.autoescape);
output += "</b></div>";
;
}
}
}
frame = frame.pop();
output += "</div>\n";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"reservations")) {
output += "    <h2>Prenotazioni</h2>\n    <table class=\"list\"><tbody>";
frame = frame.push();
var t_40 = env.getFilter("items").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"reservations"));
if(t_40) {t_40 = runtime.fromIterator(t_40);
var t_38;
if(runtime.isArray(t_40)) {
var t_39 = t_40.length;
for(t_38=0; t_38 < t_40.length; t_38++) {
var t_41 = t_40[t_38][0];
frame.set("[object Object]", t_40[t_38][0]);
var t_42 = t_40[t_38][1];
frame.set("[object Object]", t_40[t_38][1]);
frame.set("loop.index", t_38 + 1);
frame.set("loop.index0", t_38);
frame.set("loop.revindex", t_39 - t_38);
frame.set("loop.revindex0", t_39 - t_38 - 1);
frame.set("loop.first", t_38 === 0);
frame.set("loop.last", t_38 === t_39 - 1);
frame.set("loop.length", t_39);
output += "<tr><td>";
output += runtime.suppressValue(t_41, env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(t_42, env.opts.autoescape);
output += "</td></tr>";
;
}
} else {
t_38 = -1;
var t_39 = runtime.keys(t_40).length;
for(var t_43 in t_40) {
t_38++;
var t_44 = t_40[t_43];
frame.set("k", t_43);
frame.set("v", t_44);
frame.set("loop.index", t_38 + 1);
frame.set("loop.index0", t_38);
frame.set("loop.revindex", t_39 - t_38);
frame.set("loop.revindex0", t_39 - t_38 - 1);
frame.set("loop.first", t_38 === 0);
frame.set("loop.last", t_38 === t_39 - 1);
frame.set("loop.length", t_39);
output += "<tr><td>";
output += runtime.suppressValue(t_43, env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(t_44, env.opts.autoescape);
output += "</td></tr>";
;
}
}
}
frame = frame.pop();
output += "</tbody></table>\n";
;
}
output += "  </section>\n  <section class=\"panel\">\n    <h2>Piatti più venduti</h2>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"items")) {
output += "    <table class=\"list\"><thead><tr><th>Piatto</th><th class=\"num\">Quantità</th><th class=\"num\">Incasso</th></tr></thead><tbody>\n";
frame = frame.push();
var t_47 = env.getFilter("sl").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "r")),"items"),0,25);
if(t_47) {t_47 = runtime.fromIterator(t_47);
var t_45;
if(runtime.isArray(t_47)) {
var t_46 = t_47.length;
for(t_45=0; t_45 < t_47.length; t_45++) {
var t_48 = t_47[t_45][0];
frame.set("[object Object]", t_47[t_45][0]);
var t_49 = t_47[t_45][1];
frame.set("[object Object]", t_47[t_45][1]);
var t_50 = t_47[t_45][2];
frame.set("[object Object]", t_47[t_45][2]);
frame.set("loop.index", t_45 + 1);
frame.set("loop.index0", t_45);
frame.set("loop.revindex", t_46 - t_45);
frame.set("loop.revindex0", t_46 - t_45 - 1);
frame.set("loop.first", t_45 === 0);
frame.set("loop.last", t_45 === t_46 - 1);
frame.set("loop.length", t_46);
output += "<tr><td>";
output += runtime.suppressValue(t_48, env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(t_49, env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(t_50, env.opts.autoescape);
output += "</td></tr>";
;
}
} else {
t_45 = -1;
var t_46 = runtime.keys(t_47).length;
for(var t_51 in t_47) {
t_45++;
var t_52 = t_47[t_51];
frame.set("name", t_51);
frame.set("qty", t_52);
frame.set("loop.index", t_45 + 1);
frame.set("loop.index0", t_45);
frame.set("loop.revindex", t_46 - t_45);
frame.set("loop.revindex0", t_46 - t_45 - 1);
frame.set("loop.first", t_45 === 0);
frame.set("loop.last", t_45 === t_46 - 1);
frame.set("loop.length", t_46);
output += "<tr><td>";
output += runtime.suppressValue(t_51, env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(t_52, env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(t_50, env.opts.autoescape);
output += "</td></tr>";
;
}
}
}
frame = frame.pop();
output += "    </tbody></table>\n";
;
}
else {
output += "<p class=\"muted\">Nessun dato.</p>";
;
}
output += "  </section>\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/ricevuta.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!doctype html>\n<html lang=\"it\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Conto separato · tavolo ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"number"), env.opts.autoescape);
output += "</title><link rel=\"stylesheet\" href=\"/static/css/print.css?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\"></head>\n<body onload=\"window.print()\">\n<div class=\"ticket\">\n  <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</h1>\n  <p class=\"big\">Tavolo ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"number"), env.opts.autoescape);
output += " · conto separato</p>\n  <p>Ore ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pay")),"time"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pay")),"method"), env.opts.autoescape);
output += "</p>\n  <table>\n";
frame = frame.push();
var t_3 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pay")),"items");
if(t_3) {t_3 = runtime.fromIterator(t_3);
var t_2 = t_3.length;
for(var t_1=0; t_1 < t_3.length; t_1++) {
var t_4 = t_3[t_1];
frame.set("i", t_4);
frame.set("loop.index", t_1 + 1);
frame.set("loop.index0", t_1);
frame.set("loop.revindex", t_2 - t_1);
frame.set("loop.revindex0", t_2 - t_1 - 1);
frame.set("loop.first", t_1 === 0);
frame.set("loop.last", t_1 === t_2 - 1);
frame.set("loop.length", t_2);
output += "<tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_4),"qty"), env.opts.autoescape);
output += "× ";
output += runtime.suppressValue(runtime.memberLookup((t_4),"name"), env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((t_4),"total"), env.opts.autoescape);
output += "</td></tr>";
;
}
}
frame = frame.pop();
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pay")),"covers")) {
output += "<tr><td>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pay")),"covers"), env.opts.autoescape);
output += "× Coperto</td><td class=\"num\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "cover_total"), env.opts.autoescape);
output += "</td></tr>";
;
}
output += "    <tr class=\"tot\"><td>PAGATO</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pay")),"amount"), env.opts.autoescape);
output += "</td></tr>\n  </table>\n  <p class=\"small\">Documento non fiscale. Lo scontrino viene emesso al pagamento.</p>\n</div>\n</body></html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/sala.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/sala.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Sala";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<div class=\"live-head\">\n  <h1>Sala</h1>\n  <div class=\"live-tools\">\n    <span class=\"stat\" id=\"res-today\"></span>\n    <label class=\"switch\"><input type=\"checkbox\" id=\"ordering\"> Ordini dal tavolo attivi</label>\n    <button class=\"btn btn-small btn-ghost\" id=\"sound\" type=\"button\">🔔 Attiva suono</button>\n    <span class=\"conn\" id=\"conn\" title=\"Collegamento\"></span>\n  </div>\n</div>\n<section class=\"calls\" id=\"calls\" aria-live=\"polite\"></section>\n<div class=\"sala-grid\">\n  <section>\n    <h2>Tavoli</h2>\n    <div class=\"legend\"><span class=\"t-libero\">Libero</span><span class=\"t-occupato\">Occupato</span><span class=\"t-conto\">Conto richiesto</span></div>\n    <div class=\"tables\" id=\"tables\"></div>\n  </section>\n  <section>\n    <h2>Ordini in corso <span class=\"count\" id=\"orders-count\"></span></h2>\n    <div class=\"orders\" id=\"orders\"></div>\n  </section>\n</div>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 25;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<script>window.LIVE = {mode: \"sala\", station: \"\", role: \"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "me")),"role"), env.opts.autoescape);
output += "\"};</script>\n<script src=\"/static/js/live.js?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\" defer></script>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["admin/tavolo.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("admin/base.html", true, "admin/tavolo.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Tavolo ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"number"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<p><a href=\"/admin/sala\">← Sala</a></p>\n<div class=\"live-head\">\n  <h1>Tavolo ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"number"), env.opts.autoescape);
output += " <span class=\"muted\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"area"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"seats"), env.opts.autoescape);
output += " posti</span></h1>\n";
if(runtime.contextOrFrameLookup(context, frame, "sess")) {
output += "<span class=\"pill ";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"bill_requested")?"pill-warn":""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"bill_requested")?"Conto richiesto":"Aperto dalle " + "" + env.getFilter("sl").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"opened_at"),11,16)), env.opts.autoescape);
output += "</span>";
;
}
else {
output += "<span class=\"pill pill-ok\">Libero</span>";
;
}
output += "</div>\n\n";
if(!runtime.contextOrFrameLookup(context, frame, "sess")) {
output += "<form class=\"panel form inline\" method=\"post\" action=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/apri\">\n  <label>Persone<input type=\"number\" name=\"covers\" min=\"0\" max=\"99\" value=\"2\"></label>\n  <button class=\"btn\">Apri il tavolo</button>\n  <p class=\"muted small\">Non serve se ordinano dal telefono: il tavolo si apre da solo al primo ordine.</p>\n</form>\n";
;
}
output += "\n<div class=\"cols\">\n  <section class=\"panel\">\n    <h2>Aggiungi ordine</h2>\n    <p class=\"muted small\">Per chi ordina a voce. Arriva in cucina come gli ordini dal telefono.</p>\n    <input class=\"search\" type=\"search\" placeholder=\"Cerca un piatto…\" id=\"staff-search\" aria-label=\"Cerca un piatto\">\n    <div id=\"staff-menu\" class=\"staff-menu\"></div>\n    <div id=\"staff-cart\" class=\"staff-cart\" hidden>\n      <h3>Da inviare</h3>\n      <ul></ul>\n      <label>Nota per la cucina<input id=\"staff-note\" maxlength=\"300\"></label>\n      <button class=\"btn btn-big\" id=\"staff-send\" type=\"button\">Invia in cucina</button>\n    </div>\n  </section>\n\n  <section class=\"panel\">\n    <h2>Conto</h2>\n";
if(runtime.contextOrFrameLookup(context, frame, "sess")) {
output += "      <table class=\"bill\">\n        <tbody>\n";
frame = frame.push();
var t_12 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"lines");
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_11 = t_12.length;
for(var t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10];
frame.set("l", t_13);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
output += "<tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_13),"qty"), env.opts.autoescape);
output += "×</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_13),"name"), env.opts.autoescape);
output += "</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((t_13),"total"), env.opts.autoescape);
output += "</td></tr>";
;
}
}
frame = frame.pop();
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"covers")) {
output += "<tr><td>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"covers"), env.opts.autoescape);
output += "×</td><td>Coperto</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"cover_total"), env.opts.autoescape);
output += "</td></tr>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"discount_cents")) {
output += "<tr><td></td><td>Sconto</td><td class=\"num\">−";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"discount"), env.opts.autoescape);
output += "</td></tr>";
;
}
output += "        </tbody>\n        <tfoot><tr><th colspan=\"2\">Totale</th><th class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"total"), env.opts.autoescape);
output += "</th></tr>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"paid_cents")) {
output += "<tr><td colspan=\"2\">Già pagato a parte</td><td class=\"num\">−";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"paid"), env.opts.autoescape);
output += "</td></tr>\n        <tr><th colspan=\"2\">Da pagare</th><th class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"remaining"), env.opts.autoescape);
output += "</th></tr>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"split") > 1) {
output += "<tr><td colspan=\"2\">Diviso per ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"split"), env.opts.autoescape);
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"paid_cents")) {
output += " (il resto)";
;
}
output += "</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"per_person"), env.opts.autoescape);
output += " a testa</td></tr>";
;
}
output += "</tfoot>\n      </table>\n      <form class=\"inline\" method=\"get\">\n        <label>Dividi alla romana per<input type=\"number\" name=\"split\" min=\"1\" max=\"50\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "split"), env.opts.autoescape);
output += "\"></label>\n        <button class=\"btn btn-small btn-ghost\">Calcola</button>\n        <a class=\"btn btn-small btn-ghost\" href=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/preconto?split=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "split"), env.opts.autoescape);
output += "\" target=\"_blank\">Stampa preconto</a>\n      </form>\n\n      <p><a class=\"btn btn-small\" href=\"#dividi\">Ognuno paga il suo: dividi per piatti</a></p>\n      <form class=\"panel-sub form\" method=\"post\" action=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/chiudi\" onsubmit=\"return confirm('Incassare ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"remaining"), env.opts.autoescape);
output += " e liberare il tavolo?')\">\n        <h3>";
output += runtime.suppressValue((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"paid_cents")?"Incassa il resto e chiudi":"Chiudi il conto"), env.opts.autoescape);
output += "</h3>\n        <div class=\"radios\">";
frame = frame.push();
var t_16 = env.getFilter("items").call(context, runtime.contextOrFrameLookup(context, frame, "PAY_METHODS"));
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_14;
if(runtime.isArray(t_16)) {
var t_15 = t_16.length;
for(t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14][0];
frame.set("[object Object]", t_16[t_14][0]);
var t_18 = t_16[t_14][1];
frame.set("[object Object]", t_16[t_14][1]);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "<label><input type=\"radio\" name=\"method\" value=\"";
output += runtime.suppressValue(t_17, env.opts.autoescape);
output += "\" required ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"first")) {
output += "checked";
;
}
output += "> ";
output += runtime.suppressValue(t_18, env.opts.autoescape);
output += "</label>";
;
}
} else {
t_14 = -1;
var t_15 = runtime.keys(t_16).length;
for(var t_19 in t_16) {
t_14++;
var t_20 = t_16[t_19];
frame.set("k", t_19);
frame.set("label", t_20);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
output += "<label><input type=\"radio\" name=\"method\" value=\"";
output += runtime.suppressValue(t_19, env.opts.autoescape);
output += "\" required ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"first")) {
output += "checked";
;
}
output += "> ";
output += runtime.suppressValue(t_20, env.opts.autoescape);
output += "</label>";
;
}
}
}
frame = frame.pop();
output += "</div>\n        <button class=\"btn btn-big\">Incassato · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"remaining"), env.opts.autoescape);
output += "</button>\n        <p class=\"muted small\">Registra l'incasso nel report. Lo scontrino fiscale si emette con il registratore telematico o il POS fiscale del locale.</p>\n      </form>\n\n      <details class=\"panel-sub\">\n        <summary>Coperti, sconto, sposta, libera</summary>\n        <form class=\"inline\" method=\"post\" action=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/coperti\">\n          <label>Persone<input type=\"number\" name=\"covers\" min=\"0\" max=\"99\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"covers"), env.opts.autoescape);
output += "\"></label><button class=\"btn btn-small btn-ghost\">Salva</button>\n        </form>\n        <form class=\"inline\" method=\"post\" action=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/sconto\">\n          <label>Sconto in ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"currency"), env.opts.autoescape);
output += "<input name=\"discount\" inputmode=\"decimal\" value=\"";
output += runtime.suppressValue(env.getFilter("format").call(context, "%.2f",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"discount_cents") / 100), env.opts.autoescape);
output += "\"></label><button class=\"btn btn-small btn-ghost\">Applica</button>\n        </form>\n";
if(runtime.contextOrFrameLookup(context, frame, "free_tables")) {
output += "        <form class=\"inline\" method=\"post\" action=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/sposta\">\n          <label>Sposta su<select name=\"to\">";
frame = frame.push();
var t_23 = runtime.contextOrFrameLookup(context, frame, "free_tables");
if(t_23) {t_23 = runtime.fromIterator(t_23);
var t_22 = t_23.length;
for(var t_21=0; t_21 < t_23.length; t_21++) {
var t_24 = t_23[t_21];
frame.set("f", t_24);
frame.set("loop.index", t_21 + 1);
frame.set("loop.index0", t_21);
frame.set("loop.revindex", t_22 - t_21);
frame.set("loop.revindex0", t_22 - t_21 - 1);
frame.set("loop.first", t_21 === 0);
frame.set("loop.last", t_21 === t_22 - 1);
frame.set("loop.length", t_22);
output += "<option value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_24),"id"), env.opts.autoescape);
output += "\">Tavolo ";
output += runtime.suppressValue(runtime.memberLookup((t_24),"number"), env.opts.autoescape);
output += "</option>";
;
}
}
frame = frame.pop();
output += "</select></label><button class=\"btn btn-small btn-ghost\">Sposta</button>\n        </form>\n";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"bill_requested")) {
output += "        <form class=\"inline\" method=\"post\" action=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/conto-richiesto\"><button class=\"btn btn-small btn-ghost\">Togli “conto richiesto”</button></form>\n";
;
}
output += "        <form class=\"inline\" method=\"post\" action=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/libera\" onsubmit=\"return confirm('Liberare il tavolo senza conto?')\">\n          <button class=\"btn btn-small btn-danger\">Libera (aperto per sbaglio)</button>\n        </form>\n      </details>\n";
;
}
else {
output += "      <p class=\"muted\">Nessun conto aperto.</p>\n";
;
}
output += "  </section>\n</div>\n\n";
if(runtime.contextOrFrameLookup(context, frame, "sess")) {
output += "<section class=\"panel\" id=\"dividi\">\n  <h2>Dividi per piatti</h2>\n  <p class=\"muted small\">Scegli i piatti di una persona, incassa solo quelli e ripeti con la persona dopo. Lo sconto, se c'è, si toglie da quello che resta alla fine.</p>\n";
var t_25;
t_25 = env.getFilter("list").call(context, env.getFilter("selectattr").call(context, runtime.contextOrFrameLookup(context, frame, "split_rows"),"left"));
frame.set("left_rows", t_25, true);
if(frame.topLevel) {
context.setVariable("left_rows", t_25);
}
if(frame.topLevel) {
context.addExport("left_rows", t_25);
}
if(runtime.contextOrFrameLookup(context, frame, "left_rows") || (runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"covers") - runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"covers_paid")) > 0) {
output += "  <form class=\"form split-form\" method=\"post\" action=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/paga-piatti\" data-cover=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"cover_each_cents"), env.opts.autoescape);
output += "\" data-currency=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"currency"), env.opts.autoescape);
output += "\">\n    <table class=\"list split-table\">\n      <thead><tr><th>Piatto</th><th class=\"num\">Prezzo</th><th>Da pagare</th><th>Paga questa persona</th></tr></thead>\n      <tbody>\n";
frame = frame.push();
var t_28 = runtime.contextOrFrameLookup(context, frame, "left_rows");
if(t_28) {t_28 = runtime.fromIterator(t_28);
var t_27 = t_28.length;
for(var t_26=0; t_26 < t_28.length; t_26++) {
var t_29 = t_28[t_26];
frame.set("r", t_29);
frame.set("loop.index", t_26 + 1);
frame.set("loop.index0", t_26);
frame.set("loop.revindex", t_27 - t_26);
frame.set("loop.revindex0", t_27 - t_26 - 1);
frame.set("loop.first", t_26 === 0);
frame.set("loop.last", t_26 === t_27 - 1);
frame.set("loop.length", t_27);
output += "        <tr><td>";
output += runtime.suppressValue(runtime.memberLookup((t_29),"name"), env.opts.autoescape);
if(runtime.memberLookup((t_29),"note")) {
output += " <em class=\"muted\">(";
output += runtime.suppressValue(runtime.memberLookup((t_29),"note"), env.opts.autoescape);
output += ")</em>";
;
}
output += "<br><span class=\"muted small\">ordinato alle ";
output += runtime.suppressValue(runtime.memberLookup((t_29),"time"), env.opts.autoescape);
output += "</span></td>\n          <td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((t_29),"price"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((t_29),"left"), env.opts.autoescape);
output += " di ";
output += runtime.suppressValue(runtime.memberLookup((t_29),"qty"), env.opts.autoescape);
output += "</td>\n          <td><div class=\"qty-pick\" data-price=\"";
output += runtime.suppressValue(runtime.memberLookup((t_29),"price_cents"), env.opts.autoescape);
output += "\">\n            <button type=\"button\" class=\"btn btn-small btn-ghost\" data-d=\"-1\" aria-label=\"Meno ";
output += runtime.suppressValue(runtime.memberLookup((t_29),"name"), env.opts.autoescape);
output += "\">−</button>\n            <input name=\"q_";
output += runtime.suppressValue(runtime.memberLookup((t_29),"id"), env.opts.autoescape);
output += "\" type=\"number\" min=\"0\" max=\"";
output += runtime.suppressValue(runtime.memberLookup((t_29),"left"), env.opts.autoescape);
output += "\" value=\"0\" inputmode=\"numeric\" aria-label=\"Porzioni di ";
output += runtime.suppressValue(runtime.memberLookup((t_29),"name"), env.opts.autoescape);
output += "\">\n            <button type=\"button\" class=\"btn btn-small btn-ghost\" data-d=\"1\" aria-label=\"Più ";
output += runtime.suppressValue(runtime.memberLookup((t_29),"name"), env.opts.autoescape);
output += "\">+</button>\n          </div></td></tr>\n";
;
}
}
frame = frame.pop();
if((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"covers") - runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"covers_paid")) > 0 && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"cover_each_cents")) {
output += "        <tr><td>Coperto</td><td class=\"num\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"cover_each"), env.opts.autoescape);
output += "</td><td>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"covers") - runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"covers_paid"), env.opts.autoescape);
output += " di ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"covers"), env.opts.autoescape);
output += "</td>\n          <td><div class=\"qty-pick\" data-price=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "bill")),"cover_each_cents"), env.opts.autoescape);
output += "\">\n            <button type=\"button\" class=\"btn btn-small btn-ghost\" data-d=\"-1\" aria-label=\"Meno coperti\">−</button>\n            <input name=\"covers\" type=\"number\" min=\"0\" max=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"covers") - runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "sess")),"covers_paid"), env.opts.autoescape);
output += "\" value=\"1\" inputmode=\"numeric\" aria-label=\"Coperti\">\n            <button type=\"button\" class=\"btn btn-small btn-ghost\" data-d=\"1\" aria-label=\"Più coperti\">+</button>\n          </div></td></tr>\n";
;
}
output += "      </tbody>\n    </table>\n    <div class=\"radios\">";
frame = frame.push();
var t_32 = env.getFilter("items").call(context, runtime.contextOrFrameLookup(context, frame, "PAY_METHODS"));
if(t_32) {t_32 = runtime.fromIterator(t_32);
var t_30;
if(runtime.isArray(t_32)) {
var t_31 = t_32.length;
for(t_30=0; t_30 < t_32.length; t_30++) {
var t_33 = t_32[t_30][0];
frame.set("[object Object]", t_32[t_30][0]);
var t_34 = t_32[t_30][1];
frame.set("[object Object]", t_32[t_30][1]);
frame.set("loop.index", t_30 + 1);
frame.set("loop.index0", t_30);
frame.set("loop.revindex", t_31 - t_30);
frame.set("loop.revindex0", t_31 - t_30 - 1);
frame.set("loop.first", t_30 === 0);
frame.set("loop.last", t_30 === t_31 - 1);
frame.set("loop.length", t_31);
output += "<label><input type=\"radio\" name=\"method\" value=\"";
output += runtime.suppressValue(t_33, env.opts.autoescape);
output += "\" required ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"first")) {
output += "checked";
;
}
output += "> ";
output += runtime.suppressValue(t_34, env.opts.autoescape);
output += "</label>";
;
}
} else {
t_30 = -1;
var t_31 = runtime.keys(t_32).length;
for(var t_35 in t_32) {
t_30++;
var t_36 = t_32[t_35];
frame.set("k", t_35);
frame.set("label", t_36);
frame.set("loop.index", t_30 + 1);
frame.set("loop.index0", t_30);
frame.set("loop.revindex", t_31 - t_30);
frame.set("loop.revindex0", t_31 - t_30 - 1);
frame.set("loop.first", t_30 === 0);
frame.set("loop.last", t_30 === t_31 - 1);
frame.set("loop.length", t_31);
output += "<label><input type=\"radio\" name=\"method\" value=\"";
output += runtime.suppressValue(t_35, env.opts.autoescape);
output += "\" required ";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"first")) {
output += "checked";
;
}
output += "> ";
output += runtime.suppressValue(t_36, env.opts.autoescape);
output += "</label>";
;
}
}
}
frame = frame.pop();
output += "</div>\n    <button class=\"btn btn-big split-pay\" disabled>Seleziona i piatti</button>\n  </form>\n";
;
}
else {
output += "  <p class=\"muted\">Tutti i piatti sono già stati pagati. Chiudi il conto per liberare il tavolo.</p>\n";
;
}
output += "\n";
if(runtime.contextOrFrameLookup(context, frame, "payments")) {
output += "  <h3>Già pagato a parte</h3>\n  <table class=\"list\"><tbody>\n";
frame = frame.push();
var t_39 = runtime.contextOrFrameLookup(context, frame, "payments");
if(t_39) {t_39 = runtime.fromIterator(t_39);
var t_38 = t_39.length;
for(var t_37=0; t_37 < t_39.length; t_37++) {
var t_40 = t_39[t_37];
frame.set("p", t_40);
frame.set("loop.index", t_37 + 1);
frame.set("loop.index0", t_37);
frame.set("loop.revindex", t_38 - t_37);
frame.set("loop.revindex0", t_38 - t_37 - 1);
frame.set("loop.first", t_37 === 0);
frame.set("loop.last", t_37 === t_38 - 1);
frame.set("loop.length", t_38);
output += "    <tr";
if(runtime.memberLookup((t_40),"id") == runtime.contextOrFrameLookup(context, frame, "just_paid")) {
output += " class=\"fresh\"";
;
}
output += "><td>";
output += runtime.suppressValue(runtime.memberLookup((t_40),"time"), env.opts.autoescape);
output += "</td>\n      <td>";
frame = frame.push();
var t_43 = runtime.memberLookup((t_40),"items");
if(t_43) {t_43 = runtime.fromIterator(t_43);
var t_42 = t_43.length;
for(var t_41=0; t_41 < t_43.length; t_41++) {
var t_44 = t_43[t_41];
frame.set("i", t_44);
frame.set("loop.index", t_41 + 1);
frame.set("loop.index0", t_41);
frame.set("loop.revindex", t_42 - t_41);
frame.set("loop.revindex0", t_42 - t_41 - 1);
frame.set("loop.first", t_41 === 0);
frame.set("loop.last", t_41 === t_42 - 1);
frame.set("loop.length", t_42);
output += runtime.suppressValue(runtime.memberLookup((t_44),"qty"), env.opts.autoescape);
output += "× ";
output += runtime.suppressValue(runtime.memberLookup((t_44),"name"), env.opts.autoescape);
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")) {
output += ", ";
;
}
;
}
}
frame = frame.pop();
if(runtime.memberLookup((t_40),"covers")) {
if(runtime.memberLookup((t_40),"items")) {
output += ", ";
;
}
output += runtime.suppressValue(runtime.memberLookup((t_40),"covers"), env.opts.autoescape);
output += "× coperto";
;
}
output += "</td>\n      <td>";
output += runtime.suppressValue(runtime.memberLookup((t_40),"method"), env.opts.autoescape);
output += "</td><td class=\"num\"><strong>";
output += runtime.suppressValue(runtime.memberLookup((t_40),"amount"), env.opts.autoescape);
output += "</strong></td>\n      <td><a class=\"btn btn-small btn-ghost\" href=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/pagamenti/";
output += runtime.suppressValue(runtime.memberLookup((t_40),"id"), env.opts.autoescape);
output += "\" target=\"_blank\">Stampa il suo conto</a>\n        <form class=\"inline\" method=\"post\" action=\"/admin/tavoli/";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "t")),"id"), env.opts.autoescape);
output += "/annulla-pagamento\" onsubmit=\"return confirm('Annullare questo pagamento di ";
output += runtime.suppressValue(runtime.memberLookup((t_40),"amount"), env.opts.autoescape);
output += "?')\">\n          <input type=\"hidden\" name=\"payment_id\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((t_40),"id"), env.opts.autoescape);
output += "\"><button class=\"btn btn-small btn-danger\">Annulla</button></form></td></tr>\n";
;
}
}
frame = frame.pop();
output += "  </tbody></table>\n";
;
}
output += "</section>\n";
;
}
output += "\n";
if(runtime.contextOrFrameLookup(context, frame, "orders")) {
output += "<section class=\"panel\">\n  <h2>Ordini di questo tavolo</h2>\n  <table class=\"list\">\n    <thead><tr><th>Ora</th><th>Piatti</th><th>Da</th><th>Stato</th><th></th></tr></thead>\n    <tbody>\n";
frame = frame.push();
var t_47 = runtime.contextOrFrameLookup(context, frame, "orders");
if(t_47) {t_47 = runtime.fromIterator(t_47);
var t_46 = t_47.length;
for(var t_45=0; t_45 < t_47.length; t_45++) {
var t_48 = t_47[t_45];
frame.set("o", t_48);
frame.set("loop.index", t_45 + 1);
frame.set("loop.index0", t_45);
frame.set("loop.revindex", t_46 - t_45);
frame.set("loop.revindex0", t_46 - t_45 - 1);
frame.set("loop.first", t_45 === 0);
frame.set("loop.last", t_45 === t_46 - 1);
frame.set("loop.length", t_46);
output += "      <tr class=\"";
output += runtime.suppressValue((runtime.memberLookup((t_48),"status") == "annullato"?"cancelled":""), env.opts.autoescape);
output += "\">\n        <td>";
output += runtime.suppressValue(runtime.memberLookup((t_48),"time"), env.opts.autoescape);
output += "</td>\n        <td>";
frame = frame.push();
var t_51 = runtime.memberLookup((t_48),"lines");
if(t_51) {t_51 = runtime.fromIterator(t_51);
var t_50 = t_51.length;
for(var t_49=0; t_49 < t_51.length; t_49++) {
var t_52 = t_51[t_49];
frame.set("l", t_52);
frame.set("loop.index", t_49 + 1);
frame.set("loop.index0", t_49);
frame.set("loop.revindex", t_50 - t_49);
frame.set("loop.revindex0", t_50 - t_49 - 1);
frame.set("loop.first", t_49 === 0);
frame.set("loop.last", t_49 === t_50 - 1);
frame.set("loop.length", t_50);
output += runtime.suppressValue(runtime.memberLookup((t_52),"qty"), env.opts.autoescape);
output += "× ";
output += runtime.suppressValue(runtime.memberLookup((t_52),"name"), env.opts.autoescape);
if(runtime.memberLookup((t_52),"note")) {
output += " <em>(";
output += runtime.suppressValue(runtime.memberLookup((t_52),"note"), env.opts.autoescape);
output += ")</em>";
;
}
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")) {
output += "<br>";
;
}
;
}
}
frame = frame.pop();
output += "</td>\n        <td>";
output += runtime.suppressValue((runtime.memberLookup((t_48),"source") == "tavolo"?"Telefono":runtime.memberLookup((t_48),"staff")), env.opts.autoescape);
output += "</td>\n        <td><span class=\"pill\">";
output += runtime.suppressValue(runtime.memberLookup((t_48),"status_text"), env.opts.autoescape);
output += "</span></td>\n        <td><a href=\"/admin/ordini/";
output += runtime.suppressValue(runtime.memberLookup((t_48),"id"), env.opts.autoescape);
output += "/comanda\" target=\"_blank\">Stampa</a></td>\n      </tr>\n";
;
}
}
frame = frame.pop();
output += "    </tbody>\n  </table>\n</section>\n";
;
}
output += "<script id=\"staff-data\" type=\"application/json\">";
output += runtime.suppressValue(env.getFilter("tojson_safe").call(context, runtime.contextOrFrameLookup(context, frame, "data")), env.opts.autoescape);
output += "</script>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 158;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<script src=\"/static/js/staff-order.js?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\" defer></script>\n<script src=\"/static/js/split.js?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\" defer></script>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["public/404.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("public/base.html", true, "public/404.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Pagina non trovata · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section\"><div class=\"wrap narrow\">\n  <h1>";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "message") || "Pagina non trovata", env.opts.autoescape);
output += "</h1>\n  <p><a class=\"btn\" href=\"/\">Torna alla home</a></p>\n</div></section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["public/_tavoli.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "\n<div class=\"tmap\" data-mode=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "tmap_mode"), env.opts.autoescape);
output += "\" data-day=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "tmap_day"), env.opts.autoescape);
output += "\" data-min=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "min_day"), env.opts.autoescape);
output += "\" data-max=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "max_day"), env.opts.autoescape);
output += "\" data-people=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"reservation_max_people"), env.opts.autoescape);
output += "\">\n  <div class=\"tmap-bar\">\n    <label>Giorno<input type=\"date\" class=\"tmap-day\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "tmap_day"), env.opts.autoescape);
output += "\" min=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "min_day"), env.opts.autoescape);
output += "\" max=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "max_day"), env.opts.autoescape);
output += "\"></label>\n    <label>Ora<input type=\"time\" class=\"tmap-time\" step=\"900\"></label>\n  </div>\n  <p class=\"tmap-legend\"><span class=\"k free\">Libero</span><span class=\"k use\">In uso</span><span class=\"k booked\">Prenotato</span></p>\n  <p class=\"small tmap-status\" role=\"status\" aria-live=\"polite\">Caricamento…</p>\n  <div class=\"tmap-areas\"></div>\n  <dialog class=\"sheet tmap-dlg\" aria-labelledby=\"tmap-title\">\n    <form method=\"dialog\" class=\"sheet-in tmap-form\">\n      <div class=\"sheet-head\"><h2 id=\"tmap-title\">Tavolo</h2><button class=\"x\" value=\"close\" aria-label=\"Chiudi\">×</button></div>\n      <p class=\"small tmap-seats\"></p>\n      <label>Giorno<input type=\"date\" name=\"day\" required min=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "min_day"), env.opts.autoescape);
output += "\" max=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "max_day"), env.opts.autoescape);
output += "\"></label>\n      <fieldset class=\"tmap-times-box\"><legend>Ora</legend><p class=\"small tmap-times-msg\"></p><div class=\"tmap-times\"></div></fieldset>\n      <label>Persone<input type=\"number\" name=\"people\" min=\"1\" value=\"2\" required inputmode=\"numeric\"></label>\n      <label>Nome<input name=\"name\" required minlength=\"2\" maxlength=\"80\" autocomplete=\"name\"></label>\n      <label>Telefono<input name=\"phone\" type=\"tel\" required minlength=\"5\" maxlength=\"30\" autocomplete=\"tel\"></label>\n";
if(runtime.contextOrFrameLookup(context, frame, "tmap_mode") == "sito") {
output += "<label>Email (facoltativa)<input name=\"email\" type=\"email\" maxlength=\"120\" autocomplete=\"email\"></label>";
;
}
output += "      <label>Note<input name=\"note\" maxlength=\"500\"></label>\n      <div class=\"hp\" aria-hidden=\"true\"><label>Sito<input name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div>\n      <p class=\"error tmap-error\" role=\"alert\"></p>\n      <button class=\"btn btn-big tmap-send\" type=\"button\" disabled>Scegli un orario</button>\n      <div class=\"ok tmap-done\" hidden></div>\n    </form>\n  </dialog>\n</div>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["public/base.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!doctype html>\n<html lang=\"it\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"preview") == "1" || runtime.contextOrFrameLookup(context, frame, "noindex")) {
output += "<meta name=\"robots\" content=\"noindex, nofollow\">";
;
}
output += "<title>";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_2,t_1) {
if(t_2) { cb(t_2); return; }
output += t_1;
output += "</title>\n<meta name=\"description\" content=\"";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("description"))(env, context, frame, runtime, function(t_4,t_3) {
if(t_4) { cb(t_4); return; }
output += t_3;
output += "\">\n<meta name=\"theme-color\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"theme_primary"), env.opts.autoescape);
output += "\">\n<meta property=\"og:title\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "\">\n<meta property=\"og:description\" content=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"tagline"), env.opts.autoescape);
output += "\">\n<style>:root{--primary:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"theme_primary"), env.opts.autoescape);
output += ";--bg:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"theme_bg"), env.opts.autoescape);
output += "}</style>\n<link rel=\"stylesheet\" href=\"/static/css/site.css?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\">\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("head"))(env, context, frame, runtime, function(t_6,t_5) {
if(t_6) { cb(t_6); return; }
output += t_5;
output += "</head>\n<body class=\"";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body_class"))(env, context, frame, runtime, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
output += t_7;
output += "\">\n<a class=\"skip\" href=\"#main\">Vai al contenuto</a>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"preview") == "1") {
output += "<p class=\"ribbon\">Anteprima del sito · contenuti di esempio</p>";
;
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("header"))(env, context, frame, runtime, function(t_10,t_9) {
if(t_10) { cb(t_10); return; }
output += t_9;
if(runtime.contextOrFrameLookup(context, frame, "flash")) {
output += "<p class=\"flash wrap\" role=\"status\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "flash"), env.opts.autoescape);
output += "</p>";
;
}
output += "<main id=\"main\">";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
output += "</main>\n";
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("footer"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_16,t_15) {
if(t_16) { cb(t_16); return; }
output += t_15;
output += "</body>\n</html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 6;
var colno = 10;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_description(env, context, frame, runtime, cb) {
var lineno = 7;
var colno = 37;
var output = "";
try {
var frame = frame.push(true);
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"tagline"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_head(env, context, frame, runtime, cb) {
var lineno = 13;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body_class(env, context, frame, runtime, cb) {
var lineno = 15;
var colno = 16;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_header(env, context, frame, runtime, cb) {
var lineno = 18;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<header class=\"top\">\n  <div class=\"wrap top-in\">\n    <a class=\"brand\" href=\"/\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</a>\n    <nav class=\"nav\" aria-label=\"Menu principale\">\n      <a href=\"/menu\"";
if(runtime.contextOrFrameLookup(context, frame, "path") == "/menu") {
output += " aria-current=\"page\"";
;
}
output += ">Menu</a>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"reservations_enabled") == "1") {
output += "<a href=\"/prenota\"";
if(runtime.contextOrFrameLookup(context, frame, "path") == "/prenota") {
output += " aria-current=\"page\"";
;
}
output += ">Prenota</a>";
;
}
output += "      <a class=\"btn btn-small\" href=\"/tavolo\">Ordina dal tavolo</a>\n    </nav>\n  </div>\n</header>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 31;
var colno = 19;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_footer(env, context, frame, runtime, cb) {
var lineno = 32;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<footer class=\"foot\">\n  <div class=\"wrap foot-in\">\n    <div>\n      <p class=\"brand\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</p>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"address")) {
output += "<p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"address"), env.opts.autoescape);
output += "</p>";
;
}
output += "      <p>";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"phone")) {
output += "<a href=\"tel:";
output += runtime.suppressValue(env.getFilter("replace").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"phone")," ",""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"phone"), env.opts.autoescape);
output += "</a>";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"email")) {
output += " · <a href=\"mailto:";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"email"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"email"), env.opts.autoescape);
output += "</a>";
;
}
output += "</p>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"instagram")) {
output += "<p><a href=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"instagram"), env.opts.autoescape);
output += "\" rel=\"noopener\" target=\"_blank\">Instagram</a></p>";
;
}
output += "    </div>\n    <div>\n      <p class=\"label\">Orari</p>\n      <table class=\"hours\"><tbody>\n";
frame = frame.push();
var t_19 = runtime.contextOrFrameLookup(context, frame, "hours");
if(t_19) {t_19 = runtime.fromIterator(t_19);
var t_18 = t_19.length;
for(var t_17=0; t_17 < t_19.length; t_17++) {
var t_20 = t_19[t_17];
frame.set("h", t_20);
frame.set("loop.index", t_17 + 1);
frame.set("loop.index0", t_17);
frame.set("loop.revindex", t_18 - t_17);
frame.set("loop.revindex0", t_18 - t_17 - 1);
frame.set("loop.first", t_17 === 0);
frame.set("loop.last", t_17 === t_18 - 1);
frame.set("loop.length", t_18);
output += "<tr";
if(runtime.memberLookup((t_20),"today")) {
output += " class=\"today\"";
;
}
output += "><th scope=\"row\">";
output += runtime.suppressValue(runtime.memberLookup((t_20),"day"), env.opts.autoescape);
output += "</th><td>";
output += runtime.suppressValue(runtime.memberLookup((t_20),"text"), env.opts.autoescape);
output += "</td></tr>";
;
}
}
frame = frame.pop();
output += "      </tbody></table>\n    </div>\n  </div>\n  <p class=\"wrap small\">© ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += " · <a href=\"/admin\">Area personale</a></p>\n</footer>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 52;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_description: b_description,
b_head: b_head,
b_body_class: b_body_class,
b_header: b_header,
b_content: b_content,
b_footer: b_footer,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["public/home.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("public/base.html", true, "public/home.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"hero\">\n  <div class=\"wrap hero-in\">\n    <p class=\"kicker\">";
if(runtime.contextOrFrameLookup(context, frame, "open_now")) {
output += "<span class=\"dot\"></span> Aperto ora";
;
}
else {
output += "Chiuso in questo momento";
;
}
output += "</p>\n    <h1>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</h1>\n    <p class=\"lead\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"tagline"), env.opts.autoescape);
output += "</p>\n    <div class=\"actions\">\n      <a class=\"btn\" href=\"/menu\">Guarda il menu</a>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"reservations_enabled") == "1") {
output += "<a class=\"btn btn-ghost\" href=\"/prenota\">Prenota un tavolo</a>";
;
}
output += "    </div>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"closed_note")) {
output += "<p class=\"notice\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"closed_note"), env.opts.autoescape);
output += "</p>";
;
}
output += "  </div>\n</section>\n\n<section class=\"section\">\n  <div class=\"wrap steps\">\n    <h2>Sei già al tavolo?</h2>\n    <ol class=\"how\">\n      <li><strong>Inquadra il QR</strong><span>che trovi sul tavolo, oppure scrivi numero e codice.</span></li>\n      <li><strong>Scegli dal menu</strong><span>con prezzi e allergeni sempre in vista.</span></li>\n      <li><strong>Invia l'ordine</strong><span>arriva subito in cucina, e vedi quando è pronto.</span></li>\n    </ol>\n    <a class=\"btn\" href=\"/tavolo\">Ordina dal tavolo</a>\n  </div>\n</section>\n\n";
if(runtime.contextOrFrameLookup(context, frame, "picks")) {
output += "<section class=\"section soft\">\n  <div class=\"wrap\">\n    <h2>Consigliati dallo chef</h2>\n    <ul class=\"picks\">\n";
frame = frame.push();
var t_8 = runtime.contextOrFrameLookup(context, frame, "picks");
if(t_8) {t_8 = runtime.fromIterator(t_8);
var t_7 = t_8.length;
for(var t_6=0; t_6 < t_8.length; t_6++) {
var t_9 = t_8[t_6];
frame.set("p", t_9);
frame.set("loop.index", t_6 + 1);
frame.set("loop.index0", t_6);
frame.set("loop.revindex", t_7 - t_6);
frame.set("loop.revindex0", t_7 - t_6 - 1);
frame.set("loop.first", t_6 === 0);
frame.set("loop.last", t_6 === t_7 - 1);
frame.set("loop.length", t_7);
output += "      <li class=\"card\"><strong>";
output += runtime.suppressValue(runtime.memberLookup((t_9),"name"), env.opts.autoescape);
output += "</strong>";
if(runtime.memberLookup((t_9),"description")) {
output += "<span>";
output += runtime.suppressValue(runtime.memberLookup((t_9),"description"), env.opts.autoescape);
output += "</span>";
;
}
output += "<em>";
output += runtime.suppressValue(runtime.memberLookup((t_9),"price"), env.opts.autoescape);
output += "</em></li>\n";
;
}
}
frame = frame.pop();
output += "    </ul>\n    <a class=\"link\" href=\"/menu\">Tutto il menu →</a>\n  </div>\n</section>\n";
;
}
output += "\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"about")) {
output += "<section class=\"section\">\n  <div class=\"wrap narrow\"><h2>Chi siamo</h2><p>";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"about"), env.opts.autoescape);
output += "</p></div>\n</section>\n";
;
}
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["public/menu.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("public/base.html", true, "public/menu.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Menu · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section\">\n  <div class=\"wrap narrow\">\n    <h1>Menu</h1>\n    <nav class=\"chips\" aria-label=\"Categorie\">\n";
frame = frame.push();
var t_10 = runtime.contextOrFrameLookup(context, frame, "menu");
if(t_10) {t_10 = runtime.fromIterator(t_10);
var t_9 = t_10.length;
for(var t_8=0; t_8 < t_10.length; t_8++) {
var t_11 = t_10[t_8];
frame.set("c", t_11);
frame.set("loop.index", t_8 + 1);
frame.set("loop.index0", t_8);
frame.set("loop.revindex", t_9 - t_8);
frame.set("loop.revindex0", t_9 - t_8 - 1);
frame.set("loop.first", t_8 === 0);
frame.set("loop.last", t_8 === t_9 - 1);
frame.set("loop.length", t_9);
output += "<a class=\"chip\" href=\"#cat-";
output += runtime.suppressValue(runtime.memberLookup((t_11),"id"), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((t_11),"name"), env.opts.autoescape);
output += "</a>";
;
}
}
frame = frame.pop();
output += "    </nav>\n";
frame = frame.push();
var t_14 = runtime.contextOrFrameLookup(context, frame, "menu");
if(t_14) {t_14 = runtime.fromIterator(t_14);
var t_13 = t_14.length;
for(var t_12=0; t_12 < t_14.length; t_12++) {
var t_15 = t_14[t_12];
frame.set("c", t_15);
frame.set("loop.index", t_12 + 1);
frame.set("loop.index0", t_12);
frame.set("loop.revindex", t_13 - t_12);
frame.set("loop.revindex0", t_13 - t_12 - 1);
frame.set("loop.first", t_12 === 0);
frame.set("loop.last", t_12 === t_13 - 1);
frame.set("loop.length", t_13);
output += "    <h2 id=\"cat-";
output += runtime.suppressValue(runtime.memberLookup((t_15),"id"), env.opts.autoescape);
output += "\" class=\"cat\">";
output += runtime.suppressValue(runtime.memberLookup((t_15),"name"), env.opts.autoescape);
output += "</h2>\n    <ul class=\"dishes\">\n";
frame = frame.push();
var t_18 = runtime.memberLookup((t_15),"items");
if(t_18) {t_18 = runtime.fromIterator(t_18);
var t_17 = t_18.length;
for(var t_16=0; t_16 < t_18.length; t_16++) {
var t_19 = t_18[t_16];
frame.set("it", t_19);
frame.set("loop.index", t_16 + 1);
frame.set("loop.index0", t_16);
frame.set("loop.revindex", t_17 - t_16);
frame.set("loop.revindex0", t_17 - t_16 - 1);
frame.set("loop.first", t_16 === 0);
frame.set("loop.last", t_16 === t_17 - 1);
frame.set("loop.length", t_17);
output += "      <li class=\"dish";
if(!runtime.memberLookup((t_19),"available")) {
output += " off";
;
}
output += "\">\n";
if(runtime.memberLookup((t_19),"image")) {
output += "<img src=\"/img/";
output += runtime.suppressValue(runtime.memberLookup((t_19),"image"), env.opts.autoescape);
output += "\" alt=\"\" width=\"88\" height=\"88\" loading=\"lazy\">";
;
}
output += "        <div>\n          <p class=\"dish-head\"><strong>";
output += runtime.suppressValue(runtime.memberLookup((t_19),"name"), env.opts.autoescape);
output += "</strong><span class=\"price\">";
output += runtime.suppressValue(runtime.memberLookup((t_19),"price"), env.opts.autoescape);
output += "</span></p>\n";
if(runtime.memberLookup((t_19),"description")) {
output += "<p class=\"desc\">";
output += runtime.suppressValue(runtime.memberLookup((t_19),"description"), env.opts.autoescape);
output += "</p>";
;
}
output += "          <p class=\"meta\">\n";
frame = frame.push();
var t_22 = runtime.memberLookup((t_19),"tags");
if(t_22) {t_22 = runtime.fromIterator(t_22);
var t_21 = t_22.length;
for(var t_20=0; t_20 < t_22.length; t_20++) {
var t_23 = t_22[t_20];
frame.set("t", t_23);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
output += "<span class=\"tag\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "TAGS")),t_23), env.opts.autoescape);
output += "</span>";
;
}
}
frame = frame.pop();
if(runtime.memberLookup((t_19),"frozen")) {
output += "<span class=\"tag tag-muted\">*</span>";
;
}
if(!runtime.memberLookup((t_19),"available")) {
output += "<span class=\"tag tag-off\">Esaurito</span>";
;
}
output += "          </p>\n";
if(runtime.memberLookup((t_19),"allergens")) {
output += "<p class=\"allergens\">Allergeni: ";
output += runtime.suppressValue(env.getFilter("allergen_names").call(context, runtime.memberLookup((t_19),"allergens")), env.opts.autoescape);
output += "</p>";
;
}
output += "        </div>\n      </li>\n";
;
}
}
frame = frame.pop();
output += "    </ul>\n";
;
}
}
frame = frame.pop();
output += "    <div class=\"card legal\">\n      <p><strong>Allergeni.</strong> Per ogni piatto indichiamo le sostanze del Reg. UE 1169/2011. Se hai allergie o intolleranze dillo al personale: in cucina possono esserci contaminazioni crociate.</p>\n      <p><strong>*</strong> Prodotto surgelato o abbattuto all'origine.</p>\n";
if(env.getFilter("int").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"cover_charge_cents"))) {
output += "<p>Coperto: ";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"cover_charge_cents"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"currency")), env.opts.autoescape);
output += " a persona.</p>";
;
}
output += "    </div>\n  </div>\n</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["public/ordina.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("public/base.html", true, "public/ordina.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
var t_4;
t_4 = true;
frame.set("noindex", t_4, true);
if(frame.topLevel) {
context.setVariable("noindex", t_4);
}
if(frame.topLevel) {
context.addExport("noindex", t_4);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_6,t_5) {
if(t_6) { cb(t_6); return; }
output += t_5;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body_class"))(env, context, frame, runtime, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
output += t_7;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("header"))(env, context, frame, runtime, function(t_10,t_9) {
if(t_10) { cb(t_10); return; }
output += t_9;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_12,t_11) {
if(t_12) { cb(t_12); return; }
output += t_11;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("footer"))(env, context, frame, runtime, function(t_14,t_13) {
if(t_14) { cb(t_14); return; }
output += t_13;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_16,t_15) {
if(t_16) { cb(t_16); return; }
output += t_15;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Tavolo ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "table")),"number"), env.opts.autoescape);
output += " · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body_class(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "order-app";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_header(env, context, frame, runtime, cb) {
var lineno = 4;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<header class=\"top order-top\">\n  <div class=\"wrap top-in\">\n    <div>\n      <p class=\"brand\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
output += "</p>\n      <p class=\"table-pill\">Tavolo ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "table")),"number"), env.opts.autoescape);
output += "</p>\n    </div>\n    <div class=\"top-actions\">\n      <button class=\"btn btn-small btn-ghost\" type=\"button\" data-call=\"cameriere\">Chiama</button>\n      <button class=\"btn btn-small btn-ghost\" type=\"button\" data-call=\"conto\">Conto</button>\n    </div>\n  </div>\n</header>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 18;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<div id=\"app\" class=\"wrap narrow order\">\n  <p class=\"notice\" id=\"paused\" hidden>Gli ordini dal telefono sono sospesi in questo momento: chiama il personale.</p>\n  <p class=\"toast\" id=\"toast\" role=\"status\" aria-live=\"polite\" hidden></p>\n\n  <section id=\"my-orders\" class=\"card\" hidden>\n    <h2 class=\"h3\">I tuoi ordini</h2>\n    <ul class=\"my-orders\"></ul>\n    <details class=\"my-bill\">\n      <summary>Conto finora: <strong class=\"bill-total\"></strong></summary>\n      <ul class=\"bill-lines\"></ul>\n      <p class=\"small\">Il conto finale te lo porta il personale. Il pagamento si fa in cassa o al tavolo.</p>\n    </details>\n  </section>\n\n  <nav class=\"chips sticky-chips\" aria-label=\"Categorie\"></nav>\n\n  <details class=\"filter card\">\n    <summary>Filtra per allergeni o preferenze</summary>\n    <p class=\"small\">Nascondi i piatti che contengono:</p>\n    <div class=\"filter-allergens\"></div>\n    <p class=\"small\">Mostra solo:</p>\n    <div class=\"filter-tags\"></div>\n  </details>\n\n  <div class=\"menu-list\"></div>\n  <p class=\"small legal-note\">Allergeni secondo il Reg. UE 1169/2011. Per allergie gravi avvisa comunque il personale. * = prodotto surgelato o abbattuto.\n";
if(env.getFilter("int").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"cover_charge_cents"))) {
output += "Coperto ";
output += runtime.suppressValue(env.getFilter("money").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"cover_charge_cents"),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"currency")), env.opts.autoescape);
output += " a persona.";
;
}
output += "</p>\n</div>\n\n<div class=\"cart-bar\" hidden>\n  <button class=\"btn btn-big cart-open\" type=\"button\"><span class=\"cart-count\"></span> Vedi ordine <span class=\"cart-total\"></span></button>\n</div>\n\n<dialog class=\"sheet\" id=\"cart\" aria-labelledby=\"cart-title\">\n  <form method=\"dialog\" class=\"sheet-in\">\n    <div class=\"sheet-head\"><h2 id=\"cart-title\">Il tuo ordine</h2><button class=\"x\" value=\"close\" aria-label=\"Chiudi\">×</button></div>\n    <ul class=\"cart-lines\"></ul>\n    <label>Nota per la cucina (facoltativa)<textarea name=\"note\" maxlength=\"300\" rows=\"2\" placeholder=\"Es. portare i primi insieme\"></textarea></label>\n    <p class=\"error\" role=\"alert\"></p>\n    <button class=\"btn btn-big send\" type=\"button\">Invia ordine · <span class=\"cart-total\"></span></button>\n  </form>\n</dialog>\n\n<dialog class=\"sheet\" id=\"covers\" aria-labelledby=\"covers-title\">\n  <form method=\"dialog\" class=\"sheet-in\">\n    <h2 id=\"covers-title\">Benvenuti! Quanti siete?</h2>\n    <div class=\"stepper big\"><button type=\"button\" data-d=\"-1\" aria-label=\"Meno\">−</button><output>2</output><button type=\"button\" data-d=\"1\" aria-label=\"Più\">+</button></div>\n    <button class=\"btn btn-big\" value=\"ok\">Apri il menu</button>\n  </form>\n</dialog>\n\n<dialog class=\"sheet\" id=\"note-edit\" aria-labelledby=\"note-title\">\n  <form method=\"dialog\" class=\"sheet-in\">\n    <h2 id=\"note-title\" class=\"h3\"></h2>\n    <label>Nota per questo piatto<input name=\"line_note\" maxlength=\"140\" placeholder=\"Es. senza cipolla, cottura media\"></label>\n    <button class=\"btn\" value=\"ok\">Fatto</button>\n  </form>\n</dialog>\n\n<script id=\"order-data\" type=\"application/json\">";
output += runtime.suppressValue(env.getFilter("tojson_safe").call(context, runtime.contextOrFrameLookup(context, frame, "data")), env.opts.autoescape);
output += "</script>\n<script>window.ASK_COVERS = ";
output += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "ask_covers")?"true":"false"), env.opts.autoescape);
output += ";</script>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_footer(env, context, frame, runtime, cb) {
var lineno = 81;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 82;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<script src=\"/static/js/ordina.js?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\" defer></script>";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_body_class: b_body_class,
b_header: b_header,
b_content: b_content,
b_footer: b_footer,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["public/prenota.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("public/base.html", true, "public/prenota.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_5,t_4) {
if(t_5) { cb(t_5); return; }
output += t_4;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_7,t_6) {
if(t_7) { cb(t_7); return; }
output += t_6;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("scripts"))(env, context, frame, runtime, function(t_9,t_8) {
if(t_9) { cb(t_9); return; }
output += t_8;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 1;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Prenota · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section\">\n  <div class=\"wrap narrow\">\n    <h1>Prenota un tavolo</h1>\n";
if(runtime.contextOrFrameLookup(context, frame, "ok")) {
output += "      <div class=\"card ok\" role=\"status\"><h2>Richiesta inviata</h2><p>Ti contatteremo al numero indicato per confermare. Se è urgente chiamaci";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"phone")) {
output += " al <a href=\"tel:";
output += runtime.suppressValue(env.getFilter("replace").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"phone")," ",""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"phone"), env.opts.autoescape);
output += "</a>";
;
}
output += ".</p></div>\n";
;
}
else {
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"reservations_enabled") != "1") {
output += "      <p>Le prenotazioni online sono chiuse.";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"phone")) {
output += " Chiamaci al <a href=\"tel:";
output += runtime.suppressValue(env.getFilter("replace").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"phone")," ",""), env.opts.autoescape);
output += "\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"phone"), env.opts.autoescape);
output += "</a>.";
;
}
output += "</p>\n";
;
}
else {
output += "      <p class=\"lead\">Scegli giorno, ora e numero di persone: la prenotazione è confermata quando ti richiamiamo.</p>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"table_booking") == "1") {
output += "      <section class=\"card tmap-card\">\n        <h2 class=\"h3\">Scegli il tuo tavolo</h2>\n        <p class=\"small\">Tocca un tavolo verde per vedere gli orari liberi.</p>\n";
var t_10;
t_10 = "sito";
frame.set("tmap_mode", t_10, true);
if(frame.topLevel) {
context.setVariable("tmap_mode", t_10);
}
if(frame.topLevel) {
context.addExport("tmap_mode", t_10);
}
var t_11;
t_11 = runtime.contextOrFrameLookup(context, frame, "min_day");
frame.set("tmap_day", t_11, true);
if(frame.topLevel) {
context.setVariable("tmap_day", t_11);
}
if(frame.topLevel) {
context.addExport("tmap_day", t_11);
}
var tasks = [];
tasks.push(
function(callback) {
env.getTemplate("public/_tavoli.html", false, "public/prenota.html", false, function(t_13,t_12) {
if(t_13) { cb(t_13); return; }
callback(null,t_12);});
});
tasks.push(
function(template, callback){
template.render(context.getVariables(), frame, function(t_15,t_14) {
if(t_15) { cb(t_15); return; }
callback(null,t_14);});
});
tasks.push(
function(result, callback){
output += result;
callback(null);
});
env.waterfall(tasks, function(){
output += "      </section>\n      <h2 class=\"h3 or-form\">Oppure lascia la richiesta senza scegliere il tavolo</h2>\n";
});
}
if(runtime.contextOrFrameLookup(context, frame, "error")) {
output += "<p class=\"error\" role=\"alert\">";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "error"), env.opts.autoescape);
output += "</p>";
;
}
output += "      <form class=\"form\" method=\"post\" action=\"/prenota\">\n        <div class=\"two\">\n          <label>Giorno<input type=\"date\" name=\"day\" required min=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "min_day"), env.opts.autoescape);
output += "\" max=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "max_day"), env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "form")),"day") || "", env.opts.autoescape);
output += "\"></label>\n          <label>Ora<input type=\"time\" name=\"time\" required step=\"900\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "form")),"time") || "20:00", env.opts.autoescape);
output += "\"></label>\n        </div>\n        <label>Persone<input type=\"number\" name=\"people\" required min=\"1\" max=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"reservation_max_people"), env.opts.autoescape);
output += "\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "form")),"people") || 2, env.opts.autoescape);
output += "\" inputmode=\"numeric\"></label>\n        <label>Nome<input name=\"name\" required minlength=\"2\" maxlength=\"80\" autocomplete=\"name\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "form")),"name") || "", env.opts.autoescape);
output += "\"></label>\n        <label>Telefono<input name=\"phone\" type=\"tel\" required minlength=\"5\" maxlength=\"30\" autocomplete=\"tel\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "form")),"phone") || "", env.opts.autoescape);
output += "\"></label>\n        <label>Email (facoltativa)<input name=\"email\" type=\"email\" maxlength=\"120\" autocomplete=\"email\" value=\"";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "form")),"email") || "", env.opts.autoescape);
output += "\"></label>\n        <label>Note: allergie, seggiolone, occasione<textarea name=\"note\" maxlength=\"500\" rows=\"3\">";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "form")),"note") || "", env.opts.autoescape);
output += "</textarea></label>\n        <div class=\"hp\" aria-hidden=\"true\"><label>Sito<input name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div>\n        <p class=\"small\">Usiamo i tuoi dati solo per gestire la prenotazione.</p>\n        <button class=\"btn btn-big\" type=\"submit\">Invia richiesta</button>\n      </form>\n";
;
}
;
}
output += "  </div>\n</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_scripts(env, context, frame, runtime, cb) {
var lineno = 40;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"table_booking") == "1" && !runtime.contextOrFrameLookup(context, frame, "ok") && runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"reservations_enabled") == "1") {
output += "<script src=\"/static/js/tavoli.js?v=";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "v"), env.opts.autoescape);
output += "\" defer></script>";
;
}
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_content: b_content,
b_scripts: b_scripts,
root: root
};

})();
})();
(function() {(window.nunjucksPrecompiled = window.nunjucksPrecompiled || {})["public/tavolo.html"] = (function() {
function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
env.getTemplate("public/base.html", true, "public/tavolo.html", false, function(t_3,t_2) {
if(t_3) { cb(t_3); return; }
parentTemplate = t_2
for(var t_1 in parentTemplate.blocks) {
context.addBlock(t_1, parentTemplate.blocks[t_1]);
}
var t_4;
t_4 = true;
frame.set("noindex", t_4, true);
if(frame.topLevel) {
context.setVariable("noindex", t_4);
}
if(frame.topLevel) {
context.addExport("noindex", t_4);
}
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("title"))(env, context, frame, runtime, function(t_6,t_5) {
if(t_6) { cb(t_6); return; }
output += t_5;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("body_class"))(env, context, frame, runtime, function(t_8,t_7) {
if(t_8) { cb(t_8); return; }
output += t_7;
(parentTemplate ? function(e, c, f, r, cb) { cb(""); } : context.getBlock("content"))(env, context, frame, runtime, function(t_10,t_9) {
if(t_10) { cb(t_10); return; }
output += t_9;
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
})})})});
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_title(env, context, frame, runtime, cb) {
var lineno = 2;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "Ordina dal tavolo · ";
output += runtime.suppressValue(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"name"), env.opts.autoescape);
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_body_class(env, context, frame, runtime, cb) {
var lineno = 3;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "plain";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
function b_content(env, context, frame, runtime, cb) {
var lineno = 4;
var colno = 3;
var output = "";
try {
var frame = frame.push(true);
output += "<section class=\"section\">\n  <div class=\"wrap narrow entry\">\n    <h1>Ordina dal tavolo</h1>\n    <p class=\"lead\">Inquadra il QR sul tavolo: si apre direttamente il menu. Oppure scrivi qui i dati del cartellino.</p>\n    <form class=\"form card\" method=\"post\" action=\"/tavolo\">\n      <label>Numero del tavolo<input class=\"big-input\" name=\"number\" required inputmode=\"numeric\" pattern=\"[0-9]{1,4}\" maxlength=\"4\" value=\"";
output += runtime.suppressValue(runtime.contextOrFrameLookup(context, frame, "number"), env.opts.autoescape);
output += "\" autocomplete=\"off\" ";
if(!runtime.contextOrFrameLookup(context, frame, "number")) {
output += "autofocus";
;
}
output += "></label>\n";
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"require_table_code") == "1") {
output += "      <label>Codice del tavolo<input class=\"big-input\" name=\"code\" required inputmode=\"numeric\" pattern=\"[0-9]{4}\" maxlength=\"4\" autocomplete=\"off\" ";
if(runtime.contextOrFrameLookup(context, frame, "number")) {
output += "autofocus";
;
}
output += "></label>\n      <p class=\"small\">Il codice di 4 cifre è stampato sul cartellino, sotto il QR.</p>\n";
;
}
if(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "s")),"ask_covers") == "1") {
output += "      <label>Quanti siete? (facoltativo)<input name=\"covers\" type=\"number\" min=\"1\" max=\"99\" inputmode=\"numeric\"></label>\n";
;
}
output += "      <button class=\"btn btn-big\" type=\"submit\">Apri il menu</button>\n    </form>\n  </div>\n</section>\n";
cb(null, output);
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
b_title: b_title,
b_body_class: b_body_class,
b_content: b_content,
root: root
};

})();
})();
