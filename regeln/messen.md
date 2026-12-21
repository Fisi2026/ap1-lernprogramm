# regeln/messen.md – MESSEN: Wächter, Gegenproben, Messwerkzeuge und Kennzahlen (Regelkern)

**Wann lesen:** GANZ, Pflicht vor jedem Wächter, jeder Prüfung, Gegenprobe oder jedem Messwerkzeug – und vor jeder Kennzahl, Quote oder Mengenaussage.
**Regelkern** (A156, 21.12.2026): hier steht jede gültige Regel knapp. Anlass, Messung, Wortlaut der Nutzer-Entscheide und Geschichte
stehen wörtlich in `regeln/belege/messen.md` – nur lesen, wenn eine Regel geändert, angezweifelt oder im Einzelfall ausgelegt wird.
`(Beleg: B-messen-<nr>)` zeigt auf den Block dort. ⛔ Neue Regel: Kernsatz hier + Beleg-Block dort am Ende (Wächter 4e21, `tools/regelkern.py`).
Diese Datei trägt keinen Stand (der steht in den Standzeilen von `START_PROMPT.md`). Ein Datum ist das des Belegs; ohne Datum: vor dem 11.10.2026.

## 1. Empfehlung, Rückfrage, Aussage
- Jede Empfehlung wird VOR dem Aussprechen gemessen und geprüft und nennt ihren Beleg (Nutzer 10.10.2026). (Beleg: B-messen-12, B-messen-13)
- Vor jeder `AskUserQuestion` mit Optionen messen: „(Empfohlen)“ steht zuerst, seine Beschreibung nennt den Beleg (Befehl oder Datei mit Ergebnis),
  die anderen nennen ihren Preis; ohne gemessene Empfehlung keine Optionsfrage. Verankert als `[regeln]`-Zeile im Hook `tools/plugin/fisi/hooks/limits.ts`,
  Probe `tools/plugin/limits_probe.mjs` Fälle I (01.12.2026). (Beleg: B-messen-17)
- „Es fehlt X“ (26.09.2026): die Suche über das ganze Repo (inkl. `neu/src`) zeigen; einen Zustand aus der Doku vor dem Melden messen. (Beleg: B-messen-10, B-messen-11)
- Eine Versionsangabe in der Doku ist ein Messwert von damals: vor dem Umsetzen eines notierten Versionssprungs die Release-Seite aufrufen. (Beleg: B-messen-07)
- Ein Satz über die eigene Werkzeuglage ist eine Vermutung, kein Blocker: z. B. erst jsdom versuchen, bevor „nur im Browser klärbar“ stehen bleibt (25.08.). (Beleg: B-messen-16)

## 2. Kennzahlen und Messwerte
- Erst prüfen, WORÜBER eine Kennzahl mittelt: ein Wert innerhalb einer Sitzung beantwortet keine Frage über Wochen (B149, 10.09.). (Beleg: B-messen-04)
- Eine Kennzahl, die man nicht erklären kann, ist noch kein Befund: vor dem Melden oder Korrigieren prüfen, ob das Verfahren misst, was der Satz behauptet (30.07.). (Beleg: B-messen-16)
- Ein sinkender Anteil ist keine Verbesserung: den Zähler lesen, nicht die Quote; ein Ziel darf nicht durch Hinzufügen erreicht werden. (Beleg: B-messen-09)
- Gebiets-Wächter: jede neue Frage außerhalb von A4 senkt dessen Anteil. Bei größerem Zuwachs vorher nachrechnen; Gegenmittel ist Verteilung, nicht Schwellensenkung. (Beleg: B-messen-08)
- Zeichen nie schätzen: Kandidaten in ein Skript schreiben, Längen ausgeben lassen, dann einsetzen; Zielfenster: `python3 tools/opt_ersatz.py --zeige <ID>` (28.07.). (Beleg: B-messen-16)

## 3. Wo und wie gemessen wird
- Wer die App misst, misst in der App: ein Nachbau (`require`, falscher Nenner, Endzustand statt Entstehungszeitpunkt) misst, was man sich denkt. (Beleg: B-messen-03)
- Wer eine Messung widerlegt, sucht ihren Wortlaut in den Werkzeugen – sonst verdeckt er dort als Begründung die Ursache weiter. (Beleg: B-messen-03)
- Verhaltensproben: erst den Istwert ausgeben, dann behaupten; Beschriftung, Klassenname, Messzeitpunkt nicht annehmen; dort messen, wo der Zustand
  entsteht (30.07.). (Beleg: B-messen-16)
- Messskripte fragen erst, dann prüfen sie (z. B. `git status` vor der Prüfung auf `.git/index.lock`). Ein Umgebungsbefund ist eine Momentaufnahme. (Beleg: B-messen-16)
- Eine Wartezeit im Code bekommt die Messung daneben, gegen die sie gewählt wurde. Erst die Ursache messen, dann skalieren (mehr Parallelität war nicht die Antwort). (Beleg: B-messen-16)
- Mess-Konfigurationen liegen dort, wo die echte liegt. Zeitmessreihen auf dem PC: vor jedem Lauf die CPU-Last lesen (`LoadPercentage`), Läufe unter
  Fremdlast verwerfen statt mitteln (14.10.2026). (Beleg: B-messen-15)

## 4. Messwerkzeuge
- Ein neues Messwerkzeug ist erst geprüft, wenn es an einem Fall mit bekannter Antwort richtig lag. (Beleg: B-messen-05)
- Jedes neue Mess- oder Prüfwerkzeug bekommt `--probe` und läuft ZUERST damit an ≥ 5 Fällen mit bekannter Antwort – darunter Grenzfälle (leer,
  Höchstwert, Sonderzeichen, der Fall, der die Regel gerade nicht erfüllt) und mindestens einer, der rot sein muss; erst dann über den Bestand
  (Nutzer 11.10.2026). Ein vorhandenes `--selbsttest` mit denselben Fällen zählt. Die Probe steht im Werkzeug, nicht in `_to_delete/`.
  Muster: `tools/vorlauf.sh --probe`, `tools/entscheide.py --probe`. (Beleg: B-messen-14)
- Ein Werkzeug, das in den Ordner schreibt, den es liest, zweimal fahren. Anwesenheit prüfen heißt nicht Menge prüfen (B151). (Beleg: B-messen-06)
- Bevor man ein Werkzeug verdächtigt, prüft man den Prüffall. (Beleg: B-messen-16)
- Vor dem Schreiben eines Messskripts `node tools/pool_query.js` ohne Argument aufrufen (z. B. `laengen [modul]`: Tell-Treffer und überlange
  Distraktoren mit Zielfenster, aus derselben Quelle wie die Wächter). (Beleg: B-messen-16)
- Frage auf Vollständigkeit prüfen: `svg` mitlesen (`typ: "bild"` trägt den Auszug dort); das Lösungsfeld allein sagt nicht, was gefragt war. (Beleg: B-messen-16)
- Firmennamen mit `node tools/pool_query.js firmen` messen, nicht mit `grep` (Fehltreffer); es zeigt seine Ausnahmen, `check.sh` 4e3 hält den Stand. (Beleg: B-messen-16)

## 5. Wächter und Tests
- Eine Prüfung, die würfelt, ist keine Prüfung. (Beleg: B-messen-01, B-messen-02)
- Eine Regel, die nur in der Doku steht, wird gebrochen: wer sie zweimal verletzt hat, baut sie in das Werkzeug. (Beleg: B-messen-16)
- Bei jedem neuen Wächter fragen: Was tut jemand, der ihn grün bekommen will, und ist das erwünscht? Ein einseitiger Wächter (auch eine Toleranz)
  erzeugt den Fehler in der Gegenrichtung – zwei, die ein Fenster aufspannen, sind sicherer. (Beleg: B-messen-16)
- Ein neuer Wächter braucht einen Fall, den NUR er fängt; die Gegenprobe muss alte und neue Regel trennen. Eine Toleranz steht neben der exakten
  Prüfung, nicht in ihr (`L.gradeLueckeTolerant` ruft nur `lueckentext`; 04.08.). (Beleg: B-messen-16)
- Testdaten gehören in den Test, in EINE Datei (`tests/_m09fixture.js`); Themen und Grenzwerte aus der Konstante lesen, nicht danebenschreiben. (Beleg: B-messen-16)
- Ein Prüfwert, der den geprüften Wert dupliziert, misst irgendwann etwas anderes: Fixtures aus der Konstante rechnen; eine Quelle für Grenzwerte
  (`laengen_ausnahmen.json` `grenzwerte`). (Beleg: B-messen-16)
- Bestandsentscheide gehören in eine Datei (`laengen_ausnahmen.json`), nicht in Prosa; Eintrag nur mit Nutzer-Entscheid, Datum und Begründung. (Beleg: B-messen-16)
- Ein Kommentar, der eine Herkunft behauptet, ist kein Generator: führen zwei Dateien denselben Text, erzeugt ihn ein Skript oder ein Wächter vergleicht. (Beleg: B-messen-16)
- Nach einem klassenweiten Griff nach der zweiten Schreibweise suchen; die Gegenprüfung darf nicht die sein, an der sich die Korrektur orientiert hat. (Beleg: B-messen-16)
- Vor jeder Löschung einer Frage auch fragen, was daran hängt: Bilder, Fragetypen, Stufen, Gebietsanteile (04.08.). (Beleg: B-messen-16)
- Beim Löschen immer WAS und WARUM in denselben Satz – auch bei vorab erlaubten Löschungen. (Beleg: B-messen-16)

## 6. Gegenproben und Sabotage
- Sabotage und Gegenproben NUR an Probe-Dateien oder in einem Wegwerf-Klon (`git clone file://…`), nie am Arbeitsbaum (14.10.2026). Muster:
  `tools/architektur_probe/`, `neu/werkzeug/as_probe/`. (Beleg: B-messen-15)
- Eine Gegenprobe braucht die Zusicherung, dass sie stattgefunden hat: „grün nach Sabotage“ heißt zuerst die Sabotage prüfen, nicht den Test. (Beleg: B-messen-16)
- Für Suiten `bash tools/sabotage.sh` statt Handarbeit (30.07.): bricht ab, wenn das Muster nicht genau einmal vorkommt, stellt per `trap` her, rc 0 nur
  bei ROTER Suite. Es ändert den Baum, in dem es läuft – also nach der Regel darüber im Wegwerf-Klon; für `neu/src/kern` (vitest) kann es nichts. (Beleg: B-messen-16)
- Grün ist nicht immer das Kriterium: vor jeder Beschleunigung fragen, was ein zu früher oder zu kleiner Lauf MELDEN würde; meldet er weniger Fehler,
  eine Abdeckungszahl messen (z. B. geprüfte Knoten) und danach gegenproben, dass die Suite noch beißt. (Beleg: B-messen-16)

## 7. Alte App und alte Umgebung (nur dort anwenden)
- Alte App (`referenz/`): Aktionsknopf ist `#btnAktion` im globalen `#actionbar`, nicht in `#main`; Optionen `#main button.opt`; `f._beantwortet = true`
  genügt nicht, nur Durchklicken erzeugt den Zustand. Befunde in eine Datei schreiben, nicht auf stdout. (Beleg: B-messen-16)
- Suiten nur über `bash tools/suite.sh <name>` (`node tests/test_x.js` direkt findet `NODE_PATH` nicht). (Beleg: B-messen-16)
- Sandbox mit 45-s-Grenze und Mount: voller Lauf = `check.sh block start` → `weiter` … → `ende`; fehlt der Spiegel (`umgebung.sh`), ist der erste
  Suiten-Lauf ein Aufwärmlauf; das Spiegeln von `node_modules` braucht einen zweiten Lauf; `tools/umgebung.sh` und `git status` in einem Aufruf.
  Bricht `suite.sh` mit „Spiegel unvollstaendig“ ab: erst `ls -ld /tmp/ap1_*` (fremder Benutzer), dann `CHECK_NM_SPIEGEL`, `CHECK_WORK`,
  `SUITE_WORK` alle setzen. Bekommt ein Skript so einen Ausweg-Schalter, braucht ihn jedes andere für dieselbe Aufgabe auch. (Beleg: B-messen-16)
