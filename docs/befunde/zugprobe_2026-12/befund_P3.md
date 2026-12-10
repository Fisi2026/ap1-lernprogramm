# Befund P3 (zp-rechnen), 10.12.2026 – TEILBERICHT (Abbruch an der 50-%-Kontextgrenze)

## Zusammenfassung
- Geprüft: rechenassistent 27/27 (inkl. Varianten M02-535/M04-538, teils nur Auszug), kalkulation 23/23, trace 24/24 nachgerechnet (von Hand): **keine falsche Rechen-Lösung**.
- Zufallsaufgaben: je 4000 Ziehungen, keine negativen Werte (außer gewollt M07-760), keine offenen Platzhalter.
- Bewertung mit echten Funktionen aus `neu/src/kern` gemessen: Eingabeformate, Teilpunkte mehrfach/zuordnung/reihenfolge (alle), Stichwortsalat freitext/erklaeren (151/151).
- Funde: Schwere 1: 3 · Schwere 2: 5 · Schwere 3: 2.
- Muster: Fehler sitzen nicht im Pool, sondern im Eingabevergleich (Text statt Zahl).
- Prüfregel-Vorschlag: Test „jede Zahl-Lösung wird ohne Tausenderpunkt angenommen, gekürzt abgelehnt“ + „jede Lösungszelle ist auf der Tastatur tippbar“.
- Code-Verhalten ist per Lauf belegt; **kein Fund vom Agenten `pruefer` gegengelesen**.

## Funde
| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |
|---|---|---|---|---|---|---|
| M02-940, M02-942, M03-050, M03-055, M03-224, M03-314, M03-315, M07-921, M07-922, M07-940, M07-942, M08-302 | Bewertung | 1 | Gekürzte Zahl gilt als richtig: „1“ für 1.000, „100“ für 100.000, „35“ für 35.000 | `normAntwort`, neu/src/kern/bewertung.ts:79 `^([0-9]+)\.0+$` → „35.000“ wird „35“; Lauf: kalk100000 „100“=1 | Regel auf Dezimalnullen begrenzen, die keine Tausendergruppe sind (z. B. `\.0{1,2}$`, bzw. Tausenderpunkte vorher entfernen); bewertung.gleichheit.test beachten (Referenz hat dieselbe Regel – angenommen) | frage-nutzer (Code; Entscheid 04.08. zum Tausenderpunkt berührt) |
| M03-315, M03-224, M03-722, M08-302 | Eingabeformat | 1 | Richtige Zahl ohne Tausenderpunkt („35000“, „1000“, „1024“, „50000“) gilt als falsch | Lauf: `gradeLuecke(["35.000"],"35000")=false` | Zahl-Zellen wie in kalkulation über `zahlAusText` vergleichen; Alternativ Schreibweise im Pool ergänzen | frage-nutzer |
| M07-536 s2, M07-543 s2 | Eingabeformat | 1 | Schritt fragt Prozentsatz (z. B. 0,05 %); „0,05 %“ wird als 0,0005 gelesen → falsch. Nur ohne %-Zeichen richtig | `zahlFuerSoll` zahlen.ts:50 teilt durch 100, wenn Soll < 1; Lauf „0,05 %“=0, „0,05“=1 | Bei Schritt-Einheit „%“ nicht durch 100 teilen | frage-nutzer (Code) |
| M01-514 (und jede trace-Zelle „–“) | Eingabeformat | 2 | Lösung „–“ (Halbgeviertstrich): „-“, „—“, „keine“, leer gelten als falsch; am Handy/PC kaum tippbar | Lauf trace– „-“=0 | „-“, „keine“ als gleich werten | frage-nutzer |
| kalkulation/rechenassistent mit Minus | Eingabeformat | 2 | Unicode-Minus/Gedankenstrich („−200“, „–200“, iOS-Autokorrektur) falsch; kalk zusätzlich „- 200 €“ und „+800“ falsch; „7,50“ falsch bei Lösung „7,5 %“ (M07-941) | Lauf kalk-200, kalk800, kalk7,5, ra-2000 | − und – → -, führendes + streichen; %-Zellen numerisch vergleichen | frage-nutzer |
| M02-535 | Eingabeformat | 2 | Textschritte: „B 0,45“, „0,45 Punkte“, „7,60 Punkte“, „7,150“ falsch, Frage verlangt Gewinner UND Vorsprung, „0,45“ allein reicht aber | Lauf 535s1–s3 | s1/s2 als `formel`/`wert` (numerisch); s3 in zwei Schritte oder Schreibweisen ergänzen | frage-nutzer |
| M04-538 | Eingabeformat | 2 | „30 Hosts“, „255.255.255.224“ (Frage sagt „Subnetzmaske“) falsch; Netzliste nur mit Kommas (Leerzeichen/Semikolon falsch) | Lauf 538s2–s4 | Schreibweisen ergänzen bzw. Schritttext „Präfix /xx“ | frage-nutzer |
| 151 freitext/erklaeren | Bewertung | 2 | Stichwortsalat reicht: nur die ersten Pflichtwörter hintereinander (2–4 Wörter) = Stufe „richtig“ bei **151 von 151** | `gradeTeilpunkte` freitext.ts:251 (allePflicht → richtig); Selbstbewertung bleibt laut Code maßgeblich | z. B. Mindestlänge für „richtig“ oder Anzeige „Begriffe gefunden“ statt „richtig“ | frage-nutzer |
| 38 von 135 mehrfach; 13 von 144 zuordnung | Teilpunkte | 3 | „Alles ankreuzen“ bringt >⅓ (z. B. 4 von 6 richtig → 50 %, M02-203 3/4 → 67 %); „überall dieselbe Kategorie“ ≥ 50 % | `teilMehrfach`, `teilZuordnung` teilpunkte.ts; Liste P3_messwerte.txt | bewusst? sonst Alles-Auswahl mit 0 werten | frage-nutzer |
| M06-542 | Prüfungsform | 3 | Szenario unsinnig: „täglich ein Vollbackup“ UND zusätzlich Mo–Fr differenzielles Backup (Rechnung stimmt) | Fragetext | „Täglich wird ein Vollbackup“ → „Jeden Sonntag wird …“ und s1 = tage/7 × vollMB (neue Rechnung) | frage-nutzer |

Ohne Befund gemessen: Rechenassistent nimmt 1000 / 1.000 / 1000,00 € / 1.000 EUR / 1 000 an; reihenfolge = ganz oder gar nicht (ein Dreher = 0 Punkte, so im Code).

## NICHT geprüft (Rest für eine Folgesitzung)
1. freitext/erklaeren in eigenen Worten (richtige Antwort als falsch?): Stichprobe 64 liegt fertig in `P3_freitext_stichprobe64.txt`, keine Antwort getestet. Gemessen nur: alle 151 Musterlösungen gelten als richtig.
2. lueckentext (21) und konsole (24): fehlende Schreibweisen/Befehle.
3. mc/bild/dropdown/fehlersuche u. a. mit Rechnung: nachrechnen.
4. „generator“: `neu/src/kern/generatoren.ts` (Grenzfälle).
5. Prüfungssimulation (Punkte, Zeit, Note, Fälle), 9 Fälle.
6. Rundungsabweichung exakt gerechnet vs. App-Zwischenrundung nicht systematisch gemessen.

Messwerte roh: `P3_messwerte.txt` (gleicher Ordner). Repo unverändert (Testdateien entfernt).
