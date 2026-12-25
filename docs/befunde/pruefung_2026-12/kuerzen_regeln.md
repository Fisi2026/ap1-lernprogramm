# Code sicher kürzen: Regeln (Paket KR0, 22.12.2026)

Für CK1–CK3, WK1 und TA1. Grundsatz aus AUFTRAG.md: kürzer nur, wenn es zugleich klarer ist. Keine Zielzahl, „nichts zu kürzen“ ist ein volles Ergebnis.

## 1. Was die Quellen zeigen
- Umbauen heißt: innen anders, von außen gleich. Fehler beheben, schneller machen oder absichern ist etwas anderes und gehört in einen eigenen Schritt (K1).
- Umgebauter Code hatte in 12 Java-Projekten insgesamt seltener Fehler als nicht umgebauter. Am häufigsten folgten Fehler auf „Funktion
  herausziehen“ und „Funktion auflösen“ (K2). Gerade die zwei üblichen Kürzungsgriffe brauchen also den Vergleichslauf.
- Ein Sprachmodell baute 100 Python-Klassen um: Im Mittel bestanden danach 84 % der Tests, und bei 70,7 % der Aufgaben sank der Lesbarkeitswert,
  im Mittel aber nur knapp und statistisch nicht gesichert. Als Grund nennen die Autoren zu viele Hilfsfunktionen und Kurzschreibweisen (K3). „Sieht aufgeräumter aus“ ist kein Beleg.
- Eine falsche gemeinsame Funktion kostet mehr als doppelter Code. Zeichen dafür: immer neue Parameter und Bedingungen für einzelne Aufrufer.
  Der Weg zurück: wieder in die Aufrufer einsetzen, Unnötiges streichen, dann neu schauen (K4). Erst zusammenlegen, wenn mehrere echte Fälle das Muster zeigen (K5).
- Kommentare in Code-Durchsichten zur Verständlichkeit betrafen vor allem fehlende oder schwache Beschreibung (22,3 %), schlechte Namen (20,3 %) und zu lange
  oder verwickelte Abläufe (18,2 %). Vier gängige Prüfwerkzeuge fanden davon weniger als 30 % (K6). Darum urteilt ein fremder Leser, nicht `oxlint`.
- Kleine Schreibweisen wirken: Klammern bei gemischten Rechenzeichen senkten das Zurückspringen der Augen um 47 %. Umgekehrt machte das Aufteilen
  einer Mehrfachzuweisung auf zwei Zeilen das Lesen unruhiger, und das Gefühl der Leser passte oft nicht zur Messung (K7).
- Ein Aufzeichnungstest zeigt nur, dass sich nichts geändert hat, nicht, dass es richtig ist. Er braucht wiederholbare Ergebnisse und deckt nie alle Eingaben ab (K8).
- Seit KI mitschreibt, steigt doppelter Code und sinkt die Wiederverwendung (K9, K10). Darum zuerst nachsehen, ob es die Funktion schon gibt.

## 2. Echte und scheinbare Kürzung
| Echt: weniger zu verstehen | Scheinbar: nur weniger Zeilen |
|---|---|
| toter Zweig, unbenutzter Parameter, Funktion ohne Aufrufer entfällt | mehrere Anweisungen in eine Zeile gezogen |
| zwei Stellen mit derselben Aufgabe **und demselben Änderungsgrund** nutzen eine Funktion | zwei zufällig ähnliche Stellen teilen eine Funktion mit Schalter-Parametern |
| vorhandene Hilfsfunktion statt eigener Nachbau | neue Hilfsfunktion mit nur einem Aufrufer |
| früher Ausstieg statt tiefer Verschachtelung | verschachtelter `? :`-Ausdruck statt `if` |
| Tabelle statt langer Kette gleichartiger Fälle | Kette aus `map/filter/reduce`, die man im Kopf ausführen muss |
| Typ schließt einen Fall aus, die Prüfung zur Laufzeit entfällt | Prüfung entfällt, weil der Fall „nie vorkommt“ |
| Kommentar, der nur den Code nacherzählt, entfällt | Kommentar mit Grund, Messwert oder Entscheid entfällt |

## 3. Regeln für jeden Schritt
1. **Vorher:** GV1-Aufzeichnung frisch ziehen, Tests grün, Zeilen und Bündelgröße notieren. Ohne Netz aus Tests kein Umbau an der Stelle.
2. **Suchen, was es schon gibt:** `grep` nach der Aufgabe, nicht nach dem Namen; zuerst in `neu/src/kern` und `neu/src/lib`.
3. **Ein Griff je Commit.** Kein Fehler wird nebenbei behoben; ein gefundener Fehler bekommt einen eigenen Commit mit rotem Test.
4. **Zusammenlegen** nur bei gleicher Aufgabe, gleichem Änderungsgrund und mindestens drei Stellen; bei zweien nur, wenn sie nachweislich gleich bleiben müssen.
   Braucht die gemeinsame Funktion einen Schalter je Aufrufer: lassen.
5. **Herausziehen** nur, wenn der Name mehr sagt als der Inhalt. **Auflösen**, wenn der Name nichts erklärt.
6. **Nie kürzen:** kalibrierte Werte, Kommentare mit ⛔, Datum, Messwert oder Entscheid, Fehlerbehandlung, Eingabeprüfung, Barrierefreiheit, Riegel. Erzeugte Dateien nicht von Hand.
7. **Nachher:** Vergleich gegen die Aufzeichnung ohne eine Abweichung, alle Tests, `tsc`, `oxlint`, `knip`, Bündel nicht größer. Eine Abweichung ist ein Fehler, die Aufzeichnung bleibt.
8. **Fremder Blick:** Ab 30 geänderten Zeilen urteilt ein Subagent, der das Ziel nicht kennt, in vertauschter Reihenfolge (Fassung 1 und 2, nicht „alt“ und „neu“).
   Nur „klarer“ bleibt; „gleich“ wird zurückgenommen, denn jede Änderung trägt ein Risiko.
9. **Aufhören,** wenn zwei Versuche nacheinander nichts Klareres bringen. Bericht: Zeilen vorher und nachher und was bewusst blieb.

Die Schwelle „drei Stellen“ und die Regel „zwei Versuche“ sind gesetzt, nicht belegt; K4 und K5 nennen bewusst keine Zahl.

## 4. Wo hier nachsehen (gemessen 22.12.2026, ohne Tests und erzeugte Tabellen)
- Größte handgeschriebene Dateien: `kern/generatoren.ts` 631, `schirme/Simulation.tsx` 596, `kern/bewertung.ts` 566, `kern/stand.ts` 517, `schirme/Einstellungen.tsx` 423,
  `schirme/Karteikarte.tsx` 397, `kern/verbuchen.ts` 374, `kern/ziehen.ts` 352. `daten/frage.generiert.ts` (701) ist erzeugt. Größe allein ist kein Grund zum Teilen.
- 19 Funktionen sind länger als 50 Zeilen (Wert aus `tools/qualitaet_ratsche.json`, nicht neu gemessen).
- Rund 36 Zeilen mit zwei `? :` hintereinander (grobe Suche, enthält Fehltreffer): nur lesen, wo die Bedingungen verschachtelt sind.
- Wörtliche Kopien sind selten (AUFTRAG.md Abschnitt 11). Ertrag eher bei gleicher Aufgabe mit anderem Namen.
- `*.gleichheit.test.ts` und `*.mutanten.test.ts` bleiben (`docs/plaene/PLAN_REFERENZ_ABLOESEN.md`).

## 5. Quellen (abgerufen am 22.12.2026)
- K1 Was Umbauen ist und was nicht, nach Fowler und Beck, 16.12.2012: https://dzone.com/articles/what-refactoring-and-what-it-0
- K2 Fehler nach Umbauten, 27.450 Umbauten, arXiv 2505.08005, 12.05.2025: https://arxiv.org/html/2505.08005v1
- K3 Umbau durch GPT-4o, arXiv 2601.13139, 19.01.2026: https://arxiv.org/pdf/2601.13139v1
- K4 Sandi Metz, The Wrong Abstraction, 20.01.2016: https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction
- K5 Kent C. Dodds, AHA Programming, 22.06.2020: https://kentcdodds.com/blog/aha-programming
- K6 Verständlichkeit in Code-Durchsichten, 2.401 Kommentare, IEEE TSE, angenommen 16.08.2024: https://arxiv.org/pdf/2410.21990
- K7 Blickmessung mit 32 Anfängern, Python, Empirical Software Engineering (2023 laut Kennung): https://link.springer.com/article/10.1007/s10664-023-10311-0
- K8 Aufzeichnungstests (Characterization Test): https://en.wikipedia.org/wiki/Characterization_test
- K9 LeadDev über GitClear und GitKraken, 07.07.2026: https://leaddev.com/ai/code-maintainability-plummets-in-the-ai-coding-era
- K10 302.600 KI-Commits, arXiv 2603.28592, Fassung vom 13.10.2026: https://arxiv.org/html/2603.28592

Grenze: K2 und K6 messen Java, K3 und K7 Python, K7 nur Anfänger. Für TypeScript und React wurde keine eigene Messung gefunden.
