# Für Spur C

Eine Zeile je Punkt: Paket, Datei, was fehlt. Kontroll-Pakete arbeiten die Liste ab und hängen unten „erledigt: …“ an; bestehende Zeilen nie ändern.
- simtypen.ts Zeile 21: Kommentar berichtigen, die 6 Struktogramm-/PAP-Fragen sind AP1 mit `ap1` 1, nur nicht in der Simulation (FQ-1, zweiter Entscheid).
- PR1: `puls.sh` Zeilen 8 und 10: `shellcheck` meldet SC2329 und SC2034, dadurch steigt die Ratsche `shellcheck` in `tools/qualitaet_ratsche.py` von 0 auf 2 (gemessen 22.12.2026). `# shellcheck disable=` ergänzen.
- SE1–SE4: `neu/src/huelle/schnappschuss.jsdom.test.tsx`: 6 Schnappschüsse zeigen die alte Stufe (M01-003, M04-052, M03-622, M01-987, Bereiche „ueben“ und „unterricht“). Nach dem Lesen des Diffs erneuern, die Stufen sind gewollt geändert.
- ZF1: `neu/src/kern/zahlen.ts` `zahlAusText`: „1.000 W“ wird als 1 gelesen (Tausenderpunkt mit Einheit dahinter), richtige Antworten gelten als falsch. Die Einheit des Schritts vor dem Lesen abtrennen (wie bei „%“ in `gradeRechenassistent`), mit rotem Test. Betrifft M03-500#s2, M03-503#s1, M03-507#s2/s3, M03-508#s0/s1/s3, M07-501#s0 und die 14 Einträge in `ALTLAST.einheit`; diese danach streichen, keine neuen eintragen. Passt zu BR4.
- ZF1: 15 neue Fragen: feste Zahlen in `verweis.bestand.test.ts` (1664 auf 1679, 1725 auf 1740) und Pool-Sollwerte nachziehen, erzeugte Dateien neu bauen (`fragen-ids.ts`).
- ST4 (gemessen in ZF1): `bewertung.pool.test.ts` „tippbar“ meldet M04-210#l0 seit der Option „{…}“; „…“ steht nicht auf der Tastatur. Etwa „{Zusatz}“ statt „{…}“ schreiben und gegenprüfen.
- X08 für A5: Bilder haben keinen inhaltlichen Alternativtext (`kern/schalter.ts` `bildBeschriftung`: „Zeichnung zur Frage …“). Prüfen, ob sich der Text im SVG (Kastentexte) als Beschreibung ausgeben lässt, ohne die Lösung zu nennen.
- X08 für A3/HA1: Die Lupe (`fragetypen/Bildflaeche.tsx`) füllt nur 92 % der Bildschirmbreite, auf 390 px wächst ein Bild also kaum; 34 Bilder haben dort Schrift unter 8 px. Lösung etwa: Mindestbreite im Zoom und seitlich schieben.
- N1: 10 neue Fragen: `verweis.bestand.test.ts` jetzt 1689 und 1750 (statt 1664 und 1725, ZF1 eingerechnet); erzeugte Dateien neu bauen (`fragen-ids.ts`), Pool-Sollwerte nachziehen.
- ZF1 (gemessen in N1): `neu/src/daten/schema.deckung.test.ts` ist schon ohne N1 rot, 133 statt 129 bekannte Abweichungen; es sind 5 neue und 1 entfallener Eintrag „platzhalter aufloesbar“. Liste nach dem Lesen nachziehen.
- RT2: `neu/src/fragetypen/GanttEingabe.tsx` Zeile 171: „Tag 1 = Projektstart“ steht fest im Text, auch wenn die Achse in Wochen oder Stunden läuft (M01-908, M01-909). Die `einheit` einsetzen, mit rotem Test.
- RT1/RT2: 10 neue Fragen: `verweis.bestand.test.ts` jetzt 1699 und 1760 (vor dem Eintragen messen), erzeugte Dateien neu bauen, Pool-Sollwerte nachziehen.
- RT3: `neu/src/kern/neutypen/diagramm_vergleich.ts` `normKard`: Im Klassendiagramm gilt „*“ nicht als „0..*“, obwohl UML beides gleich setzt (M04-873, M04-804). Nur für die Palette `klasse` gleichsetzen, mit rotem Test.
- RT3: Aggregation und Komposition erwarten die Richtung „vom Teil zum Ganzen“ (`diagramm_paletten.ts` Zeile 92), die Eingabe sagt das nirgends. Hinweis neben „von“ und „nach“ prüfen.
- RT3/RT4: 10 neue Fragen: `verweis.bestand.test.ts` um weitere 10 erhöhen (vor dem Eintragen messen), erzeugte Dateien neu bauen, Pool-Sollwerte nachziehen.
- E1: 8 neue Fragen: `verweis.bestand.test.ts` jetzt 1717 und 1778 (gemessen), erzeugte Dateien neu bauen, Pool-Sollwerte nachziehen.
- RT1 (gemessen in E1): `schema.deckung.test.ts` meldet jetzt 136 statt 129 bekannte Abweichungen, darunter neue Zeilen „netzplan.gewichte“ und „netzplan.vorgaenge“ durch die neuen Netzpläne. Nach dem Lesen nachziehen.
- E1: M02-901, M02-906 und M02-907 bei 390 px ansehen (lange Texte, acht Schritte).
- G1: 2 neue Fälle (FALL-10, FALL-11), jetzt 11 Fälle und 55 Teilaufgaben: `simulation.test.ts` Zeile 274 (9 auf 11) und die Kommentare mit „9 Fälle“ und „45 Teilaufgaben“ nachziehen. Beide Fälle bei 390 px ansehen, das Szenario hat Zeilenumbrüche.
- G2: 2 weitere Fälle (FALL-12, FALL-13), zusammen mit G1 jetzt 13 Fälle und 65 Teilaufgaben; feste Zahlen wie bei G1 nachziehen, beide bei 390 px ansehen.
- G1/G2: `neu/src/schirme/Simulation.tsx` Zeile 282: Zeilenumbrüche im Szenario (FALL-10, FALL-11) gehen verloren, weil das Absatz-Element keine `whitespace-pre-line`-Klasse hat. Lesbar bleibt es, mit Umbruch wäre es übersichtlicher.
- G3: 2 weitere Fälle (FALL-14, FALL-15), insgesamt jetzt 15 Fälle und 75 Teilaufgaben; feste Zahlen wie bei G1 nachziehen, beide bei 390 px ansehen. Für GW1/BR7: Die Simulation zieht jetzt aus mehr Fällen, die Ziehung danach neu messen.
- L04: Kursdatei 04 (4.5 „Weitere Befehle“, 15 Zeilen mit langen Befehlen; 4.7 Klassendiagramme als Textbild, bis 70 Zeichen breit) bei 390 px ansehen: Lassen sie sich seitlich schieben?
- L05: Kursdatei 05 (5.2, Tabelle „Die vier Phasen im Überblick“, jetzt vier Spalten) bei 390 px ansehen.
- L06: Kursdatei 06 bei 390 px ansehen: neue Tabellen in 6.1 (Schadsoftware), 6.4 (Security by Design und Default, inkrementelle Woche mit fünf Spalten, „Welcher Schlüssel wofür“).
- L07: Kursdatei 07 bei 390 px ansehen: neues Bild zum Mehrliniensystem (7.4), Tabelle zur Matrixorganisation (7.4), Unterabsätze in der SLA-Liste (7.1), Muster-Abnahmeprotokoll (7.6).
- L08: Kursdatei 08 bei 390 px ansehen: Tabelle JArbSchG (8.3), Komplementär und Kommanditist sowie Einzelunternehmen und GmbH (8.8), Warnkasten im Listenpunkt (8.3 Urlaub).
