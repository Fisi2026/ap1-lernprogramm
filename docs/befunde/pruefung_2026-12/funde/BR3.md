# BR3 – Bewertung der geschlossenen Fragetypen (22.12.2026)

Gemessen mit `mess_typen.js` an allen Fragen samt Fällen, je Frage 200 Mal blind geraten. Teilpunkte gelten nur in der Prüfungssimulation;
beim Üben zählt weiter „ganz richtig oder nicht“. Zahlen: mittlerer Anteil an den Punkten in Prozent.

| Typ | Heutige Regel (`neu/src/kern/`) | Regel nach BEWERTUNG.md | ein Fehler | leer | alles angekreuzt | geraten | Urteil |
|---|---|---|---|---|---|---|---|
| mc, bild | ganz oder gar nicht, `bewertung.ts` `gradeMC` | ein Gedanke, ein Punkt | 0 | 0 | – | 26 | fair |
| hotspot | ganz oder gar nicht, `gradeHotspot` | wie mc | 0 | 0 | – | 23 | fair |
| fehlersuche | ganz oder gar nicht, `gradeFehlersuche` | wie mc | 0 | 0 | – | 24 | fair |
| szenario2 | je Schritt ½, `szenario2Treffer` | je Teilaspekt (3); zweiter Schritt zählt auch nach falschem ersten (4) | 50 | 0 | – | 35 | fair |
| dropdown | je Lücke, `teilpunkte.ts` `TEIL` | je Teilaspekt (3) | 55 | 0 | – | 25 | fair |
| zuordnung | je Paar, `teilZuordnung` | je Teilaspekt (3) | 77 | 0 | – | 26 | fair |
| matrix | je Element | je Teilaspekt (3) | 76 | 0 | – | 25 | fair |
| beschriftung | je Ziel | je Teilaspekt (3) | 72 | 0 | – | 20 | fair |
| baukasten | je Ziel | je Teilaspekt (3) | 56 | 0 | – | 19 | fair |
| mehrfach | Treffer minus Fehlgriffe, `teilMehrfach` | zu viele Nennungen zählen nicht (6) | 69 | 0 | 25 | 21 | etwas zu mild bei 4 von 6 (siehe unten) |
| mtf | je Aussage, `mtfTreffer` | je Teilaspekt (3) | 78 | 0 | 63 | 50 | etwas zu mild (siehe unten) |
| kreuztabelle | **vorher** je Zelle, auch leere | je verlangtes Kreuz (3, 6) | 93, jetzt 82 | **60, jetzt 0** | 40, jetzt 9 | 54, jetzt 30 | war zu mild, behoben |
| reihenfolge | **vorher** je Platz | Fehler nur einmal abziehen (4) | **0, jetzt 80** | 0 | – | 20, jetzt 27 | war zu streng, behoben |
| struktogramm | Baumvergleich, `struktogramm_vergleich.ts` | Fehler nur einmal abziehen (4) | siehe unten | 0 | – | – | war zu streng, behoben |
| diagramm | Knoten und Kanten, `diagramm_vergleich.ts` | andere richtige Schreibweise zählt (1) | siehe unten | 0 | – | – | ein Fehler, behoben |

„Ein Fehler“ heißt bei reihenfolge: der erste Schritt steht am Ende.

## Behoben (je mit rotem Test)
1. **Kreuztabelle:** Jede richtig leer gelassene Zelle brachte Punkte. Eine leere Tabelle gab bis 77 %. Jetzt zählen je Zeile Treffer minus Fehlkreuze.
2. **Reihenfolge:** Ein einziger verrutschter Schritt verschob alle folgenden und konnte alle Punkte kosten. Jetzt kostet er genau einen Schritt.
3. **Struktogramm:** War nur die Schleifenart verwechselt, galt auch der richtige Inhalt als sicher falsch (M04-973: 1,5 von 5). Jetzt ist der Inhalt zu bestätigen (3,5 von 5).
4. **Klassendiagramm:** „*“ galt nicht als „0..*“ (M04-804, M04-873), obwohl UML beides gleich setzt.

Rundung: Die Punkte je Aufgabe werden erst am Ende auf eine Dezimale gerundet, Zwischenwerte nie. Volle Punkte gibt es nur bei ganz richtiger Antwort (sonst höchstens 99 %).

## Nicht geändert, Ermessen (`offen.md`)
- mehrfach: Bei 45 von 151 Fragen sind 4 von 6 richtig, „alles ankreuzen“ gibt dort die Hälfte.
- mtf: Blind geraten gibt im Mittel die Hälfte.
- reihenfolge mit 4 Schritten (7 Fragen): 9 von 23 falschen Ordnungen geben jetzt 75 %.
- kreuztabelle M03-902: „alles ankreuzen“ gibt noch 63 %, weil dort die meisten Kreuze richtig sind.

Gegenprüfung (Sonnet): alle vier Änderungen nachgestellt und bestätigt, 12.000 veränderte Struktogramme ohne Fehler, keine Punkte ohne Bestätigung.
