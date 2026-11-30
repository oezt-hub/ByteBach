/* SCORM-1.2-Anbindung für Moodle.
   Läuft die Seite in Moodle, meldet sie Bearbeitungsstand und Punkte an die Bewertungsübersicht.
   Außerhalb von Moodle (GitHub-Version) tut dieses Modul nichts. */
(function (global) {
  "use strict";
  var api = null, active = false, finished = false;

  function findAPI(win) {
    var tries = 0;
    while (win && tries < 12) {
      if (win.API) return win.API;
      if (win.parent && win.parent !== win) win = win.parent; else break;
      tries++;
    }
    return null;
  }

  var SCORM = {
    init: function () {
      try { api = findAPI(window) || (window.opener ? findAPI(window.opener) : null); } catch (e) { api = null; }
      if (!api) return false;
      active = String(api.LMSInitialize("")) === "true";
      if (active) {
        var st = api.LMSGetValue("cmi.core.lesson_status");
        if (st === "not attempted" || st === "") api.LMSSetValue("cmi.core.lesson_status", "incomplete");
        api.LMSCommit("");
        window.addEventListener("pagehide", SCORM.finish);
        window.addEventListener("beforeunload", SCORM.finish);
      }
      return active;
    },
    active: function () { return active; },
    get: function (key) { return active ? api.LMSGetValue(key) : ""; },
    set: function (key, val) { if (active) api.LMSSetValue(key, String(val)); },
    commit: function () { if (active) api.LMSCommit(""); },
    studentName: function () {
      // Moodle liefert "Nachname, Vorname"
      var n = SCORM.get("cmi.core.student_name") || "";
      var parts = n.split(",");
      return (parts.length > 1 ? parts[1] : parts[0]).trim();
    },
    loadState: function () {
      var raw = SCORM.get("cmi.suspend_data");
      if (!raw) return null;
      try { return JSON.parse(raw); } catch (e) { return null; }
    },
    saveState: function (obj) {
      if (!active) return;
      var s = JSON.stringify(obj);
      if (s.length > 4000) s = s.slice(0, 4000); // SCORM 1.2 erlaubt höchstens 4096 Zeichen
      try { JSON.parse(s); SCORM.set("cmi.suspend_data", s); } catch (e) { /* zu groß: nicht speichern */ }
      SCORM.commit();
    },
    report: function (raw, max, completed, passed) {
      if (!active) return;
      SCORM.set("cmi.core.score.min", 0);
      SCORM.set("cmi.core.score.max", 100);
      SCORM.set("cmi.core.score.raw", Math.round(raw / Math.max(1, max) * 100));
      if (completed) SCORM.set("cmi.core.lesson_status", passed ? "passed" : "completed");
      SCORM.commit();
    },
    comment: function (text) { if (active) { SCORM.set("cmi.comments", String(text).slice(0, 4000)); SCORM.commit(); } },
    finish: function () {
      if (!active || finished) return;
      finished = true;
      try { api.LMSCommit(""); api.LMSFinish(""); } catch (e) { /* ignorieren */ }
    }
  };
  global.SCORM = SCORM;
})(window);
