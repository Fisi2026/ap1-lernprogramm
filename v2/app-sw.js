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

var CACHE = "ap1-app-2.16.1-e6c26fa9";
var VORSATZ = "ap1-app-";
var DATEIEN = [
  "./",
  "apple-touch-icon-180.png",
  "assets/Code-DeFd2J73.js",
  "assets/Diagramm-BmWsyMdY.js",
  "assets/Einstellungen-C3oB05ou.js",
  "assets/Fallaufgaben-BRh8mXD-.js",
  "assets/Fehlerdeck-BrjqjrCP.js",
  "assets/Felder-DTw-24fl.js",
  "assets/Feldzeilen-9QG4ou0o.js",
  "assets/Gantt-DNRbNtkG.js",
  "assets/GanttEingabe-CXx4uTP7.js",
  "assets/Glossar-BJn8tGwy.js",
  "assets/Kurs-CPWIIzY1.js",
  "assets/KursAbschnitte-e48H4bWZ.js",
  "assets/Kurstext--H0UFxLS.js",
  "assets/Kurzseiten-R_jbESir.js",
  "assets/LetztePruefung-swUqnl2L.js",
  "assets/Meldungsliste-CXfO-mnp.js",
  "assets/Nacharbeit-B1rYVlnk.js",
  "assets/Netzplan-Dv8Su4wu.js",
  "assets/NetzplanEingabe-lYx64gCf.js",
  "assets/Nichtgefunden-DFbV9gbK.js",
  "assets/RechenGenerator-IcW_0WIF.js",
  "assets/Rechenweg-US0KxKne.js",
  "assets/Simulation-CWutUP9h.js",
  "assets/Spickzettel-BoqqVKk5.js",
  "assets/Struktogramm-h5Dd3pGH.js",
  "assets/Suche-cOOfuy54.js",
  "assets/Suchfeld-BJ9QuLK2.js",
  "assets/Trainingsergebnis-QlTzPvY_.js",
  "assets/accordion-D4I6w6pW.js",
  "assets/alle-psre4ngS.js",
  "assets/auswahl-D1AmzyG-.js",
  "assets/bewertung-B3-c_2xN.js",
  "assets/button-DvsTghuq.js",
  "assets/chevron-down-CzCKZh1K.js",
  "assets/createLucideIcon-PjbmiU2w.js",
  "assets/diagramm_vergleich-DNO8ju5k.js",
  "assets/dist-BwpWJ64t.js",
  "assets/dist-CSSuHd8U.js",
  "assets/dist-CbV29Kul.js",
  "assets/dist-D9hMJdHm.js",
  "assets/dist-DlV40Qfq.js",
  "assets/dist-PXSjLywc.js",
  "assets/dist-cPPSi8_O.js",
  "assets/fragetypen-Dx5wxV68.js",
  "assets/freitext-CzHh_uSj.js",
  "assets/gantt-DOdiaK9E.js",
  "assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2",
  "assets/geist-latin-wght-normal-BgDaEnEv.woff2",
  "assets/generatoren-BWe1Gp0T.js",
  "assets/glossar-__HX0H2e.js",
  "assets/index-DPPPYT0E.js",
  "assets/index-DkhF52Qt.css",
  "assets/input-C283F6LO.js",
  "assets/jsx-runtime-DxKoYZgj.js",
  "assets/karten-lXMlQbrV.js",
  "assets/kurs-Bx6ZhWHJ.js",
  "assets/kursmd-B1Uh-7Kx.js",
  "assets/kurzmodul-CiCKaR21.js",
  "assets/label-B6OZ_L2Q.js",
  "assets/laden-DDxQig2W.js",
  "assets/netzplan-Cmr3HrCn.js",
  "assets/netzplan_rechnen-BneR1xta.js",
  "assets/pooldaten-CDC3ggfm.js",
  "assets/pruefe-c1InX6M5.js",
  "assets/punkteliste-Dsqv5Ir5.js",
  "assets/rechenaufgabe-BvjBcldK.js",
  "assets/register-BLHOlIqX.js",
  "assets/rolldown-runtime-XKyaHtl9.js",
  "assets/separator-CkTYdlcv.js",
  "assets/struktogramm-DU7ko_0t.js",
  "assets/suchform-Bmmt0von.js",
  "assets/table-CLwyUSaW.js",
  "assets/terminplan-C-0B6cSF.js",
  "assets/textarea-BJwWouPt.js",
  "assets/trainingsquote-IEuSWb97.js",
  "assets/umlaute-CFlVgY9I.js",
  "assets/useRollbar-CfPP07hE.js",
  "assets/useSprung-BPQob57_.js",
  "assets/vorschlag-BN2sxs9m.js",
  "assets/zahlen-CMLeNVXG.js",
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
