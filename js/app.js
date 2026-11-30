/* ==========================================================
   Lernplattform Wirtschaftsinformatik – Anwendung
   Eine Seite, Navigation über die Adresse (#12.1-M08, #karte, #test …).
   ========================================================== */
(function () {
  "use strict";
  var C = window.COURSE, D = window.CONTENT || {}, LK = window.LEHRKRAFT || {};
  var CFG = Object.assign({ mode: "github", lehrkraft: true, loesungen: true, baseUrl: "", sheet: null, version: "" }, window.PLATFORM || {});
  var app = document.getElementById("app");
  var P = window.PLAN || null, MS = window.MiniSQL || null, NAME = CFG.name || "ByteBach";
  var KEY = "wi-plattform-v1";

  /* ---------------- Zustand ---------------- */
  var S = loadState();
  function loadState() {
    var s = null;
    if (CFG.mode === "scorm" && window.SCORM && SCORM.init()) s = SCORM.loadState();
    if (!s) { try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; } }
    s = s || {};
    s.p = Object.assign({ n: 2, s: 2, u: 2, t: !!CFG.lehrkraftStart, base: "" }, s.p || {});
    s.b = s.b || {};
    if (!CFG.lehrkraft) s.p.t = false;
    return s;
  }
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      if (window.SCORM && SCORM.active()) {
        var copy = JSON.parse(JSON.stringify(S));
        if (JSON.stringify(copy).length > 3800) Object.keys(copy.b).forEach(function (k) { delete copy.b[k].a; });
        SCORM.saveState(copy);
      } else { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* privat: ohne Speicherung */ } }
    }, 250);
  }
  function SB(id) { if (!S.b[id]) S.b[id] = { st: "offen", a: {}, h: {}, c: {}, sr: {} }; var b = S.b[id]; b.a = b.a || {}; b.h = b.h || {}; b.c = b.c || {}; b.sr = b.sr || {}; return b; }
  function teacher() { return CFG.lehrkraft && S.p.t; }

  // Voreinstellungen über die Adresse, z. B. ?n=1&s=1&u=2 (für QR-Codes)
  (function () {
    var q = new URLSearchParams(location.search);
    ["n", "s", "u"].forEach(function (k) { var v = parseInt(q.get(k), 10); if (v >= 1 && v <= 3) S.p[k] = v; });
  })();

  /* ---------------- Hilfsfunktionen ---------------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pick(v) { if (v && typeof v === "object" && !Array.isArray(v)) { var k = ["", "e", "s", "f"][S.p.s]; return v[k] != null ? v[k] : v.s; } return v; }
  function fmt(t) {
    t = esc(pick(t));
    t = t.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (m, term, label) { return '<span class="term" tabindex="0" data-term="' + term + '">' + (label || term) + "</span>"; });
    t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
    t = t.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    t = t.replace(/\n/g, "<br>");
    return t;
  }
  function hl(code) {
    var re = /(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|\b(public|private|static|void|class|return|new|this|if|else|while|for|import|true|false|null)\b|\b(int|double|String|boolean|Scanner|System)\b|\b(\d+(?:\.\d+)?)\b/g;
    var out = "", last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      var c = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "t" : "n";
      out += '<span class="tok-' + c + '">' + esc(m[0]) + "</span>";
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/[„“”"']/g, '"').replace(/\s+/g, " ")
      .replace(/\s*([(),;{}=+*\/<>\[\]:.])\s*/g, "$1").replace(/;+$/, "").trim();
  }
  function num(s) {
    var t = String(s == null ? "" : s).replace(/€|euro/gi, "").replace(/\s/g, "").replace(",", ".");
    if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
    return parseFloat(t);
  }
  function same(given, expected) {
    var a = num(given), b = num(expected);
    if (a !== null && b !== null) return Math.abs(a - b) < 1e-6;
    var dash = /^(-|–|—|--|x|leer)?$/;
    if (/^(-|–|—|--)$/.test(String(expected).trim())) return dash.test(String(given).trim());
    return norm(given) === norm(expected);
  }
  function rng(seed) { var x = seed >>> 0 || 1; return function () { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }
  function shuffle(arr, r) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function toast(msg) { var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 1900); }
  function copy(text, msg) {
    function fallback() { var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) { /* */ } ta.remove(); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).catch(fallback); else fallback();
    toast(msg || "Kopiert");
  }
  function pid(id) { return '<button class="pid" data-act="pid" data-id="' + esc(id) + '" title="ID kopieren – für Änderungswünsche">' + esc(id) + "</button>"; }
  function isBuilt(id) { return !!D[id]; }
  function dl(id) { var L = window.DOWNLOADS || {}; return L[id] ? "downloads/" + L[id].datei : ""; }
  function dlButton(id, label) {
    var u = dl(id); if (!u) return "";
    return '<a class="iconbtn" href="' + u + '" download title="Arbeitsblatt als Word-Datei herunterladen">⬇ ' + (label || "Word") + "</a>";
  }
  function sheetMeta(id) { return C.blaetter[id] || { titel: id }; }
  function reiheOf(id) { var r = null; C.halbjahre.forEach(function (h) { h.reihen.forEach(function (x) { if (x.blaetter.indexOf(id) >= 0) r = { h: h, r: x }; }); }); return r; }
  function allSheets() { var out = []; C.halbjahre.forEach(function (h) { h.reihen.forEach(function (r) { r.blaetter.forEach(function (b) { out.push(b); }); }); }); return out; }
  function baseUrl() {
    if (S.p.base) return S.p.base;
    if (CFG.baseUrl) return CFG.baseUrl;
    if (CFG.mode === "github" && /^https?:/.test(location.protocol)) return location.origin + location.pathname;
    return "";
  }
  function linkTo(id, presets) {
    var b = baseUrl(); if (!b) return "";
    var q = presets ? "?n=" + S.p.n + "&s=" + S.p.s + "&u=" + S.p.u : "";
    return b.replace(/[?#].*$/, "") + q + "#" + id;
  }
  var NIV = ["", "Basis", "Standard", "Experte"], SPR = ["", "einfach", "standard", "fachlich"], UMF = ["", "kompakt", "normal", "ausführlich"];
  var STATUS = { offen: "offen", ueben: "üben", sitzt: "sitzt" };

  /* ---------------- Kopfzeile ---------------- */
  function logo() { // ByteBach: ein Klassen-Kasten, durch den ein Bach aus Bits fließt
    return '<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="3" width="26" height="26" rx="4" fill="#fff" stroke="#2b3a8f" stroke-width="2.2"/><rect x="3" y="3" width="26" height="8" rx="2" fill="#cfe3ff" stroke="#2b3a8f" stroke-width="2.2"/><path d="M5 21c4-4 7 4 11 0s7 4 11 0" fill="none" stroke="#7aa6d9" stroke-width="2.6" stroke-linecap="round"/><text x="8.5" y="18" font-family="ui-monospace,Menlo,monospace" font-size="6.5" font-weight="700" fill="#2b3a8f">01</text><circle cx="24.5" cy="7" r="1.8" fill="#d6293e"/></svg>';
  }
  function topbar(crumbs) {
    var h = '<header class="topbar no-print">';
    if (CFG.mode === "scorm" && CFG.sheet) h += '<span class="brand">' + logo() + "<span>" + esc(NAME) + "<small>" + esc(CFG.sheet) + "</small></span></span>";
    else h += '<a class="brand" href="#karte">' + logo() + "<span>" + esc(NAME) + "<small>Wirtschaftsinformatik · WG12</small></span></a>";
    h += '<nav class="crumbs" aria-label="Pfad">' + (crumbs || []).map(function (c, i, arr) {
      return (i ? '<span class="sep">›</span>' : "") + (i === arr.length - 1 ? '<span class="here">' + esc(c[0]) + "</span>" : '<a href="' + c[1] + '">' + esc(c[0]) + "</a>");
    }).join("") + "</nav><span class=\"spacer\"></span>";
    if (window.SCORM && SCORM.active() && SCORM.studentName()) h += '<span class="hello">Hallo, ' + esc(SCORM.studentName()) + "</span>";
    if (teacher()) h += '<span class="teacher-flag">Lehrkraft</span>';
    if (!(CFG.mode === "scorm" && CFG.sheet)) {
      if (P) h += '<button class="iconbtn" data-act="plan" title="Reihenplan öffnen">🧭 <span class="hide-sm">Plan</span></button>';
      if (MS) h += '<a class="iconbtn" href="#sql" title="SQL-Labor: die Datenbank wheresoft im Browser">🗄️ <span class="hide-sm">SQL</span></a>';
      h += '<a class="iconbtn" href="#karte" title="Zur Übersichtskarte">🗺️ <span class="hide-sm">Karte</span></a>';
      h += '<a class="iconbtn" href="#einstellungen" title="Einstellungen">⚙️</a>';
    }
    h += '<img class="schullogo hide-sm" src="img/schullogo.png" alt="Berufskolleg Bachstraße">';
    return h + "</header>";
  }

  /* ---------------- Router ---------------- */
  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    var q = "";
    if (h.indexOf("?") >= 0) { q = h.slice(h.indexOf("?") + 1); h = h.slice(0, h.indexOf("?")); }
    if (CFG.mode === "scorm" && CFG.sheet) {
      var anchor = h.indexOf(CFG.sheet + "-") === 0 ? h : null;
      return renderSheet(CFG.sheet, anchor);
    }
    var m = h.match(/^(1[23]\.[12]-[A-Z]\d*b?)(?:-(.+))?$/);
    if (m && C.blaetter[m[1]]) return renderSheet(m[1], m[2] ? h : null);
    if (h === "test") return renderTestGen(new URLSearchParams(q));
    if (h === "bilder") return renderImages();
    if (h === "einstellungen") return renderSettings();
    if (h === "glossar") return renderGlossary();
    if (h === "downloads") return renderDownloads();
    if (h === "sql") return renderSqlLab();
    if (h === "plan") { renderMap(); return openPlan(null); }
    return renderMap();
  }
  window.addEventListener("hashchange", function () { closeOverlays(); route(); });

  /* ==========================================================
     Karte im Stil eines Klassendiagramms
     ========================================================== */
  function renderMap() {
    document.title = NAME + " – Wirtschaftsinformatik";
    var all = allSheets(), built = all.filter(isBuilt), sitzt = built.filter(function (id) { return SB(id).st === "sitzt"; });
    var h = topbar([["Karte", "#karte"]]) + "<main>";
    var here = P ? hereSheets() : { ids: [] };
    h += '<div class="map-intro"><div><div class="page-head"><h1><span class="bb">' + esc(NAME) + "</span> Lernlandkarte</h1>" + pid("KARTE") + "</div>";
    h += '<p class="lead">' + esc(C.untertitel) + ". " + esc(C.kontext) + " Jede Reihe ist eine Klasse, jede Doppelstunde eine Methode. Ein Klick auf eine Methode öffnet das Blatt.</p>";
    if (P) h += '<button class="herebtn" data-act="plan">📍 Schulwoche ' + hereSW() + " von 40 · " + esc(weekLabel(hereSW())) + (here.ids.length ? " · <b>" + esc(here.ids.map(function (i) { return i.split("-")[1] + " " + sheetMeta(i).titel; }).join(" und ")) + "</b>" : "") + " <span>Reihenplan öffnen →</span></button>";
    h += "</div>";
    h += '<div class="buildbar" aria-label="Fortschritt"><div><span class="dim">$</span> javac Lernpfad.java</div>';
    h += '<div><span class="ok">✓</span> ' + built.length + " von " + all.length + " Blättern online · " + sitzt.length + " sitzen</div>";
    h += '<div class="meter"><i style="width:' + Math.round(sitzt.length / Math.max(1, built.length) * 100) + '%"></i></div></div></div>';

    h += '<div class="map" id="map"><svg class="wires" id="wires" aria-hidden="true"></svg>';
    C.halbjahre.forEach(function (hj) {
      h += '<div class="pkg"><div class="pkg-tab">' + esc(hj.id) + "<small>" + esc(hj.titel.replace(/^\S+\s–\s/, "")) + " · " + esc(hj.werkzeug) + '</small></div><div class="pkg-grid">';
      hj.reihen.forEach(function (r) {
        h += '<div class="uml ' + r.farbe + (r.stereotyp === "interface" ? " interface" : "") + '" id="uml-' + r.id + '"><span class="tape"></span>';
        h += '<div class="uh"><div class="st">«' + (r.stereotyp || "Reihe " + r.nr) + '»</div><div class="nm">' + esc(r.klasse) + '</div><div class="tt">' + esc(r.titel) + "</div></div>";
        if (r.attribute.length) h += '<div class="ua">' + r.attribute.map(function (a) { return "<div>" + esc(a) + "</div>"; }).join("") + "</div>";
        h += '<div class="um">' + r.blaetter.map(function (id) {
          var meta = sheetMeta(id), short = id.split("-")[1], ok = isBuilt(id), st = SB(id).st, isHere = here.ids.indexOf(id) >= 0;
          var rt = ok ? '<span class="rt ' + st + '">: ' + STATUS[st] + "</span>" : '<span class="rt">: bald</span>';
          return '<a href="#' + id + '" class="' + (ok ? "live" : "wip") + (isHere ? " here" : "") + '" title="' + esc(meta.titel) + (isHere ? " – diese Woche" : "") + '"><span class="vis">' + (isHere ? "📍" : "+") + '</span><span class="id">' + short + '</span><span class="fn">' + esc(meta.fn) + "()</span>" + rt + "</a>";
        }).join("") + "</div></div>";
      });
      if (hj.id === "12.1") h += '<div class="note"><b>Notiz:</b> Der Rückgabetyp zeigt Ihren Lernstand: offen, üben oder sitzt. 📍 markiert die Doppelstunde dieser Woche.</div>';
      if (hj.id === "12.2" && MS) h += '<div class="note sqlnote"><b>Neu:</b> Die Datenbank wheresoft läuft im Browser. <a href="#sql">SQL-Labor öffnen →</a></div>';
      h += "</div></div>";
    });
    h += "</div>";
    h += '<div class="legend"><span class="lg"><svg viewBox="0 0 46 16"><line x1="2" y1="8" x2="43" y2="8" stroke="#2b3240" stroke-width="2"/><polyline points="33,2 43,8 33,14" fill="none" stroke="#2b3240" stroke-width="2"/></svg> Lernweg: danach geht es hier weiter</span>';
    h += '<span class="lg"><b class="mono">+ M08</b> Doppelstunde</span><span class="lg"><span class="mono">«interface»</span> begleitet das ganze Halbjahr</span></div>';

    h += '<h2 style="margin-top:34px">Werkzeuge</h2><div class="tiles">';
    var first = built[0];
    if (here.ids.length) h += '<a class="tile" href="#' + here.ids[0] + '"><b>📍 Diese Woche</b><span>' + esc(here.ids[0].split("-")[1] + " " + sheetMeta(here.ids[0]).titel) + "</span></a>";
    else if (first) h += '<a class="tile" href="#' + (nextOpen() || first) + '"><b>▶ Weiterlernen</b><span>' + esc(sheetMeta(nextOpen() || first).titel) + "</span></a>";
    if (P) h += '<button class="tile" data-act="plan"><b>🧭 Reihenplan</b><span>Lernsituationen, Doppelstunden und Wochen als Sequenzdiagramm</span></button>';
    if (MS) h += '<a class="tile" href="#sql"><b>🗄️ SQL-Labor</b><span>Die Datenbank wheresoft mit Testdaten im Browser</span></a>';
    if (teacher() || CFG.mode === "github") h += '<a class="tile" href="#test"><b>📝 Überprüfung erstellen</b><span>Test per Klick mit Punkten, Erwartungshorizont und Notenschlüssel</span></a>';
    if (window.DOWNLOADS) h += '<a class="tile" href="#downloads"><b>⬇ Arbeitsblätter</b><span>Alle Blätter als Word-Datei zum Herunterladen</span></a>';
    h += '<a class="tile" href="#glossar"><b>📖 Glossar</b><span>Alle Fachbegriffe einfach erklärt</span></a>';
    if (teacher()) h += '<a class="tile" href="#bilder"><b>🖼️ Bildaufträge</b><span>Prompts für Illustrationen mit Bild-ID</span></a>';
    h += '<a class="tile" href="#einstellungen"><b>⚙️ Einstellungen</b><span>Lehrkraft-Modus, Lernstand sichern, QR-Adresse</span></a></div>';
    h += '<div class="schoolfoot"><img src="img/schullogo.png" alt="Berufskolleg Bachstraße"><span>' + esc(NAME) + " · Wirtschaftsinformatik am Berufskolleg Bachstraße · Schuljahr " + esc(P ? P.schuljahr : "") + "</span></div>";
    h += "</main>";
    app.innerHTML = h;
    requestAnimationFrame(drawWires);
  }
  function nextOpen() { var b = allSheets().filter(isBuilt); for (var i = 0; i < b.length; i++) if (SB(b[i]).st !== "sitzt") return b[i]; return b[0]; }

  function drawWires() {
    var map = document.getElementById("map"), svg = document.getElementById("wires");
    if (!map || !svg) return;
    var base = map.getBoundingClientRect(), out = "";
    function rect(el) { var r = el.getBoundingClientRect(); return { l: r.left - base.left, t: r.top - base.top, r: r.right - base.left, b: r.bottom - base.top, cx: r.left - base.left + r.width / 2, cy: r.top - base.top + r.height / 2 }; }
    function line(pts) { return '<polyline points="' + pts.map(function (p) { return p.join(","); }).join(" ") + '" fill="none" stroke="#2b3240" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'; }
    function head(x, y, dir) { // offene Pfeilspitze (UML: navigierbar), Spitze bei (x,y)
      var L = 13, W = 7, p;
      if (dir === "down") p = [[x - W, y - L], [x, y], [x + W, y - L]];
      else if (dir === "up") p = [[x - W, y + L], [x, y], [x + W, y + L]];
      else if (dir === "left") p = [[x + L, y - W], [x, y], [x + L, y + W]];
      else p = [[x - L, y - W], [x, y], [x - L, y + W]];
      return line(p);
    }
    // Lernweg: von der früheren Reihe (erbtVon) zur späteren, also von links nach rechts bzw. oben nach unten
    C.halbjahre.forEach(function (hj) {
      hj.reihen.forEach(function (r) {
        if (!r.erbtVon) return;
        var from = document.getElementById("uml-" + r.erbtVon), to = document.getElementById("uml-" + r.id);
        if (!from || !to) return;
        var A = rect(from), B = rect(to);
        var sameRow = A.t < B.b && B.t < A.b;
        if (sameRow) {
          var y = (Math.max(A.t, B.t) + Math.min(A.b, B.b)) / 2;
          if (B.l >= A.r) out += line([[A.r, y], [B.l - 1, y]]) + head(B.l - 1, y, "right");
          else out += line([[A.l, y], [B.r + 1, y]]) + head(B.r + 1, y, "left");
        } else if (B.t >= A.b) {
          var gy = (A.b + B.t) / 2;
          out += line([[A.cx, A.b], [A.cx, gy], [B.cx, gy], [B.cx, B.t - 1]]) + head(B.cx, B.t - 1, "down");
        } else {
          var gy2 = (B.b + A.t) / 2;
          out += line([[A.cx, A.t], [A.cx, gy2], [B.cx, gy2], [B.cx, B.b + 1]]) + head(B.cx, B.b + 1, "up");
        }
      });
    });
    svg.innerHTML = out;
  }
  window.addEventListener("resize", function () { clearTimeout(drawWires.t); drawWires.t = setTimeout(drawWires, 120); });

  /* ==========================================================
     Blatt (eine Doppelstunde)
     ========================================================== */
  function crumbsFor(id) {
    var ro = reiheOf(id), c = [["Karte", "#karte"]];
    if (ro) { c.push([ro.h.id, "#karte"]); c.push(["Reihe " + (ro.r.nr || "–") + ": " + ro.r.titel, "#karte"]); }
    c.push([id.split("-")[1] + " " + sheetMeta(id).titel, "#" + id]);
    if (CFG.mode === "scorm" && CFG.sheet) return [[sheetMeta(id).titel, "#" + id]];
    return c;
  }

  function renderSheet(id, anchor) {
    var meta = sheetMeta(id), sh = prepare(id);
    document.title = id + " " + meta.titel + " – " + NAME;
    if (!sh) return renderPlaceholder(id);
    linked = { _h: id.slice(0, 4) };
    var st = SB(id), lk = LK[id];
    var h = topbar(crumbsFor(id)) + "<main>";
    h += printHead(id, meta.titel);
    h += '<div class="page-head"><h1>' + esc(meta.titel) + "</h1>" + pid(id) + "</div>";
    h += '<div class="chips"><span class="chip ' + (meta.art === "K" ? "k" : meta.art === "V" ? "v" : "s") + '">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt" }[meta.art] || meta.art) + "</span>";
    h += '<span class="chip">Doppelstunde · 90 Min.</span>';
    if (teacher()) { var fw0 = P ? weeksOf(id) : []; h += '<span class="chip">' + (fw0.length ? "Plan: SW " + fw0.join(", ") + " · " + esc(fw0.map(function (x) { return weekLabel(x); }).join(", ")) : "Vertiefung / Reserve") + "</span>"; }
    h += '<span class="seg status-seg no-print" role="group" aria-label="Lernstand">' + ["offen", "ueben", "sitzt"].map(function (s) {
      return '<button data-act="status" data-s="' + s + '" aria-pressed="' + (st.st === s) + '">' + STATUS[s] + "</button>"; }).join("") + "</span>" + headActions(id) + "</div>";

    h += controls(id);
    h += '<div class="sheet-layout"><nav class="toc" id="toc" aria-label="Inhalt dieses Blatts">' + tocHtml(id) + "</nav><div class=\"sheet-body\">";
    if (teacher() && lk) h += teacherPanel(id, sh, lk);
    h += sectionSituation(id, sh);
    h += sectionEinstieg(id, sh);
    h += sectionInfo(id, sh);
    h += sectionTasks(id, sh);
    h += sectionQuiz(id, sh);
    h += sectionReflexion(id, sh);
    h += pager(id);
    h += "</div></div></main>";
    h += '<button class="iconbtn toc-fab no-print" data-act="toc">☰ Inhalt</button>';
    app.innerHTML = h;
    afterRender(id);
    if (anchor) { var el = document.getElementById(anchor); if (el) setTimeout(function () { el.scrollIntoView({ block: "start" }); el.classList.add("flash"); }, 30); }
    else window.scrollTo(0, 0);
  }

  function renderPlaceholder(id) {
    var meta = sheetMeta(id), ro = reiheOf(id);
    var h = topbar(crumbsFor(id)) + "<main>";
    h += '<div class="page-head"><h1>' + esc(meta.titel) + "</h1>" + pid(id) + "</div>";
    h += '<div class="chips"><span class="chip">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt" }[meta.art] || "Begleitblatt") + "</span><span class=\"chip\">geplant: DS " + esc(meta.ds) + (meta.kw ? " · " + esc(meta.kw) : "") + "</span></div>";
    h += '<section class="block"><div class="block-head"><h2>Dieses Blatt wird gerade aufbereitet</h2></div>';
    h += "<p>Die interaktive Fassung entsteht gerade. Das Arbeitsblatt können Sie schon jetzt als Word-Datei herunterladen.</p>";
    if (dl(id)) h += '<p><a class="btn primary" href="' + dl(id) + '" download>⬇ Arbeitsblatt ' + esc(id) + " herunterladen (Word)</a></p>";
    if (ro) h += "<p>Es gehört zur <b>Reihe " + esc(ro.r.nr) + ": " + esc(ro.r.titel) + "</b> im Halbjahr " + esc(ro.h.id) + ".</p>";
    h += '<p><a class="btn" href="#karte">🗺️ Zur Karte</a></p></section>' + pager(id) + "</main>";
    app.innerHTML = h; afterRender(null); window.scrollTo(0, 0);
  }

  function printHead(id, title) {
    var url = linkTo(id), qr = "";
    if (url) { try { qr = QR.svg(url, { size: 96 }); } catch (e) { qr = ""; } }
    return '<div class="print-head print-only" style="display:none"><div><b>' + esc(C.titel) + " · " + esc(id) + "</b><br>" + esc(title) +
      '<br><span style="font-size:10pt">Name: ______________________ &nbsp; Datum: ____________</span></div>' + (qr ? '<div style="text-align:center;font-size:8pt">' + qr + "<br>online mit Hilfen</div>" : "") + "</div>";
  }

  function controls(id) {
    function seg(key, labels, title) {
      return '<span class="ctl"><span>' + title + '</span><span class="seg" role="group" aria-label="' + title + '">' + [1, 2, 3].map(function (v) {
        return '<button data-act="pref" data-k="' + key + '" data-v="' + v + '" aria-pressed="' + (S.p[key] === v) + '">' + labels[v] + "</button>"; }).join("") + "</span></span>";
    }
    return '<div class="controls no-print">' + planButton(id) + seg("n", NIV, "Niveau") + seg("s", SPR, "Sprache") + seg("u", UMF, "Umfang") + "</div>";
  }
  function headActions(id) {
    var h = '<span class="head-actions no-print">' + dlButton(id, "Arbeitsblatt (Word)") + '<button class="iconbtn" data-act="qr" title="QR-Code für diese Seite (z. B. für den Beamer)">▦ QR</button>';
    h += '<button class="iconbtn" data-act="print" title="Drucken oder als PDF speichern">🖨️ Drucken</button>';
    if (teacher() || CFG.mode === "github") h += '<a class="iconbtn" href="#test?b=' + id + '" title="Schriftliche Überprüfung zu diesem Blatt erstellen">📝 Test</a>';
    return h + "</span>";
  }

  /* ---------- Abschnitte ---------- */
  var PHASES = [
    { key: "S", label: "Situation & Ziel" }, { key: "E", label: "Einstieg" }, { key: "I", label: "Information" },
    { key: "A", label: "Aufgaben" }, { key: "K", label: "Sicherung" }, { key: "R", label: "Reflexion" }];

  function sectionHead(id, key, phase, title, minutes) {
    var vh = P && P.phasenImBlatt[key] ? P.phasenImBlatt[key] : [];
    return '<div class="block-head"><span class="phase">' + esc(phase) + "</span><h2>" + esc(title) + "</h2>" + (minutes ? '<span class="time">ca. ' + minutes + " Min.</span>" : "") +
      (vh.length ? '<span class="vh-mini" title="Phase der vollständigen Handlung">' + vh.map(function (n) { return '<i style="background:' + VHC[n - 1] + '"></i>' + esc(P.phasen[n - 1].kurz); }).join(" / ") + "</span>" : "") +
      '<span class="spacer"></span>' + pid(id + "-" + key) + "</div>";
  }

  function sectionSituation(id, sh) {
    var h = '<section class="block" id="' + id + '-S">' + sectionHead(id, "S", "Start", sh.situation ? "Situation und Ziel" : "Überblick", 0);
    h += reiheBanner(id);
    h += '<div class="situation"><div>' + (sh.situation ? '<p><span class="tls">Teil-Lernsituation</span> ' + fmt(sh.situation) + "</p>" : "");
    if (sh.ziel) h += '<div class="goal"><b>Ziel:</b> ' + fmt(sh.ziel) + "</div>";
    h += '<p style="margin:14px 0 4px;font-weight:600">So läuft die Doppelstunde:</p>' + timeline(id, sh) + "</div>";
    h += "<div>" + (sh.bild ? renderBlock(id, { t: "img", id: sh.bild.id, alt: sh.bild.alt, prompt: sh.bild.prompt, cap: sh.bild.cap }) : "") + "</div></div>";
    return h + "</section>";
  }
  function timeline(id, sh) {
    var steps = sh.ablauf || [{ k: "E", l: "Einstieg", m: 10 }, { k: "I", l: "Information", m: 25 }, { k: "A", l: "Aufgaben", m: 40 }, { k: "K", l: "Sicherung", m: 10 }, { k: "R", l: "Reflexion", m: 5 }];
    var total = steps.reduce(function (s, x) { return s + x.m; }, 0);
    return '<div class="timeline">' + steps.map(function (s, i) {
      return '<a class="tl-' + (i % 5) + '" href="#' + id + "-" + s.k + '" data-act="jump" data-to="' + id + "-" + s.k + '" style="flex:' + s.m + '">' + esc(s.l) + "<small>" + s.m + " Min.</small></a>"; }).join("") +
      '</div><div class="timeline-note">Gesamt ' + total + " Minuten. Ihr Aufgabenpfad heute: ca. " + pathMinutes(id, sh) + " Min.</div>";
  }

  function sectionEinstieg(id, sh) {
    if (!(sh.einstieg || []).length && !(sh.ichkann || []).length) return '<section class="block" id="' + id + '-E" hidden></section>';
    var h = '<section class="block" id="' + id + '-E">' + sectionHead(id, "E", "Einstieg", "Wiederholung und Selbsteinschätzung", 10);
    if (sh.ichkann && sh.ichkann.length) {
      h += '<h3 class="sub">Was können Sie schon? ' + pid(id + "-E-SE") + "</h3><p style=\"margin-top:0\">Schätzen Sie sich ehrlich ein. Am Ende der Stunde schauen Sie noch einmal drauf.</p>";
      h += selfAssess(id, sh, "pre");
    }
    if ((sh.einstieg || []).length) {
      h += '<h3 class="sub">Wiederholungsfragen ' + pid(id + "-E-W") + "</h3><p style=\"margin-top:0\">Beantworten Sie die Fragen zuerst allein. Vergleichen Sie dann mit Ihrer Sitznachbarin oder Ihrem Sitznachbarn.</p>";
      if (sh.einstiegIntro) h += renderBlocks(id, sh.einstiegIntro);
      h += renderTask(id, einstiegTask(sh));
    }
    return h + "</section>";
  }
  function einstiegTask(sh) { return { id: "E", plain: true, items: sh.einstieg, hints: [], solution: sh.einstiegLsg || null }; }
  function reflexionTask(sh) { return { id: "R", plain: true, blocks: sh.reflexion.blocks, items: [{ id: "f", type: "open", q: sh.reflexion.q }], hints: [], solution: sh.reflexion.a ? [{ t: "p", x: sh.reflexion.a }] : null }; }
  function selfAssess(id, sh, which) {
    var st = SB(id), vals = st[which] || [];
    var labels = ["noch nicht", "ein bisschen", "ziemlich", "sicher"];
    return '<div class="sae">' + sh.ichkann.map(function (t, i) {
      return '<div class="sae-row"><span>' + fmt(t) + '</span><span class="scale" role="group">' + labels.map(function (l, j) {
        return '<button data-act="sae" data-w="' + which + '" data-i="' + i + '" data-v="' + (j + 1) + '" aria-pressed="' + (vals[i] === j + 1) + '">' + l + "</button>"; }).join("") + "</span></div>";
    }).join("") + "</div>";
  }

  function sectionInfo(id, sh) {
    var h = '<section class="block" id="' + id + '-I">' + sectionHead(id, "I", "Erarbeitung", "Information", 25);
    if (S.p.s === 1 && sh.begriffe && sh.begriffe.length) {
      h += '<div class="box wort"><span class="bt">Wortspeicher für heute</span><dl class="wortspeicher">' + sh.begriffe.map(function (b) {
        return "<dt>" + esc(b) + "</dt><dd>" + esc(C.glossar[b] || "") + "</dd>"; }).join("") + "</dl></div>";
    }
    (sh.info || []).forEach(function (sec, i) {
      var sid = id + "-I" + (i + 1);
      h += '<h3 class="sub" id="' + sid + '">' + (i + 1) + ". " + fmt(sec.title) + " " + pid(sid) + "</h3>";
      var key = (sec.blocks || []).filter(function (b) { return (b.t === "box" && /merke|achtung/.test(b.kind)) || b.t === "fig" || b.t === "pic"; });
      if (sh.auto && S.p.u === 1 && key.length && key.length < (sec.blocks || []).length) {
        h += renderBlocks(id, key) + '<details class="more"><summary>Ganzen Abschnitt lesen</summary>' + renderBlocks(id, sec.blocks.filter(function (b) { return key.indexOf(b) < 0; })) + "</details>";
      } else h += renderBlocks(id, sec.blocks);
    });
    return h + "</section>";
  }

  function visibleBlock(b) {
    if (b.n && b.n.indexOf(S.p.n) < 0) return false;
    if (b.u && S.p.u < b.u) return false;
    if (b.s && b.s.indexOf(S.p.s) < 0) return false;
    if (b.lk && !teacher()) return false;
    return true;
  }
  function renderBlocks(id, blocks) { return (blocks || []).filter(visibleBlock).map(function (b) { return renderBlock(id, b); }).join(""); }
  function renderBlock(id, b) {
    switch (b.t) {
      case "p": return "<p>" + fmt(D[id] && D[id].auto ? linkTerms(pick(b.x)) : b.x) + "</p>";
      case "ul": return "<ul>" + b.items.filter(function (x) { return typeof x !== "object" || visibleBlock(x); }).map(function (x) { return "<li>" + fmt(x.x || x) + "</li>"; }).join("") + "</ul>";
      case "ol": return "<ol>" + b.items.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ol>";
      case "code": return codeBlock(b.code, b.out, b.title, b.lines, MS && isSql(b.code) && id && id.indexOf("12.2") === 0);
      case "pic": return '<figure class="fig docpic"><button class="figbtn" data-act="zoom" data-name="' + esc((b.src || "").split("/").pop().replace(/\.\w+$/, "")) + '" data-cap="' + esc(b.cap || "") + '"><img src="' + esc(b.src) + '" alt="' + esc(b.alt || "") + '" loading="lazy"></button></figure>';
      case "ask": return '<div class="item ask"><textarea class="ans" data-k="I.' + esc(b.key) + '" placeholder="Ihre Antwort" style="min-height:60px">' + esc(val(id, "I." + b.key)) + "</textarea></div>";
      case "out": return '<div class="code"><div class="terminal"><div class="ttl">Ausgabe im Terminal</div><pre>' + esc(b.x) + "</pre></div></div>";
      case "box":
        var titles = { merke: "Merke", achtung: "Achtung", tipp: "Tipp", bluej: "BlueJ", profi: "Profi-Wissen", schritt: "Schritt für Schritt" };
        return '<div class="box ' + b.kind + '"><span class="bt">' + esc(b.title || titles[b.kind]) + "</span>" +
          (b.x ? "<p>" + fmt(b.x) + "</p>" : "") + (b.items ? (b.ordered ? "<ol>" : "<ul>") + b.items.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + (b.ordered ? "</ol>" : "</ul>") : "") +
          (b.blocks ? renderBlocks(id, b.blocks) : "") + "</div>";
      case "table":
        return '<div class="tbl"><table><thead><tr>' + b.head.map(function (x) { return "<th>" + fmt(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          b.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return "<td" + (b.mono && b.mono.indexOf(i) >= 0 ? ' class="mono"' : "") + ">" + fmt(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
      case "fig":
        var svg = (D[id] && D[id].fig && D[id].fig[b.key]) || "";
        return '<figure class="fig" id="' + id + "-F-" + b.key + '"><button class="figbtn" data-act="zoom" data-name="' + esc(id + "-" + b.key) + '" data-cap="' + esc(b.cap || "") + '">' + svg + "</button>" +
          (b.cap ? "<figcaption>" + fmt(b.cap) + " " + pid(id + "-F-" + b.key) + "</figcaption>" : "") + "</figure>";
      case "img":
        return '<figure class="fig imgslot" data-img="' + esc(b.id) + '" data-alt="' + esc(b.alt || "") + '" data-cap="' + esc(b.cap || "") + '">' +
          (teacher() ? '<div class="imgph"><span>🖼️ Bild folgt</span><b>' + esc(b.id) + '</b><div class="prompt">' + esc(b.prompt) + '</div><button class="btn small" data-act="copyprompt" data-id="' + esc(b.id) + '">Prompt kopieren</button></div>' : "") + "</figure>";
      default: return "";
    }
  }
  function codeBlock(code, out, title, lines, runnable) {
    var H = isSql(code) ? hlSql : hl;
    var body = lines ? code.split("\n").map(function (l, i) { return '<span class="ln">' + (i + 1) + "</span>" + H(l); }).join("\n") : H(code);
    var h = '<div class="code' + (runnable ? " sql" : "") + '">' + (title ? '<div class="ttl">' + esc(title) + "</div>" : "") + '<button class="copy no-print" data-act="copycode">kopieren</button>' + (runnable ? '<button class="copy run no-print" data-act="runsql" title="Auf der Datenbank wheresoft ausführen">▶ Ausführen</button>' : "") + "<pre><code>" + body + "</code></pre>";
    if (out) h += '<div class="terminal"><div class="ttl">Ausgabe im Terminal</div><pre>' + esc(out) + "</pre></div>";
    return h + "</div>";
  }

  /* ---------- Aufgaben ---------- */
  function taskPlan(sh) {
    var n = S.p.n, u = S.p.u, pf = [], bonus = [], warm = [];
    (sh.aufgaben || []).forEach(function (t) {
      if (t.tier === "zusatz") { if (u === 3) bonus.push(t); return; }
      if (u === 1 && t.core === false) return;
      if (n === 3 && t.tier === "basis") { warm.push(t); return; }
      if (n < 3 && t.tier === "experte") { bonus.push(t); return; }
      pf.push(t);
    });
    return { pflicht: pf, bonus: bonus, warm: warm };
  }
  function pathMinutes(id, sh) { return taskPlan(sh).pflicht.reduce(function (s, t) { return s + (t.min || 0); }, 0); }

  function sectionTasks(id, sh) {
    var plan = taskPlan(sh);
    var h = '<section class="block" id="' + id + '-A">' + sectionHead(id, "A", "Übung", "Aufgaben", 40);
    h += '<p style="margin-top:0">Ihr Pfad auf Niveau <b>' + NIV[S.p.n] + "</b> mit Umfang <b>" + UMF[S.p.u] + "</b>: " + plan.pflicht.length + " Aufgaben, ca. " + pathMinutes(id, sh) +
      " Minuten. Nutzen Sie die Tipps, bevor Sie die Lösung ansehen.</p>";
    var tiers = [["basis", "Basis", "Das muss jede und jeder können."], ["standard", "Standard", "Das Ziel der Stunde."], ["experte", "Experte", "Für Schnelle und für Klausurschreibende."]];
    if (plan.warm.length) h += '<details class="more"><summary>Zum Aufwärmen (optional): Basis-Aufgaben</summary>' + plan.warm.map(function (t) { return renderTask(id, t); }).join("") + "</details>";
    tiers.forEach(function (tr) {
      var list = plan.pflicht.filter(function (t) { return t.tier === tr[0]; });
      if (!list.length) return;
      h += '<div class="tier-head"><span class="tier ' + tr[0] + '">' + tr[1] + '</span><span class="tier-note">' + tr[2] + "</span></div>";
      h += list.map(function (t) { return renderTask(id, t); }).join("");
    });
    if (plan.bonus.length) {
      var open = S.p.n === 2 || S.p.u === 3;
      h += '<details class="more"' + (open ? " open" : "") + '><summary>Bonus für Schnelle: ' + plan.bonus.length + " weitere Aufgabe" + (plan.bonus.length > 1 ? "n" : "") + "</summary>";
      h += plan.bonus.map(function (t) { return renderTask(id, t, true); }).join("") + "</details>";
    }
    return h + "</section>";
  }

  function visibleItems(t) { return (t.items || []).filter(function (it) { return visibleBlock(it) && !(S.p.u === 1 && it.core === false); }); }

  function renderTask(id, t, optional) {
    var st = SB(id), full = id + "-" + t.id, done = st.c[t.id] === 1, items = visibleItems(t);
    var h = '<div class="task' + (done ? " done" : "") + (optional ? " optional" : "") + '" id="' + full + '" data-task="' + t.id + '">';
    if (!t.plain) {
      h += '<div class="task-head"><h4>' + esc(t.kind || "Aufgabe") + " " + esc(t.nr) + " – " + fmt(t.title) + "</h4>" + pid(full);
      if (t.tier === "zusatz") h += '<span class="tier zusatz">Zusatz</span>';
      if (t.min) h += '<span class="meta">⏱ ca. ' + t.min + " Min.</span>";
      if (t.pa) h += '<span class="meta">👥 Partnerarbeit</span>';
      if (t.pc) h += '<span class="meta">💻 am Rechner</span>';
      if (teacher() && t.afb) h += '<span class="badge afb">AFB ' + t.afb + "</span>";
      h += (done ? '<span class="badge" style="background:#d5f2e3;color:#13694a">✓ erledigt</span>' : "") + "</div>";
      h += '<span class="print-qr print-only" style="display:none;float:right"></span>';
    }
    if (t.x) h += "<p>" + fmt(D[id] && D[id].auto ? linkTerms(pick(t.x)) : t.x) + "</p>";
    h += langAid(t, id);
    if (t.blocks) h += renderBlocks(id, t.blocks);
    h += items.map(function (it) { return renderItem(id, t, it); }).join("");
    var hasAuto = items.some(function (it) { return AUTO[it.type]; });
    var hasOpen = items.some(function (it) { return it.type === "open" || it.type === "code" || it.type === "show"; });
    h += '<div class="actions">';
    if (hasAuto) h += '<button class="btn primary" data-act="check" data-t="' + t.id + '">▶ Prüfen</button>';
    var lvl = st.h[t.id] || 0, hints = t.hints || [];
    if (hints.length || t.solution) {
      var next = lvl < hints.length ? "💡 Tipp " + (lvl + 1) : (t.solution && lvl === hints.length && (CFG.loesungen || teacher()) ? "✅ Lösung zeigen" : "");
      if (next) h += '<button class="btn" data-act="hint" data-t="' + t.id + '">' + next + "</button>";
    }
    if (hasOpen && !hasAuto) h += '<button class="btn" data-act="selfdone" data-t="' + t.id + '">✓ Erledigt</button>';
    h += '</div><div class="console-slot"></div><div class="hints">';
    for (var i = 0; i < Math.min(lvl, hints.length); i++) h += '<div class="hint"><span class="ht">Tipp ' + (i + 1) + "</span>" + fmt(hints[i]) + "</div>";
    if (t.solution && lvl > hints.length) h += solutionHtml(id, t);
    h += "</div>";
    if (teacher() && t.solution && lvl <= hints.length) h += '<details class="teacher-sol"><summary class="tt">Lösung für die Lehrkraft</summary>' + renderBlocks(id, t.solution) + "</details>";
    return h + "</div>";
  }
  function solutionHtml(id, t) {
    var st = SB(id), sr = st.sr[t.id] || "";
    var h = '<div class="hint sol"><span class="ht">Lösung</span>' + renderBlocks(id, t.solution);
    if ((t.items || []).some(function (it) { return it.type === "open" || it.type === "code" || it.type === "bugs" || it.type === "sql"; })) {
      h += '<div class="selfrate">Vergleichen Sie. Meine Lösung war: ' + ["richtig", "teilweise", "noch falsch"].map(function (x) {
        return '<button class="btn small' + (sr === x ? " primary" : "") + '" data-act="selfrate" data-t="' + t.id + '" data-v="' + x + '">' + x + "</button>"; }).join("") + "</div>";
    }
    return h + "</div>";
  }

  var AUTO = { field: 1, gaps: 1, trace: 1, predict: 1, bugs: 1, mc: 1, match: 1, parsons: 1, sql: 1 };
  function aKey(t, it) { return t.id + "." + it.id; }
  function val(id, k) { var v = SB(id).a[k]; return v == null ? "" : v; }

  function renderItem(id, t, it) {
    var k = aKey(t, it), h = '<div class="item" data-item="' + it.id + '">';
    var q = it.q ? '<div class="q">' + (it.lbl ? '<span class="lbl">' + esc(it.lbl) + ")</span>" : "") + fmt(D[id] && D[id].auto ? linkTerms(it.q) : it.q) + "</div>" : (it.lbl ? '<div class="q"><span class="lbl">' + esc(it.lbl) + ")</span></div>" : "");
    if (it.code && it.type !== "gaps") q += codeBlock(it.code, null, null, false, false);
    switch (it.type) {
      case "field":
        h += q + '<input class="ans" data-k="' + k + '" value="' + esc(val(id, k)) + '" placeholder="' + esc(it.ph || "Ihre Antwort") + '" autocomplete="off" spellcheck="false">'; break;
      case "open":
        h += q + '<textarea class="ans" data-k="' + k + '" placeholder="' + esc(it.ph || "Ihre Antwort") + '"' + (it.boxes > 1 || it.mono ? ' style="' + (it.boxes > 1 ? "min-height:" + (60 + it.boxes * 40) + "px;" : "") + (it.mono ? "font-family:var(--mono)" : "") + '"' : "") + ">" + esc(val(id, k)) + "</textarea>"; break;
      case "show":
        h += q + renderBlocks(id, it.blocks); break;
      case "sql":
        var sv = val(id, k) || it.starter || "", rows = Math.max(3, Math.min(10, (it.solution || "").split("\n").length + 1));
        h += q + '<div class="code sqlbox"><textarea class="ans code-in sql-in" data-k="' + k + '" spellcheck="false" rows="' + rows + '" placeholder="SQL-Anweisung hier schreiben …">' + esc(sv) + '</textarea></div><div class="sql-actions no-print"><button class="btn small" data-act="sqlrun" data-k="' + k + '">▶ Ausführen</button><span class="tier-note">Strg + Enter · Prüfen vergleicht mit der Musterlösung</span></div><div class="sqlout"></div>';
        break;
      case "code":
        h += q + '<textarea class="ans code-in" data-k="' + k + '" spellcheck="false" placeholder="Code hier schreiben …">' + esc(val(id, k) || it.starter || "") + "</textarea>";
        if (it.out) h += '<div class="code"><div class="terminal"><div class="ttl">So soll die Ausgabe aussehen</div><pre>' + esc(it.out) + "</pre></div></div>";
        break;
      case "gaps":
        var parts = it.code.split("⟦⟧"), saved = val(id, k) || [];
        h += q + '<div class="code gapcode"><pre><code>' + parts.map(function (p, i) {
          return hl(p) + (i < parts.length - 1 ? '<input class="gap" data-k="' + k + '" data-i="' + i + '" value="' + esc(saved[i] || "") + '" aria-label="Lücke ' + (i + 1) + '" autocomplete="off" spellcheck="false">' : ""); }).join("") + "</code></pre></div>";
        break;
      case "trace":
        var tv = val(id, k) || {};
        h += q + '<div class="tbl trace"><table><thead><tr>' + it.head.map(function (x) { return "<th>" + fmt(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          it.rows.map(function (r, ri) {
            return "<tr>" + r.map(function (c, ci) {
              if (ci === 0 || String(c).charAt(0) === "=") return '<td class="fixed">' + esc(String(c).replace(/^=/, "")) + "</td>";
              return '<td><input data-k="' + k + '" data-r="' + ri + '" data-c="' + ci + '" value="' + esc(tv[ri + "_" + ci] || "") + '" aria-label="' + esc(it.head[ci]) + '" autocomplete="off"></td>';
            }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
        break;
      case "predict":
        h += q + '<textarea class="ans mono" data-k="' + k + '" rows="' + (it.lines.length + 1) + '" placeholder="Ausgabe Zeile für Zeile" spellcheck="false" style="font-family:var(--mono)">' + esc(val(id, k)) + "</textarea>"; break;
      case "bugs":
        var sel = val(id, k) || [];
        h += q + '<div class="bugs">' + it.lines.map(function (l, i) {
          return '<div class="bugline' + (sel.indexOf(i + 1) >= 0 ? " sel" : "") + '" data-act="bug" data-k="' + k + '" data-l="' + (i + 1) + '" role="button" tabindex="0"><span class="no">' + (i + 1) + "</span><span>" + hl(l) + "</span></div>"; }).join("") +
          '</div><div class="tier-note">Klicken Sie die Zeilen mit Fehlern an.</div>';
        break;
      case "mc":
        var mv = val(id, k), multi = it.a.length > 1;
        h += q + '<div class="mc">' + it.opts.map(function (o, i) {
          var on = multi ? (mv || []).indexOf(i) >= 0 : mv === i;
          return '<label><input type="' + (multi ? "checkbox" : "radio") + '" name="' + id + k + '" data-k="' + k + '" data-i="' + i + '"' + (on ? " checked" : "") + "> <span>" + fmt(o) + "</span></label>"; }).join("") + "</div>";
        break;
      case "match":
        var mm = val(id, k) || {};
        h += q + it.rows.map(function (r, i) {
          return '<div class="match-row"><span class="x">' + esc(r.x) + '</span><select class="ans" data-k="' + k + '" data-i="' + i + '"><option value="">– bitte wählen –</option>' +
            it.opts.map(function (o) { return "<option" + (mm[i] === o ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select></div>"; }).join("");
        break;
      case "parsons":
        var order = val(id, k);
        if (!order || order.length !== it.lines.length) order = shuffle(it.lines.map(function (_, i) { return i; }), rng(hash(id + k)));
        h += q + '<ol class="parsons" data-k="' + k + '">' + order.map(function (li, pos) {
          return '<li data-li="' + li + '"><span class="mv"><button data-act="mv" data-k="' + k + '" data-pos="' + pos + '" data-d="-1" aria-label="nach oben">▲</button><button data-act="mv" data-k="' + k + '" data-pos="' + pos + '" data-d="1" aria-label="nach unten">▼</button></span><code style="background:none">' + hl(it.lines[li]) + "</code></li>"; }).join("") + "</ol>";
        break;
      case "check":
        var cv = val(id, k) || [];
        h += q + '<div class="chk">' + it.list.map(function (c, i) {
          var on = cv.indexOf(i) >= 0;
          return '<label class="' + (on ? "ticked" : "") + '"><input type="checkbox" data-k="' + k + '" data-i="' + i + '"' + (on ? " checked" : "") + "> <span>" + fmt(c) + "</span></label>"; }).join("") + "</div>";
        break;
    }
    return h + "</div>";
  }

  /* Prüfen: gibt Zeilen für die Konsole zurück */
  function checkTask(id, t, taskEl) {
    var items = visibleItems(t), lines = [], okAll = true, any = false;
    var b = SB(id);
    items.forEach(function (it) {
      if (!AUTO[it.type]) return;
      any = true;
      var k = aKey(t, it), el = taskEl.querySelector('[data-item="' + it.id + '"]'), lbl = it.lbl ? it.lbl + ") " : "";
      var r = checkItem(id, t, it, k, el);
      if (!r.ok) okAll = false;
      lines.push((r.ok ? '<span class="ok">✓</span> ' : '<span class="bad">✗</span> ') + esc(lbl + r.msg));
    });
    if (!any) return;
    if (okAll) { b.c[t.id] = 1; taskEl.classList.add("done"); }
    var head = okAll ? '<span class="ok">BUILD SUCCESSFUL</span> – alles richtig. Stark!' : '<span class="warn">BUILD FAILED</span> – fast. Schauen Sie sich die markierten Stellen an' + ((t.hints || []).length ? " oder holen Sie sich einen Tipp." : ".");
    taskEl.querySelector(".console-slot").innerHTML = '<div class="console"><span class="dim">$ pruefe Aufgabe ' + esc(t.nr || t.id) + "</span>\n" + lines.join("\n") + "\n" + head + "</div>";
    save(); refreshToc(id);
  }
  function checkItem(id, t, it, k, el) {
    var a = SB(id).a[k];
    function mark(input, ok) { input.classList.remove("ok", "bad"); input.classList.add(ok ? "ok" : "bad"); }
    switch (it.type) {
      case "sql":
        var ta2 = el.querySelector("textarea"), res = sqlCompare(id, t, it, ta2.value);
        mark(ta2, res.ok); el.querySelector(".sqlout").innerHTML = res.html || "";
        return { ok: res.ok, msg: res.msg };
      case "field":
        var inp = el.querySelector("input"), v = inp.value, ok;
        if (it.num != null) ok = same(v, it.num);
        else if (it.kw) { var nv = norm(v); ok = it.kw.every(function (grp) { return grp.some(function (w) { return nv.indexOf(norm(w)) >= 0; }); }); }
        else ok = (it.accept || []).some(function (x) { return same(v, x); });
        mark(inp, ok); return { ok: ok, msg: ok ? "passt" : (v ? (it.wrong || "noch nicht richtig") : "noch leer") };
      case "gaps":
        var gi = el.querySelectorAll("input.gap"), right = 0;
        gi.forEach(function (g, i) { var o = it.gaps[i].some(function (x) { return same(g.value, x); }); if (o) right++; mark(g, o); });
        return { ok: right === gi.length, msg: right + " von " + gi.length + " Lücken richtig" };
      case "trace":
        var ti = el.querySelectorAll("input"), tr = 0;
        ti.forEach(function (x) { var o = same(x.value, it.rows[+x.dataset.r][+x.dataset.c]); if (o) tr++; mark(x, o); });
        return { ok: tr === ti.length, msg: tr + " von " + ti.length + " Feldern richtig" };
      case "predict":
        var ta = el.querySelector("textarea"), got = ta.value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
        var exp = it.lines, okp = got.length === exp.length && got.every(function (g, i) { return g.replace(/\s+/g, " ") === exp[i].replace(/\s+/g, " "); });
        mark(ta, okp);
        var msg = okp ? "Ausgabe stimmt Zeichen für Zeichen" : (got.length !== exp.length ? "Erwartet werden " + exp.length + " Zeilen, Sie haben " + got.length : "Achten Sie auf jedes Zeichen: Leerzeichen, Komma, Ausrufezeichen");
        return { ok: okp, msg: msg };
      case "bugs":
        // Fehler können mehrere gleichwertige Zeilen haben, z. B. "5|6|7"
        var sel = a || [], groups = Object.keys(it.errors).map(function (g) { return g.split("|").map(Number); }), wrong = 0;
        function inGroup(n) { return groups.some(function (g) { return g.indexOf(n) >= 0; }); }
        var hit = groups.filter(function (g) { return g.some(function (n) { return sel.indexOf(n) >= 0; }); }).length;
        el.querySelectorAll(".bugline").forEach(function (ln) {
          var n = +ln.dataset.l; ln.classList.remove("ok", "bad", "miss");
          if (sel.indexOf(n) >= 0) { if (inGroup(n)) ln.classList.add("ok"); else { ln.classList.add("bad"); wrong++; } }
        });
        var okb = hit === groups.length && wrong === 0;
        return { ok: okb, msg: hit + " von " + groups.length + " Fehlern gefunden" + (wrong ? ", " + wrong + " markierte Zeile" + (wrong > 1 ? "n sind" : " ist") + " in Ordnung" : "") };
      case "mc":
        var chosen = Array.isArray(a) ? a.slice().sort() : (a === "" || a == null ? [] : [a]), corr = it.a.slice().sort();
        var okm = JSON.stringify(chosen) === JSON.stringify(corr);
        el.querySelectorAll("label").forEach(function (l, i) { l.classList.remove("ok", "bad"); if (chosen.indexOf(i) >= 0) l.classList.add(corr.indexOf(i) >= 0 ? "ok" : "bad"); });
        return { ok: okm, msg: okm ? "richtig gewählt" : (chosen.length ? "noch nicht richtig" : "noch nichts gewählt") };
      case "match":
        var sl = el.querySelectorAll("select"), mr = 0;
        sl.forEach(function (s, i) { var o = s.value === it.rows[i].a; if (o) mr++; mark(s, o); });
        return { ok: mr === sl.length, msg: mr + " von " + sl.length + " Zuordnungen richtig" };
      case "parsons":
        var lis = el.querySelectorAll(".parsons li"), pr = 0, seq = [];
        lis.forEach(function (li) { seq.push(it.lines[+li.dataset.li]); });
        // Zeilen, deren Reihenfolge egal ist (swap: Gruppen von Positionen)
        (it.swap || []).forEach(function (g) {
          var got = g.map(function (i) { return seq[i]; }).sort(), want = g.map(function (i) { return it.lines[i]; }).sort();
          if (JSON.stringify(got) === JSON.stringify(want)) g.forEach(function (i) { seq[i] = it.lines[i]; });
        });
        lis.forEach(function (li, i) { var o = seq[i] === it.lines[i]; if (o) pr++; li.classList.remove("ok", "bad"); li.classList.add(o ? "ok" : "bad"); });
        return { ok: pr === lis.length, msg: pr + " von " + lis.length + " Zeilen an der richtigen Stelle" };
    }
    return { ok: true, msg: "" };
  }

  /* Code-Check: einfache Prüfung ohne Ausführung */
  function codeCheck(id, t, taskEl) {
    var items = visibleItems(t).filter(function (it) { return it.type === "code" && it.checks; });
    if (!items.length) return false;
    var lines = [], all = true;
    items.forEach(function (it) {
      var src = (SB(id).a[aKey(t, it)] || "").replace(/\/\/[^\n]*/g, "");
      it.checks.forEach(function (c) {
        var ok = new RegExp(c.re, "m").test(src); if (c.not) ok = !ok; if (!ok) all = false;
        lines.push((ok ? '<span class="ok">✓</span> ' : '<span class="bad">✗</span> ') + esc(ok ? c.ok : c.bad));
      });
      var open = (src.match(/{/g) || []).length, close = (src.match(/}/g) || []).length;
      if (open !== close) { all = false; lines.push('<span class="bad">✗</span> ' + esc("Klammern: " + open + " öffnende und " + close + " schließende geschweifte Klammern.")); }
    });
    taskEl.querySelector(".console-slot").innerHTML = '<div class="console"><span class="dim">$ code-check (ohne Ausführung – testen Sie zusätzlich in BlueJ)</span>\n' + lines.join("\n") + "\n" +
      (all ? '<span class="ok">Sieht gut aus.</span> Jetzt in BlueJ übersetzen und ausprobieren.' : '<span class="warn">Noch nicht vollständig.</span>') + "</div>";
    return true;
  }

  /* ---------- Sicherung: Kurztest ---------- */
  function merkeSummary(id, sh) {
    var boxes = [];
    (sh.info || []).forEach(function (s, i) { (s.blocks || []).forEach(function (b) { if (b.t === "box" && b.kind === "merke") boxes.push({ b: b, i: i }); }); });
    if (!boxes.length) return "";
    return '<h3 class="sub" style="margin-top:0">Das Wichtigste der Stunde ' + pid(id + "-K-M") + '</h3><div class="merke-grid">' + boxes.map(function (x) {
      return '<a class="merke-card" href="#' + id + "-I" + (x.i + 1) + '" data-act="jump" data-to="' + id + "-I" + (x.i + 1) + '">' + renderBlock(id, x.b) + "</a>"; }).join("") + "</div>";
  }
  function sectionQuiz(id, sh) {
    var res = SB(id).q, nq = (sh.quiz || []).length, sum = sh.auto ? merkeSummary(id, sh) : "";
    if (!nq && !sum) return '<section class="block" id="' + id + '-K" hidden></section>';
    var h = '<section class="block quiz" id="' + id + '-K">' + sectionHead(id, "K", "Sicherung", sh.auto ? "Sicherung: Das Wichtigste und Blitzcheck" : "Kurztest", 10) + sum;
    if (!nq) return h + "</section>";
    if (sum) h += '<h3 class="sub">Blitzcheck ' + pid(id + "-K-B") + "</h3>";
    h += '<p style="margin-top:0">' + (nq === 5 ? "Fünf" : nq) + " kurze Frage" + (nq === 1 ? "" : "n") + " zur Stunde. Danach sehen Sie sofort, was schon sitzt.</p>";
    (sh.quiz || []).forEach(function (q, i) {
      var t = { id: "K" + (i + 1) };
      h += '<div class="qitem" id="' + id + "-K" + (i + 1) + '"><div style="display:flex;gap:8px;align-items:baseline;flex-wrap:wrap"><b>' + (i + 1) + ".</b><div style=\"flex:1;min-width:0\">" + renderItem(id, t, Object.assign({ id: "q" }, q)) + "</div>" + pid(id + "-K" + (i + 1)) + "</div>" +
        (res ? '<div class="expl">💬 ' + fmt(q.expl || "") + "</div>" : "") + "</div>";
    });
    h += '<div class="actions"><button class="btn primary" data-act="quiz">▶ Auswerten</button>' + (res ? '<button class="btn" data-act="quizreset">↺ Noch einmal</button>' : "") + "</div>";
    if (res) {
      var p = res.s / res.m, cls = p >= 0.8 ? "" : p >= 0.5 ? "mid" : "low";
      h += '<div class="score ' + cls + '"><span class="big">' + res.s + "/" + res.m + "</span><span>" + (p >= 0.8 ? "Sitzt! Ihr Lernstand steht jetzt auf „sitzt“." : p >= 0.5 ? "Gute Basis. Üben Sie die markierten Punkte noch einmal." : "Noch unsicher. Gehen Sie die Information und die Basis-Aufgaben noch einmal durch.") + "</span></div>";
    }
    return h + "</section>";
  }
  function evalQuiz(id) {
    var sh = D[id], s = 0, m = 0, sec = document.getElementById(id + "-K");
    (sh.quiz || []).forEach(function (q, i) {
      var it = Object.assign({ id: "q" }, q), t = { id: "K" + (i + 1) }, el = document.getElementById(id + "-K" + (i + 1)).querySelector('[data-item="q"]');
      var r = checkItem(id, t, it, aKey(t, it), el); m++; if (r.ok) s++;
    });
    var b = SB(id); b.q = { s: s, m: m };
    var p = s / m; b.st = p >= 0.8 ? "sitzt" : p >= 0.5 ? "ueben" : "offen";
    if (window.SCORM && SCORM.active()) SCORM.report(s, m, true, p >= 0.5);
    save(); renderSheetKeep(id, id + "-K");
  }
  function cssId(s) { return s.replace(/([.#:[\]])/g, "\\$1"); }

  /* ---------- Reflexion ---------- */
  function sectionReflexion(id, sh) {
    var b = SB(id);
    var h = '<section class="block" id="' + id + '-R">' + sectionHead(id, "R", "Reflexion", "Reflexion und Exit-Ticket", 5);
    if (sh.ichkann && sh.ichkann.length) {
      h += '<h3 class="sub" style="margin-top:0">Und jetzt? ' + pid(id + "-R-SE") + "</h3>" + selfAssess(id, sh, "post");
      if (b.pre && b.post && b.post.some(Boolean)) {
        h += '<div class="compare">' + sh.ichkann.map(function (t, i) {
          var a = b.pre[i] || 0, c = b.post[i] || 0, d = c - a;
          return '<div><div style="font-size:14px">' + fmt(t) + ' <b style="color:' + (d > 0 ? "var(--ok)" : "var(--ink-3)") + '">' + (d > 0 ? "+" + d : d === 0 ? "±0" : d) + '</b></div><div class="bar"><i class="pre" style="width:' + a * 25 + '%"></i><i class="post" style="width:' + c * 25 + '%"></i></div></div>';
        }).join("") + '<div class="tier-note">Grau: Einschätzung zu Beginn · Grün: jetzt</div></div>';
      }
    }
    h += '<h3 class="sub">Reflexionsfrage ' + pid(id + "-R-F") + "</h3>";
    h += renderTask(id, reflexionTask(sh));
    h += '<h3 class="sub">Exit-Ticket ' + pid(id + "-R-X") + "</h3>";
    h += '<div class="item"><div class="q">Das nehme ich heute mit (ein Satz):</div><textarea class="ans" data-k="X.mit" style="min-height:52px">' + esc(val(id, "X.mit")) + "</textarea></div>";
    h += '<div class="item"><div class="q">Das ist mir noch unklar:</div><textarea class="ans" data-k="X.unklar" style="min-height:52px">' + esc(val(id, "X.unklar")) + "</textarea></div>";
    h += '<div class="actions"><button class="btn primary" data-act="exit">📨 Exit-Ticket abgeben</button>' + (b.x ? '<span class="tier-note">✓ abgegeben' + (window.SCORM && SCORM.active() ? " (in Moodle gespeichert)" : " (auf diesem Gerät gespeichert)") + "</span>" : "") + "</div>";
    return h + "</section>";
  }

  /* ---------- Inhaltsverzeichnis ---------- */
  function progressOf(id) {
    var sh = D[id], b = SB(id), plan = taskPlan(sh), steps = [];
    steps.push(!!(b.pre && b.pre.some(Boolean)));
    plan.pflicht.forEach(function (t) { steps.push(b.c[t.id] === 1); });
    steps.push(!!b.q);
    steps.push(!!b.x || !!(b.post && b.post.some(Boolean)));
    var done = steps.filter(Boolean).length;
    return { done: done, total: steps.length };
  }
  function tocHtml(id) {
    var sh = D[id], b = SB(id), plan = taskPlan(sh), pr = progressOf(id);
    var h = "<h4>Diese Doppelstunde</h4>";
    h += '<div class="toc-progress"><i style="width:' + Math.round(pr.done / pr.total * 100) + '%"></i></div><div class="toc-progress-label">' + pr.done + " von " + pr.total + " Schritten erledigt</div>";
    PHASES.forEach(function (p) {
      h += '<a href="#' + id + "-" + p.key + '" data-act="jump" data-to="' + id + "-" + p.key + '" data-spy="' + id + "-" + p.key + '"><span class="t">' + p.label + "</span></a>";
      if (p.key === "I") (sh.info || []).forEach(function (s, i) { h += '<a class="sub" href="#' + id + "-I" + (i + 1) + '" data-act="jump" data-to="' + id + "-I" + (i + 1) + '"><span class="t">' + (i + 1) + ". " + esc(String(pick(s.title)).replace(/[*`]/g, "")) + "</span></a>"; });
      if (p.key === "A") plan.pflicht.forEach(function (t) {
        h += '<a class="sub" href="#' + id + "-" + t.id + '" data-act="jump" data-to="' + id + "-" + t.id + '"><span class="t">' + esc(t.nr) + " " + esc(String(pick(t.title)).replace(/[*`]/g, "")) + "</span>" + (b.c[t.id] === 1 ? '<span class="done">✓</span>' : '<span class="m">' + (t.min || "") + "′</span>") + "</a>";
      });
    });
    if (!(CFG.mode === "scorm" && CFG.sheet)) h += '<h4 style="margin-top:14px">Navigation</h4><a href="#karte"><span class="t">🗺️ Zur Karte</span></a>';
    return h;
  }
  function refreshToc(id) { var t = document.getElementById("toc"); if (t) t.innerHTML = tocHtml(id); spy(); }
  var spyObs = null;
  function spy() {
    if (spyObs) spyObs.disconnect();
    if (!("IntersectionObserver" in window)) return;
    spyObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        document.querySelectorAll("[data-spy]").forEach(function (a) { a.classList.toggle("on", a.dataset.spy === e.target.id); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll("section.block[id]").forEach(function (s) { spyObs.observe(s); });
  }

  function pager(id) {
    if (CFG.mode === "scorm" && CFG.sheet) return "";
    var all = allSheets(), i = all.indexOf(id), p = all[i - 1], n = all[i + 1];
    return '<div class="pager no-print">' + (p ? '<a href="#' + p + '"><small>← vorheriges Blatt</small>' + esc(p.split("-")[1] + " " + sheetMeta(p).titel) + "</a>" : "<span></span>") +
      (n ? '<a class="next" href="#' + n + '"><small>nächstes Blatt →</small>' + esc(n.split("-")[1] + " " + sheetMeta(n).titel) + "</a>" : "<span></span>") + "</div>";
  }

  /* ---------- Lehrkraft-Bereich ---------- */
  function teacherPanel(id, sh, lk) {
    var meta = sheetMeta(id);
    var h = '<section class="block teacher" id="' + id + '-L">' + sectionHead(id, "L", "Nur Lehrkraft", "Planung, Ablauf und QA-Check", 0);
    var wks = P ? weeksOf(id) : [], st = P ? stepOf(id) : null, ls = st && P.lernsituationen[st.ro.r.id], sc = P && P.schritte[id];
    h += "<dl><dt>Planung</dt><dd>" + (wks.length ? "Schulwoche " + wks.join(" und ") + " · " + esc(wks.map(function (x) { return weekLabel(x, true); }).join(", ")) : "nicht eingeplant (Vertiefung oder Reserve)") + (meta.ds ? ' <span class="tier-note">· ursprünglicher Verlaufsplan: DS ' + esc(meta.ds) + (meta.kw ? ", " + esc(meta.kw) : "") + "</span>" : "") + ' <button class="btn small" data-act="plan">🧭 Reihenplan</button></dd>';
    if (ls) h += "<dt>Lernsituation</dt><dd><b>" + esc(ls.titel) + "</b> → " + esc(ls.produkt) + (st.k ? "<br>Schritt " + st.k + " von " + st.n + (sc ? ": „" + esc(sc.a) + "“ → " + esc(sc.b) : "") : "") + (sc && sc.vh ? "<br>" + vhChips(sc.vh) : "") + "</dd>";
    if (sh.bezug) h += "<dt>Bezug</dt><dd>" + esc(sh.bezug) + "</dd>";
    if (sc) h += "<dt>Kompetenzen</dt><dd>" + kompHtml(sc.k) + "</dd>";
    if (lk.ziel) h += "<dt>Ziel</dt><dd>" + fmt(lk.ziel) + "</dd>";
    if ((lk.ablauf || []).length) h += "<dt>Ablauf</dt><dd><ol style=\"margin:0;padding-left:18px\">" + lk.ablauf.map(function (a) { return "<li><b>" + esc(a.l) + "</b> (" + a.m + " Min., " + esc(a.so) + ")" + (a.x ? ": " + fmt(a.x) : "") + "</li>"; }).join("") + "</ol></dd>";
    if (lk.kopien) h += "<dt>Kopien</dt><dd>" + fmt(lk.kopien) + "</dd>";
    if (lk.vorbereitung) h += "<dt>Vorbereitung</dt><dd>" + fmt(lk.vorbereitung) + "</dd>";
    if (lk.stolpersteine) h += "<dt>Stolpersteine</dt><dd>" + fmt(lk.stolpersteine) + "</dd>";
    if (lk.hinweise && lk.hinweise.length) h += "<dt>Hinweise</dt><dd>" + lk.hinweise.map(function (x) { return typeof x === "string" ? "<p style=\"margin:0 0 6px\">" + fmt(x) + "</p>" : renderBlock(id, x); }).join("") + "</dd>";
    h += "</dl>";
    var so = { EA: 0, PA: 0, PL: 0 };
    (lk.ablauf || []).forEach(function (a) { var parts = a.so.split("/"); parts.forEach(function (p) { p = p.trim(); var key = /Einzel/.test(p) ? "EA" : /Partner|Gruppe/.test(p) ? "PA" : "PL"; so[key] += a.m / parts.length; }); });
    var tot = so.EA + so.PA + so.PL;
    if (tot) h += '<h3 class="sub">Sozialformen (Zeitanteil, geschätzt)</h3><p style="margin:0">Einzelarbeit ' + Math.round(so.EA / tot * 100) + " % · Partnerarbeit " + Math.round(so.PA / tot * 100) + " % · Plenum " + Math.round(so.PL / tot * 100) + " %</p>";
    h += '<h3 class="sub">QA-Check: Unterrichtsbeobachtungsbogen NRW</h3><p style="margin-top:0;font-size:14.5px;color:var(--ink-2)">So greift das Blatt die Kriterien auf. Die IDs führen direkt zur Stelle.</p>';
    h += '<div class="tbl"><table class="qa-table"><thead><tr><th>Nr.</th><th>Kriterium</th><th>Umsetzung im Material</th><th>Wo</th></tr></thead><tbody>';
    (lk.qa || []).forEach(function (q) {
      h += "<tr><td>" + esc(q.k) + "</td><td>" + esc(C.qa[q.k] || "") + "</td><td>" + fmt(q.x) + "</td><td>" + (q.wo || []).map(function (w) { return '<a href="#' + id + "-" + w + '" data-act="jump" data-to="' + id + "-" + w + '">' + esc(w) + "</a>"; }).join(" ") + "</td></tr>";
    });
    h += "</tbody></table></div>";
    h += '<h3 class="sub">Anforderungsbereiche der Aufgaben</h3><p style="margin:0">' + ["I", "II", "III"].map(function (a) {
      return "<b>AFB " + a + "</b> (" + C.afb[a] + "): " + (sh.aufgaben || []).filter(function (t) { return t.afb === a; }).map(function (t) { return t.nr; }).join(", "); }).join(" · ") + "</p>";
    h += '<div class="actions"><a class="btn primary" href="#test?b=' + id + '">📝 Überprüfung erstellen</a><button class="btn" data-act="print">🖨️ Drucken</button><button class="btn" data-act="qr">▦ QR für den Beamer</button><a class="btn" href="#bilder">🖼️ Bildaufträge</a></div>';
    return h + "</section>";
  }

  /* ---------- nach dem Rendern ---------- */
  function afterRender(id) {
    // Bilder laden, falls vorhanden (img/BILD-ID.webp|png|jpg)
    document.querySelectorAll(".imgslot").forEach(function (slot) {
      var bid = slot.dataset.img, exts = ["webp", "png", "jpg", "jpeg"], i = 0;
      // Das Build-Skript legt eine Liste der vorhandenen Bilder an (img/bilder.js). Dann wird nur gesucht, was es gibt.
      if (window.IMAGES) { var f = window.IMAGES[bid]; exts = f ? [f.split(".").pop()] : []; }
      (function tryNext() {
        if (i >= exts.length) { if (!slot.innerHTML.trim()) { slot.style.display = "none"; var sit = slot.closest(".situation"); if (sit) sit.classList.add("noimg"); } return; }
        var img = new Image(), src = "img/" + bid + "." + exts[i++];
        img.onload = function () {
          slot.innerHTML = '<img class="sitimg" src="' + src + '" alt="' + esc(slot.dataset.alt) + '" width="1600" height="900" decoding="async">' + (slot.dataset.cap ? "<figcaption>" + esc(slot.dataset.cap) + " " + pid(bid) + "</figcaption>" : "");
          slot.style.display = "";
        };
        img.onerror = tryNext; img.src = src;
      })();
    });
    if (id) spy();
  }
  function renderSheetKeep(id, focusId) {
    var y = window.scrollY;
    renderSheet(id, null);
    window.scrollTo(0, y);
    if (focusId) { var el = document.getElementById(focusId); if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView(); }
  }

  /* ==========================================================
     Ereignisse
     ========================================================== */
  function currentSheet() { var m = location.hash.match(/(1[23]\.[12]-[A-Z]\d*b?)/); return CFG.sheet || (m && D[m[1]] ? m[1] : null); }
  function findTask(id, tid) {
    var sh = D[id]; if (!sh) return null;
    if (tid === "E") return einstiegTask(sh);
    if (tid === "R") return reflexionTask(sh);
    return (sh.aufgaben || []).filter(function (t) { return t.id === tid; })[0];
  }

  function onInput(e) {
    var el = e.target, id = currentSheet(); if (!id || !el.dataset || !el.dataset.k) return;
    var b = SB(id), k = el.dataset.k;
    if (el.classList.contains("gap")) { var arr = b.a[k] || []; arr[+el.dataset.i] = el.value; b.a[k] = arr; }
    else if (el.dataset.r != null) { var o = b.a[k] || {}; o[el.dataset.r + "_" + el.dataset.c] = el.value; b.a[k] = o; }
    else if (el.tagName === "SELECT") { var mm = b.a[k] || {}; mm[el.dataset.i] = el.value; b.a[k] = mm; }
    else if (el.type === "radio") b.a[k] = +el.dataset.i;
    else if (el.type === "checkbox") {
      var cur = b.a[k] || []; var i = +el.dataset.i;
      if (el.checked && cur.indexOf(i) < 0) cur.push(i); if (!el.checked) cur = cur.filter(function (x) { return x !== i; });
      b.a[k] = cur; if (el.closest(".chk")) { el.closest("label").classList.toggle("ticked", el.checked); checkChecklist(id, k); }
    }
    else b.a[k] = el.value;
    el.classList.remove("ok", "bad");
    save();
  }
  app.addEventListener("input", onInput);
  app.addEventListener("change", function (e) { if (e.target.type === "radio" || e.target.type === "checkbox" || e.target.tagName === "SELECT") onInput(e); });
  function checkChecklist(id, k) {
    var tid = k.split(".")[0], t = findTask(id, tid); if (!t) return;
    var it = (t.items || []).filter(function (x) { return x.id === k.split(".")[1]; })[0];
    if (it && (SB(id).a[k] || []).length === it.list.length && t.items.every(function (x) { return x.type === "check"; })) { SB(id).c[tid] = 1; save(); refreshToc(id); var te = document.getElementById(id + "-" + tid); if (te) te.classList.add("done"); }
  }
  app.addEventListener("keydown", function (e) {
    if (e.key === "Tab" && e.target.classList.contains("code-in")) {
      e.preventDefault(); var ta = e.target, s = ta.selectionStart; ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4;
      ta.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if ((e.key === "Enter" || e.key === " ") && (e.target.dataset.act === "bug" || e.target.dataset.act === "planrow" || (e.target.classList.contains("ls-banner")))) { e.preventDefault(); e.target.click(); }
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && e.target.classList.contains("sql-in") && e.target.dataset.k) { e.preventDefault(); var rb = e.target.closest(".item").querySelector('[data-act="sqlrun"]'); if (rb) rb.click(); }
  });

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) { if (!e.target.closest(".term")) hidePop(); return; }
    var act = el.dataset.act, id = currentSheet();
    switch (act) {
      case "pid": copy(el.dataset.id, "ID " + el.dataset.id + " kopiert"); break;
      case "pref":
        S.p[el.dataset.k] = +el.dataset.v; save();
        if (id) renderSheetKeep(id); break;
      case "status": SB(id).st = el.dataset.s; save(); renderSheetKeep(id); break;
      case "jump":
        e.preventDefault(); var tgt = document.getElementById(el.dataset.to); if (tgt) tgt.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", "#" + el.dataset.to); var toc = document.getElementById("toc"); if (toc) toc.classList.remove("open"); break;
      case "toc": document.getElementById("toc").classList.toggle("open"); break;
      case "check":
        var t = findTask(id, el.dataset.t), te = el.closest(".task");
        checkTask(id, t, te); break;
      case "hint":
        var t2 = findTask(id, el.dataset.t), b = SB(id);
        b.h[t2.id] = (b.h[t2.id] || 0) + 1; save(); rerenderTask(id, t2); break;
      case "selfrate":
        var b2 = SB(id); b2.sr[el.dataset.t] = el.dataset.v; if (el.dataset.v !== "noch falsch") b2.c[el.dataset.t] = 1; save(); rerenderTask(id, findTask(id, el.dataset.t)); refreshToc(id); break;
      case "selfdone":
        var t3 = findTask(id, el.dataset.t), te3 = el.closest(".task");
        if (!codeCheck(id, t3, te3)) { SB(id).c[t3.id] = 1; te3.classList.add("done"); }
        else if (/Sieht gut aus/.test(te3.querySelector(".console").textContent)) { SB(id).c[t3.id] = 1; te3.classList.add("done"); }
        save(); refreshToc(id); break;
      case "bug":
        var bb = SB(id), k = el.dataset.k, l = +el.dataset.l, sel = bb.a[k] || [];
        sel = sel.indexOf(l) >= 0 ? sel.filter(function (x) { return x !== l; }) : sel.concat([l]);
        bb.a[k] = sel; el.classList.toggle("sel"); el.classList.remove("ok", "bad"); save(); break;
      case "mv":
        var list = el.closest(".parsons"), lis = Array.prototype.slice.call(list.children), pos = +el.dataset.pos, d = +el.dataset.d, np = pos + d;
        if (np < 0 || np >= lis.length) break;
        var order = lis.map(function (li) { return +li.dataset.li; }); var tmp = order[pos]; order[pos] = order[np]; order[np] = tmp;
        SB(id).a[el.dataset.k] = order; save();
        var tk = findTask(id, el.dataset.k.split(".")[0]); rerenderTask(id, tk); break;
      case "sae":
        var b4 = SB(id), w = el.dataset.w; b4[w] = b4[w] || []; b4[w][+el.dataset.i] = +el.dataset.v; save();
        el.parentNode.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === el); });
        if (w === "post") renderSheetKeep(id); else refreshToc(id); break;
      case "quiz": evalQuiz(id); break;
      case "quizreset":
        var b5 = SB(id); delete b5.q; (D[id].quiz || []).forEach(function (q, i) { delete b5.a["K" + (i + 1) + ".q"]; }); save(); renderSheetKeep(id, id + "-K"); break;
      case "exit":
        var b6 = SB(id); b6.x = 1; save();
        if (window.SCORM && SCORM.active()) SCORM.comment("Exit-Ticket " + id + " | Mit: " + (b6.a["X.mit"] || "") + " | Unklar: " + (b6.a["X.unklar"] || "") + " | Reflexion: " + (b6.a["R.f"] || ""));
        toast("Exit-Ticket gespeichert. Danke!"); renderSheetKeep(id, id + "-R"); break;
      case "copycode": copy(el.parentNode.querySelector("pre").innerText, "Code kopiert"); break;
      case "copyprompt": var pr = findPrompt(el.dataset.id); copy(pr ? promptText(pr) : "", "Prompt kopiert"); break;
      case "zoom": openLightbox(el); break;
      case "qr": openQr(id); break;
      case "print": openPrint(id); break;
      case "closemodal": closeOverlays(); break;
      default: if (ACT[act]) ACT[act](el, e);
    }
  });
  function rerenderTask(id, t) {
    var old = document.getElementById(id + "-" + t.id); if (!old) return renderSheetKeep(id);
    var optional = old.classList.contains("optional"), wrap = document.createElement("div");
    wrap.innerHTML = renderTask(id, t, optional); old.replaceWith(wrap.firstChild);
  }

  /* Glossar-Erklärung */
  var pop = null;
  function showPop(el) {
    hidePop(); var term = el.dataset.term, txt = C.glossar[term]; if (!txt) return;
    pop = document.createElement("div"); pop.className = "term-pop"; pop.innerHTML = "<b>" + esc(term) + ":</b> " + esc(txt);
    document.body.appendChild(pop); popAt = Date.now();
    var r = el.getBoundingClientRect(), pw = Math.min(300, window.innerWidth - 20);
    pop.style.left = Math.max(10, Math.min(window.scrollX + r.left, window.scrollX + window.innerWidth - pw - 10)) + "px";
    pop.style.top = (window.scrollY + r.bottom + 6) + "px";
  }
  var popAt = 0;
  function hidePop() { if (pop) { pop.remove(); pop = null; } }
  document.addEventListener("mouseover", function (e) { var t = e.target.closest(".term"); if (t) showPop(t); });
  document.addEventListener("mouseout", function (e) { if (e.target.closest(".term")) hidePop(); });
  document.addEventListener("focusin", function (e) { var t = e.target.closest && e.target.closest(".term"); if (t) showPop(t); });
  document.addEventListener("click", function (e) { var t = e.target.closest(".term"); if (t) showPop(t); });
  window.addEventListener("scroll", function () { if (Date.now() - popAt > 400) hidePop(); }, { passive: true });

  /* Lightbox */
  function openLightbox(btn) {
    var inner = btn.querySelector("svg, img"); if (!inner) return;
    var lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Abbildung vergrößert");
    var isSvg = inner.tagName.toLowerCase() === "svg", name = btn.dataset.name || "abbildung";
    lb.innerHTML = '<div class="lb-bar"><button data-save="png" title="Als Bild (PNG, weißer Hintergrund) speichern">⬇ PNG</button>' + (isSvg ? '<button data-save="svg" title="Als Vektorgrafik speichern, beliebig skalierbar">⬇ SVG</button>' : "") + '<span class="lb-sp"></span><button data-z="-1">−</button><button data-z="0">100 %</button><button data-z="1">+</button><button data-act="closemodal">✕ Schließen</button></div><div class="lb-stage"><div class="lb-inner">' + inner.outerHTML + '</div></div><div class="lb-cap">' + esc(btn.dataset.cap || "") + "</div>";
    document.body.appendChild(lb);
    lb.querySelectorAll("[data-save]").forEach(function (b) { b.addEventListener("click", function () { saveFigure(inner, name, b.dataset.save); }); });
    var z = 1, box = lb.querySelector(".lb-inner");
    lb.addEventListener("click", function (e) {
      var b = e.target.closest("[data-z]"); if (b) { var d = +b.dataset.z; z = d === 0 ? 1 : Math.max(0.5, Math.min(4, z + d * 0.4)); box.style.transform = "scale(" + z + ")"; }
      if (e.target === lb || e.target.classList.contains("lb-stage")) closeOverlays();
    });
    lb.addEventListener("wheel", function (e) { if (!e.ctrlKey) return; e.preventDefault(); z = Math.max(0.5, Math.min(4, z - e.deltaY * 0.002)); box.style.transform = "scale(" + z + ")"; }, { passive: false });
  }
  function closeOverlays() { document.querySelectorAll(".lightbox, .modal-back, .plan-back").forEach(function (x) { x.remove(); }); document.body.classList.remove("noscroll"); }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeOverlays(); hidePop(); } });

  function modal(html) {
    closeOverlays();
    var m = document.createElement("div"); m.className = "modal-back"; m.innerHTML = '<div class="modal" role="dialog">' + html + "</div>";
    m.addEventListener("click", function (e) { if (e.target === m) closeOverlays(); });
    document.body.appendChild(m); return m;
  }

  /* QR-Code für den Beamer */
  function openQr(id) {
    var target = id || "karte";
    function draw(presets) {
      var url = linkTo(target, presets);
      if (!url) return '<p>Für QR-Codes braucht die Plattform ihre Internetadresse. Tragen Sie sie unter <a href="#einstellungen">Einstellungen</a> ein (zum Beispiel die GitHub-Adresse).</p>';
      return '<div class="qr-big">' + QR.svg(url, { size: 420 }) + '<div class="url">' + esc(url) + "</div></div>";
    }
    var m = modal("<h3>QR-Code zu " + esc(target) + "</h3><div id=\"qrslot\">" + draw(false) + '</div><label><input type="checkbox" id="qrpre"> aktuelle Regler mitgeben (Niveau ' + NIV[S.p.n] + ", Sprache " + SPR[S.p.s] + ", Umfang " + UMF[S.p.u] + ')</label><div class="actions"><button class="btn" data-act="closemodal">Schließen</button></div>');
    m.querySelector("#qrpre").addEventListener("change", function (e) { m.querySelector("#qrslot").innerHTML = draw(e.target.checked); });
  }

  /* Drucken */
  function openPrint(id) {
    if (!id) { window.print(); return; }
    var m = modal('<h3>Drucken oder als PDF speichern</h3><div class="row"><b>Fassung</b><label><input type="radio" name="pf" value="s" checked> Arbeitsblatt für Lernende</label><label><input type="radio" name="pf" value="l"> mit allen Lösungen' + (teacher() ? "" : " (Selbstkontrolle)") + "</label>" + (CFG.loesungen || teacher() ? "" : "") + '</div>' +
      '<div class="row"><b>Inhalt</b><label><input type="checkbox" id="pqr" checked> QR-Codes zu den Online-Hilfen</label><label><input type="checkbox" id="pall"> alle Niveaus (Basis, Standard und Experte)</label></div>' +
      '<p class="tier-note">Gedruckt wird mit Sprache „' + SPR[S.p.s] + "“ und Umfang „" + UMF[S.p.u] + "“.</p>" +
      '<div class="actions"><button class="btn primary" id="pgo">🖨️ Drucken</button><button class="btn" data-act="closemodal">Abbrechen</button></div>');
    m.querySelector("#pgo").addEventListener("click", function () {
      var sol = m.querySelector('input[name="pf"]:checked').value === "l" && (CFG.loesungen || teacher()), qr = m.querySelector("#pqr").checked, all = m.querySelector("#pall").checked;
      closeOverlays();
      var keep = { n: S.p.n, h: JSON.stringify(SB(id).h) };
      if (all) S.p.n = 2;
      if (sol) (D[id].aufgaben || []).forEach(function (t) { SB(id).h[t.id] = (t.hints || []).length + 1; });
      renderSheet(id, null);
      document.body.classList.toggle("print-solutions", sol);
      if (all) document.querySelectorAll("details.more").forEach(function (d) { d.open = true; });
      if (qr) document.querySelectorAll(".task[id]").forEach(function (t) {
        var u = linkTo(t.id); var slot = t.querySelector(".print-qr"); if (u && slot) slot.innerHTML = QR.svg(u, { size: 70 });
      });
      document.querySelectorAll(".print-head").forEach(function (x) { x.style.display = ""; });
      setTimeout(function () {
        window.print();
        S.p.n = keep.n; SB(id).h = JSON.parse(keep.h); document.body.classList.remove("print-solutions"); renderSheetKeep(id);
      }, 60);
    });
  }

  /* ==========================================================
     Testgenerator: schriftliche Überprüfung per Klick
     ========================================================== */
  var ACT = {};
  function poolFor(ids) { var out = []; ids.forEach(function (id) { ((LK[id] && LK[id].pool) || []).forEach(function (p) { out.push(Object.assign({ sheet: id }, p)); }); }); return out; }
  function buildTest(ids, minutes, seed) {
    var pool = poolFor(ids), r = rng(seed), target = minutes, chosen = [], sum = 0;
    ["I", "II", "III"].forEach(function (afb) {
      var goal = Math.round(target * C.afbAnteil[afb]), bucket = shuffle(pool.filter(function (p) { return p.afb === afb; }), r), part = 0;
      bucket.forEach(function (p) { if (part === 0 || part + p.p <= goal + 1) { if (part < goal) { chosen.push(p); part += p.p; } } });
      sum += part;
    });
    var rest = shuffle(pool.filter(function (p) { return chosen.indexOf(p) < 0; }), r);
    rest.forEach(function (p) { if (sum + p.p <= target + 2 && sum < target * 0.9) { chosen.push(p); sum += p.p; } });
    var order = allSheets();
    chosen.sort(function (a, b) { return (order.indexOf(a.sheet) - order.indexOf(b.sheet)) || (["I", "II", "III"].indexOf(a.afb) - ["I", "II", "III"].indexOf(b.afb)); });
    return chosen;
  }
  function gradeTable(total) {
    return C.notenschluessel.map(function (g, i) {
      var min = Math.ceil(total * g[1] / 100 - 1e-9), max = i === 0 ? total : Math.ceil(total * C.notenschluessel[i - 1][1] / 100 - 1e-9) - 1;
      if (g[0] === 0) min = 0;
      return { np: g[0], note: g[2], min: min, max: Math.max(min, max), pct: g[1] };
    });
  }
  function noteFor(points, total) { var t = gradeTable(total); for (var i = 0; i < t.length; i++) if (points >= t[i].min) return t[i]; return t[t.length - 1]; }
  function variantOf(item, v) { return v === "B" && item.B ? Object.assign({}, item, item.B) : item; }

  function renderTestGen(q) {
    document.title = "Überprüfung erstellen";
    var pre = (q.get("b") || "").split(",").filter(Boolean);
    var built = allSheets().filter(function (id) { return isBuilt(id) && LK[id] && LK[id].pool; });
    if (!pre.length) pre = (S.gen && S.gen.ids && S.gen.ids.length) ? S.gen.ids : built.slice(0, 1);
    if (q.get("b") && (!S.gen || JSON.stringify(S.gen.ids) !== JSON.stringify(pre))) S.genOut = false;
    var st = S.gen || { min: 45, v: "A", seed: 1, titel: "Schriftliche Lernerfolgsüberprüfung" };
    var h = topbar([["Karte", "#karte"], ["Überprüfung erstellen", "#test"]]) + "<main>";
    h += '<div class="page-head"><h1>Überprüfung erstellen</h1>' + pid("TEST") + "</div>";
    h += '<p class="lead no-print">Wählen Sie die Blätter und die Dauer. Die Aufgaben werden nach den Anforderungsbereichen I bis III gemischt (etwa 30 / 45 / 25 %), mit Punkten, Erwartungshorizont und Notenschlüssel wie im Abitur.</p>';
    if (!built.length) { app.innerHTML = h + "<p>Noch keine Aufgabenpools vorhanden.</p></main>"; return; }
    h += '<section class="block no-print"><div class="gen-grid"><fieldset><legend>Blätter</legend>' + built.map(function (id) {
      return '<label><input type="checkbox" class="gsheet" value="' + id + '"' + (pre.indexOf(id) >= 0 ? " checked" : "") + "> " + esc(id.split("-")[1] + " " + sheetMeta(id).titel) + "</label>"; }).join("") + "</fieldset>";
    h += '<fieldset><legend>Dauer</legend>' + [15, 20, 30, 45, 90].map(function (m) { return '<label><input type="radio" name="gmin" value="' + m + '"' + (st.min === m ? " checked" : "") + "> " + m + " Minuten (ca. " + m + " Punkte)</label>"; }).join("") + "</fieldset>";
    h += '<fieldset><legend>Variante</legend>' + ["A", "B"].map(function (v) { return '<label><input type="radio" name="gvar" value="' + v + '"' + (st.v === v ? " checked" : "") + "> Gruppe " + v + "</label>"; }).join("") +
      '<p class="tier-note" style="margin:6px 0 0">Gruppe B hat andere Zahlen und eine andere Reihenfolge der Antworten.</p></fieldset>';
    h += '<fieldset><legend>Überschrift</legend><input class="ans" id="gtitel" value="' + esc(st.titel) + '"></fieldset></div>';
    h += '<div class="actions"><button class="btn primary" data-act="gen">📝 Überprüfung erstellen</button><button class="btn" data-act="genseed">🎲 andere Aufgabenauswahl</button></div></section>';
    h += '<div id="testout"></div></main>';
    app.innerHTML = h;
    if (S.genOut) showTest();
  }
  ACT.gen = function () { readGen(); S.genOut = true; save(); showTest(); };
  ACT.genseed = function () { readGen(); S.gen.seed = (S.gen.seed || 1) + 1; S.genOut = true; save(); showTest(); };
  function readGen() {
    var ids = Array.prototype.map.call(document.querySelectorAll(".gsheet:checked"), function (x) { return x.value; });
    var mi = document.querySelector('input[name="gmin"]:checked'), va = document.querySelector('input[name="gvar"]:checked');
    S.gen = Object.assign(S.gen || { seed: 1 }, { ids: ids, min: mi ? +mi.value : 45, v: va ? va.value : "A", titel: document.getElementById("gtitel").value });
  }
  function showTest() {
    var g = S.gen, out = document.getElementById("testout"); if (!out || !g || !g.ids || !g.ids.length) { if (out) out.innerHTML = '<p>Bitte mindestens ein Blatt wählen.</p>'; return; }
    var items = buildTest(g.ids, g.min, g.seed * 7919 + g.ids.join().length).map(function (it) { return variantOf(it, g.v); });
    var total = items.reduce(function (s, x) { return s + x.p; }, 0);
    var afbSum = { I: 0, II: 0, III: 0 }; items.forEach(function (x) { afbSum[x.afb] += x.p; });
    var view = S.genView || "blatt", lkOk = teacher() || CFG.mode === "github";
    var h = '<div class="actions no-print" style="margin-top:4px"><span class="seg" role="group">' +
      [["blatt", "Aufgabenblatt"], ["eh", "Erwartungshorizont"], ["online", "Online bearbeiten"]].filter(function (v) { return v[0] !== "eh" || lkOk; }).map(function (v) {
        return '<button data-act="genview" data-v="' + v[0] + '" aria-pressed="' + (view === v[0]) + '">' + v[1] + "</button>"; }).join("") + '</span><button class="btn" data-act="print">🖨️ Drucken</button></div>';
    h += '<div class="afb-summary no-print"><span>' + items.length + " Aufgaben · " + total + " Punkte · " + g.min + " Minuten</span>" + ["I", "II", "III"].map(function (a) {
      return "<span>AFB " + a + ": " + afbSum[a] + " P. (" + Math.round(afbSum[a] / Math.max(1, total) * 100) + " %)</span>"; }).join("") + "</div>";
    var seed = g.seed * 7919 + g.ids.join().length;
    h += '<div class="test-paper">';
    h += "<h2>" + esc(g.titel) + "</h2><div>" + esc(C.titel) + " · " + esc(g.ids.map(function (i) { return i; }).join(", ")) + " · Gruppe " + esc(g.v) + " · Bearbeitungszeit " + g.min + " Minuten</div>";
    h += '<div class="test-head"><div><span>Name</span></div><div><span>Datum</span></div><div><span>Punkte</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;/ ' + total + '</div><div><span>Notenpunkte</span></div></div>';
    if (view !== "eh") h += '<p style="font-size:14px">Hilfsmittel: keine. Schreiben Sie Ihre Lösungen in die Kästen. Bei Rechen- und Codeaufgaben zählt auch der Weg.</p>';
    items.forEach(function (it, i) {
      var r = rng(seed + i * 31);
      h += '<div class="tq" id="TEST-' + it.id + '"><div class="tq-head"><b>Aufgabe ' + (i + 1) + "</b>" + (view === "eh" ? '<span class="badge afb">AFB ' + it.afb + '</span><span class="tier-note">' + esc(it.sheet) + "</span>" : "") + '<span class="pts">' + it.p + " P.</span></div>";
      h += "<div>" + fmt(it.q) + "</div>" + (it.code ? codeBlock(it.code, null, null, !!it.lines) : "");
      if (it.type === "mc") {
        var opts = it.opts.map(function (o, oi) { return { o: o, i: oi }; }); if (g.v === "B") opts = shuffle(opts, r);
        h += '<div class="mc">' + opts.map(function (o) {
          return view === "online" ? '<label><input type="' + (it.a.length > 1 ? "checkbox" : "radio") + '" name="T' + it.id + '" data-tq="' + it.id + '" value="' + o.i + '"> <span>' + fmt(o.o) + "</span></label>"
            : '<div style="margin:4px 0">☐ ' + fmt(o.o) + (view === "eh" && it.a.indexOf(o.i) >= 0 ? ' <b style="color:var(--ok)">✓</b>' : "") + "</div>"; }).join("") + "</div>";
      } else if (view === "online") {
        if (it.type === "field") h += '<input class="ans" data-tq="' + it.id + '" placeholder="Antwort" autocomplete="off">';
        else h += '<textarea class="ans' + (it.type === "code" ? " code-in" : "") + '" data-tq="' + it.id + '" style="min-height:' + (it.type === "code" ? 180 : 90) + 'px"></textarea>';
      } else if (view === "blatt") {
        h += '<div class="space" style="height:' + (it.space || Math.max(2, it.p) * 22) + 'px"></div>';
      }
      if (view === "eh") {
        h += '<div class="hint sol" style="display:block"><span class="ht">Lösung</span>' + fmt(it.loesung) + (it.lcode ? codeBlock(it.lcode) : "") + "</div>";
        h += '<ol class="eh-list">' + it.eh.map(function (e) { return '<li><span class="p">' + e.p + " P.</span> " + fmt(e.x) + "</li>"; }).join("") + "</ol>";
      }
      h += "</div>";
    });
    if (view === "online") h += '<div class="actions no-print"><button class="btn primary" data-act="gencheck">▶ Abgeben und auswerten</button></div><div id="genres"></div>';
    if (view === "eh") h += '<p style="font-size:14px"><b>Hinweis:</b> Gleichwertige alternative Lösungen werden mit voller Punktzahl bewertet. Teilleistungen werden nach dem Erwartungshorizont berücksichtigt.</p>';
    h += '<h3 style="margin-top:22px">Notenschlüssel (' + total + ' Punkte)</h3><div class="tbl"><table class="notentabelle"><tr><th>Notenpunkte</th>' + gradeTable(total).map(function (x) { return "<td><b>" + x.np + "</b></td>"; }).join("") +
      "</tr><tr><th>Note</th>" + gradeTable(total).map(function (x) { return "<td>" + x.note + "</td>"; }).join("") + "</tr><tr><th>Punkte</th>" + gradeTable(total).map(function (x) { return "<td>" + (x.min === x.max ? x.min : x.min + "–" + x.max) + "</td>"; }).join("") +
      "</tr><tr><th>ab %</th>" + gradeTable(total).map(function (x) { return "<td>" + x.pct + "</td>"; }).join("") + "</tr></table></div>";
    if (view === "eh") {
      h += '<h3>Bewertungsbogen</h3><div class="tbl"><table><tr><th>Aufgabe</th>' + items.map(function (x, i) { return "<td>" + (i + 1) + "</td>"; }).join("") + "<th>Summe</th></tr><tr><th>möglich</th>" +
        items.map(function (x) { return "<td>" + x.p + "</td>"; }).join("") + "<td><b>" + total + "</b></td></tr><tr><th>erreicht</th>" + items.map(function () { return "<td>&nbsp;</td>"; }).join("") + "<td></td></tr></table></div>";
    }
    h += "</div>";
    out.innerHTML = h;
    out._items = items; out._total = total;
  }
  ACT.genview = function (el) { S.genView = el.dataset.v; save(); showTest(); document.querySelectorAll('[data-act="genview"]').forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === S.genView); }); };
  ACT.gencheck = function () {
    var out = document.getElementById("testout"), items = out._items, auto = 0, autoMax = 0, manual = 0, lines = [];
    items.forEach(function (it, i) {
      if (it.type === "mc") {
        var chosen = Array.prototype.map.call(out.querySelectorAll('[data-tq="' + it.id + '"]:checked'), function (x) { return +x.value; }).sort();
        var ok = JSON.stringify(chosen) === JSON.stringify(it.a.slice().sort()); autoMax += it.p; if (ok) auto += it.p;
        lines.push((ok ? '<span class="ok">✓</span>' : '<span class="bad">✗</span>') + " Aufgabe " + (i + 1) + ": " + (ok ? it.p : 0) + "/" + it.p + " P.");
      } else if (it.type === "field" && it.accept) {
        var v = out.querySelector('[data-tq="' + it.id + '"]').value, ok2 = it.accept.some(function (x) { return same(v, x); }); autoMax += it.p; if (ok2) auto += it.p;
        lines.push((ok2 ? '<span class="ok">✓</span>' : '<span class="bad">✗</span>') + " Aufgabe " + (i + 1) + ": " + (ok2 ? it.p : 0) + "/" + it.p + " P.");
      } else { manual += it.p; lines.push('<span class="dim">…</span> Aufgabe ' + (i + 1) + ": wird von der Lehrkraft bewertet (" + it.p + " P.)"); }
    });
    document.getElementById("genres").innerHTML = '<div class="console">' + lines.join("\n") + "\n\nAutomatisch bewertet: " + auto + " von " + autoMax + " Punkten." + (manual ? "\nOffen (Lehrkraft): " + manual + " Punkte." : "\nNotenpunkte: " + noteFor(auto, out._total).np) + "</div>";
  };

  /* ==========================================================
     Aufbereitung der übernommenen Blätter
     ========================================================== */
  var GLOSS_TERMS = Object.keys(C.glossar).sort(function (a, b) { return b.length - a.length; });
  var DB_TERMS = (function () { var k = Object.keys(C.glossar), i = k.indexOf("Redundanz"); return i < 0 ? [] : k.slice(i); })();
  function stripCode(t) { return String(pick(t) || "").replace(/`[^`]*`/g, " "); }
  function sheetText(sh) {
    var parts = [sh.situation, sh.ziel];
    function blocks(bs) {
      (bs || []).forEach(function (b) {
        if (b.t === "p" || b.t === "box") parts.push(b.x || "");
        if (b.items) b.items.forEach(function (x) { parts.push(typeof x === "string" ? x : (x && x.x) || ""); });
        if (b.blocks) blocks(b.blocks);
      });
    }
    (sh.info || []).forEach(function (s) { parts.push(s.title); blocks(s.blocks); });
    (sh.aufgaben || []).forEach(function (t) { parts.push(t.title, t.x); (t.items || []).forEach(function (it) { parts.push(it.q); if (it.blocks) blocks(it.blocks); }); });
    return parts.map(stripCode).join("\n");
  }
  var WCH = "A-Za-zÄÖÜäöüß0-9_";
  var termReCache = {};
  function termRe(term) {
    return termReCache[term] || (termReCache[term] = new RegExp("(^|[^" + WCH + "-])(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=$|[^" + WCH + "])"));
  }
  function findTerms(text) {
    var hits = [], taken = [];
    GLOSS_TERMS.forEach(function (term) {
      var m = termRe(term).exec(text); if (!m) return;
      var at = m.index + m[1].length;
      if (taken.some(function (r) { return at >= r[0] && at < r[1]; })) return;
      taken.push([at, at + term.length]); hits.push({ t: term, i: at });
    });
    hits.sort(function (a, b) { return a.i - b.i; });
    return hits.map(function (h) { return h.t; });
  }
  /* Fachbegriffe im Fließtext anklickbar machen (je Begriff einmal pro Blatt) */
  var linked = {};
  function linkTerms(t) {
    if (typeof t !== "string" || !t) return t;
    return t.split(/(`[^`]*`)/).map(function (seg, i) {
      if (i % 2) return seg;
      GLOSS_TERMS.forEach(function (term) {
        if (linked[term] || (linked._h === "12.1" && DB_TERMS.indexOf(term) >= 0)) return;
        var re = termRe(term), m = re.exec(seg); if (!m) return;
        if (/\[\[[^\]]*$/.test(seg.slice(0, m.index + m[1].length))) return;
        linked[term] = 1;
        seg = seg.slice(0, m.index) + m[1] + "[[" + term + "]]" + seg.slice(m.index + m[0].length);
      });
      return seg;
    }).join("");
  }
  function duZuIch(s) {
    return s.replace(/\bwas Sie sicher können\b/g, "was ich sicher kann").replace(/\bwo Sie noch üben müssen\b/g, "wo ich noch üben muss")
      .replace(/\bund wissen\b/g, "und weiß").replace(/\bund haben\b/g, "und habe").replace(/\bund können\b/g, "und kann")
      .replace(/\bkönnen Sie\b/g, "kann ich").replace(/\bSie können\b/g, "ich kann").replace(/\bhaben Sie\b/g, "habe ich").replace(/\bSie\b/g, "ich")
      .replace(/\bIhren\b/g, "meinen").replace(/\bIhrem\b/g, "meinem").replace(/\bIhrer\b/g, "meiner").replace(/\bIhre\b/g, "meine").replace(/\bIhr\b/g, "mein");
  }
  function ichKann(ziel) {
    var out = [];
    String(ziel || "").split(/\.\s+/).forEach(function (satz) {
      var s = satz.replace(/\.\s*$/, "").trim().replace(/^Am Ende der (?:Doppel)?[Ss]tunde\s+/, "");
      var m = s.match(/^(können|haben|wissen) Sie,?\s+(.*)$/) || s.match(/^Sie (können)\s+(.*)$/);
      if (!m) return;
      var verb = { "können": "kann", "haben": "habe", "wissen": "weiß" }[m[1]];
      out.push("Ich " + verb + (m[1] === "wissen" ? ", " : " ") + duZuIch(m[2]) + ".");
    });
    return out.slice(0, 4);
  }
  function ablaufKeys(ab) {
    return ab.map(function (a) {
      var l = a.l || "", k = /Wiederhol|Einstieg|Aufwärm/.test(l) ? "E" : /Information|Erarbeitung/.test(l) ? "I" : /Sicherung/.test(l) ? "K" : /Reflexion/.test(l) ? "R" : "A";
      return { k: k, l: l.replace(/\s*\(.*\)\s*$/, ""), m: a.m };
    });
  }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function autoQa(id, sh) {
    var A = sh.aufgaben || [];
    function has(type) { return A.filter(function (t) { return (t.items || []).some(function (it) { return it.type === type; }); }).map(function (t) { return t.id; }); }
    var q = [];
    q.push({ k: "1.1", x: "Situation der wheresoft GmbH als Teil-Lernsituation, Bezug zur Haupt-Lernsituation der Reihe", wo: ["S"] });
    if (sh.ziel) q.push({ k: "1.2", x: "Ziel am Anfang, daraus abgeleitete Ich-kann-Sätze zur Selbsteinschätzung", wo: ["S", "E"] });
    q.push({ k: "1.3", x: "Zeitleiste der Doppelstunde, Phasen der vollständigen Handlung, Reihenplan", wo: ["S"] });
    if (A.length) q.push({ k: "1.4", x: "Aufgaben mit Operator, Niveau (Basis, Standard, Experte) und Nummer", wo: ["A"] });
    var bugs = has("bugs"); if (bugs.length) q.push({ k: "2.3", x: "Fehlersuche als eigene Aufgabe, freundliche Rückmeldung beim Prüfen", wo: bugs });
    q.push({ k: "2.4", x: "Regler „Umfang“: kompakte Information, Bonusaufgaben für Schnelle", wo: ["I", "A"] });
    if (A.some(function (t) { return t.tier === "basis"; }) && A.some(function (t) { return t.tier !== "basis"; })) q.push({ k: "2.5", x: "Regler „Niveau“: Pfad über Basis-, Standard- und Experte-Aufgaben", wo: ["A"] });
    if (A.some(function (t) { return /Partner|zu zweit|Gruppe/.test(pick(t.x) || ""); })) q.push({ k: "2.6", x: "Partnerarbeit in den Aufgaben", wo: A.filter(function (t) { return /Partner|zu zweit|Gruppe/.test(pick(t.x) || ""); }).map(function (t) { return t.id; }).slice(0, 3) });
    var act = uniq(has("trace").concat(has("bugs"), has("sql"), has("code"), has("gaps")));
    if (act.length) q.push({ k: "3.3", x: "Kognitiv aktivierende Formate: Wertetabellen, Fehlersuche, Lückencode, eigene Programme und Abfragen", wo: act.slice(0, 4) });
    q.push({ k: "3.5", x: "Lösungen zum Vergleich, Glossar per Klick, Wortspeicher und Satzanfänge in der Sprachstufe „einfach“", wo: ["A", "I"] });
    q.push({ k: "3.6", x: "Vorher-nachher-Selbsteinschätzung, Reflexionsfrage und Exit-Ticket", wo: ["R"] });
    if ((sh.einstieg || []).length) q.push({ k: "3.7", x: "Wiederholungseinstieg knüpft an die letzte Stunde an", wo: ["E"] });
    q.push({ k: "3.8", x: "Durchgängiger Kontext wheresoft GmbH", wo: ["S"] });
    q.push({ k: "4.3", x: "Regler „Sprache“: Satzanfänge und Wortspeicher (einfach), Operatoren und Fachbegriffe (fachlich)", wo: ["A"] });
    var sql = has("sql");
    if (sql.length) q.push({ k: "5.4", x: "Echte SQL-Datenbank im Browser: Abfragen ausführen und sofort prüfen", wo: sql.slice(0, 3) });
    else { var fb = uniq(has("field").concat(has("gaps"), has("trace"))); if (fb.length) q.push({ k: "5.4", x: "Sofort-Rückmeldung beim Prüfen der Antworten", wo: fb.slice(0, 3) }); }
    q.push({ k: "6.9", x: "Merke-Kästen, Sicherung „Das Wichtigste“ mit Blitzcheck, Druckfassung mit Lösungen", wo: ["I", "K"] });
    return q;
  }
  function blitz(id, sh) {
    var meta = sheetMeta(id); if (meta.art === "–") return [];
    var out = [], r = rng(hash(id + "blitz"));
    if (MS && window.SQL_START && /^12\.2-(M(0[89]|1\d)|S2)/.test(id)) {
      var sqls = [];
      (sh.aufgaben || []).forEach(function (t) { (t.items || []).forEach(function (it) { if (it.type === "sql" && it.solution) sqls.push(it.solution); }); });
      shuffle(sqls, r).some(function (sol) {
        try {
          var res = MS.DB.fromScript(window.SQL_START).exec(sol), last = res[res.length - 1];
          if (last && last.type === "select" && last.rows.length > 0 && last.rows.length <= 12)
            out.push({ type: "field", q: "Wie viele Zeilen liefert diese Abfrage auf der Startdatenbank?", code: sol, num: last.rows.length, ph: "Anzahl", expl: "Die Abfrage liefert " + last.rows.length + " Zeile" + (last.rows.length === 1 ? "" : "n") + ". Probieren Sie es im SQL-Labor aus." });
          else if (last && last.type === "change" && last.changes > 0 && res.length === 1)
            out.push({ type: "field", q: "Wie viele Datensätze ändert diese Anweisung auf der Startdatenbank?", code: sol, num: last.changes, ph: "Anzahl", expl: "Die Anweisung betrifft " + last.changes + " Datensatz" + (last.changes === 1 ? "" : "e") + "." });
        } catch (e) { /* überspringen */ }
        return out.length >= 2;
      });
    }
    var dom = id.indexOf("12.2") === 0 ? DB_TERMS : GLOSS_TERMS.filter(function (x) { return DB_TERMS.indexOf(x) < 0; });
    shuffle(sh.begriffe || [], r).slice(0, 5 - out.length).forEach(function (term) {
      var others = shuffle(dom.filter(function (x) { return x !== term; }), r).slice(0, 3);
      var opts = shuffle([term].concat(others), r);
      out.push({ type: "mc", q: "Welche Erklärung passt zum Fachbegriff **" + term + "**?", opts: opts.map(function (o) { return C.glossar[o]; }), a: [opts.indexOf(term)], expl: "**" + term + ":** " + C.glossar[term] });
    });
    return out;
  }
  function prepare(id) {
    var sh = D[id]; if (!sh || sh._prep) return sh;
    sh._prep = true;
    var lk = LK[id];
    if (sh.auto) {
      if (!sh.ichkann && sh.ziel && sheetMeta(id).art !== "–") sh.ichkann = ichKann(sh.ziel);
      var SP = (window.SPRACHE || {})[id];
      if (SP) { // Sprachfassungen einmischen: [einfach, fachlich], Standard = Original
        var three = function (orig, k) { var x = SP[k]; return x && typeof orig === "string" ? { e: x[0], s: orig, f: x[1] } : orig; };
        if (SP.Z && typeof sh.ziel === "string" && sh.ichkann) {
          var ie = ichKann(SP.Z[0]), iF = ichKann(SP.Z[1]);
          if (ie.length === sh.ichkann.length && iF.length === sh.ichkann.length) sh.ichkann = sh.ichkann.map(function (x, i) { return { e: ie[i], s: x, f: iF[i] }; });
        }
        sh.situation = three(sh.situation, "S"); sh.ziel = three(sh.ziel, "Z");
        (sh.info || []).forEach(function (sec, i) { (sec.blocks || []).forEach(function (b, j) { if (b.t === "box") b.x = three(b.x, "M" + i + "." + j); }); });
        (sh.aufgaben || []).forEach(function (t) { t.x = three(t.x, t.id); });
      }
      if (!sh.begriffe) sh.begriffe = termsFor(id, sheetText(sh)).slice(0, 10);
      if (!sh.ablauf && lk && lk.ablauf && lk.ablauf.length) sh.ablauf = ablaufKeys(lk.ablauf);
      if (!sh.quiz) sh.quiz = blitz(id, sh);
      if (lk && (!lk.qa || !lk.qa.length)) lk.qa = autoQa(id, sh);
      if (sh.reflexion && !sh.reflexion.a) sh.reflexion.a = "";
      (sh.aufgaben || []).forEach(function (t) {
        if (!t.afb) t.afb = { basis: "I", standard: "II", experte: "III" }[t.tier] || "II";
        (t.items || []).forEach(function (it) { if (it.type === "code" && /^\s*(\*\*)?Ausgabe\b/i.test(it.q || "")) { it.type = "open"; it.ph = "Ausgabe Zeile für Zeile"; it.mono = true; } });
      });
      var A = sh.aufgaben || [], aMin = (sh.ablauf || []).filter(function (x) { return x.k === "A"; }).reduce(function (s0, x) { return s0 + x.m; }, 0) || 40;
      var core = A.filter(function (t) { return t.tier !== "experte"; }), weight = function (t) { return 1 + (t.items || []).filter(function (it) { return it.type !== "show"; }).length; };
      var tw = core.reduce(function (s0, t) { return s0 + weight(t); }, 0) || 1;
      A.forEach(function (t) { if (!t.min) t.min = Math.max(3, Math.round(aMin * weight(t) / tw / (t.tier === "experte" ? 1.5 : 1))); });
      ["basis", "standard", "experte"].forEach(function (tier) { var list = A.filter(function (t) { return t.tier === tier; }); if (list.length >= 3) list[list.length - 1].core = false; });
    }
    if (!sh.auto && (window.SPRACHE || {})[id]) { // handgemachte Blätter: zusätzliche Fassungen für Aufgaben und Kästen
      var SPh = window.SPRACHE[id], threeH = function (orig, k) { var x = SPh[k]; return x && typeof orig === "string" ? { e: x[0], s: orig, f: x[1] } : orig; };
      (sh.info || []).forEach(function (sec, i) { (sec.blocks || []).forEach(function (b, j) { if (b.t === "box") b.x = threeH(b.x, "M" + i + "." + j); }); });
      (sh.aufgaben || []).forEach(function (t) { t.x = threeH(t.x, t.id); });
    }
    var F = (window.FIGS || {})[id];
    if (F && !sh._figs) {
      sh._figs = true; sh.fig = sh.fig || {};
      F.forEach(function (f) {
        sh.fig[f.key] = f.svg;
        var sec = (sh.info || [])[Math.min(f.after || 0, (sh.info || []).length - 1)];
        if (!sec) return;
        var blk = { t: "fig", key: f.key, cap: f.cap };
        if (f.pos === "start") sec.blocks.unshift(blk); else sec.blocks.push(blk);
      });
    }
    return sh;
  }

  /* ==========================================================
     Sprachstufen: Operatoren, Satzanfänge, Wortspeicher
     ========================================================== */
  var OPS = [
    { re: /\b(Nennen|Notieren|Geben)\b[^.?!]*?\bSie\b|\bSie\b[^.?!]*\b(an|auf)\b\./, op: "nennen", afb: "I", def: "Ohne Erklärung aufzählen oder angeben.", leicht: "Schreiben Sie nur die Antwort auf. Eine Erklärung ist nicht nötig.", satz: ["Das ist …", "Es sind: …"] },
    { re: /\bBeschreiben Sie\b/, op: "beschreiben", afb: "I–II", def: "Einen Sachverhalt geordnet und mit Fachbegriffen in eigenen Worten wiedergeben.", leicht: "Sagen Sie Schritt für Schritt, was passiert.", satz: ["Zuerst …", "Danach …", "Am Ende …"] },
    { re: /\bErklären Sie\b/, op: "erklären", afb: "II", def: "Einen Sachverhalt nachvollziehbar machen: Ursachen und Zusammenhänge darstellen.", leicht: "Sagen Sie, warum etwas so ist.", satz: ["Das liegt daran, dass …", "…, weil …", "Deshalb …"] },
    { re: /\bErläutern Sie\b/, op: "erläutern", afb: "II", def: "Wie erklären, zusätzlich mit Beispielen veranschaulichen.", leicht: "Erklären Sie und geben Sie ein Beispiel.", satz: ["…, weil …", "Zum Beispiel …"] },
    { re: /\bBegründen Sie\b/, op: "begründen", afb: "II–III", def: "Eine Aussage oder Entscheidung mit Argumenten stützen.", leicht: "Sagen Sie, warum Ihre Antwort richtig ist.", satz: ["…, denn …", "Der Grund ist, dass …"] },
    { re: /\bVergleichen Sie\b/, op: "vergleichen", afb: "II", def: "Gemeinsamkeiten und Unterschiede nach Kriterien herausarbeiten.", leicht: "Was ist gleich? Was ist anders?", satz: ["Gemeinsam ist …", "Im Unterschied zu … ", "Während …, …"] },
    { re: /\b(Beurteilen|Bewerten) Sie\b/, op: "beurteilen", afb: "III", def: "Zu einem Sachverhalt ein begründetes Urteil abgeben.", leicht: "Sagen Sie Ihre Meinung und den Grund dafür.", satz: ["Ich halte … für …, weil …", "Ein Vorteil ist …, ein Nachteil …"] },
    { re: /\b(Prüfen|Überprüfen|Kontrollieren|Testen) Sie\b/, op: "prüfen", afb: "II–III", def: "Eine Aussage oder ein Ergebnis an Kriterien messen und das Ergebnis begründen.", leicht: "Schauen Sie genau nach: Stimmt es oder nicht? Warum?", satz: ["Die Aussage stimmt (nicht), weil …", "Ich habe getestet: …"] },
    { re: /\b(Finden|Markieren|Berichtigen|Korrigieren) Sie\b|\bFehler\b/, op: "Fehler finden", afb: "II", def: "Fehler lokalisieren, die Fehlerart benennen und richtigstellen.", leicht: "Suchen Sie die falsche Stelle und schreiben Sie sie richtig.", satz: ["In Zeile … fehlt …", "Richtig ist: …"] },
    { re: /\b(Schreiben|Programmieren|Implementieren|Entwickeln|Ergänzen|Vervollständigen|Erweitern|Ändern) Sie\b/, op: "implementieren", afb: "II–III", def: "Eine Lösung selbstständig als Code (Java oder SQL) umsetzen und testen.", leicht: "Schreiben Sie den Code Schritt für Schritt. Testen Sie nach jedem Schritt.", satz: [] },
    { re: /\b(Formulieren) Sie\b|\bAbfrage\b/, op: "formulieren (SQL)", afb: "II", def: "Eine SQL-Anweisung schreiben, die genau die verlangte Information liefert.", leicht: "Welche Spalten? Welche Tabelle? Welche Bedingung? Dann SELECT … FROM … WHERE …", satz: [] },
    { re: /\b(Zeichnen|Modellieren|Skizzieren) Sie\b|\bstellen Sie\b[^.]*\bdar\b|\bStellen Sie\b[^.]*\bdar\b/, op: "darstellen / modellieren", afb: "II", def: "Einen Sachverhalt in einer festgelegten Form, zum Beispiel als UML- oder ER-Diagramm, wiedergeben.", leicht: "Zeichnen Sie. Benutzen Sie die Formen aus dem Merke-Kasten.", satz: [] },
    { re: /\b(Berechnen|Ermitteln|Bestimmen) Sie\b/, op: "berechnen / ermitteln", afb: "I–II", def: "Ein Ergebnis von einem Ansatz aus gewinnen und den Weg nachvollziehbar darstellen.", leicht: "Schreiben Sie den Rechenweg auf, nicht nur das Ergebnis.", satz: ["Ich rechne: …", "Das Ergebnis ist …"] },
    { re: /\b(Ordnen) Sie\b[^.]*\bzu\b/, op: "zuordnen", afb: "I–II", def: "Elemente nach einem Kriterium einander zuordnen.", leicht: "Was gehört zusammen? Verbinden Sie.", satz: ["… gehört zu …"] },
    { re: /\b(Überführen|Übersetzen|Leiten) Sie\b/, op: "überführen", afb: "II", def: "Eine Darstellung nach festen Regeln in eine andere umwandeln.", leicht: "Gehen Sie Regel für Regel vor.", satz: [] },
    { re: /\b(Führen) Sie\b[^.]*\baus\b|\bAusführen\b/, op: "ausführen", afb: "I", def: "Eine Anweisung am Rechner ausführen und das Ergebnis festhalten.", leicht: "Tippen Sie die Anweisung ein, starten Sie sie und schreiben Sie das Ergebnis auf.", satz: [] },
    { re: /\b(Unterscheiden|Analysieren|Untersuchen) Sie\b/, op: "analysieren", afb: "II", def: "Wichtige Bestandteile unter einer Fragestellung herausarbeiten.", leicht: "Schauen Sie sich die Teile einzeln an.", satz: ["Mir fällt auf, dass …"] },
    { re: /\b(Füllen|Tragen|Kreuzen) Sie\b|\bWertetabelle\b/, op: "ausfüllen / nachvollziehen", afb: "I–II", def: "Einen Ablauf Schritt für Schritt nachvollziehen und die Werte vollständig eintragen.", leicht: "Gehen Sie Zeile für Zeile vor. Tragen Sie nach jedem Schritt den neuen Wert ein.", satz: [] },
    { re: /\b(Erstellen|Legen|Zerlegen|Wählen|Entscheiden) Sie\b/, op: "erstellen / entscheiden", afb: "II", def: "Eine Lösung nach vorgegebenen Kriterien selbst anlegen oder eine begründete Auswahl treffen.", leicht: "Überlegen Sie zuerst: Was wird gebraucht? Dann legen Sie los.", satz: ["Ich wähle …, weil …"] }
  ];
  var OP_ALLG = { op: "bearbeiten", afb: "", def: "", leicht: "Lesen Sie die Aufgabe zweimal. Markieren Sie, was gefragt ist. Antworten Sie Schritt für Schritt.", satz: [] };
  function taskText(t) { return [pick(t.title), pick(t.x)].concat((t.items || []).map(function (it) { return pick(it.q) || ""; })).join(" "); }
  function opsOf(t) { var tx = taskText(t); return OPS.filter(function (o) { return o.re.test(tx); }).slice(0, 2); }
  function termsFor(id, text) { var x = findTerms(text); return id && id.indexOf("12.1") === 0 ? x.filter(function (k) { return DB_TERMS.indexOf(k) < 0; }) : x; }
  function langAid(t, id) {
    if (S.p.s === 2 || t.plain) return "";
    var ops = opsOf(t), terms = termsFor(id, stripCode(taskText(t))).slice(0, 6);
    if (!ops.length && S.p.s === 1) ops = [OP_ALLG];
    if (!ops.length && !terms.length) return '<div class="aid fachlich"><span class="aid-t">Fachsprache</span><div>Antworten Sie in ganzen Sätzen und verwenden Sie die Fachbegriffe aus dem Informationsteil.</div></div>';
    if (S.p.s === 1) {
      var h = '<div class="aid einfach no-print-sol"><span class="aid-t">Hilfe zur Sprache</span>';
      ops.forEach(function (o) { h += "<div>👉 " + esc(o.leicht) + (o.satz.length ? ' <span class="satz">Satzanfänge: ' + o.satz.map(function (s) { return "„" + esc(s) + "“"; }).join(" ") + "</span>" : "") + "</div>"; });
      if (terms.length) h += '<div class="wchips">Wörter: ' + terms.map(function (x) { return '<span class="term chip" tabindex="0" data-term="' + esc(x) + '">' + esc(x) + "</span>"; }).join(" ") + "</div>";
      return h + "</div>";
    }
    var f = '<div class="aid fachlich"><span class="aid-t">Fachsprache</span>';
    ops.forEach(function (o) { if (o.def) f += "<div><b>Operator „" + esc(o.op) + "“</b> (AFB " + o.afb + "): " + esc(o.def) + "</div>"; });
    if (terms.length) f += "<div>Verwenden Sie die Fachbegriffe " + terms.map(function (x) { return '<span class="term" tabindex="0" data-term="' + esc(x) + '"><b>' + esc(x) + "</b></span>"; }).join(", ") + ".</div>";
    return f + "</div>";
  }

  /* ==========================================================
     SQL im Browser
     ========================================================== */
  function isSql(code) { return /^\s*(--[^\n]*\n\s*)*(SELECT|INSERT|UPDATE|DELETE|CREATE|DROP|PRAGMA|ALTER)\b/i.test(code || ""); }
  function hlSql(code) {
    var re = /(--[^\n]*)|('(?:[^']|'')*')|\b(SELECT|FROM|WHERE|AND|OR|NOT|IN|IS|NULL|LIKE|BETWEEN|AS|ON|JOIN|INNER|LEFT|OUTER|GROUP|BY|HAVING|ORDER|ASC|DESC|LIMIT|OFFSET|DISTINCT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|IF|EXISTS|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|DEFAULT|CHECK|PRAGMA|ALTER|ADD|COLUMN|CASE|WHEN|THEN|ELSE|END)\b|\b(COUNT|SUM|AVG|MIN|MAX|ROUND|UPPER|LOWER|LENGTH|INTEGER|VARCHAR|CHAR|DECIMAL|DATE|TEXT|REAL)\b|\b(\d+(?:\.\d+)?)\b/gi;
    var out = "", last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      var c = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "t" : "n";
      out += '<span class="tok-' + c + '">' + esc(m[0]) + "</span>";
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  function baseScript(id) { return id === "12.2-M07" ? "" : (window.SQL_START || ""); }
  function freshDb(script) { return script ? MS.DB.fromScript(script) : new MS.DB(); }
  function cellHtml(v) { return v === null ? '<span class="null">NULL</span>' : esc(MS.fmt(v)); }
  function resultHtml(r) {
    if (r.type === "select") {
      var n = r.rows.length, show = r.rows.slice(0, 60);
      return '<div class="sqlres"><div class="tbl"><table><thead><tr>' + r.columns.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        (n ? show.map(function (row) { return "<tr>" + row.map(function (v) { return '<td class="mono">' + cellHtml(v) + "</td>"; }).join("") + "</tr>"; }).join("") : '<tr><td colspan="' + r.columns.length + '" class="null">(keine Zeilen)</td></tr>') +
        "</tbody></table></div><div class=\"sqlmeta\">" + n + " Zeile" + (n === 1 ? "" : "n") + (n > 60 ? " (die ersten 60 werden gezeigt)" : "") + "</div></div>";
    }
    return '<div class="sqlok">✓ ' + esc(r.message) + "</div>";
  }
  function errorHtml(e) {
    return '<div class="sqlerr"><b>Fehler:</b> <span class="mono">' + esc(e.message) + "</span>" + (e.statement ? '<div class="mono stmt">' + esc(e.statement.slice(0, 160)) + "</div>" : "") + (e.hint ? '<div class="hint-de">💡 ' + esc(e.hint) + "</div>" : "") + "</div>";
  }
  function runSqlHtml(db, sql) {
    if (!sql.trim()) return '<div class="sqlok">Noch keine Anweisung eingegeben.</div>';
    try { var res = db.exec(sql); if (!res.length) return '<div class="sqlok">Keine Anweisung gefunden.</div>'; return res.map(resultHtml).join(""); }
    catch (e) { if (!(e instanceof MS.SQLError)) e = { message: String(e.message || e), hint: "" }; return (e.results || []).map(resultHtml).join("") + errorHtml(e); }
  }
  function sqlPre(t, it) { // Lösungen der vorherigen SQL-Teilaufgaben derselben Aufgabe
    var pre = [];
    for (var i = 0; i < (t.items || []).length; i++) { var x = t.items[i]; if (x === it || x.id === it.id) break; if (x.type === "sql" && x.solution && !/^\s*SELECT/i.test(x.solution)) pre.push(x.solution); }
    return pre.join("\n");
  }
  function dbFor(id, t, it) {
    var db = freshDb(baseScript(id)), pre = t && it ? sqlPre(t, it) : "";
    if (pre) { try { db.exec(pre); } catch (e) { db = freshDb(baseScript(id)); } }
    return db;
  }
  function same2(a, b) {
    if (a === null || b === null) return a === b;
    var na = typeof a === "number" || a instanceof MS.Real, nb = typeof b === "number" || b instanceof MS.Real;
    if (na && nb) return Math.abs(MS.nv(a) - MS.nv(b)) < 1e-9;
    return MS.fmt(a) === MS.fmt(b);
  }
  function rowKey(r) { return JSON.stringify(r.map(function (v) { return v === null ? null : (typeof v === "number" || v instanceof MS.Real) ? Math.round(MS.nv(v) * 1e6) / 1e6 : String(v); })); }
  function tableState(db) {
    var st = {};
    db.order.forEach(function (k) { var t = db.tables[k]; st[t.name.toLowerCase()] = { cols: t.cols.map(function (c) { return c.name.toLowerCase(); }), pk: t.pk.slice(), rows: t.rows.map(rowKey).sort() }; });
    return st;
  }
  function sqlCompare(id, t, it, user) {
    if (!MS) return { ok: false, msg: "SQL-Modul fehlt" };
    var exp, got, dbE = dbFor(id, t, it), dbU = dbFor(id, t, it);
    try { exp = dbE.exec(it.solution); } catch (e) { return { ok: true, msg: "Diese Teilaufgabe wird nicht automatisch geprüft. Vergleichen Sie mit der Lösung.", soft: true }; }
    if (!user.trim()) return { ok: false, msg: "noch leer" };
    try { got = dbU.exec(user); } catch (e) { return { ok: false, msg: "SQL-Fehler: " + e.message + (e.hint ? " – " + e.hint : ""), html: errorHtml(e) }; }
    var le = exp[exp.length - 1], lg = got[got.length - 1], html = got.map(resultHtml).join("");
    if (!lg) return { ok: false, msg: "Keine Anweisung gefunden.", html: html };
    if (le.type === "select") {
      if (lg.type !== "select") return { ok: false, msg: "Gefragt ist eine Abfrage mit SELECT.", html: html };
      if (lg.columns.length !== le.columns.length) return { ok: false, msg: "Erwartet werden " + le.columns.length + " Spalte" + (le.columns.length === 1 ? "" : "n") + ", Ihr Ergebnis hat " + lg.columns.length + ".", html: html };
      if (lg.rows.length !== le.rows.length) return { ok: false, msg: "Erwartet werden " + le.rows.length + " Zeile" + (le.rows.length === 1 ? "" : "n") + ", Ihr Ergebnis hat " + lg.rows.length + ".", html: html };
      var ordered = /ORDER\s+BY/i.test(it.solution);
      var a = le.rows.map(rowKey), b = lg.rows.map(rowKey);
      if (ordered && JSON.stringify(a) !== JSON.stringify(b)) {
        if (JSON.stringify(a.slice().sort()) === JSON.stringify(b.slice().sort())) return { ok: false, msg: "Die Zeilen stimmen, aber die Reihenfolge noch nicht. Prüfen Sie ORDER BY.", html: html };
        return { ok: false, msg: "Die Anzahl stimmt, aber nicht alle Werte. Vergleichen Sie Spalten und Bedingung.", html: html };
      }
      if (!ordered && JSON.stringify(a.slice().sort()) !== JSON.stringify(b.slice().sort())) {
        var colsOk = le.columns.every(function (c, i) { return String(c).toLowerCase() === String(lg.columns[i]).toLowerCase(); });
        return { ok: false, msg: "Die Anzahl stimmt, aber nicht alle Werte." + (colsOk ? " Prüfen Sie die Bedingung." : " Prüfen Sie die Spalten und ihre Reihenfolge."), html: html };
      }
      return { ok: true, msg: "Ergebnis stimmt (" + le.rows.length + " Zeile" + (le.rows.length === 1 ? "" : "n") + ")", html: html };
    }
    var sE = tableState(dbE), sU = tableState(dbU), diff = [];
    Object.keys(sE).concat(Object.keys(sU)).filter(function (k, i, arr) { return arr.indexOf(k) === i; }).forEach(function (k) {
      var x = sE[k], y = sU[k];
      if (!x || !y) { diff.push(x ? "Die Tabelle „" + k + "“ fehlt." : "Die Tabelle „" + k + "“ ist nicht verlangt."); return; }
      if (JSON.stringify(x.cols) !== JSON.stringify(y.cols)) { diff.push("Die Spalten der Tabelle „" + k + "“ weichen ab."); return; }
      if (JSON.stringify(x.pk) !== JSON.stringify(y.pk)) { diff.push("Der Primärschlüssel der Tabelle „" + k + "“ weicht ab."); return; }
      if (JSON.stringify(x.rows) !== JSON.stringify(y.rows)) diff.push("Die Daten der Tabelle „" + k + "“ sehen anders aus als erwartet.");
    });
    if (lg.type === "select" && le.type !== "select") diff.unshift("Gefragt ist eine Änderung, keine Abfrage.");
    if (diff.length) return { ok: false, msg: diff[0], html: html };
    return { ok: true, msg: "Die Datenbank sieht jetzt genau so aus wie erwartet", html: html };
  }

  /* ---------- SQL-Labor ---------- */
  var LABKEY = "bytebach-sql-labor", LAB = null;
  function labHist() { try { return JSON.parse(localStorage.getItem(LABKEY)) || []; } catch (e) { return []; } }
  function labDb() {
    if (!LAB) { LAB = MS.DB.fromScript(window.SQL_START || ""); labHist().forEach(function (s) { try { LAB.exec(s); } catch (e) { /* */ } }); }
    return LAB;
  }
  var LAB_BSP = [
    ["Alle Kunden", "SELECT * FROM kunde;"],
    ["Projektion und Selektion", "SELECT firma, ort\nFROM kunde\nWHERE ort = 'Köln';"],
    ["Sortieren", "SELECT bezeichnung, preis\nFROM artikel\nORDER BY preis DESC;"],
    ["Muster mit LIKE", "SELECT firma FROM kunde WHERE firma LIKE 'B%';"],
    ["Kennzahlen", "SELECT COUNT(*) AS anzahl, MIN(preis), MAX(preis), ROUND(AVG(preis), 2) AS schnitt\nFROM artikel;"],
    ["Gruppieren", "SELECT kategorie, COUNT(*) AS anzahl\nFROM artikel\nGROUP BY kategorie\nHAVING COUNT(*) >= 3;"],
    ["INNER JOIN", "SELECT rechnung.rechnungsnr, kunde.firma, rechnung.status\nFROM rechnung\nINNER JOIN kunde ON rechnung.kundennr = kunde.kundennr\nWHERE rechnung.status = 'offen';"],
    ["Umsatz je Rechnung", "SELECT rechnungsposition.rechnungsnr, SUM(rechnungsposition.menge * artikel.preis) AS summe\nFROM rechnungsposition\nINNER JOIN artikel ON rechnungsposition.artikelnr = artikel.artikelnr\nGROUP BY rechnungsposition.rechnungsnr\nORDER BY summe DESC;"],
    ["LEFT JOIN: Kunden ohne Rechnung", "SELECT kunde.firma\nFROM kunde\nLEFT JOIN rechnung ON kunde.kundennr = rechnung.kundennr\nWHERE rechnung.rechnungsnr IS NULL;"],
    ["Neuer Kunde", "INSERT INTO kunde (kundennr, firma, plz, ort)\nVALUES (108, 'Reisebüro Fernweh', '48143', 'Münster');"],
    ["Preise anheben", "UPDATE artikel\nSET preis = preis * 1.05\nWHERE kategorie = 'Hardware';"],
    ["Fremdschlüssel prüfen lassen", "PRAGMA foreign_keys = ON;\nINSERT INTO rechnung VALUES (1011, '2027-04-01', 'offen', 999);"]
  ];
  function schemaHtml(db) {
    return db.order.map(function (k) {
      var t = db.tables[k], fkCols = {};
      t.fks.forEach(function (f) { f.cols.forEach(function (c) { fkCols[c] = f.table; }); });
      return '<div class="schema-t"><button class="schema-n" data-act="labtable" data-t="' + esc(t.name) + '">' + esc(t.name) + ' <small>' + t.rows.length + " Zeilen</small></button><ul>" +
        t.cols.map(function (c, i) { return "<li" + (t.pk.indexOf(i) >= 0 ? ' class="pk"' : "") + ">" + (t.pk.indexOf(i) >= 0 ? "🔑 " : fkCols[i] ? "↗ " : "") + esc(c.name) + ' <span class="ty">' + esc(c.type) + "</span>" + (fkCols[i] ? ' <span class="ty">→ ' + esc(fkCols[i]) + "</span>" : "") + "</li>"; }).join("") + "</ul></div>";
    }).join("");
  }
  function renderSqlLab() {
    document.title = "SQL-Labor – " + NAME;
    if (!MS) { app.innerHTML = topbar([["Karte", "#karte"], ["SQL-Labor", "#sql"]]) + "<main><p>Das SQL-Modul ist nicht geladen.</p></main>"; return; }
    var db = labDb(), last = (S.lab && S.lab.code) || "SELECT * FROM kunde;";
    var h = topbar([["Karte", "#karte"], ["SQL-Labor", "#sql"]]) + "<main>";
    h += '<div class="page-head"><h1>SQL-Labor: die Datenbank wheresoft</h1>' + pid("SQL") + "</div>";
    h += '<p class="lead">Eine echte SQL-Datenbank direkt im Browser. Sie verhält sich wie SQLite und enthält genau die Daten vom Datenblatt. Probieren Sie alles aus: Mit „Zurücksetzen“ ist der Startzustand sofort wieder da.</p>';
    h += '<div class="lab"><div class="lab-main"><div class="code sqlbox"><div class="ttl">SQL-Anweisung <span class="tier-note">Strg + Enter führt aus</span></div><textarea class="ans code-in sql-in" id="labin" spellcheck="false" rows="7">' + esc(last) + "</textarea></div>";
    h += '<div class="actions"><button class="btn primary" data-act="labrun">▶ Ausführen</button><button class="btn" data-act="labreset">↺ Datenbank zurücksetzen</button>';
    h += '<select class="ans" id="labbsp" style="width:auto;max-width:100%"><option value="">Beispiel laden …</option>' + LAB_BSP.map(function (b, i) { return '<option value="' + i + '">' + esc(b[0]) + "</option>"; }).join("") + "</select></div>";
    h += '<div id="labout" class="sqlout"></div>';
    h += '<p class="tier-note">Fremdschlüsselprüfung: ' + (db.fk ? "eingeschaltet" : "ausgeschaltet (Standard bei SQLite, einschalten mit <code>PRAGMA foreign_keys = ON;</code>)") + ". Änderungen bleiben auf diesem Gerät gespeichert, bis Sie zurücksetzen.</p></div>";
    h += '<aside class="lab-side"><h3 style="margin-top:0">Tabellen</h3>' + schemaHtml(db) + "</aside></div>";
    h += '<section class="block"><div class="block-head"><h2>Relationenmodell</h2><span class="spacer"></span>' + pid("SQL-MODELL") + "</div>" + figHtml("SQL", "schema", window.FIGS_COMMON && FIGS_COMMON.schema, "Relationenmodell der Datenbank wheresoft: Primärschlüssel unterstrichen, Pfeile zeigen vom Fremdschlüssel zum Primärschlüssel.") + "</section>";
    app.innerHTML = h + "</main>";
    var ta = document.getElementById("labin");
    ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ACT.labrun(); } });
    ta.addEventListener("input", function () { S.lab = { code: ta.value }; save(); });
    document.getElementById("labbsp").addEventListener("change", function (e) { var b = LAB_BSP[+e.target.value]; if (!b) return; ta.value = b[1]; S.lab = { code: b[1] }; save(); ACT.labrun(); e.target.value = ""; });
  }
  ACT.labrun = function () {
    var ta = document.getElementById("labin"), out = document.getElementById("labout"), db = labDb(), sql = ta.value;
    var res = [], err = null;
    try { res = db.exec(sql); } catch (e) { err = e; res = e.results || []; }
    var keep = labHist();
    res.forEach(function (r) { if (r.type !== "select" && r.text) keep.push(r.text); });
    try { localStorage.setItem(LABKEY, JSON.stringify(keep)); } catch (e) { /* */ }
    out.innerHTML = res.map(resultHtml).join("") + (err ? errorHtml(err.message ? err : { message: String(err) }) : "") || '<div class="sqlok">Keine Anweisung gefunden.</div>';
    document.querySelector(".lab-side").innerHTML = '<h3 style="margin-top:0">Tabellen</h3>' + schemaHtml(db);
  };
  ACT.labreset = function () { try { localStorage.removeItem(LABKEY); } catch (e) { /* */ } LAB = null; renderSqlLab(); toast("Datenbank auf den Startzustand gesetzt"); };
  ACT.labtable = function (el) { var ta = document.getElementById("labin"); ta.value = "SELECT * FROM " + el.dataset.t + ";"; S.lab = { code: ta.value }; save(); ACT.labrun(); };
  ACT.runsql = function (el) {
    var box = el.closest(".code"), code = box.querySelector("pre").innerText, id = currentSheet(), out = box.nextElementSibling;
    if (!out || !out.classList.contains("sqlout")) { out = document.createElement("div"); out.className = "sqlout"; box.after(out); }
    out.innerHTML = runSqlHtml(freshDb(baseScript(id || "")), code) + '<div class="tier-note">Ausgeführt auf einer frischen Datenbank' + (id === "12.2-M07" ? " (leer)" : " mit den Startdaten") + '. <a href="#sql">Im SQL-Labor weiterprobieren</a></div>';
  };
  ACT.sqlrun = function (el) {
    var id = currentSheet(), k = el.dataset.k, tid = k.split(".")[0], t = findTask(id, tid);
    var it = (t.items || []).filter(function (x) { return x.id === k.split(".")[1]; })[0], item = el.closest(".item");
    var src = item.querySelector("textarea").value;
    item.querySelector(".sqlout").innerHTML = runSqlHtml(dbFor(id, t, it), src);
  };

  /* ==========================================================
     Abbildungen speichern (Lightbox)
     ========================================================== */
  function figHtml(id, key, svg, cap) {
    if (!svg) return "";
    return '<figure class="fig" id="' + id + "-F-" + key + '"><button class="figbtn" data-act="zoom" data-name="' + esc(id + "-" + key) + '" data-cap="' + esc(cap || "") + '">' + svg + "</button>" + (cap ? "<figcaption>" + fmt(cap) + " " + pid(id + "-F-" + key) + "</figcaption>" : "") + "</figure>";
  }
  function download(blob, name) { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  function saveFigure(node, name, as) {
    if (node.tagName.toLowerCase() === "img") {
      fetch(node.src).then(function (r) { return r.blob(); }).then(function (b) { download(b, name + "." + (node.src.split(".").pop() || "png")); }).catch(function () { window.open(node.src, "_blank"); });
      return;
    }
    var clone = node.cloneNode(true), vb = node.viewBox && node.viewBox.baseVal, w = vb && vb.width || node.clientWidth || 800, hh = vb && vb.height || node.clientHeight || 500;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg"); clone.setAttribute("width", w); clone.setAttribute("height", hh); clone.removeAttribute("style"); clone.removeAttribute("class");
    var bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bg.setAttribute("x", vb ? vb.x : 0); bg.setAttribute("y", vb ? vb.y : 0); bg.setAttribute("width", w); bg.setAttribute("height", hh); bg.setAttribute("fill", "#ffffff");
    clone.insertBefore(bg, clone.firstChild);
    var xml = '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
    if (as === "svg") { download(new Blob([xml], { type: "image/svg+xml" }), name + ".svg"); return; }
    var img = new Image(), scale = Math.max(2, Math.ceil(2400 / w));
    img.onload = function () {
      var c = document.createElement("canvas"); c.width = Math.round(w * scale); c.height = Math.round(hh * scale);
      var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(function (b) { if (b) download(b, name + ".png"); else toast("Speichern hier nicht möglich"); }, "image/png");
    };
    img.onerror = function () { toast("PNG nicht möglich, bitte SVG wählen"); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  }

  /* ==========================================================
     Jahresplan, Reihenplan als Sequenzdiagramm, Lernsituationen
     ========================================================== */
  var VHC = ["#cfe3ff", "#9cc3f5", "#6a9fe0", "#3f6fc4", "#2b3a8f"];
  function planBel() {
    var b = Object.assign({}, P ? P.belegung : {}), o = (S.plan && S.plan.bel) || {};
    Object.keys(o).forEach(function (k) { if (o[k] === null) delete b[k]; else b[k] = o[k]; });
    return b;
  }
  function weeksOf(id) { var v = planBel()[id]; return v == null ? [] : Array.isArray(v) ? v.slice() : [v]; }
  function firstWeek(id) { var w = weeksOf(id); return w.length ? Math.min.apply(null, w) : null; }
  function wk(sw) { return P && P.wochen[sw - 1]; }
  function isoMonday(y, w) { var j4 = new Date(Date.UTC(y, 0, 4)), d = (j4.getUTCDay() + 6) % 7, m = new Date(j4); m.setUTCDate(j4.getUTCDate() - d + (w - 1) * 7); return m; }
  function dmy(d, year) { return ("0" + d.getUTCDate()).slice(-2) + "." + ("0" + (d.getUTCMonth() + 1)).slice(-2) + "." + (year ? d.getUTCFullYear() : ""); }
  function weekLabel(sw, long) {
    var w = wk(sw); if (!w) return "";
    var m = isoMonday(w.j, w.kw), f = new Date(m); f.setUTCDate(m.getUTCDate() + 4);
    return "KW " + w.kw + (long ? " (" + dmy(m) + "–" + dmy(f, true) + ")" : "");
  }
  function isoWeek(d) {
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), day = (t.getUTCDay() + 6) % 7;
    t.setUTCDate(t.getUTCDate() - day + 3);
    var y = t.getUTCFullYear(), f = new Date(Date.UTC(y, 0, 4));
    return { y: y, w: 1 + Math.round(((t - f) / 864e5 - 3 + ((f.getUTCDay() + 6) % 7)) / 7) };
  }
  function autoSW() {
    var d = new Date(); if (d.getDay() === 6) d.setDate(d.getDate() + 2); else if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    var iso = isoWeek(d), key = iso.y * 100 + iso.w;
    for (var i = 0; i < P.wochen.length; i++) { var w = P.wochen[i]; if (w.j * 100 + w.kw >= key) return w.sw; }
    return P.wochen.length;
  }
  function hereSW() { if (!P) return null; return (S.plan && S.plan.here) || autoSW(); }
  function sheetsInWeek(sw) { return allSheets().filter(function (id) { return weeksOf(id).indexOf(sw) >= 0; }); }
  function hereSheets() {
    var sw = hereSW(); if (!sw) return { sw: null, ids: [] };
    for (var s = sw; s <= 40; s++) { var ids = sheetsInWeek(s); if (ids.length) return { sw: s, ids: ids, exact: s === sw }; }
    return { sw: sw, ids: [] };
  }
  function reiheById(rid) { var r = null; C.halbjahre.forEach(function (h) { h.reihen.forEach(function (x) { if (x.id === rid) r = { h: h, r: x }; }); }); return r; }
  function reiheDS(r) {
    var withW = r.blaetter.map(function (id, i) { return { id: id, w: firstWeek(id), i: i }; });
    var planned = withW.filter(function (x) { return x.w; }).sort(function (a, b) { return a.w - b.w || a.i - b.i; });
    var reserve = withW.filter(function (x) { return !x.w; });
    return { planned: planned, reserve: reserve };
  }
  function posLabel(k, n) { return k <= 0 ? "noch nicht begonnen" : k === n ? "letzte Doppelstunde: Ziel erreichen" : k / n <= 0.34 ? "am Anfang der Reihe" : k / n <= 0.67 ? "in der Mitte der Reihe" : "kurz vor dem Ziel"; }
  function stepOf(id) { // Position eines Blatts in seiner Reihe
    var ro = reiheOf(id); if (!ro) return null;
    var ds = reiheDS(ro.r), k = 0;
    ds.planned.forEach(function (x, i) { if (x.id === id) k = i + 1; });
    return { ro: ro, k: k, n: ds.planned.length, ds: ds };
  }
  function vhStrip(active, small) {
    if (!P) return "";
    var act = active || [], W = 720, y = 62, h = '<svg class="vh-strip' + (small ? " small" : "") + '" viewBox="0 0 ' + W + ' 124" role="img" aria-label="Phasen der vollständigen Handlung">';
    h += '<line x1="110" y1="' + y + '" x2="' + (W - 110) + '" y2="' + y + '" stroke="#b9c6dc" stroke-width="6" stroke-linecap="round"/>';
    P.phasen.forEach(function (p, i) {
      var x = 110 + i * ((W - 220) / 4), on = act.indexOf(p.nr) >= 0, r = on ? 27 : 21, up = i % 2 === 0;
      h += '<g opacity="' + (act.length && !on ? 0.45 : 1) + '">';
      if (on) h += '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 7) + '" fill="none" stroke="' + VHC[i] + '" stroke-width="3" stroke-dasharray="4 4"/>';
      h += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + VHC[i] + '" stroke="#1f2a37" stroke-width="' + (on ? 2.5 : 1.5) + '"/>';
      h += '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-family="system-ui, sans-serif" font-size="' + (on ? 19 : 16) + '" font-weight="700" fill="' + (i >= 3 ? "#ffffff" : "#1f2a37") + '">0' + p.nr + "</text>";
      h += '<text x="' + x + '" y="' + (up ? 20 : 116) + '" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="' + (on ? 700 : 500) + '" fill="#1f2a37">' + esc(p.name) + "</text>";
      h += "</g>";
    });
    return h + "</svg>";
  }
  function vhChips(arr) { return (arr || []).map(function (n) { var p = P.phasen[n - 1]; return '<span class="vh-chip" style="background:' + VHC[n - 1] + ";color:" + (n >= 4 ? "#fff" : "#1f2a37") + '">0' + n + " " + esc(p.kurz) + "</span>"; }).join(""); }
  function planButton(id) {
    if (!P) return "";
    var st = id ? stepOf(id) : null, here = hereSheets();
    var sub = st && st.k ? "DS " + st.k + "/" + st.n : here.sw ? "SW " + here.sw + "/40" : "";
    return '<button class="planbtn" data-act="plan" title="Reihenplan als Sequenzdiagramm öffnen">🧭 <span>Reihenplan</span>' + (sub ? "<small>" + sub + "</small>" : "") + "</button>";
  }
  function reiheBanner(id) {
    if (!P) return "";
    var st = stepOf(id); if (!st) return "";
    var ls = P.lernsituationen[st.ro.r.id], sc = P.schritte[id] || {}; if (!ls) return "";
    var h = '<div class="ls-banner" data-act="plan" role="button" tabindex="0" title="Reihenplan öffnen">';
    h += '<div class="ls-top"><span class="ls-kicker">' + (st.ro.r.nr ? "Reihe " + st.ro.r.nr : "Begleiter") + " · Haupt-Lernsituation</span><b>" + esc(ls.titel) + '</b><span class="ls-goal">🏁 ' + esc(ls.produkt) + "</span></div>";
    h += '<div class="ls-dots">' + st.ds.planned.map(function (x, i) { return '<i class="' + (x.id === id ? "on" : i + 1 < st.k ? "past" : "") + '" title="' + esc(x.id + " " + sheetMeta(x.id).titel) + '"></i>'; }).join("") + '<i class="fin">🏁</i></div>';
    h += '<div class="ls-now">' + (st.k ? "Heute Schritt <b>" + st.k + " von " + st.n + "</b> (" + posLabel(st.k, st.n) + ")" : "Vertiefung / Reserve") + (sc.a ? ": „" + esc(sc.a) + "“" : "") + (sc.b ? ' <span class="ls-arrow">→</span> ' + esc(sc.b) : "") + "</div>";
    if (sc.vh) h += '<div class="ls-vh">Vollständige Handlung: ' + vhChips(sc.vh) + "</div>";
    return h + "</div>";
  }
  function kompHtml(ids) {
    if (!P || !ids || !ids.length) return '<span class="tier-note">Berichtigung und Fehleranalyse zu den Klausurkompetenzen</span>';
    return '<ul class="komp">' + ids.map(function (k) { var c = P.kompetenzen[k]; return c ? '<li><span class="kid">' + k + "</span> " + esc(c.text) + ' <span class="tier-note">(' + esc(c.hj) + ": " + esc(c.bereich) + ")</span></li>" : ""; }).join("") + "</ul>";
  }

  var planState = { r: null, focus: null, open: null, view: "reihe" };
  function openPlan(focusId) {
    if (!P) return;
    var here = hereSheets(), ro = (focusId && reiheOf(focusId)) || (here.ids[0] && reiheOf(here.ids[0])) || { r: C.halbjahre[0].reihen[0] };
    planState.focus = focusId || null; planState.r = ro.r.id; planState.open = focusId || here.ids[0] || null;
    closeOverlays();
    var m = document.createElement("div"); m.className = "plan-back"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "Reihenplan");
    m.innerHTML = '<div class="plan" id="planbox"></div>';
    m.addEventListener("click", function (e) { if (e.target === m) closeOverlays(); });
    document.body.appendChild(m); document.body.classList.add("noscroll");
    drawPlan();
  }
  function drawPlan() {
    var box = document.getElementById("planbox"); if (!box) return;
    var rr = reiheById(planState.r), r = rr.r, ls = P.lernsituationen[r.id] || {}, ds = reiheDS(r), here = hereSheets(), hsw = hereSW();
    var h = '<div class="plan-head"><div><span class="ls-kicker">🧭 Reihenplan · Schuljahr ' + esc(P.schuljahr) + '</span><h2>' + esc(rr.h.id) + " · " + (r.nr ? "Reihe " + r.nr + ": " : "") + esc(r.titel) + "</h2></div>" + pid("PLAN-" + r.id) + '<button class="btn small" data-act="closemodal">✕ Schließen</button></div>';
    h += '<div class="plan-tabs" role="tablist">' + C.halbjahre.map(function (hj) {
      return '<span class="pt-h">' + hj.id + "</span>" + hj.reihen.map(function (x) { return '<button role="tab" data-act="planreihe" data-r="' + x.id + '" aria-selected="' + (x.id === r.id) + '" class="pt ' + x.farbe + '">' + (x.nr ? "R" + x.nr : "Begleiter") + "</button>"; }).join("");
    }).join("") + '<button class="pt jahr" data-act="planjahr" aria-selected="' + (planState.view === "jahr") + '">📅 alle 40 Wochen</button></div>';
    // Wo sind wir?
    var hs = here.ids.length ? here.ids.map(function (i) { return '<a href="#' + i + '" data-act="planopen" data-id="' + i + '">' + esc(i.split("-")[1] + " " + sheetMeta(i).titel) + "</a>"; }).join(" und ") : "keine Doppelstunde geplant";
    h += '<div class="plan-here"><div><b>📍 Hier sind wir:</b> Schulwoche ' + hsw + " von 40 · " + esc(weekLabel(hsw, true)) + (S.plan && S.plan.here ? ' <span class="tier-note">(von Hand gesetzt)</span>' : "") + "<br>" + (here.exact ? "Diese Woche: " : "Nächste geplante Doppelstunde (SW " + here.sw + "): ") + hs + "</div>" + yearStrip(r) + "</div>";
    if (planState.view === "jahr") { box.innerHTML = h + yearTable() + planFooter(); return; }
    // Haupt-Lernsituation
    h += '<div class="plan-ls ' + r.farbe + '"><div class="ls-kicker">Haupt-Lernsituation</div><h3>' + esc(ls.titel || r.titel) + "</h3><p>" + esc(ls.text || "") + '</p><div class="ls-ziel"><span>🏁 Ziel der Reihe (Handlungsprodukt): <b>' + esc(ls.produkt || "") + "</b></span><p>" + esc(ls.ziel || "") + "</p></div></div>";
    // Position
    var k = 0; ds.planned.forEach(function (x, i) { if (firstWeek(x.id) <= hsw) k = i + 1; });
    var n = ds.planned.length;
    h += '<div class="plan-pos"><div class="pp-bar">' + ds.planned.map(function (x, i) { return '<i class="' + (i + 1 < k ? "past" : i + 1 === k ? "now" : "") + '"></i>'; }).join("") + '</div><div class="pp-txt">' + (n ? "Doppelstunde " + Math.max(0, k) + " von " + n + ": <b>" + posLabel(k, n) + "</b>" : "Keine Doppelstunde eingeplant") + "</div></div>";
    // Phasen der vollständigen Handlung
    var openId = planState.open && r.blaetter.indexOf(planState.open) >= 0 ? planState.open : (ds.planned[Math.max(0, k - 1)] || {}).id;
    var vh = openId && P.schritte[openId] ? P.schritte[openId].vh : [];
    h += '<div class="plan-vh"><div class="ls-kicker">Phasen der vollständigen Handlung' + (openId ? " – markiert für " + esc(openId.split("-")[1]) : "") + "</div>" + vhStrip(vh) + "</div>";
    // Sequenzdiagramm
    h += '<div class="seq" style="--c:var(--' + r.farbe + ')"><div class="seq-head"><div class="seq-time">Woche</div><div class="seq-lane">' +
      '<div class="part" style="left:16.6%"><b>:wheresoft</b><small>' + esc(ls.auftraggeber || "Auftraggeber") + "</small></div>" +
      '<div class="part kurs" style="left:50%"><b>:WG12</b><small>Ihr Kurs</small></div>' +
      '<div class="part prod" style="left:83.4%"><b>:' + esc((ls.produkt || "Produkt").split(" ")[0]) + "</b><small>" + esc(ls.produkt || "") + "</small></div></div></div>";
    h += '<div class="seq-body">';
    ds.planned.forEach(function (x, i) { h += seqRow(x.id, i + 1, n, hsw); });
    h += '<div class="seq-row goal"><div class="seq-time">🏁</div><div class="seq-lane"><div class="msg back" style="left:16.6%;right:16.6%"><span class="lbl"><b>Handlungsprodukt übergeben:</b> ' + esc(ls.produkt || "") + "</span></div></div></div>";
    if (ds.reserve.length) {
      h += '<div class="seq-sep">Vertiefung und Reserve (nicht eingeplant)</div>';
      ds.reserve.forEach(function (x) { h += seqRow(x.id, 0, n, hsw); });
    }
    h += "</div></div>";
    box.innerHTML = h + planFooter();
    var cur = box.querySelector(".seq-row.open") || box.querySelector(".seq-row.now");
    if (cur) setTimeout(function () { cur.scrollIntoView({ block: "center" }); }, 40);
  }
  function seqRow(id, k, n, hsw) {
    var meta = sheetMeta(id), sc = P.schritte[id] || {}, w = weeksOf(id), fw = w.length ? Math.min.apply(null, w) : null;
    var cls = !fw ? "reserve" : w.indexOf(hsw) >= 0 ? "now" : fw < hsw ? "past" : "next";
    if (planState.focus === id) cls += " focus";
    if (planState.open === id) cls += " open";
    var st = SB(id).st;
    var h = '<div class="seq-row ' + cls + '" data-id="' + id + '"><div class="seq-time">' + (fw ? "<b>SW " + w.join(", ") + "</b><small>" + esc(w.map(function (x) { return weekLabel(x); }).join(", ")) + "</small>" : "<small>Reserve</small>") +
      (cls.indexOf("now") >= 0 ? '<span class="here-tag">📍 jetzt</span>' : cls.indexOf("past") >= 0 ? '<span class="done-tag">✓</span>' : "") + "</div>";
    h += '<div class="seq-lane" data-act="planrow" data-id="' + id + '" role="button" tabindex="0" aria-expanded="' + (planState.open === id) + '">';
    h += '<div class="msg" style="left:16.6%;right:50%"><span class="lbl">' + (sc.a ? "„" + esc(sc.a) + "“" : esc(meta.titel)) + "</span></div>";
    h += '<div class="act-bar" style="left:50%"></div>';
    h += '<div class="msg m2" style="left:50%;right:16.6%"><span class="lbl"><code>' + esc(id.split("-")[1]) + " " + esc(meta.fn || "") + "()</code>" + (sc.b ? "<small>" + esc(sc.b) + "</small>" : "") + "</span></div>";
    h += '<div class="vh-dots">' + (sc.vh || []).map(function (p) { return '<i style="background:' + VHC[p - 1] + '" title="' + esc(P.phasen[p - 1].name) + '"></i>'; }).join("") + "</div>";
    h += "</div></div>";
    if (planState.open === id) {
      var sh = D[id];
      h += '<div class="seq-detail"><div class="sd-grid"><div>';
      h += "<h4>" + esc(id) + " · " + esc(meta.titel) + "</h4>";
      h += '<div class="chips"><span class="chip">' + ({ K: "Kern", V: "Vertiefung", S: "Selbstlernblatt" }[meta.art] || "Begleitblatt") + "</span>" + (k ? '<span class="chip">Schritt ' + k + " von " + n + "</span>" : "") + '<span class="chip">Lernstand: ' + STATUS[st] + "</span></div>";
      if (sh && sh.situation) h += '<p><b>Teil-Lernsituation:</b> ' + fmt(sh.situation) + "</p>";
      if (sh && sh.ziel) h += '<p><b>Ziel:</b> ' + fmt(sh.ziel) + "</p>";
      if (sc.b) h += "<p><b>Beitrag zum Handlungsprodukt:</b> " + esc(sc.b) + "</p>";
      h += "<p><b>Vollständige Handlung:</b> " + vhChips(sc.vh) + "</p>";
      if (fw && P.wochenNotiz) w.forEach(function (x) { if (P.wochenNotiz[x]) h += '<p class="tier-note">SW ' + x + ": " + esc(P.wochenNotiz[x]) + "</p>"; });
      h += "</div><div><b>Kompetenzen laut Bildungsplan</b>" + kompHtml(sc.k) + "</div></div>";
      h += '<div class="actions"><a class="btn primary" href="#' + id + '" data-act="planopen" data-id="' + id + '">Blatt öffnen</a>';
      if (teacher()) {
        if (fw) {
          h += '<button class="btn small" data-act="pmove" data-id="' + id + '" data-d="-1">◀ 1 Woche früher</button><button class="btn small" data-act="pmove" data-id="' + id + '" data-d="1">1 Woche später ▶</button>';
          h += '<button class="btn small" data-act="pshift" data-id="' + id + '" title="Dieses und alle späteren Blätter eine Woche nach hinten">⏩ ab hier alles +1 Woche</button>';
          h += '<button class="btn small" data-act="phere" data-sw="' + fw + '">📍 Hier sind wir</button><button class="btn small" data-act="punplan" data-id="' + id + '">aus dem Plan nehmen</button>';
        } else h += '<button class="btn small" data-act="pplan" data-id="' + id + '">einplanen …</button>';
      }
      h += "</div></div>";
    }
    return h;
  }
  function yearStrip(r) {
    var hsw = hereSW(), mine = {};
    if (r) r.blaetter.forEach(function (id) { weeksOf(id).forEach(function (x) { mine[x] = 1; }); });
    var h = '<div class="year" aria-label="Schuljahr in 40 Wochen">';
    P.wochen.forEach(function (w) {
      var ids = sheetsInWeek(w.sw), t = "SW " + w.sw + " · " + weekLabel(w.sw, true) + (ids.length ? " · " + ids.join(", ") : "") + (w.hinweis ? " · " + w.hinweis : "");
      h += '<i class="' + (w.sw < hsw ? "past" : w.sw === hsw ? "now" : "") + (mine[w.sw] ? " mine" : "") + (w.sw === 22 ? " hj" : "") + '" title="' + esc(t) + '"></i>';
      (P.ferien || []).forEach(function (f) { if (f.nach === w.sw) h += '<b class="fer" title="' + esc(f.text) + '"></b>'; });
    });
    return h + '</div><div class="year-leg"><span>SW 1</span><span>12.1 | 12.2</span><span>SW 40</span></div>';
  }
  function yearTable() {
    var hsw = hereSW(), h = '<div class="tbl year-table"><table><thead><tr><th>SW</th><th>Woche</th><th>Blatt</th><th>Hinweis</th></tr></thead><tbody>';
    P.wochen.forEach(function (w) {
      var ids = sheetsInWeek(w.sw);
      h += '<tr class="' + (w.sw === hsw ? "now" : w.sw < hsw ? "past" : "") + '"><td><b>' + w.sw + "</b>" + (w.sw === hsw ? " 📍" : "") + '</td><td class="mono">' + esc(weekLabel(w.sw, true)) + "</td><td>" +
        ids.map(function (i) { return '<a href="#' + i + '" data-act="planopen" data-id="' + i + '">' + esc(i) + "</a> " + esc(sheetMeta(i).titel); }).join("<br>") + "</td><td>" + esc([w.hinweis, P.wochenNotiz && P.wochenNotiz[w.sw]].filter(Boolean).join(" · ")) +
        (teacher() ? ' <button class="btn small" data-act="phere" data-sw="' + w.sw + '" title="Hier sind wir">📍</button>' : "") + "</td></tr>";
      (P.ferien || []).forEach(function (f) { if (f.nach === w.sw) h += '<tr class="fer"><td colspan="4">🏖️ ' + esc(f.text) + "</td></tr>"; });
    });
    return h + "</tbody></table></div>";
  }
  function planFooter() {
    var h = '<div class="plan-foot">';
    h += '<p class="tier-note" style="margin:0">Der Plan folgt dem Vorschlag „Stand November 2026“ aus den Lösungen. ' + (teacher() ? "Verschieben Sie Blätter in den Zeilen (Lehrkraft-Modus). Änderungen bleiben auf diesem Gerät; sichern Sie sie als Datei." : "Im Lehrkraft-Modus lässt sich der Plan anpassen.") + "</p>";
    if (teacher()) h += '<div class="actions"><button class="btn small" data-act="pauto">📍 automatisch nach Datum</button><button class="btn small" data-act="pexport">⬇ Plan sichern</button><label class="btn small">⬆ Plan laden<input type="file" id="pimport" accept=".json" hidden></label><button class="btn small" data-act="preset">Vorschlag wiederherstellen</button></div>';
    return h + "</div>";
  }
  function setBel(id, weeks) { S.plan = S.plan || {}; S.plan.bel = S.plan.bel || {}; S.plan.bel[id] = weeks && weeks.length ? (weeks.length === 1 ? weeks[0] : weeks) : null; save(); }
  ACT.plan = function () { openPlan(currentSheet()); };
  ACT.planreihe = function (el) { planState.r = el.dataset.r; planState.view = "reihe"; planState.open = null; drawPlan(); };
  ACT.planjahr = function () { planState.view = planState.view === "jahr" ? "reihe" : "jahr"; drawPlan(); };
  ACT.planrow = function (el) { planState.open = planState.open === el.dataset.id ? null : el.dataset.id; drawPlan(); };
  ACT.planopen = function (el, e) { e.preventDefault(); closeOverlays(); location.hash = "#" + el.dataset.id; };
  ACT.pmove = function (el) { var id = el.dataset.id, d = +el.dataset.d; setBel(id, weeksOf(id).map(function (x) { return Math.max(1, Math.min(40, x + d)); })); drawPlan(); };
  ACT.pshift = function (el) {
    var from = firstWeek(el.dataset.id), b = planBel();
    Object.keys(b).forEach(function (id) { var w = weeksOf(id); if (w.some(function (x) { return x >= from; })) setBel(id, w.map(function (x) { return x >= from ? Math.min(40, x + 1) : x; })); });
    toast("Ab SW " + from + " alles eine Woche nach hinten"); drawPlan();
  };
  ACT.phere = function (el) { S.plan = S.plan || {}; S.plan.here = +el.dataset.sw; save(); toast("Hier sind wir: SW " + el.dataset.sw); drawPlan(); };
  ACT.pauto = function () { if (S.plan) delete S.plan.here; save(); toast("Position wieder nach Datum"); drawPlan(); };
  ACT.punplan = function (el) { setBel(el.dataset.id, []); drawPlan(); };
  ACT.pplan = function (el) { var v = parseInt(prompt("In welche Schulwoche (1–40)?", String(hereSW() || 1)), 10); if (v >= 1 && v <= 40) { setBel(el.dataset.id, [v]); drawPlan(); } };
  ACT.preset = function () { if (confirm("Alle Änderungen am Plan verwerfen und den Vorschlag wiederherstellen?")) { delete S.plan; save(); drawPlan(); } };
  ACT.pexport = function () { download(new Blob([JSON.stringify({ app: NAME, schuljahr: P.schuljahr, belegung: planBel(), hier: S.plan && S.plan.here || null }, null, 1)], { type: "application/json" }), "reihenplan-" + P.schuljahr.replace("/", "-") + ".json"); };
  document.addEventListener("change", function (e) {
    if (e.target.id !== "pimport") return;
    var f = e.target.files[0]; if (!f) return; var rd = new FileReader();
    rd.onload = function () { try { var j = JSON.parse(rd.result); S.plan = { bel: j.belegung || {}, here: j.hier || undefined }; save(); toast("Plan geladen"); drawPlan(); } catch (x) { toast("Datei nicht lesbar"); } };
    rd.readAsText(f);
  });

  /* ==========================================================
     Bildaufträge, Glossar, Einstellungen
     ========================================================== */
  function allPrompts() {
    var out = [];
    allSheets().filter(function (id) { return D[id]; }).forEach(function (id) {
      var sh = D[id];
      function scan(blocks, where) { (blocks || []).forEach(function (b) { if (b.t === "img") out.push({ sheet: id, where: where, b: b }); if (b.blocks) scan(b.blocks, where); }); }
      if (sh.bild) out.push({ sheet: id, where: "Situation", b: Object.assign({ t: "img" }, sh.bild) });
      (sh.info || []).forEach(function (s, i) { scan(s.blocks, "Information " + (i + 1)); });
      (sh.aufgaben || []).forEach(function (t) { scan(t.blocks, "Aufgabe " + t.nr); });
    });
    return out;
  }
  function findPrompt(bid) { return allPrompts().filter(function (p) { return p.b.id === bid; })[0]; }
  function promptText(p) { return p.b.prompt + "\n\nFormat: " + (p.b.format || "16:9, mindestens 1600 × 900 Pixel") + ". Dateiname: " + p.b.id + ".png"; }
  function renderImages() {
    document.title = "Bildaufträge";
    var list = allPrompts();
    var h = topbar([["Karte", "#karte"], ["Bildaufträge", "#bilder"]]) + "<main><div class=\"page-head\"><h1>Bildaufträge</h1>" + pid("BILDER") + "</div>";
    h += '<p class="lead">Jeder Prompt hat eine feste Bild-ID. Lassen Sie das Bild von einer Bild-KI erzeugen und speichern Sie es unter genau diesem Namen im Ordner <code>img/</code>, zum Beispiel <code>img/IMG-12.1-M08-01.png</code>. Die Plattform setzt es dann automatisch an die richtige Stelle. Erlaubt sind .png, .jpg und .webp.</p>';
    h += '<div class="actions"><a class="btn primary" href="downloads/Bildauftraege.docx" download>⬇ Liste als Word-Datei</a><button class="btn" data-act="copyallprompts">Alle Prompts kopieren</button></div>';
    h += '<div class="box tipp"><span class="bt">So kommen die Bilder in die Plattform</span><ol><li>Liste herunterladen und die Prompts in einem Bildwerkzeug Ihrer Wahl verwenden.</li><li>Jedes Bild unter seiner ID speichern, zum Beispiel <code>IMG-12.2-M09-01.png</code>.</li><li>Die Bilder mit ihren IDs zurückgeben (an Claude oder direkt in den Ordner <code>img/</code> hochladen). Die Plattform setzt sie automatisch an die richtige Stelle.</li></ol></div>';
    h += '<p class="tier-note">' + list.length + " Bildaufträge, davon " + list.filter(function (p) { return window.IMAGES && window.IMAGES[p.b.id]; }).length + " schon mit Bild.</p>";
    list.forEach(function (p) {
      h += '<section class="block"><div class="block-head"><h2 class="mono" style="font-size:18px">' + esc(p.b.id) + '</h2><span class="tier-note">' + esc(p.sheet) + " · " + esc(p.where) + '</span><span class="spacer"></span><a class="btn small" href="#' + p.sheet + '">zum Blatt</a></div>';
      h += '<div class="code"><pre style="white-space:pre-wrap">' + esc(promptText(p)) + '</pre><button class="copy" data-act="copyprompt" data-id="' + esc(p.b.id) + '">kopieren</button></div>';
      h += '<p class="tier-note">Alternativtext: ' + esc(p.b.alt || "") + '</p><figure class="fig imgslot" data-img="' + esc(p.b.id) + '" data-alt="' + esc(p.b.alt || "") + '" data-cap="vorhanden"></figure></section>';
    });
    app.innerHTML = h + "</main>"; afterRender(null);
  }
  ACT.copyallprompts = function () { copy(allPrompts().map(function (p) { return "### " + p.b.id + "\n" + promptText(p); }).join("\n\n"), "Alle Prompts kopiert"); };

  function renderDownloads() {
    document.title = "Arbeitsblätter";
    var L = window.DOWNLOADS || {};
    var h = topbar([["Karte", "#karte"], ["Arbeitsblätter", "#downloads"]]) + '<main><div class="page-head"><h1>Arbeitsblätter zum Herunterladen</h1>' + pid("DOWNLOADS") + "</div>";
    h += '<p class="lead">Jedes Blatt als Word-Datei, genau wie in der gedruckten Mappe. Die interaktive Fassung auf dieser Seite weicht an manchen Stellen ab, zum Beispiel durch zusätzliche Tipps und den Kurztest.</p>';
    C.halbjahre.forEach(function (hj) {
      h += '<section class="block"><div class="block-head"><h2>' + esc(hj.titel) + "</h2></div>";
      if (L[hj.id + "-Uebersicht"]) h += '<p><a href="' + dl(hj.id + "-Uebersicht") + '" download>⬇ Übersicht: So sind die Blätter aufgebaut, Materialliste</a></p>';
      hj.reihen.forEach(function (r) {
        h += '<h3 class="sub">' + (r.nr ? "Reihe " + r.nr + ": " : "") + esc(r.titel) + '</h3><div class="tbl"><table><tbody>';
        r.blaetter.forEach(function (id) {
          h += "<tr><td class=\"mono\" style=\"width:7em\">" + esc(id) + '</td><td><a href="#' + id + '">' + esc(sheetMeta(id).titel) + "</a></td><td style=\"width:9em\">" + (dl(id) ? '<a href="' + dl(id) + '" download>⬇ Word</a>' : "–") + "</td></tr>";
        });
        h += "</tbody></table></div>";
      });
      h += "</section>";
    });
    app.innerHTML = h + "</main>";
  }
  function renderGlossary() {
    document.title = "Glossar";
    var h = topbar([["Karte", "#karte"], ["Glossar", "#glossar"]]) + '<main><div class="page-head"><h1>Glossar</h1>' + pid("GLOSSAR") + "</div><section class=\"block\"><dl class=\"wortspeicher\" style=\"font-size:17px\">";
    Object.keys(C.glossar).sort(function (a, b) { return a.localeCompare(b, "de"); }).forEach(function (k) { h += "<dt>" + esc(k) + "</dt><dd>" + esc(C.glossar[k]) + "</dd>"; });
    app.innerHTML = h + "</dl></section></main>";
  }

  function renderSettings() {
    document.title = "Einstellungen";
    var h = topbar([["Karte", "#karte"], ["Einstellungen", "#einstellungen"]]) + '<main><div class="page-head"><h1>Einstellungen</h1>' + pid("EINSTELLUNGEN") + "</div>";
    if (CFG.lehrkraft) {
      h += '<section class="block"><div class="block-head"><h2>Lehrkraft-Modus</h2></div><p>Zeigt Planung, Ablauf, QA-Check, Lösungen, Anforderungsbereiche und Bildaufträge.' + (CFG.mode === "github" ? " <b>Hinweis:</b> In der GitHub-Version kann jede Person mit dem Link diesen Modus einschalten. Für Klassenarbeiten nutzen Sie bitte die Moodle-Fassung oder drucken die Überprüfung vorher aus." : "") + "</p>";
      h += '<label style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="setT"' + (S.p.t ? " checked" : "") + "> Lehrkraft-Modus einschalten</label></section>";
    }
    h += '<section class="block"><div class="block-head"><h2>Adresse für QR-Codes</h2></div><p>QR-Codes auf Ausdrucken führen zu dieser Adresse. ' + (CFG.mode === "github" ? "Auf GitHub wird sie automatisch erkannt." : "") + '</p><input class="ans" id="setBase" placeholder="https://ihr-name.github.io/wi-plattform/" value="' + esc(S.p.base || "") + '"><p class="tier-note">Aktuell verwendet: ' + esc(baseUrl() || "keine") + "</p></section>";
    h += '<section class="block"><div class="block-head"><h2>Lernstand</h2></div><p>Ihr Lernstand wird ' + (window.SCORM && SCORM.active() ? "in Moodle" : "nur in diesem Browser auf diesem Gerät") + " gespeichert. Sie können ihn sichern und auf einem anderen Gerät wieder laden.</p>";
    h += '<div class="actions"><button class="btn" data-act="exportstate">⬇ Lernstand sichern</button><label class="btn">⬆ Lernstand laden<input type="file" id="importstate" accept=".json" hidden></label><button class="btn" data-act="resetstate">Zurücksetzen</button></div></section>';
    h += '<section class="block"><div class="block-head"><h2>Notenschlüssel</h2></div><p>Wie im Abitur: Prozent der Gesamtpunktzahl.</p><div class="tbl"><table class="notentabelle"><tr><th>Notenpunkte</th>' + C.notenschluessel.map(function (g) { return "<td>" + g[0] + "</td>"; }).join("") +
      "</tr><tr><th>Note</th>" + C.notenschluessel.map(function (g) { return "<td>" + g[2] + "</td>"; }).join("") + "</tr><tr><th>ab %</th>" + C.notenschluessel.map(function (g) { return "<td>" + g[1] + "</td>"; }).join("") + "</tr></table></div></section>";
    h += '<p class="tier-note">' + esc(NAME) + " · Version " + esc(CFG.version || "Prototyp") + " · " + esc(CFG.mode === "scorm" ? "Moodle" : "GitHub") + "</p></main>";
    app.innerHTML = h;
    var t = document.getElementById("setT"); if (t) t.addEventListener("change", function () { S.p.t = t.checked; save(); toast(t.checked ? "Lehrkraft-Modus an" : "Lehrkraft-Modus aus"); renderSettings(); });
    document.getElementById("setBase").addEventListener("change", function (e) { S.p.base = e.target.value.trim(); save(); renderSettings(); });
    document.getElementById("importstate").addEventListener("change", function (e) {
      var f = e.target.files[0]; if (!f) return; var r = new FileReader();
      r.onload = function () { try { var s = JSON.parse(r.result); if (s && s.b) { S = s; save(); toast("Lernstand geladen"); renderSettings(); } } catch (x) { toast("Datei nicht lesbar"); } };
      r.readAsText(f);
    });
  }
  ACT.exportstate = function () { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" })); a.download = "lernstand-wirtschaftsinformatik.json"; a.click(); };
  ACT.resetstate = function () { if (confirm("Lernstand wirklich löschen? Das kann nicht rückgängig gemacht werden.")) { var t = S.p.t; S = { p: { n: 2, s: 2, u: 2, t: t, base: S.p.base }, b: {} }; save(); toast("Zurückgesetzt"); } };

  window.addEventListener("afterprint", function () { document.querySelectorAll(".print-head").forEach(function (x) { x.style.display = "none"; }); });

  route();
})();
