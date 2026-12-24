# CG4: Werkzeugtest CodeGraph, Fragen 11 bis 15 (24.12.2026, gmail)

30 Läufe mit Sonnet, je Frage 3 mit und 3 ohne CodeGraph, Wortlaut und Reihenfolge nach `cg/wortlaut.md`. Kein Lauf brach ab, alle Zahlen gemessen, jede Antwort unter 150 Wörtern.
Einzelwerte in `cg/laeufe_CG4.jsonl`. Beide Kopien waren danach unverändert.

| Frage | Art | Tokens mit (Median) | ohne (Median) | Unterschied | Spanne mit | Spanne ohne | Aufrufe mit / ohne | CodeGraph benutzt |
|---|---|---|---|---|---|---|---|---|
| 11 | wo | 56.269 | 63.751 | −11,7 % | 52.948–61.989 | 61.375–69.509 | 3 / 5 | 2 von 3 |
| 12 | wer | 45.964 | 50.841 | −9,6 % | 43.570–47.893 | 49.154–53.282 | 2 / 3 | 3 von 3 |
| 13 | Ablauf | 70.298 | 74.291 | −5,4 % | 66.928–70.649 | 62.961–77.374 | 4 / 8 | 3 von 3 |
| 14 | bricht | 70.890 | 69.951 | +1,3 % | 70.565–74.083 | 69.186–77.773 | 4 / 7 | 3 von 3 |
| 15 | Gegenprobe | 39.890 | 39.723 | +0,4 % | 39.831–39.993 | 39.697–43.079 | 1 / 1 | 0 von 3 |

Die Richtigkeit ist hier nicht beurteilt, das macht CG11 blind.

## Für CG11
- Bei den Fragen 13 und 14 überlappen sich die Spannen mit und ohne; der Unterschied liegt dort im Rahmen der Streuung.
- Auch der einfachste Lauf (Frage 15, ein Aufruf) braucht rund 39.700 Tokens. Dieser Anteil ist in beiden Arten gleich und drückt jeden Unterschied in Prozent. Zuerst wie festgelegt mit den vollen Zahlen rechnen, den Anteil nur zusätzlich nennen.
- 5 der 30 Antworten nennen das Werkzeug beim Namen. Vor dem blinden Beurteilen solche Sätze entfernen, sonst verraten sie die Art.
- Bei „mit“ zählt ein Lauf auch dann mit, wenn er CodeGraph nicht benutzt hat (Feld `codegraph` in der Datei).

## Werkzeug
`cg/sammeln.py` schreibt die Läufe in die Datei: Antwort und benutzte CodeGraph-Befehle aus dem Mitschnitt des Subagenten, Zahlen aus der Rückmeldung. Aufruf im Dateikopf; CG2 bis CG10 können es mitbenutzen. Örtliche Pfade in Antworten ersetzt es durch `<ziel>/`.
