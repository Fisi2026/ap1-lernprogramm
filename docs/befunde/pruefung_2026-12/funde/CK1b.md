# CK1b – Kern klarer, zweiter Teil (23.12.2026)

Zwölf Dateien ganz gelesen, in acht davon sechs Umbauten, je ein Commit. Kein Verhalten geändert. Der Kern ist praktisch gleich lang: die acht Dateien 2.129 auf 2.115 Zeilen.

| Umbau | Vorher | Nachher |
|---|---|---|
| Statistik je Thema (`lernen.ts`) | Filter (geübt, nicht M09, Gebiet bekannt) in `statProGebiet` und `bereitschaft` doppelt, Summen doppelt | `geuebteThemen` und `alsTeil`, je eine Stelle |
| Rechner (`rechner.ts`) | jeder Leseschritt gab eine Liste mit genau einem Token zurück; Zweige für ×, ÷, − und √, die `normalisiere` vorher ersetzt | ein Token, tote Zweige weg |
| Lernplan (`lernplan.ts`) | dieselbe Reihenfolge zweimal ausgeschrieben | `nachPunkten`, `nachOffenen` |
| Simulation (`simulation.ts`, `simablauf.ts`) | Anteile und Ergebnis dreimal, Verlaufsfelder zweimal ausgeschrieben | `neuBewertet`, `imVerlauf` |
| Üben (`uebenablauf.ts`, `auswahl.ts`) | Ersatzziehung Feld für Feld in den alten Zug kopiert; Abfrage, ob eine feste Funktion existiert | Zug wird ersetzt; Abfrage weg |
| Fragenprüfung (`validierung.ts`) | „nicht leerer Text“ über zwanzigmal, SVG-Prüfung dreimal ausgeschrieben | `nichtLeer`, `textListe`, `istSvg` |

## Nachweis
- Vergleichslauf gegen d2eac0d: 190.160 Ergebnisse in 60 Gruppen gleich, nach jedem Umbau und am Ende. Kern-Tests nach jedem der sechs Umbauten grün, kein Test geändert oder gelöscht.
- Bündel 554,53 kB (nach CK1 554,96). Doppelter Code 9 statt 10 Stellen, Grenze nachgezogen.
- Blindes Urteil (Sonnet, Fassungen vertauscht, Ziel unbekannt) über fünf Ausschnitte, ohne die kleine Änderung am Lernplan: jedes Mal die neue Fassung klarer. Zwei Namen und ein falscher Kommentar danach verbessert. Seine Rückfrage zum Rechner ist geklärt: `rechne` ruft `normalisiere` immer vor dem Zerlegen auf.
- Voller `check.sh` am Ende: ALLES GRÜN. Der Lauf davor meldete `schema.deckung.test.ts` rot; einzeln 27-mal grün und im nächsten vollen Lauf auch. Dasselbe stand schon in KX1. Ursache weiter nicht gemessen; angenommen: Zeitgrenze bei Last, denn der Test braucht schon allein 8 Sekunden.

## Bewusst gelassen
- `freitext.ts`: kalibriert, der Kopf verbietet Aufräumen ausdrücklich.
- `lernstandort.ts`: Die drei Sperr-Anfragen ähneln sich, unterscheiden sich aber in Abbruch, Warten und Stehlen. Ein gemeinsamer Helfer bräuchte Schalter.
- `klausur.ts`, `suche.ts`: nichts Klareres gefunden.
- `themaGewaehlt` (`auswahl.ts`): nur noch vom Gleichheitstest benutzt; entfällt mit der Referenz (`PLAN_REFERENZ_ABLOESEN.md`).

## Offen
`neutypen/` (27 Dateien) ist nicht beurteilt, daher eigenes Folgepaket.
