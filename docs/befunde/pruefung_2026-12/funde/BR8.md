# BR8 – Testprüfungen 4 bis 6 (23.12.2026)

**Kurz:** Bestätigt der Lerner ehrlich, liegt die App jetzt höchstens 2,1 von 100 Punkten neben dem Prüfer (vor den Korrekturen 3,3, Ziel höchstens 5).
Bestätigt er nichts, fehlen bis zu 17,5 Punkte. Beim Rechenweg verloren richtige Antworten Punkte, das ist behoben.

## Ablauf
Wie BR7 (`mess_simulation.mjs`, Prüfungen 4 bis 6, je 40 Fragen). Die Prüflinge sollten diesmal schwächer antworten. Rohdaten: `testpruefungen_4-6.json`.

| Prüfung | Prüfling | Prüfer | ohne Eingriff | alle Vorschläge | ehrlich vorher | ehrlich jetzt |
|---|---|---|---|---|---|---|
| 4 | schwach | 49,7 | 45,0 | 51,6 | 48,3 | 48,9 |
| 4 | mittel | 76,1 | 72,0 | 79,1 | 76,1 | 76,1 |
| 4 | stark | 100 | 90,0 | 100 | 100 | 100 |
| 5 | schwach | 55,0 | 44,5 | 54,9 | 52,8 | 54,2 |
| 5 | mittel | 83,7 | 70,2 | 83,0 | 81,0 | 82,9 |
| 5 | stark | 100 | 82,5 | 99,1 | 96,7 | 99,4 |
| 6 | schwach | 58,5 | 57,3 | 61,9 | 58,7 | 60,6 |
| 6 | mittel | 79,1 | 75,7 | 82,4 | 79,6 | 79,6 |
| 6 | stark | 100 | 91,8 | 100 | 99,5 | 100 |

Die Note stimmt bei ehrlicher Bestätigung in allen neun Fällen mit dem Prüfer überein.
Der Prüferwert 5 mittel stieg von 83,5 auf 83,7, weil M06-544 seine Punkte jetzt teilt.
Beim schwachen Prüfling in Prüfung 6 ist der Abstand gewachsen (0,2 auf 2,1): Vorher glich ein zu strenger Rechenweg die zu milden Reihenfolge-Fragen aus.

## Behoben, mit Test (`rechenweg.br8.test.ts`, vorher rot)
| Antwort | vorher | jetzt |
|---|---|---|
| „Rabatt 15 %: 270 €, Zieleinkaufspreis 1.530 €“ | Schritt falsch, nicht änderbar | vorgeschlagen, Lerner bestätigt |
| „2040 + 1200 + 120 = 3360“ (120 nicht eigens gerechnet) | Schritt falsch, nicht änderbar | vorgeschlagen, Lerner bestätigt |
| „38 400 000 000“ | als 38 gelesen | richtig gelesen |
| „38400 Mbit = 38 400 000 000 Bit“ | Rechenfehler | vorgeschlagen, Lerner bestätigt |
| „0,4 Punkte (B gewinnt)“ | Ergebnis falsch | vorgeschlagen, Lerner bestätigt |
| Nutzwert mit 30 statt 0,30 (M02-006, M02-985, M02-997) | Schritte falsch | voll richtig |

Dazu Kernpunkte und Texte in M04-009, M06-107, M05-306 und M06-544 (siehe `aenderungen.txt`).

## Was bleibt
- **Vorschlag zu milde bei falscher Erklärung mit richtigen Wörtern:** M04-009, M06-544, M07-409, M07-608, M04-012, M05-306. Bekannt aus BR5, ohne Netz nicht lösbar.
- **Kein Folgefehler:** Kalkulation (M03-940) und Lückenauswahl (M04-002), 0 statt 0,5. Steht für die Kalkulation seit BR4 in `offen.md`.
- **Reihenfolge:** App 0,8, Prüfer 0,4 bis 0,6. Anderer Zählweg, Ermessen.
- **Zeile mit Nummer ohne Punkt** („1 180 * 10 = 1800“) wird jetzt als 1.180 gelesen. Seltener Fall, nicht behoben.
- Beanstandete Fragen, die nicht geändert wurden, stehen in `offen.md`.

## Gegenprüfung (Sonnet)
Rechnungen und Texte bestätigt. Drei Funde behoben: Eine Klammer hinter dem Ergebnis galt zuerst als sicher richtig, auch bei „(falsch)“; „1700 € = 1800 EUR“ galt als Umrechnung;
wer mit 30 rechnet und 0,4 angibt, verlor den Ergebnispunkt. Die Korrekturen selbst sind mit Tests belegt, aber nicht noch einmal fremd geprüft.

Tests: `neu/src/kern/neutypen` 782 grün, fünf Pool-Suiten grün. In `neu/` bleiben 14 Schnappschüsse rot, auch ohne BR8 gemessen.

Beide festen Testsätze unverändert: zu streng 5 von 120 und 20 von 121, falsche Aussage anerkannt 23 von 94 und 24 von 75.

## Grenzen
- Antworten und Urteile stammen von einer KI. „Ehrlich“ nutzt das Urteil des Prüfers selbst; echte Lernende bestätigen vermutlich großzügiger (angenommen).
- Bei Rechenwegen und Diagrammen gilt „ehrlich“ als „Vorschlag übernommen“, weil der Prüfer dort keine Kernpunkte ankreuzt.
- Der schwache Prüfling kam auf 50 bis 58 Punkte statt der gewollten 35 bis 45.
