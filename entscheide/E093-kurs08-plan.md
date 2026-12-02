# E093 – Kurs 08 (WiSo): Plan und vier Nutzer-Entscheide (A59)
**Status:** angenommen (02.12.2026, Nutzer, AskUserQuestion im Orchestrator, Konto gmail) · **Quelle:** BUILD_LOG 355, `docs/plaene/PLAN_KURS08.md` Abschnitt 10

## Kontext
E092 F4 legt Kurs 08 (WiSo) an. Der Opus-Plan `docs/plaene/PLAN_KURS08.md` (Commit dc4558d, gemessen gegen den Baum) stellte vier Fragen.
Der Nutzer hat sie am 02.12.2026 selbst beantwortet (wörtliche Antworten unten).

## Entscheid
1. **E1 – „Was wird aus WISO_SPICK_M08.md?“** → „In Kurs 08 aufgehen, löschen (Empfohlen)“. Beleg: `grep -rn WISO_SPICK tools neu/src check.sh` = 0
   (nichts liest sie); sie deckt nur 38 der 91 Fragen; eine zweite Fassung derselben Sätze ist die B106-Fehlerklasse.
2. **E2 – „Überschneidungen mit Kurs 07/01 …“** → „Nur Vertiefung + Querverweis (Empfohlen)“. Kurs 08 führt nur die WiSo-Vertiefung und verweist für
   die Grunddefinition auf 7.4 bzw. 1.x; alle M08-Fragen zeigen auf 8.x. Beleg: Kurs 07 Z. 472–474 nennt vier der fünf Kosiol-Merkmale;
   Kurs-Verweise prüft `e3_gegenprobe.py --intern`. Eine Definition, eine Stelle.
3. **E3 – „Wie ausführlich soll Kurs 08 werden?“** → „Volles Schema wie Kurs 07 (Empfohlen)“. Beleg: 84 der 91 Fragen stehen auf
   ap2-Wichtigkeit 2–3 (`pool_laden.js`); einheitliches Schema hält die Werkzeuge (`abschnitte()`) gleich. Preis: angenommen 900–1300 Zeilen.
4. **E4 – „Wie soll Kurs 08 ausgeliefert werden?“** → „Zwei Commits, Patch beim 2. (Empfohlen)“. Erst Kurs + Werkzeuge ohne Release, danach die
   91 Verweise mit Patch-Release. Beleg: Kursdateien werden nicht ausgeliefert (`Rueckseite.tsx` Z. 9–12), der `verweis`-Text schon;
   die Reihenfolge ist zwingend (fehlende Datei = still übersprungen).

## Hinweis zum Release
Der Version-Bump beim 2. Commit fährt laut `regeln/git.md` (Lehre 02.12.) die Sitzung, mit der der Nutzer spricht, oder der Nutzer bestätigt ihn
direkt in der Unter-Sitzung; der Brief plant ihn nicht als eigenen Schritt ein, sondern meldet „bereit für Release“.

## Folgen
- Bau nach `docs/plaene/PLAN_KURS08.md` (S1 Werkzeuge ‖ S2a/S2b/S2c Teile ‖ S3 Leitung, 2 Commits); `WISO_SPICK_M08.md` wird dabei gelöscht.
- `aufgaben.json` A59: Plan + E093 fertig, Bau offen.
