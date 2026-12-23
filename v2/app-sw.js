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

var CACHE = "ap1-app-2.14.39-22ffa6c7";
var VORSATZ = "ap1-app-";
var DATEIEN = [
  "./",
  "apple-touch-icon-180.png",
  "assets/Bestaetigung-Cgw0EpQS.js",
  "assets/Code-DJTeFBEU.js",
  "assets/Diagramm-CPuqIkJf.js",
  "assets/Einstellungen-TfyESxZK.js",
  "assets/Fehlerdeck-DBhTEHul.js",
  "assets/Felder-Dr6jsInE.js",
  "assets/Feldzeilen-D-O3_jm-.js",
  "assets/Gantt-CllNXun0.js",
  "assets/GanttEingabe-BmrKR4mJ.js",
  "assets/Glossar-CeEEoHzU.js",
  "assets/Kurs-DsEIlYv5.js",
  "assets/KursAbschnitte-C-8lj1Mq.js",
  "assets/Kurstext-V-OCorYg.js",
  "assets/Kurzseiten-B9ySq4ck.js",
  "assets/Meldungsliste-GmBnf9Cq.js",
  "assets/Netzplan-Ddy0YDtQ.js",
  "assets/NetzplanEingabe-B3vlNyOo.js",
  "assets/RechenGenerator-BuxgEQEJ.js",
  "assets/Rechenweg-wLH8D1Fc.js",
  "assets/Simulation-B7xmoyWR.js",
  "assets/Spickzettel-BzJjW4lO.js",
  "assets/Struktogramm-CcDsRnHo.js",
  "assets/Suche-BBm4aRb0.js",
  "assets/accordion-DkEgHhe1.js",
  "assets/alle-CRnlWLjN.js",
  "assets/auswahl-DgLVwpRK.js",
  "assets/bewertung-xKv_AlBE.js",
  "assets/button-Dq86JQpB.js",
  "assets/chevron-down-DFf-FVZm.js",
  "assets/createLucideIcon-wLZPd4j5.js",
  "assets/da-Dy-ySOU9.js",
  "assets/diagramm_vergleich-Bp3_liL5.js",
  "assets/dist-0RVAmEW6.js",
  "assets/dist-B-f0NzQj.js",
  "assets/dist-BiMdh5Np.js",
  "assets/dist-Cy957JnQ.js",
  "assets/dist-DMagjxlY.js",
  "assets/dist-TcL4x5o7.js",
  "assets/dist-qi0nJi8p.js",
  "assets/fragetypen-Dx5wxV68.js",
  "assets/freitext-Aeem1T4I.js",
  "assets/gantt-BtaOYWR4.js",
  "assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2",
  "assets/geist-latin-wght-normal-BgDaEnEv.woff2",
  "assets/generatoren-DtGBy9s2.js",
  "assets/glossar-BTYQv2Ii.js",
  "assets/index-CvR698K9.css",
  "assets/index-DsB2r6BR.js",
  "assets/input-zJpadDK5.js",
  "assets/jsx-runtime-BxN1YdH5.js",
  "assets/kurs-Bj2trI45.js",
  "assets/kursmd-CPRPuAFb.js",
  "assets/kurzmodul-COvbo0Le.js",
  "assets/label-CCA3Y9Ks.js",
  "assets/lernen-Dgqo1QbF.js",
  "assets/netzplan-CL_PIdm4.js",
  "assets/netzplan_rechnen-wR5f-OVM.js",
  "assets/pooldaten-ColjIY74.js",
  "assets/pruefe-CDyRw_2D.js",
  "assets/rolldown-runtime-XKyaHtl9.js",
  "assets/separator-i7pBxayv.js",
  "assets/spickzettel-TE1WshUc.js",
  "assets/struktogramm-cjSA4I3h.js",
  "assets/suchform-B2WXnKcO.js",
  "assets/textarea-B6ezzYAg.js",
  "assets/useSprung-C4bKtMjP.js",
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
