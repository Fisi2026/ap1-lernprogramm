# EF1: 30 absichtliche Fehler, was finden unsere Prüfungen? (24.12.2026)

Ein Subagent (Sonnet) wählte 15 Fehler in Fragen, ein zweiter 15 im Code. Die Fehler standen nur in einer Kopie außerhalb des Repos. Stand der Kopie: Commit e645266a.
Gemessen wurde zweimal getrennt: die automatischen Prüfungen und frische Prüfer, die weder Zahl noch Art der Fehler kannten. Fragen: 3 Prüfer (Sonnet) nach `d3/pruefauftrag.md`, 15 Fragen mit Fehler, 21 ohne. Code: 3 Prüfer (Opus), 15 Dateien mit Fehler, 15 ohne, ohne Tests.

| | automatisch | Prüfer | zusammen |
|---|---|---|---|
| Fragen | 3 von 15 | 14 von 15 | 14 von 15 |
| Code | 11 von 15 | 14 von 15 | 14 von 15 |
| Code mit den neuen Tests | 15 von 15 | – | 15 von 15 |

## Fragen
- **Automatisch gefunden:** falsche Rundung (M03-939, zwei Regeln). Zwei weitere nur zufällig über Längenregeln (M04-703, M03-233). Die Automatik prüft Form und Rechenwege, nicht die Fachaussage. Das ist eine **Grenze**, keine Lücke, die sich mit einer Regel schließen lässt: Fachfehler findet nur, wer die Frage selbst löst.
- **Von niemandem gefunden:** M03-902 (Kreuztabelle, ein Kreuz fehlt). Der Prüfer löste richtig und schrieb trotzdem „stimmt“. Deshalb wurden alle 60 Kreuztabellen, Matrix- und Wahr/Falsch-Fragen aus der vierten Runde Feld für Feld verglichen: keine falsche Lösung.
  Bei 57 war der Vergleich möglich, davon passen 55 genau. Bei M07-930 und M03-901 weicht nur die Reihenfolge der Aussagen ab, fachlich stimmt die Lösung. Bei 3 (M05-951, M07-950, M08-344) war die Notiz zu knapp. Der Prüfauftrag verlangt den Vergleich jetzt im Klartext (Nr. 7).
- **Unveränderte Fragen:** 6 von 21 wurden beanstandet. Bei 5 stimmte der Einwand, sie sind berichtigt: M04-235, M03-311, M07-608 (Bewertung lehnte Richtiges ab), M04-731 (Lösungswort in der Option), M06-075 (Namensauflösung fehlte). Einer war ein Fehlalarm (M01-981).

## Code
| Fehler | automatisch | Prüfer |
|---|---|---|
| C01 bis C04, C06, C08, C11 bis C13 (Kern, Server, Notiz, Suche) | Test rot | gefunden (C01 nur als unsicher) |
| C07 fehlende Abhängigkeit, C09 Schlüssel der Liste | nur oxlint rot, kein Test | gefunden |
| C05 Selbstbewertung geht beim Bestätigen verloren | **nein**, Test ergänzt | gefunden |
| C10 „Zurück“ nach geänderter Adresse | **nein**, Test ergänzt | **nein** |
| C14 `frage_loeschen.py --trocken` löscht wirklich | **nein**, Probe erweitert und in die Tests aufgenommen, unbekannte Schalter brechen ab | gefunden |
| C15 Hotspot mit zwei richtigen Zonen | **nein**, Test am Bestand ergänzt | gefunden |

Die neuen Tests zu C05, C10 und C15 waren mit dem eingebauten Fehler rot und ohne ihn grün. Bei C14 prüft die Probe, dass `--trocken` erkannt wird und ein unbekannter Schalter abbricht.
Zusätzlich fanden die Prüfer kleine echte Mängel in unveränderten Dateien, sie stehen in `fuer_c.md` für KE2 (Meldetext über 1.000 Zeichen, Fragenübersicht für Vorleseprogramme und drei kleinere). Zwei weitere sind dort als nicht nachgeprüft notiert.

## Bewertung nach den Änderungen
Testsatz 1: zu streng 2 von 120, zu milde 17 von 94. Testsatz 2: 19 von 121 und 21 von 75. Beides wie vorher.

## Grenzen
- 15 Fehler je Bereich sind wenig: Ein einzelner Treffer sind 7 Prozentpunkte. Fehler und Prüfer stammen beide von einer KI.
- Die Tests je Codefehler liefen mit `vitest related`, also nur Tests, die die Datei einbinden. Alle 15 Fragenfehler liefen gemeinsam.
- Voller `check.sh` auf dem Zweig nach den neuen Tests nicht gefahren, das macht KE2.
