# CG9: Werkzeugtest CodeGraph, Aufgaben 4 bis 6 (25.12.2026, gmail)

18 Läufe mit Sonnet, je Aufgabe 3 mit und 3 ohne CodeGraph, jeder in einer frischen Kopie, Wortlaut nach `cg/wortlaut.md`. Kein Lauf brach ab, alle Zahlen gemessen, jeder Bericht unter 150 Wörtern. Einzelwerte in `cg/laeufe_CG9.jsonl`.

**Ergebnis der Prüfung:** Bei allen 18 Läufen sind der verborgene Test, `tsc` und die betroffenen Tests grün. Bei diesen drei Aufgaben zeigt sich also kein Unterschied in der Richtigkeit.

| Aufgabe | Art | Tokens mit (Median) | ohne (Median) | Unterschied | Spanne mit | Spanne ohne | Aufrufe mit / ohne | CodeGraph benutzt |
|---|---|---|---|---|---|---|---|---|
| 4 | Umbau | 54.914 | 60.912 | −9,8 % | 53.947–54.958 | 54.388–63.589 | 4 / 5 | 3 von 3 |
| 5 | Umbau | 47.144 | 49.735 | −5,2 % | 45.951–48.827 | 47.699–51.449 | 4 / 4 | 2 von 3 |
| 6 | Ergänzung | 49.916 | 49.452 | +0,9 % | 49.311–51.589 | 49.388–52.561 | 5 / 3 | 0 von 3 |

Bei allen drei Aufgaben überlappen sich die Spannen. Bei Aufgabe 6 hat kein Lauf CodeGraph benutzt; dieser Vergleich zeigt nur den Mehrtext im Auftrag und die Streuung.

## Für CG11
- In `cg/laeufe_CG9.jsonl` ist `frage` die Nummer der **Aufgabe** (auch im Feld `aufgabe`), nicht der Frage. Das Feld `pruefung` hält verborgenen Test, `tsc` und betroffene Tests fest.
- **Die Dauer taugt nicht zum Vergleich:** Aufgabe 4 lief mit sechs Läufen zugleich, dabei meldeten drei Läufe (mit 1, mit 3, ohne 2) einen wegen Speichermangels beendeten Prozess, einer davon wiederholte die Typprüfung. Aufgabe 5 lief deshalb zu dritt (mit 1, ohne 1, ohne 2, dann mit 2, mit 3, ohne 3), Aufgabe 6 wieder zu sechst.
  Die Wiederholungen können bei Aufgabe 4 auch die Tokens leicht verschoben haben.
- Kein Bericht nennt CodeGraph beim Namen.
- Aufgabe 4, Randfall: Ein Lauf (ohne 1) meldete selbst, dass bei leerem Fehlertext jetzt eine Meldung erscheint, wo vorher keine kam. Der verborgene Test prüft das nicht.
