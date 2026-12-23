# RG1 – Feste Regeln aus Audit und Kürzung (23.12.2026)

Acht Regeln lesen jetzt bei jedem Testlauf den Quelltext der App (`neu/src/regeln.test.ts`, ohne Kommentare), dazu ein Test für Schadtext in Meldungen (`schirme/rg1.jsdom.test.tsx`).
Der heutige Code hält alle Regeln ein.

| Regel | Woher | Eingebauter Verstoß im echten Code | Ergebnis |
|---|---|---|---|
| HTML aus Text nur über `svgInhalt` | SI1, SI3 | Meldetext als HTML ausgegeben | rot, auch der Schadtext-Test |
| Weg ins Netz nur über `netz` | CK2b | eigenes `fetch` in `Melden.tsx` | rot |
| Browser-Speicher nur an vier gesicherten Stellen | RO1 (weiße Seite) | `localStorage` in `Notiz.tsx` | rot |
| Tage im Kalender zählen, nicht in 24-Stunden-Schritten | CR1, CR2 (zweimal derselbe Fehler) | Division durch `TAG_MS` | rot |
| Tagesdatum nicht aus `toISOString` | CR2 | Datum in `lernstanddatei.ts` abgeschnitten | rot |
| Jeder Lauscher und jede Uhr hat ein Ende | Prüfliste R4 | Aufräumen in `App.tsx` und in der Simulation entfernt | rot, rot |
| Kein Wert im SQL-Text | Prüfliste W5 | Nummer in den Text eingesetzt | rot |
| Server behält nichts und würfelt nicht mit `Math.random` | Prüfliste W1, W4 | Zähler auf Modulebene | rot |

Zu jeder Regel stehen im Test Beispiele, die sie melden muss, und solche, die sie durchlassen muss. Ausnahmen stehen mit Grund daneben; wird eine nicht mehr gebraucht, wird der Test rot.
**Laufzeit:** beide Dateien zusammen 4 Sekunden, die Regeln allein 2. Neue Abhängigkeiten: keine. `check.sh` und `.github/` sind unverändert, die Regeln laufen in den Tests mit.

## Schon abgedeckt, darum keine neue Regel
Kopien (`jscpd`), tote Teile (`knip`), lange Funktionen (Ratsche), Schichten und Kreise (`architektur.py`), nicht abgewartete Versprechen, Uhrzeit beim Zeichnen und unsichere Typen (`oxlint`), Pool auf Modulebene (`modulebene.test.ts`).

## Nicht als Regel möglich
- „1 Tage“, „1 Fragen“: Die Einzahl hängt am Wert; eine Suche im Quelltext fände fast nur Fehltreffer.
- Doppelt gebuchte Karten und überschriebene Ergebnisse (CR3): Das sieht man nur im Ablauf; dafür gibt es die Tests aus CR3.
- Die SQL-Regel erkennt eingesetzte Werte in Text mit Platzhalter `${…}`. Mit `+` zusammengesetzte Texte lässt sie durch, weil der Server so feste Tabellennamen einsetzt.
