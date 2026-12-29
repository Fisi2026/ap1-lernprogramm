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

var CACHE = "ap1-app-2.16.3-23a07a8b";
var VORSATZ = "ap1-app-";
var DATEIEN = [
  "./",
  "apple-touch-icon-180.png",
  "assets/Code-D-QtmLi7.js",
  "assets/Diagramm-Djl6MkcI.js",
  "assets/Einstellungen-BC3NIKZo.js",
  "assets/Fallaufgaben-DEmhfcNL.js",
  "assets/Fehlerdeck-D8hpRMNd.js",
  "assets/Felder-DpckTeeU.js",
  "assets/Feldzeilen-C91OITKS.js",
  "assets/Gantt-BDCNtxwu.js",
  "assets/GanttEingabe-6iDWr_hF.js",
  "assets/Glossar-Ddqf1daS.js",
  "assets/Kurs-BJ2-C0is.js",
  "assets/KursAbschnitte--gNxtrQp.js",
  "assets/Kurstext-BE7yM9q1.js",
  "assets/Kurzseiten-BvjT1uZI.js",
  "assets/LetztePruefung-1FTFhqrn.js",
  "assets/Meldungsliste-BAj-EyDu.js",
  "assets/Nacharbeit-nBJd8oxz.js",
  "assets/Netzplan-Dh2TXfXv.js",
  "assets/NetzplanEingabe-Daso_Wmx.js",
  "assets/Nichtgefunden-Q-Kal2pE.js",
  "assets/RechenGenerator-CustZmgU.js",
  "assets/Rechenweg-O85ZU7YP.js",
  "assets/Simulation-BzA5rHGH.js",
  "assets/Spickzettel-DgpTU5su.js",
  "assets/Struktogramm-BIimVtSO.js",
  "assets/Suche-C-P7a1Jm.js",
  "assets/Suchfeld-DMua2AF0.js",
  "assets/Trainingsergebnis-e88WrcT_.js",
  "assets/accordion-CnpxX2lA.js",
  "assets/alle-B-MecWUy.js",
  "assets/auswahl-D1AmzyG-.js",
  "assets/bewertung-goLT4QaF.js",
  "assets/button-DvsTghuq.js",
  "assets/chevron-down-CzCKZh1K.js",
  "assets/createLucideIcon-PjbmiU2w.js",
  "assets/diagramm_vergleich-Cn_NChlt.js",
  "assets/dist-BwpWJ64t.js",
  "assets/dist-CSSuHd8U.js",
  "assets/dist-CbV29Kul.js",
  "assets/dist-D9hMJdHm.js",
  "assets/dist-DlV40Qfq.js",
  "assets/dist-PXSjLywc.js",
  "assets/dist-cPPSi8_O.js",
  "assets/fragetypen-Dx5wxV68.js",
  "assets/freitext-BczAKW5Z.js",
  "assets/gantt-CLzh9bvw.js",
  "assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2",
  "assets/geist-latin-wght-normal-BgDaEnEv.woff2",
  "assets/generatoren-BWe1Gp0T.js",
  "assets/glossar-LR683xfE.js",
  "assets/index-BlcIeEa1.js",
  "assets/index-DkhF52Qt.css",
  "assets/input-C283F6LO.js",
  "assets/jsx-runtime-DxKoYZgj.js",
  "assets/karten-DKSQiyyq.js",
  "assets/kurs-DtCZu82m.js",
  "assets/kursmd-B1Uh-7Kx.js",
  "assets/kurzmodul-CiCKaR21.js",
  "assets/label-B6OZ_L2Q.js",
  "assets/laden-DICbAqAa.js",
  "assets/netzplan-CezoFHcC.js",
  "assets/netzplan_rechnen-CNMFxpfT.js",
  "assets/pooldaten-C-OGK4oB.js",
  "assets/pruefe-c1InX6M5.js",
  "assets/punkteliste-CGQgDiYI.js",
  "assets/rechenaufgabe-D_C9oSm-.js",
  "assets/register-BLHOlIqX.js",
  "assets/rolldown-runtime-XKyaHtl9.js",
  "assets/separator-CkTYdlcv.js",
  "assets/struktogramm-CZKPG_BA.js",
  "assets/suchform-Bmmt0von.js",
  "assets/table-CLwyUSaW.js",
  "assets/terminplan-C-0B6cSF.js",
  "assets/textarea-BJwWouPt.js",
  "assets/trainingsquote-IEuSWb97.js",
  "assets/umlaute-CFlVgY9I.js",
  "assets/useRollbar-CfPP07hE.js",
  "assets/useSprung-BPQob57_.js",
  "assets/vorschlag-BN2sxs9m.js",
  "assets/zahlen-BlG7bEdG.js",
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
