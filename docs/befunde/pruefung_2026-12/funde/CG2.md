# CG2: Werkzeugtest CodeGraph, Fragen 1 bis 5 (25.12.2026, gmail)

30 Läufe mit Sonnet, Aufbau und Wortlaut nach `cg/wortlaut.md`. Kein Lauf brach ab, alle Zahlen gemessen, jede Antwort unter 150 Wörtern, beide Kopien danach unverändert. Einzelwerte in `cg/laeufe_CG2.jsonl`.
„Benutzt“ zählt die Läufe „mit“, die CodeGraph wirklich aufgerufen haben.

| Frage | Art | Tokens mit (Median) | ohne (Median) | Unterschied | Spanne mit | Spanne ohne | Aufrufe mit / ohne | Benutzt |
|---|---|---|---|---|---|---|---|---|
| 1 | wo | 61.285 | 50.070 | +22,4 % | 55.387–61.790 | 49.184–50.828 | 4 / 5 | 3 von 3 |
| 2 | wer | 40.669 | 42.495 | −4,3 % | 40.641–43.375 | 42.474–45.815 | 1 / 1 | 3 von 3 |
| 3 | ablauf | 76.583 | 66.200 | +15,7 % | 75.368–76.779 | 64.529–67.395 | 7 / 7 | 3 von 3 |
| 4 | bricht | 55.723 | 57.597 | −3,3 % | 50.441–55.954 | 55.086–60.408 | 4 / 3 | 0 von 3 |
| 5 | gegenprobe | 41.514 | 42.717 | −2,8 % | 40.347–41.890 | 41.706–44.053 | 2 / 2 | 0 von 3 |

Niedriger lag der Median „mit“ bei 2 von 4 Code-Fragen (2 und 4). Bei Frage 4 hat aber kein Lauf CodeGraph benutzt; der Unterschied dort ist Streuung, keine Wirkung des Werkzeugs.
Bei Frage 1 und 3 lagen alle Läufe „mit“ über allen Läufen „ohne“; dort wurde `explore` benutzt, bei Frage 2 nur `callers`.

## Für CG11
- Die Richtigkeit ist hier nicht beurteilt, das macht CG11 blind. 9 Antworten nennen das Werkzeug beim Namen (Frage 2, 4 und 5, alle „mit“); solche Sätze vorher entfernen.
- Beim Rechnen Läufe „mit“, die CodeGraph nicht aufriefen (hier 6 von 15), getrennt ausweisen. Fragen 4 und 5 zeigen, wie groß die reine Streuung ist: rund 3 %.
