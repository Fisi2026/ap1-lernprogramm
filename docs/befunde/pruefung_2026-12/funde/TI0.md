# TI0 – Tippfunktion (22.12.2026)

Gab es vorher nicht: kein Feld, kein Knopf, kein früherer Entscheid dagegen (gesucht in `entscheide/`, `regeln/`, `docs/`).

| Teil | Datei | Was |
|---|---|---|
| Feld | `tools/build_schema.js` | `tipp`, freiwillig, höchstens 160 Zeichen |
| Prüfer | `tools/tipp_regeln.js`, aufgerufen von `validate_pool.js` und `fragenwerkstatt.js` (W32, W33) | lehnt ab: Lösung im Wortlaut, Wort nur aus der richtigen Antwort, zu lang, Umbruch, Platzhalter, Tipp in einem Fall |
| Anzeige | `neu/src/schirme/Tipp.tsx` | Knopf „Tipp zeigen“ über den Antworten, nur vor dem Prüfen; nicht in Simulation und Verlauf |
| Tests | `tipp.jsdom.test.tsx` (6), Gegenprobe des Prüfers (41 Fälle) | dazu `schema.deckung.test.ts` um die sieben schlechten Werte ergänzt |

**Messung am echten Pool:** Tipp „Es ist: <richtige Antwort>“ wird bei 568 von 570 Auswahlfragen abgelehnt.

**Gegenprüfung (Sonnet):** 11 durchgerutschte Fälle, 2 Arten von Fehlalarm, 1 Regel ohne Wirkung und 4 schwache Tests gefunden.
Behoben: Schreibtischtest, Anklickbild, Mehrfachfelder, Kürzel gegen gleiches Wort („WAS“), Schrittfragen, Pflicht- und Kürbegriffe, Proben und Tests.

**Grenze:** Bei 15 Typen (etwa Zuordnung, Reihenfolge, Netzplan, Konsole) steckt die Lösung in einer Anordnung oder in Teilen eines Befehls.
Das erkennt kein Muster; dort meldet W33 „Tipp gegen die Lösung lesen“. Umschreibungen der Lösung erkennt der Prüfer bei keinem Typ.

**Angesehen** bei 390 und 1280 px mit einem Probetipp (M01-004, nicht im Pool): kein seitliches Schieben, mit Tastatur bedienbar.
Der Tipp verändert weder Bewertung noch Fehlerdeck.

**Voller Testlauf `neu/`:** 27 rot von 4.029, gleich viele wie vor TI0 (Zahl aus BR6, `fuer_c.md`); keiner davon betrifft die Tipps. Sie sind Arbeit für KX1.
