# GV1 – Vergleichslauf für die Umbauten (23.12.2026)

`vergleich.mjs` rechnet den Kern mit festem Startwert durch und hält je Gruppe eine Prüfsumme fest. Kein App-Code geändert.

## So benutzen CK1 bis CK3
1. Alles committen und mit `hoch.sh` hochladen, dann `node docs/befunde/pruefung_2026-12/vergleich.mjs aufzeichnen`. `vergleich.json` mitcommitten.
2. Umbauen, dann `… vergleichen` (rund 30 Sekunden). `GLEICH` heißt: jede Prüfsumme stimmt.
3. Bei `ROT` zeigt `… gegen` die Eingaben mit Ergebnis vorher und nachher. `gegen <commit>` vergleicht mit einem beliebigen Stand.
4. Eine Abweichung ist ein Fehler im Umbau. Neu aufzeichnen nur vor dem nächsten Paket.

Die Fragen kommen immer aus dem aufgezeichneten Commit. Fremde Änderungen an Fragen stören den Vergleich nicht, fremde Änderungen am Code schon: dann neu aufzeichnen.
Kurs, Spickzettel und Lexikon stehen im Code (`tabellen/`); werden sie neu erzeugt, färben sich „kurstext“ und „suche“.

## Umfang
190.124 Ergebnisse in 60 Gruppen.

- **Bewertung:** alle Fragen samt Fallteilen, jeder Typ im Bestand: richtig, je Stelle verfälscht, geleert, anders geschrieben, knapp neben der Toleranz, 21 kaputte Eingaben; dazu Teilpunkte und Bestätigung.
- **Freitext:** Musterlösungen in mehreren Schreibweisen, Wortsalat, Verneinung, fremde Lösung.
- **Ziehung und Verbuchung:** sechs Lerner zu je 700 Zügen mit Fehler-Deck, Nachprüfung, Generator und „Kann ich schon“; Tagesserie, Runden, Klausurvorbereitung.
- **Rest:** Rechner, zehn Generatoren zu je 400, Netzplan und Gantt mit 1.500 Zufallsplänen, 25 Simulationen samt der drei Sätze, Lernstand laden und reparieren, Kennzahlen, Lernplan, Suche, Kurstext, Fragenprüfung.
- Auch gemerkt wird, wenn eine Funktion ihre Eingabe verändert.

## Nachweis
- `… --probe` (rund zehn Minuten): zwei Läufe ergeben dasselbe, und alle 24 eingebauten Fehler aus `vergleich_probe.json`, quer durch 22 Dateien, fallen auf.
- Die erste Fassung übersah vier eingebaute Fehler: ein Kreuz zu viel, Werte an der Rundungsgrenze, die Urteile je Kernpunkt; der vierte änderte wirklich nichts und wurde ausgetauscht. Die Eingaben sind ergänzt.

## Grenzen
- Nur `kern/`. Schirme und Fragetypen (`schirme/`, `fragetypen/`) sichern die Schnappschüsse und Browsertests, der Server seine eigenen Tests.
- Feste Uhr und deutsche Zeitzone; Sommerzeit wird nicht geprüft.
