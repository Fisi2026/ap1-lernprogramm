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

var CACHE = "ap1-app-2.14.39-b6c3fde1";
var VORSATZ = "ap1-app-";
var DATEIEN = [
  "./",
  "apple-touch-icon-180.png",
  "assets/Bestaetigung-Cgw0EpQS.js",
  "assets/Code-Bkx3mAnc.js",
  "assets/Diagramm-DjyNbNAc.js",
  "assets/Einstellungen-c3xHDHD2.js",
  "assets/Fehlerdeck-DebDEX-H.js",
  "assets/Felder-ng69fB6S.js",
  "assets/Feldzeilen-rQfaFh7g.js",
  "assets/Gantt-BrXPSfGb.js",
  "assets/GanttEingabe-CI9A6tnb.js",
  "assets/Glossar-D279Sj5w.js",
  "assets/Kurs-BFCuzzx-.js",
  "assets/KursAbschnitte-oS_oNZ-T.js",
  "assets/Kurstext-CcNg9hfd.js",
  "assets/Kurzseiten-B_0_LzpV.js",
  "assets/Meldungsliste-DnkTvm1b.js",
  "assets/Netzplan-CLY__QaE.js",
  "assets/NetzplanEingabe-DN5wuWYL.js",
  "assets/RechenGenerator-DccBXWdo.js",
  "assets/Rechenweg-DG2man8Z.js",
  "assets/Simulation-DFYQ2zzY.js",
  "assets/Spickzettel-Bm7Y9Yym.js",
  "assets/Struktogramm-BRLPwuGw.js",
  "assets/Suche-DZ2jFjvp.js",
  "assets/accordion-u3l2tNq1.js",
  "assets/alle-BBbyaZql.js",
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
  "assets/gantt-DHiJpmAA.js",
  "assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2",
  "assets/geist-latin-wght-normal-BgDaEnEv.woff2",
  "assets/generatoren-DtGBy9s2.js",
  "assets/glossar-CXLbORhh.js",
  "assets/index-B_4aMGCN.js",
  "assets/index-CvR698K9.css",
  "assets/input-zJpadDK5.js",
  "assets/jsx-runtime-BxN1YdH5.js",
  "assets/kurs-Bj2trI45.js",
  "assets/kursmd-ApWDpASn.js",
  "assets/kurzmodul-COvbo0Le.js",
  "assets/label-CCA3Y9Ks.js",
  "assets/lernen-Dgqo1QbF.js",
  "assets/netzplan-CL_PIdm4.js",
  "assets/netzplan_rechnen-wR5f-OVM.js",
  "assets/pooldaten-SaIorsRM.js",
  "assets/pruefe-CDyRw_2D.js",
  "assets/rolldown-runtime-XKyaHtl9.js",
  "assets/separator-i7pBxayv.js",
  "assets/spickzettel-TE1WshUc.js",
  "assets/struktogramm-BfYq6g9K.js",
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
