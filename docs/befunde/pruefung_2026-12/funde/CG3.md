# CG3: Werkzeugtest CodeGraph, Fragen 6 bis 10 (24.12.2026, gmail)

30 Läufe mit Sonnet, Aufbau und Wortlaut nach `cg/wortlaut.md`. Kein Lauf brach ab, alle Zahlen gemessen, jede Antwort unter 150 Wörtern, beide Kopien danach unverändert. Einzelwerte in `cg/laeufe_CG3.jsonl`.
Alle 15 Läufe „mit“ haben CodeGraph benutzt.

| Frage | Art | Tokens mit (Median) | ohne (Median) | Unterschied | Spanne mit | Spanne ohne | Aufrufe mit / ohne |
|---|---|---|---|---|---|---|---|
| 6 | wo | 68.247 | 55.947 | +22,0 % | 62.736–69.555 | 54.903–56.449 | 5 / 4 |
| 7 | wer | 40.153 | 40.048 | +0,3 % | 40.147–40.158 | 40.004–46.544 | 1 / 1 |
| 8 | Ablauf | 59.619 | 48.271 | +23,5 % | 59.559–59.733 | 47.879–48.980 | 2 / 1 |
| 9 | bricht | 47.910 | 55.663 | −13,9 % | 44.741–51.276 | 55.201–56.113 | 2 / 4 |
| 10 | Gegenprobe | 45.952 | 48.670 | −5,6 % | 45.284–58.122 | 48.304–50.077 | 3 / 3 |

Sparsamer war CodeGraph bei 1 von 4 Code-Fragen (Frage 9). Bei Frage 6 und 8 lagen alle Läufe „mit“ über allen Läufen „ohne“; dort wurde `explore` benutzt.

## Für CG11
- Die Richtigkeit ist hier nicht beurteilt, das macht CG11 blind. 6 Antworten nennen das Werkzeug beim Namen (Frage 7 und 9, alle „mit“); solche Sätze vorher entfernen.
- Frage 7, „ohne“: Zwei von drei Läufen lasen die Datei nicht und bezeichneten Funktionsnamen selbst als angenommen; `baueBericht` fehlt in beiden. Mit `callers` standen alle drei Namen in jedem Lauf.
- Frage 9: Ein Lauf meldete, dass `callers` nur 20 von 24 Einträgen zeigte.

## Nebenbefund, am Code nachgesehen, nichts geändert
- `neu/package.json` Zeile 14: `npm run mutation` ruft `stryker run` direkt auf und umgeht damit die Sperre in `tools/stryker_lauf.sh`. Die Regel (nie lokal) gilt trotzdem, ist an dieser Stelle aber nicht technisch gesichert.
