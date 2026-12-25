# BR4 – Offene Typen, Zahleneingaben und Simulation (22.12.2026)

Gemessen mit `mess_zahlen.js` (257 Zahlfelder), `mess_neutypen.js` (113 Fragen), `mess_bewertung.js` (beide Testsätze) und 300 gezogenen Prüfungen.

| Typ | Heutige Regel (`neu/src/kern/`) | Probe richtig, teilweise, falsch | Urteil |
|---|---|---|---|
| rechenassistent | je Schritt, 1 Cent Toleranz, `bewertung.ts`, `teilpunkte.ts` | „1.000 W“ bei 22 von 154 Schritten abgelehnt; nach einem Fehler war jeder Folgeschritt falsch | war zu streng, behoben |
| kalkulation | je Zelle, `gradeKalkulation` | alle üblichen Schreibweisen gelten, falsche nicht | fair, aber ohne Folgefehler (siehe unten) |
| rechenweg | je Zwischenwert und Ergebnis, `neutypen/rechenweg.ts` | ein Fehler im ersten Schritt, sonst richtig weiter: 65 %, zu erwarten 65 %; nur das Ergebnis: im Mittel 39 % | fair (Regel 4, 10) |
| felder | je Feld, `neutypen/felder.ts` | übliche Schreibweisen gelten | fair |
| netzplan | je Vorgang, `neutypen/netzplan.ts` | ein Feld falsch: 90 bis 98 %, leer 0 | fair |
| gantt | je Balken, `neutypen/gantt.ts` | erster Balken falsch, Rest richtig weiter: 75 bis 89 %, leer 0 | fair |
| lueckentext | je Lücke, ein Tippfehler erlaubt | alle hinterlegten Schreibweisen gelten, auch groß geschrieben | fair |
| trace | je Zelle | Musterlösung gilt überall | fair, aber ohne Folgefehler (siehe unten) |
| konsole | je Befehl, Reihenfolge der Schalter egal | alle hinterlegten Befehle gelten; zusätzliche Schalter nicht | fair, streng bei Zusatzschaltern |
| code | je Zeile, `neutypen/code.ts` | nicht in der Simulation, Unsicheres bestätigt der Lerner | hier nur gelesen, nicht neu gemessen |
| freitext, erklaeren | Kernpunkte, Vorschlag und Bestätigung, `freitext.ts` | zu streng 4 % (Satz 1) und 36 % (Satz 2), falsche Aussagen anerkannt 24 % und 40 %, wie in BW1 | noch nicht fair, Aufgabe von BR5, BR6 und P |

## Behoben (je mit rotem Test, `bewertung.br4.test.ts`)
1. **Zahl mit Tausenderpunkt und Einheit** im Rechenassistenten: „1.000 W“ galt als 1. Die Liste der bekannten Fehler (14 Schritte) ist jetzt leer.
2. **Folgefehler im Rechenassistenten** (Simulation): Wer nach einem Fehler richtig weiterrechnet, verliert nur den falschen Schritt. Null oder falsches Vorzeichen zählt nicht (Regel 5).
3. **Falsche Einheit:** „5 GB“ im MB-Schritt galt als richtig, jetzt falsch, wie in Lückentext und Rechenweg.
4. **Gleichheitszeichen davor:** „= 1.250“ gilt jetzt auch in Kalkulation, Rechenweg und Feldertabelle.

## Simulation
- Alles richtig ergibt immer 100 Punkte und Note 1, nichts ergibt 0 Punkte und Note 6 (300 Prüfungen, je 40 Fragen).
- Rundung: je Aufgabe eine Dezimale, Abweichung zur genauen Rechnung höchstens 0,2 Punkte; bei 2 von 300 zufälligen Ergebnissen ergab das eine andere Note.
- 18 % der Fragen brauchen Selbstbewertung oder Bestätigung.
- 49,5 Punkte sind in der App „nicht bestanden“. Der IHK-Schlüssel nennt nur ganze Punkte (https://www.ihk-muenchen.de/ihk/documents/Berufliche-Bildung/Pr%C3%BCfermanagement/05.1-Notenschl%C3%BCssel_15.09.20.pdf,
  nur als Suchauszug gelesen); wie gerundet wird, war nicht zu finden. Nicht geändert, steht in `offen.md`.

## Nicht gelöst
Kalkulation und Schreibtischtest (trace) kennen keine Folgefehler, weil ihre Zellen keine Formeln tragen. Dafür müsste jede der 47 Fragen Formeln bekommen. Steht in `offen.md`.

## Gegenprüfung (Sonnet)
1,4 Millionen Eingaben über alle 42 Rechenassistenten, alte gegen neue Fassung, 16 Folgefehler von Hand gerechnet. Zwei Einwände trafen zu und sind behoben:
- Einheiten außerhalb der Lückentext-Liste gingen durch („12.800 GB“ statt Mbit, „2.400 Wh“ statt kWh).
- Eine winzige oder überall gleiche Zahl brachte Folgefehler-Punkte. Mittel über alle Fragen vorher bis 7,7 %, jetzt höchstens 0,2 %.
- Zweiter Durchgang: „Mb“, „Mb/s“ und „Mbit“ im Mbit/s-Schritt sowie „1“ und „1,0“ im Wechsel, auch behoben (Test ergänzt, danach nicht noch einmal gegengeprüft).

Bleibt so: Die zwei Rechenassistenten mit Textlösung (M02-535, M04-538) nehmen „= Zahl“ nicht an.
