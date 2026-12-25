# BR7 – Testprüfungen 1 bis 3 (23.12.2026)

**Kurz:** Bestätigt der Lerner ehrlich, liegt die App höchstens 0,7 von 100 Punkten neben dem Prüfer (Ziel: höchstens 5). Bestätigt er nichts, fehlen bis zu 14,7 Punkte.
Eine laufende Prüfung ging bei Neuladen oder Bereichswechsel verloren; das ist behoben.

## Testsätze zuerst (nach P01 bis P08)
| | nach BR6 | heute |
|---|---|---|
| Satz 1 zu streng / falsche Aussage anerkannt | 5 / 23 | 5 von 120 / 23 von 94 |
| Satz 2 zu streng / falsche Aussage anerkannt | 44 / 30 | 20 von 121 / 24 von 75 |

„Zu Unrecht anerkannt“ ist nicht gestiegen, also wird nichts zurückgenommen.

## Ablauf
`mess_simulation.mjs` zieht mit der Ziehung der App (fester Startwert, mit ihrem Gedächtnis). Drei Subagenten (Sonnet) antworteten als schwacher, mittlerer und starker Prüfling, je einer für alle
drei Prüfungen, ohne Lösungen. Je Prüfung korrigierte ein weiterer (Opus) nach den Regeln aus `BEWERTUNG.md`, ohne das App-Ergebnis und ohne zu wissen, wer schwach oder stark ist. Rohdaten: `testpruefungen_1-3.json`.

| Prüfung | Prüfling | Prüfer | ohne Eingriff | alle Vorschläge übernommen | ehrlich bestätigt |
|---|---|---|---|---|---|
| 1 | schwach | 56,4 | 56,2 | 58,0 | 56,2 |
| 1 | mittel | 89,5 | 87,2 | 89,0 | 89,0 |
| 1 | stark | 98,8 | 96,4 | 98,8 | 98,8 |
| 2 | schwach | 67,3 | 63,3 | 66,6 | 66,6 |
| 2 | mittel | 89,8 | 83,9 | 87,8 | 89,1 |
| 2 | stark | 97,2 | 92,1 | 97,2 | 97,2 |
| 3 | schwach | 58,6 | 54,1 | 59,4 | 58,8 |
| 3 | mittel | 89,7 | 77,2 | 88,6 | 89,7 |
| 3 | stark | 95,5 | 80,8 | 95,4 | 95,5 |

„Ehrlich“ heißt: Kernpunkte so angehakt, wie der Prüfer sie sah. Eine Note wich dabei ab: Prüfung 2 schwach, 67,3 (Note 3) gegen 66,6 (Note 4).

## Woher die Abweichungen kommen
- **Offene Aufgaben ohne Bestätigung** zählen 0. Prüfung 3 hat 10 Fragen, die auf den Lerner warten, Prüfung 1 nur 2. Frage dazu in `offen.md`.
- **Falsche Erklärung mit richtigen Wörtern:** M03-012 (TCO) bekam 0,75 als Vorschlag, der Prüfer gab 0. Bekannt aus BR5, ohne Netz nicht lösbar.
- **Kalkulation ohne Folgefehler:** M02-922 0,4 statt 0,6 und 0,8. Steht seit BR4 in `offen.md`.
- **Diagramme** weichen in beide Richtungen um höchstens 0,2 einer Frage ab, der Netzplan um 0,06: andere Gewichte der Teile, kein klarer Fehler.

## Abbruch, Neuladen, Zeitablauf (Browser, gebauter Stand)
| Fall | vorher | jetzt |
|---|---|---|
| Neuladen an Frage 6 von 40 | alles weg, keine Rückfrage | Startbildschirm bietet „Weitermachen“ und „Verwerfen“ |
| anderer Bereich und zurück | alles weg | ebenso |
| Zeit läuft ab | gibt von selbst ab, richtig | unverändert |
| unterbrochen, Zeit inzwischen um | weg | weg, ohne Note 6 und ohne 40 Karten im Fehler-Deck |
| „Abgeben“ mit 40 leeren Antworten | sofort Note 6, keine Rückfrage | unverändert, in `fuer_c.md` |

Die Kopie liegt nur im Browserfenster (`sessionStorage`), nicht im Lernstand. Nach dem Fortsetzen können die Antwortmöglichkeiten anders gemischt sein; gegebene Antworten bleiben richtig zugeordnet.

## Gegenprüfung (Sonnet)
Drei Verdachte widerlegt (Uhr schreibt nach Abgabe, Antworten verfälscht, andere Zahlen). Bestätigt und behoben, mit Test, der ohne die Änderung rot ist: Nach „Weitermachen“ stand kurz die volle Zeit da.
Bestätigt, nicht behoben: Ein dupliziertes Fenster kann dieselbe Prüfung zweimal buchen; ein nur zuschauendes Fenster verliert die Abgabe (gab es schon vorher); nach dem Laden eines
anderen Lernstands kann die angefangene Prüfung noch dorthin gebucht werden.

Tests in `neu/`: 4.215 grün, 9 rot. Diese 9 Schnappschüsse sind auch ohne BR7 rot. `v2/` baut das nächste Kontroll-Paket.

## Grenzen
- Antworten und Urteile stammen von einer KI, nicht von echten Prüflingen und Prüfern.
- Der schwache Prüfling wurde mit 56 bis 67 Punkten besser als gewollt (35 bis 45), der mittlere mit rund 90 ebenso. Für sehr schwache Antworten sagt die Messung wenig; BR8 soll schwächer antworten lassen.
- „Ehrlich“ nutzt das Urteil des Prüfers selbst. Echte Lernende bestätigen vermutlich großzügiger (angenommen).
