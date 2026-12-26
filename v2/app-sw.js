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
   * A7 (23.12.2026): `install` holt jede Datei einzeln und versucht es bis zu viermal. Mit `addAll` verwarf EINE
     verlorene Anfrage von 80 alles (gemessen bei 5 % Verlust: 0 von 6 Besuchen offline bereit). Was schon da ist,
     bleibt liegen; Dateien unter `assets/` tragen ihre Pruefsumme im Namen und kommen aus jedem eigenen Cache.
   * `activate` raeumt NUR eigene alte Caches (`ap1-app-*`). */
"use strict";

var CACHE = "ap1-app-2.15.0-366c9c3f";
var VORSATZ = "ap1-app-";
var DATEIEN = [
  "./",
  "apple-touch-icon-180.png",
  "assets/Code-yB0qQRLY.js",
  "assets/Diagramm-B3zhtAHN.js",
  "assets/Einstellungen-bEN6pU8n.js",
  "assets/Fallaufgaben-CIBFy0ia.js",
  "assets/Fehlerdeck-BKX-7Ssk.js",
  "assets/Felder-BN5t9gI3.js",
  "assets/Feldzeilen-DB1cENuM.js",
  "assets/Gantt-lGPFYYJS.js",
  "assets/GanttEingabe-VP7hO0dX.js",
  "assets/Glossar-fV6nD-n2.js",
  "assets/Kurs-DMWchtus.js",
  "assets/KursAbschnitte-BcBwZx6A.js",
  "assets/Kurstext-DPOPGFr3.js",
  "assets/Kurzseiten-BBStaUI6.js",
  "assets/LetztePruefung-Vcua7avo.js",
  "assets/Meldungsliste-D5ILhD19.js",
  "assets/Nacharbeit-BI6nLCvC.js",
  "assets/Netzplan-Cm_97_Bi.js",
  "assets/NetzplanEingabe-DloWqjcC.js",
  "assets/Nichtgefunden-oLPswO6j.js",
  "assets/RechenGenerator-DClWJKGV.js",
  "assets/Rechenweg-DE3xGbh1.js",
  "assets/Simulation-lr_p6XJY.js",
  "assets/Spickzettel-BnOWj2sI.js",
  "assets/Struktogramm-D4-zmCC7.js",
  "assets/Suche-Bf2fsYga.js",
  "assets/Suchfeld-DAaT1hzK.js",
  "assets/Trainingsergebnis-BAgCk9NL.js",
  "assets/accordion-dEfh9Xzn.js",
  "assets/alle-Dp-uAtji.js",
  "assets/auswahl-DeBvS5_t.js",
  "assets/bewertung-g8EHmISl.js",
  "assets/button-Dq86JQpB.js",
  "assets/chevron-down-DFf-FVZm.js",
  "assets/createLucideIcon-wLZPd4j5.js",
  "assets/diagramm_vergleich-Q4lGFQ2L.js",
  "assets/dist-0RVAmEW6.js",
  "assets/dist-B-f0NzQj.js",
  "assets/dist-BATuTNDF.js",
  "assets/dist-BiMdh5Np.js",
  "assets/dist-Cy957JnQ.js",
  "assets/dist-DMagjxlY.js",
  "assets/dist-TcL4x5o7.js",
  "assets/fragetypen-Dx5wxV68.js",
  "assets/freitext-Dp2OCmEM.js",
  "assets/gantt-BFJcWeZp.js",
  "assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2",
  "assets/geist-latin-wght-normal-BgDaEnEv.woff2",
  "assets/generatoren-EJHt0BBq.js",
  "assets/glossar-BE1wRRa0.js",
  "assets/index-Bp3uhfvZ.js",
  "assets/index-Cm_HhGvd.css",
  "assets/input-RhcZL2S3.js",
  "assets/jsx-runtime-BxN1YdH5.js",
  "assets/karten-2pF1FLEc.js",
  "assets/kurs-DKruwV3m.js",
  "assets/kursmd-CFxnqh0d.js",
  "assets/kurzmodul-UQO7gfIL.js",
  "assets/label-CCA3Y9Ks.js",
  "assets/laden-3fxsetYr.js",
  "assets/netzplan-4KpsmJG4.js",
  "assets/netzplan_rechnen-Mg9IZ6D-.js",
  "assets/pooldaten-Dl9_J8Xu.js",
  "assets/pruefe-c1InX6M5.js",
  "assets/punkteliste-ClUXISJI.js",
  "assets/rechenaufgabe-D_z5wYPr.js",
  "assets/register-BLHOlIqX.js",
  "assets/rolldown-runtime-XKyaHtl9.js",
  "assets/separator-i7pBxayv.js",
  "assets/struktogramm-oJdXjgTC.js",
  "assets/suchform-Bmmt0von.js",
  "assets/table-CSO7kWuR.js",
  "assets/terminplan-C-0B6cSF.js",
  "assets/textarea-Cn_Z9IX1.js",
  "assets/umlaute-CFlVgY9I.js",
  "assets/useRollbar-DNZG3o1D.js",
  "assets/useSprung-C4bKtMjP.js",
  "assets/vorschlag-BLaCQsur.js",
  "assets/zahlen-BWrg6eTp.js",
  "assets/zahlform-BimgHp-9.js",
  "assets/zufall-DZIFgkG8.js",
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

var VERSUCHE = 4;

function hole(cache, datei, versuch) {
  return cache.add(datei).catch(function (fehler) {
    if (versuch >= VERSUCHE) throw fehler;
    return new Promise(function (weiter) { setTimeout(weiter, versuch * 1000); })
      .then(function () { return hole(cache, datei, versuch + 1); });
  });
}

/* Sucht eine Datei mit Pruefsumme im Namen in den eigenen Caches (auch dem halb gefuellten eines abgebrochenen Laufs). */
function schonDa(datei, namen) {
  if (datei.indexOf("assets/") !== 0) return Promise.resolve(undefined);
  return Promise.all(namen.map(function (k) { return caches.match(datei, { cacheName: k }); }))
    .then(function (treffer) { return treffer.find(Boolean); });
}

/* KE2 (EA2): Kommt waehrend einer Auslieferung noch die alte Startseite, nennt sie ein Programm, das diese Fassung nicht hat – die App bliebe
   dauerhaft auf „wird geladen“. Dann scheitert die Installation, die bisherige Fassung bleibt aktiv, der Browser versucht es spaeter wieder. */
function passtHuelle(cache) {
  return cache.match("./").then(function (antwort) { return antwort ? antwort.text() : ""; }).then(function (html) {
    var programm = /assets\/index-[^"']+\.js/.exec(html);
    if (!programm || DATEIEN.indexOf(programm[0]) >= 0) return undefined;
    return cache.delete("./").then(function () { throw new Error("Startseite einer anderen Fassung"); });
  });
}

self.addEventListener("install", function (e) {
  e.waitUntil(Promise.all([caches.keys(), caches.open(CACHE)]).then(function (l) {
    var namen = l[0].filter(function (k) { return k.indexOf(VORSATZ) === 0; });
    var cache = l[1];
    return Promise.all(DATEIEN.map(function (datei) {
      return schonDa(datei, namen).then(function (treffer) {
        return treffer ? cache.put(datei, treffer) : hole(cache, datei, 1);
      });
    })).then(function () { return passtHuelle(cache); });
  }));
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
