/* Service Worker des Neubaus (N33, E33; seit N29 unter /app-sw.js) – ERZEUGT beim Bau aus `neu/sw/vorlage.js`.
   ⛔ Nicht in v2/ von Hand aendern: `neu/sw/plugin.ts` setzt Cache-Name und Dateiliste ein.

   Regeln (PLAN_NEUBAU N33):
   * Cache-Name = APP_VERSION (mit Vorsatz `ap1-app-`; `ap1-v*` und `ap1v2-*` gehoeren den alten
     Fassungen und raeumt der Abschalt-SW, `neu/sw/abschalten.js`).
   * Huelle UND Pool-Chunk vorab – die Liste kommt aus dem Buendel, nicht von Hand.
   * `/api/*` wird NIE beantwortet und nie gecacht – Meldungen, Fehlerberichte und die
     Melde-Warteschlange gehen am Service Worker vorbei ins Netz.
   * KEIN unbedingtes skipWaiting: eine neue Fassung wartet, bis die Seite SKIP_WAITING schickt
     (der Update-Hinweis, nie waehrend einer Simulation oder Tagesserie).
   * Beim START der Seite (Nutzer-Entscheid 25.11.2026, BUILD_LOG 277): SKIP_WAITING_ALLEIN schaltet nur um,
     wenn kein anderes Fenster der App offen ist (dort koennte ein Durchgang laufen); die Antwort geht
     ueber den mitgeschickten Port zurueck, VOR dem Umschalten.
   * `activate` raeumt NUR eigene alte Caches (`ap1-app-*`). */
"use strict";

var CACHE = "ap1-app-2.14.35-262d8f43";
var VORSATZ = "ap1-app-";
var DATEIEN = [
  "./",
  "apple-touch-icon-180.png",
  "assets/Code-Bvcygfy2.js",
  "assets/Diagramm-KMSkZAPt.js",
  "assets/Einstellungen-DImCTO2T.js",
  "assets/Fehlerdeck-y96DMtEQ.js",
  "assets/Felder-CEh_5Jsa.js",
  "assets/Feldzeilen-BG4eqkdW.js",
  "assets/Gantt-Chdwe8QV.js",
  "assets/GanttEingabe-BgEiSwpJ.js",
  "assets/Glossar-D1Rwz0LJ.js",
  "assets/Kurs-C6oO1Xse.js",
  "assets/KursAbschnitte-CwgqXgfH.js",
  "assets/Meldungsliste-250QkijQ.js",
  "assets/Netzplan-KVDdkrxh.js",
  "assets/NetzplanEingabe-Ccg0bt5v.js",
  "assets/RechenGenerator-Db4xiDDP.js",
  "assets/Rechenweg-jqkDlqQD.js",
  "assets/Simulation-DHKCKVhw.js",
  "assets/Spickzettel-CjIj_pCX.js",
  "assets/Struktogramm-Da-yC0q5.js",
  "assets/accordion-B3Fo2cCv.js",
  "assets/alle-XN46Ql31.js",
  "assets/auswahl-BlANQn7j.js",
  "assets/bewertung-Dsq4UWyV.js",
  "assets/button-CIujKHed.js",
  "assets/createLucideIcon-D7lmxKmZ.js",
  "assets/da-Dy-ySOU9.js",
  "assets/diagramm_vergleich-BQUE48Ev.js",
  "assets/dist-B3mR_hc-.js",
  "assets/dist-BMbyliLJ.js",
  "assets/dist-BpD_-AMR.js",
  "assets/dist-CzfIe820.js",
  "assets/dist-DT62YfKO.js",
  "assets/dist-DZdmzxUO.js",
  "assets/dist-Z262VBw4.js",
  "assets/fragetypen-Dx5wxV68.js",
  "assets/gantt-BPecJdv7.js",
  "assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2",
  "assets/geist-latin-wght-normal-BgDaEnEv.woff2",
  "assets/generatoren-CvzhX5-f.js",
  "assets/index-C96r2Py6.css",
  "assets/index-DRMtgtQo.js",
  "assets/jsx-runtime-CL7pfTsi.js",
  "assets/lernen-BDm2Yzdj.js",
  "assets/netzplan-DRGLjHvM.js",
  "assets/netzplan_rechnen-DB9UC1Qa.js",
  "assets/pooldaten-BsEXFziV.js",
  "assets/pruefe-CDyRw_2D.js",
  "assets/rolldown-runtime-hePW80VL.js",
  "assets/search-CDAjUWgH.js",
  "assets/spickzettel-0qgE-Pbx.js",
  "assets/struktogramm-CglNect1.js",
  "icon-192.png",
  "icon-512.png",
  "index.html",
  "manifest.webmanifest"
];

self.addEventListener("message", function (e) {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
  if (e.data && e.data.type === "SKIP_WAITING_ALLEIN") {
    var port = e.ports && e.ports[0];
    e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (l) {
      var allein = l.length <= 1;
      if (port) port.postMessage({ allein: allein });
      return allein ? self.skipWaiting() : undefined;
    }));
  }
});

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(DATEIEN); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf(VORSATZ) === 0 && k !== CACHE) return caches.delete(k);
        return undefined;   // N38 Q4: fremde und aktuelle Caches bleiben (vorher fiel die Funktion heraus – gleich)
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf("/api/") === 0) return;
  /* RFC 9116: security.txt kommt aus dem Netz – auch als Navigation, sonst bekaeme der Browser die Huelle. */
  if (url.pathname.indexOf("/.well-known/") === 0) return;
  /* Die App steuert Bereiche ueber den Hash – jede Navigation im Geltungsbereich ist die Huelle. */
  if (req.mode === "navigate") {
    e.respondWith(caches.match("./", { cacheName: CACHE }).then(function (hit) {
      return hit ?? fetch(req);
    }));
    return;
  }
  e.respondWith(caches.match(req, { cacheName: CACHE }).then(function (hit) {
    return hit ?? fetch(req);
  }));
});
