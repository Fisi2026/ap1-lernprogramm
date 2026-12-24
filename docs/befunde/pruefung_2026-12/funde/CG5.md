# CG5: Werkzeugtest CodeGraph, Fragen 16 bis 20 (25.12.2026, gmail)

30 Läufe mit Sonnet, Aufbau und Wortlaut nach `cg/wortlaut.md`. Kein Lauf brach ab, alle Zahlen gemessen, jede Antwort unter 150 Wörtern, beide Kopien danach unverändert. Einzelwerte in `cg/laeufe_CG5.jsonl`.
„Benutzt“ zählt die Läufe „mit“, die CodeGraph wirklich aufgerufen haben.

| Frage | Art | Tokens mit (Median) | ohne (Median) | Unterschied | Spanne mit | Spanne ohne | Aufrufe mit / ohne | Benutzt |
|---|---|---|---|---|---|---|---|---|
| 16 | wo | 63.121 | 60.140 | +5,0 % | 55.131–64.369 | 51.882–63.947 | 3 / 3 | 3 von 3 |
| 17 | wer | 42.805 | 41.206 | +3,9 % | 42.736–47.913 | 41.201–49.628 | 2 / 1 | 3 von 3 |
| 18 | ablauf | 72.205 | 81.425 | −11,3 % | 71.460–80.854 | 73.673–86.973 | 5 / 10 | 3 von 3 |
| 19 | bricht | 45.012 | 59.944 | −24,9 % | 44.257–59.101 | 51.211–64.708 | 3 / 3 | 2 von 3 |
| 20 | gegenprobe | 65.928 | 69.871 | −5,6 % | 63.567–79.482 | 67.948–83.340 | 3 / 9 | 3 von 3 |

Niedriger lag der Median „mit“ bei 2 von 4 Code-Fragen (18 und 19). Frage 19 darf aber nicht als Erfolg des Werkzeugs zählen, siehe unten.

## Für CG11
- **Frage 19, Ersparnis stammt nicht aus CodeGraph** (in den Mitschnitten nachgesehen): Die Läufe 2 und 3 „mit“ riefen `grep` und `explore` in einem Befehl auf. Die Ausgabe war mit 33 und 30 KB zu groß, der Subagent sah nur die ersten 2 KB, und darin stand
  nur `grep`-Text, nichts von `explore`. Danach suchten beide enger mit `grep`. Lauf 1 „mit“ benutzte CodeGraph gar nicht und bekam rund 27.000 Zeichen `grep`-Ausgabe, ebenso zwei der drei Läufe „ohne“ (rund 28.000). Der Unterschied kommt also von der gekürzten Ausgabe.
  Das Feld `codegraph` steht bei Lauf 2 und 3 trotzdem auf `true`, denn aufgerufen wurde es.
- Frage 17: Alle drei Läufe „mit“ meldeten, dass `callers` den Aufruf in `mess_verfahren.js` Zeile 187 nicht nennt, weil die Funktion dort als Argument übergeben wird (`.some(istWortsalat)`). Gefunden haben sie ihn mit `grep`.
- Die Richtigkeit ist hier nicht beurteilt, das macht CG11 blind. 4 Antworten nennen das Werkzeug beim Namen (Frage 17 alle „mit“, Frage 19 Lauf 1); solche Sätze vorher entfernen.
