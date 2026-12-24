# CG7: Werkzeugtest CodeGraph, Fragen 26 bis 30 (24.12.2026, gmail)

30 Läufe mit Sonnet, Aufbau und Wortlaut wie CG4. Kein Lauf brach ab, alle Zahlen gemessen, jede Antwort unter 150 Wörtern, beide Kopien danach unverändert. Einzelwerte in `cg/laeufe_CG7.jsonl`.
Alle 15 Läufe „mit“ haben CodeGraph benutzt.

| Frage | Art | Tokens mit (Median) | ohne (Median) | Unterschied | Spanne mit | Spanne ohne | Aufrufe mit / ohne |
|---|---|---|---|---|---|---|---|
| 26 | wo | 58.814 | 54.385 | +8,1 % | 57.697–61.991 | 52.986–54.437 | 3 / 3 |
| 27 | wer | 41.280 | 47.815 | −13,7 % | 41.127–42.350 | 41.071–49.175 | 2 / 2 |
| 28 | Ablauf | 63.698 | 66.564 | −4,3 % | 60.869–64.573 | 65.457–70.257 | 4 / 6 |
| 29 | bricht | 70.475 | 72.822 | −3,2 % | 61.293–73.213 | 70.929–89.637 | 3 / 6 |
| 30 | Gegenprobe | 52.799 | 45.835 | +15,2 % | 44.655–56.478 | 45.324–48.101 | 2 / 3 |

Die Richtigkeit beurteilt CG11 blind. Dessen Hinweise aus `funde/CG4.md` gelten auch hier; 3 Antworten nennen das Werkzeug beim Namen.

## Nebenbefunde aus den Antworten, am Code nachgesehen, nichts geändert
- `neu/src/server/migrationen/0003_index_erstellt.sql`: Der Kommentar sagt, offene Meldungen würden nie gelöscht. `raeumeAuf` in `neu/src/server/api.ts` löscht sie heute nach `AUFBEWAHRUNG.offenTage`.
- `tools/waechter/4e13_geheimnisse.sh` Zeile 15: Der Kommentar verspricht „Datei und Zeile“, `git grep -l` nennt nur die Datei. Nur der Wortlaut, die Suche selbst ist nicht betroffen.
