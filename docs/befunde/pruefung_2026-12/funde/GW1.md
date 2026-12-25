# GW1 – Themen-Gewichtung in Übung und Simulation (22.12.2026)

**Ergebnis:** Die Prüfungssimulation zieht die Themen jetzt nach ihrer Prüfungsrelevanz statt nach der Zahl der Fragen, die der Pool zu ihnen hat. Üben ist gemessen und nicht geändert.

## Sollanteile, vor der Änderung festgelegt
- **Je Aufgabe 25 Punkte:** 20 bis 30, Summe 100 (Recherche vom 19.07.2026, steht in `neu/src/kern/pruefung.ts`). War schon so gebaut.
- **Je Thema innerhalb der Aufgabe:** nach `THEMA_RELEVANZ` 3/2/1 (`neu/src/kern/tabellen/gebiete.ts`), laut Kommentar dort aus Prüfungskatalog und Berichten von Prüflingen.
- **Grenze:** Eine amtliche Gewichtung je Thema gibt es laut `SORTIERUNG_PRUEFUNGSORDNUNG.md` nicht. Zwei Websuchen zu Terminen und Gewichtung brachten nur Titel und Adressen, keinen Inhalt.
  Der Abgleich mit einzelnen Prüfungsterminen ist darum **nicht gemessen**. Lesenswert mit Konto web.de: https://it-berufe-podcast.de/vorbereitung-auf-die-ihk-abschlusspruefung-der-it-berufe/themen-der-schriftlichen-ihk-pruefungen-der-it-berufe/

## Simulation: je 1.000 Prüfungen (`node docs/befunde/pruefung_2026-12/mess_ziehung.mjs`)
| Messwert | vorher | nachher |
|---|---|---|
| Punkte beim falschen Thema, von 100 | 17,3 | 1,0 |
| dasselbe in Ketten von 10 Prüfungen | 17,5 | 2,8 |
| verschiedene Themen je Prüfung | 24,8 | 31,8 |
| Prüfungen mit 4 oder mehr Fragen aus einem Thema | 49,3 % | 0 % |
| Themen, die nie vorkommen | 0 von 68 | 0 von 68 |
| Wiederholungen je Prüfung in der Kette | 0 | 0 |
| zweiter Maßstab: Modulanteil gegen Zahl der Katalogzeilen in `COVERAGE.md` | 17,9 | **19,7** |

- Die ersten beiden Zeilen messen gegen dasselbe Soll, nach dem jetzt gezogen wird. Sie belegen, dass die Ziehung ihr Soll trifft, nicht, dass das Soll stimmt.
- Der zweite Maßstab wird etwas schlechter. Er ist grob: Die Zeilen sind von Hand gebildet und verschieden fein, und die feste Aufteilung in vier Aufgaben lässt ihn nie klein werden.
- Etwas seltener werden Diagramm (1,8 auf 1,0 %), Konsole (1,6 auf 0,8 %) und Netzplan (0,7 auf 0,4 %), weil UML, Konsolenbefehle und Netzplan viele Fragen, aber keinen größeren Sollanteil haben.

## Üben: vier gedachte Lerner zu je 1.000 Zügen, 70 % richtig (`mess_uebung.ts.txt`)
Abweichung vom Relevanz-Soll 24,4 von 100, von der reinen Fragenzahl 18,5. Nicht geändert: Stufe je Thema, Fehlerdeck und Gewicht sind am 09. und 10.12.2026 entschieden und gemessen worden,
und Üben soll den ganzen Bestand abdecken. **Zwei Themen kamen nie:** Subnetting (keine Frage auf Stufe 1) und GUI-Entwurf (nur eine). Ein Thema ohne Stufe-1-Frage bleibt im
automatischen Modus draußen, und ohne Antworten steigt seine Stufe nicht. Steht in `offen.md`.

## Prüfung
- 5 neue Tests (`pruefung.thema.test.ts`), 4 davon am alten Code rot. `pruefung.gleichheit.test.ts` nimmt nur die Wahl der einzelnen Frage aus, der Rest wird weiter verglichen.
- Gegenprüfung (Sonnet) mit eigenem Skript: Anzahl, Ende und Erwartungswert bestätigt. Sie fand eine Lücke im umgebauten Test (Reihenfolge frisch vor alt); behoben, Gegenprobe rot.
- Nicht mehr gegen die alte App verglichen: welche Frage gezogen wird und wie viele Zufallszahlen das kostet.
