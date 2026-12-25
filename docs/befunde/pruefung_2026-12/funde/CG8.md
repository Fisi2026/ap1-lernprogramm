# CG8: Werkzeugtest CodeGraph, Aufgaben 1 bis 3 (25.12.2026, gmail)

18 Läufe mit Sonnet, je Aufgabe 3 mit und 3 ohne CodeGraph, jeder in einer frischen Kopie, Wortlaut nach `cg/wortlaut.md`. Kein Lauf brach ab, alle Zahlen gemessen, jeder Bericht unter 150 Wörtern. Einzelwerte in `cg/laeufe_CG8.jsonl`.

| Aufgabe (eingebauter Fehler) | Tokens mit (Median) | ohne (Median) | Unterschied | Spanne mit | Spanne ohne | Aufrufe mit / ohne | CodeGraph benutzt | verborgener Test grün mit / ohne |
|---|---|---|---|---|---|---|---|---|
| 1 Fehlerdeck | 72.202 | 78.562 | −8,1 % | 71.840–80.974 | 72.386–79.533 | 5 / 7 | 3 von 3 | 3 / 3 |
| 2 Meldungsliste | 54.748 | 61.809 | −11,4 % | 54.280–59.922 | 60.415–68.383 | 4 / 5 | 3 von 3 | 3 / 3 |
| 3 Neuladen | 72.525 | 66.584 | +8,9 % | 71.737–76.646 | 64.911–80.463 | 6 / 7 | 3 von 3 | **0 / 1** |

`tsc` und die betroffenen Tests sind bei allen 18 Läufen grün. Nur bei Aufgabe 2 überlappen sich die Spannen nicht. Je Lauf „mit“ wurde nur `explore` benutzt, je einmal.

## Aufgabe 3: Warum der verborgene Test fünfmal rot ist
Alle sechs Läufe fanden dieselbe Ursache (verdrehte Angabe `laeuft` in `Bereichsgrenze.tsx`) und behoben die beiden Fälle, die der Auftrag beschreibt: Diese zwei der drei Teiltests sind sechsmal grün.
Rot ist nur „ohne Angabe genau einmal“. Dort verlangt der Test den Ersatzwert `false`; fünf Läufe ließen den vorgefundenen Ersatzwert `true` stehen. Der eingebaute Fehler hatte aus `?? false` ein `!(… ?? true)` gemacht, der Ersatzwert war also mit verändert, und der Auftrag erwähnt das nicht.
In der App ist der Fall nicht erreichbar: `App.tsx` ist die einzige Stelle, die `Bereichsgrenze` benutzt, und gibt `laeuft` immer mit. Test und Aufgabe bleiben wie festgelegt, das Ergebnis bleibt „rot“; die Teiltests stehen im Feld `pruefung_einzeln`.

## Für CG11
- Streng gezählt: 6 von 9 Läufen mit und 7 von 9 ohne CodeGraph bestehen den verborgenen Test. Zählen nur die im Auftrag beschriebenen Fälle, sind es 9 und 9. **Beide Zahlen nennen**; der eine Lauf Unterschied trägt keine Aussage über CodeGraph, entscheidet bei strenger Zählung aber über die Bedingung „nicht mehr Fehler“.
- `frage` ist wie in CG9 die Nummer der **Aufgabe**.
- Zwei Antworten (Aufgabe 1, ohne 1 und mit 3) nennen den Ordner der Kopie und verraten damit die Art. Vor dem blinden Beurteilen `<ziel>/…` entfernen.
- **Dauer nicht vergleichen:** Es liefen je drei Läufe zugleich auf zwei Kernen (mit 1, ohne 1, ohne 2, dann mit 2, mit 3, ohne 3). Bei Aufgabe 1 fuhren manche Läufe die ganze Testsuite, andere nur Teile; zwei Läufe (mit 1, mit 3) brachen einen großen Testlauf nach 2 Minuten ab.
