# EA1: frische Prüfer über den ganzen geänderten App-Code (24.12.2026)

Vier Prüfer (Opus) mit getrenntem Kontext lasen den Unterschied zwischen `main` und dem Zweig (Stand 2360c48c, 195 Dateien, rund 15.000 Zeilen Unterschied): Bewertung, übriger Kern, Schirme, Fragetypen mit Hülle.
Sie bekamen weder Berichte noch Begründungen. Server und Werkzeuge prüft EA2. Ein Sonnet-Prüfer hat alle Korrekturen gegengelesen und die meisten nachgestellt; seine drei Einwände (Fokus nach „Abbrechen“, zu weites Kursiv-Muster, Text im Fehlerdeck) sind eingearbeitet.

**Ergebnis:** 22 Funde, keiner schwer, keine Sicherheitslücke, kein Verlust von Lernstand. 21 behoben, 1 ist eine Entscheidung (unten).

| Behoben | neu oder alt |
|---|---|
| Prüfungsuhr stand, solange ohne Pause getippt wurde; die Abgabe am Ende der Zeit blieb aus | alt |
| „Prüfung starten“ verwarf eine angefangene Prüfung ohne Rückfrage | neu |
| „Abgeben“ zählte geleerte Felder als beantwortet | neu |
| Doppelklick auf „Kann ich schon“ blendete eine ungesehene Rechenart aus | alt |
| Rechenschritt: „21,6 Stunden“ statt Minuten zählte voll | alt |
| Rechenschritt: „8.760 Stunden pro Jahr“ und „1.250 € jährlich“ galten als falsch | alt |
| „Kerne“ galt als verschriebenes „keine“ und kostete Punkte (M03-617) | neu |
| M01-903: „11 Tage“ galt als sicher falsch, Einheit im Fragetext ergänzt | alt |
| Leeres Feld bei Lösungen nur aus Zeichen; „symmetrischen“ als Schreibfehler von „asymmetrischen“ (heute ohne Wirkung) | neu |
| Tooltips verrieten Aussagen bei Wahr/Falsch (M03-930, M04-920): dort jetzt keine | alt |
| Formelsammlung und Kurzseiten: mehrere Formeln liefen in einer Zeile zusammen | neu |
| Kurs 3.2 Sternchen im Merksatz (neu), Kurs 4.6 zerfallener Codeblock (alt), Suche zeigte `<em>` (neu) | |
| Lernplan zählte eine leer abgegebene Simulation als gemacht | neu |
| Fehlerdeck nannte einen falschen Grund, warum nichts kommt | neu |
| Einstellungen und Statistik blieben nach Mitternacht beim alten Tag | alt |
| M06-997: volle Punkte, trotzdem „nicht richtig“ bei der dritten Lösung | alt |
| Tastatur: Fokus ging verloren bei Netzplan, Bestätigung und „Mehr“ | teils neu |

## Nicht geändert
- **Themen in der Simulation nach mehreren Prüfungen:** siehe `offen.md`. Der Test in `pruefung.thema.test.ts` legt „frische Fragen gehen vor“ ausdrücklich fest.

## Tests
- 28 neue Tests (`kern/ea1.test.ts`, `schirme/ea1.jsdom.test.tsx`). Auf dem alten Stand waren 22 rot; grün waren dort 4 Gegenproben (richtige Schreibweisen), der Doppelklick (der Knopf ist dort neu) und das leere Feld (im Test zu knapp nachgebaut, nur gemeldet).
- Alle Tests der App: 4.943 grün, 1 rot (Liste der Exporte, danach bewusst ergänzt und grün). Danach liefen Kern und Fragetypen noch einmal.
- Bewertung an beiden Testsätzen wie vorher: Satz 1 2 von 120 zu streng und 17 von 94 zu milde, Satz 2 19 von 121 und 21 von 75.
- Neun Testdateien räumen jetzt auch `sessionStorage` auf; sonst fände der nächste Test eine angefangene Prüfung.

## Grenzen
- Nicht im echten Browser angesehen, das machen EP1 und EP2. `v2/` ist nicht neu gebaut, voller `check.sh` nicht gefahren: KE2.
- Ohne eigenen Test: Fehlerdeck-Text, Lernplan bei 0 %, `<em>` in der Suche, M01-903.
