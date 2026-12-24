# CG6: Werkzeugtest CodeGraph, Fragen 21 bis 25 (25.12.2026, gmail)

30 Läufe mit Sonnet, Aufbau und Wortlaut nach `cg/wortlaut.md`. Kein Lauf brach ab, alle Zahlen gemessen, jede Antwort unter 150 Wörtern, beide Kopien danach unverändert. Einzelwerte in `cg/laeufe_CG6.jsonl`.
Alle 15 Läufe „mit“ haben CodeGraph benutzt.

| Frage | Art | Tokens mit (Median) | ohne (Median) | Unterschied | Spanne mit | Spanne ohne | Aufrufe mit / ohne |
|---|---|---|---|---|---|---|---|
| 21 | wo | 67.663 | 57.949 | +16,8 % | 60.622–71.236 | 52.630–60.059 | 4 / 4 |
| 22 | wer | 51.817 | 53.555 | −3,2 % | 49.388–52.233 | 53.148–54.101 | 3 / 6 |
| 23 | Ablauf | 62.516 | 60.352 | +3,6 % | 61.792–62.715 | 57.519–64.777 | 4 / 3 |
| 24 | bricht | 74.424 | 86.294 | −13,8 % | 68.915–75.343 | 76.652–92.134 | 6 / 8 |
| 25 | Gegenprobe | 46.945 | 45.903 | +2,3 % | 45.020–50.415 | 43.479–46.017 | 3 / 2 |

Sparsamer war CodeGraph bei 2 von 4 Code-Fragen (22 und 24). Bei beiden lagen alle Läufe „mit“ unter allen Läufen „ohne“, bei Frage 21 war es umgekehrt. Bei Frage 23 und 25 überlappen sich die Spannen.

## Für CG11
- Die Richtigkeit ist hier nicht beurteilt, das macht CG11 blind. 2 Antworten nennen das Werkzeug beim Namen (Frage 25, beide „mit“); solche Sätze vorher entfernen.
- Frage 25: Diese beiden Läufe meldeten, dass `explore` zum Inhalt des Falls nichts Brauchbares lieferte. Das passt zu CG1: Der Pool (`.json`) ist nicht im Index.
- Frage 21 steht auch in CG10 (Opus); dort lag der Unterschied bei +6,6 %.
