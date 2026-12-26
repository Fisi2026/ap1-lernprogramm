# Zugprobe Fragenqualität – 10.12.2026 (ZWISCHENSTAND, alle fünf Berichte eingegangen)

Plan und Nutzer-Entscheide: `docs/archiv/plaene/PLAN_ZUGPROBE.md`. Geprüft gegen main 321312b. **Noch nichts am Pool oder Code geändert.**

| Teil | Stand | Rest |
|---|---|---|
| P1 Antwortmuster | fertig | Genus-Hinweise, Katalog 04.02/04.08 |
| P2 Richtigkeit | fertig: 250/250 + 9 Fälle, 0× Schwere 1, 18× Schwere 2, 22× Schwere 3 | – |
| P3 Rechnen/Bewertung | Teilbericht | Freitext in eigenen Worten, Lücken/Konsole, mc-Rechnungen, Generatoren, Simulation |
| P4 Aussehen | fertig | Sprache 225/250 nur per Skript |
| P5 Verständlichkeit | Teilbericht, 149/250 | 101 IDs (`zugprobe_2026-12/probe_P5_rest.json`), 3 Funde Schwere 2 ohne zweiten Prüfer |

Einzelberichte und Rohdaten: `docs/befunde/zugprobe_2026-12/`. P2 steht nur dort (`befund_P2.md`).

## Stand 11.12.2026 (BUILD_LOG 408)
Umsetzung abgeschlossen: Rechnen 159/159 + 249/249 ohne Lösungsfehler, Bewertung, Prüfregeln, 33 SVG-Bilder, Pool-C-Rest (`zugprobe_2026-12/umsetzung_*.md`). Offen: Release, danach A132.

## Als Nächstes
1. ✅ **Erledigt 10.12.2026, BUILD_LOG 405** (dazu Zusatzfund M08-105; „35“ ≠ „35.000“ behoben, Nutzer-Entscheid). **Ohne Rückfrage beheben** (Plan): P2 Klasse `loesung` (13), `tippfehler` (M03-008 samt Kurs `03_…md:748`, M06-740), `verweis` (M02-204, M07-417); P4 Klasse `tippfehler` (6: M03-930, M04-206, M04-106, M04-051, M04-514, M04-108). P5 nennt M01-512 und M04-033 „tippfehler“ – vorher prüfen, beides ändert eher Inhalt als Tippfehler.
2. Reste P3 und P5 prüfen lassen.
3. Übersichtsseite (Artifact), Rest dem Nutzer vorlegen, Prüfregeln vorschlagen, EIN Release (Bump erfragen). Danach A132 Antwortlängen, M08 zuerst.

## Offene Frage an den Nutzer (gestellt, unbeantwortet)
`neu/src/kern/bewertung.ts:79` schneidet „.000“ ab: „35“ gilt als richtig für „35.000“ (12 Fragen laut P3, Codezeile von der Leitung nachgesehen). Mit den Korrekturen beheben oder erst nach der Übersicht? Berührt den Entscheid vom 04.08. zum Tausenderpunkt (Kommentar Z. 68–71).

---

## Befund P1 – Antwortmuster (Zugprobe, 10.12.2026, Stand main 321312b)

### Zusammenfassung
- Geprüft per Skript: 1513 Fragen + 9 Fälle (1179 Auswahl-Einheiten). Selbst gelesen: 49 Fragen aus M01–M08. Nichts im Repo geändert.
- Schwere 1: 0 · Schwere 2: 7 (Muster, die die Lösung verraten) · Schwere 3: 4.
- Stärkste Muster: **mc: 2.-längste Option wählen = 60 % statt 25 %** (bekannt, E096 F6) · **mc mit genau EINER Klammer-Option: diese ist zu 84 % richtig** (73/87, neu)
  · **matrix: Element i → Feld i löst 16 von 25 Fragen ganz** (App mischt nicht, neu) · **mtf: Aussage 1 ist in 17/18 wahr** (nicht gemischt, neu)
  · **Zahlenantworten: 2.- oder 3.-größter Wert in 70 von 81** (86 % statt 50 %).
- Gemischt wird in der App: mc, mehrfach, dropdown (Zahlenlisten absichtlich aufsteigend), szenario2, zuordnung (Auswahlliste), beschriftung, baukasten, reihenfolge; auch Simulation (gleiche Komponenten, ein Mischer je Lauf). NICHT: matrix-Elemente, mtf-Aussagen.
- Prüfregeln (Vorschlag, Ratschen in `tests/test_didaktik.js`, nur sinkend): R-A Klammer-Anteil richtig/falsch · R-B Matrix/MTF mischen (Code + Test) · R-C Rang richtiger Zahlen · R-D „weil/damit/nur“ in Distraktoren · bestehende Rang-2-Ratsche.
- Agent `pruefer` nicht eingesetzt: alle Funde sind Zählungen/Codestellen, keine Urteile über eine einzelne Lösung. Kontextgrenze 50 % erreicht, Bericht deshalb knapp.

### Funde
| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |
|---|---|---|---|---|---|---|
| P1-01 | Position | 2 | matrix: Elemente stehen in Poolreihenfolge = Reihenfolge der Felder. 16/25 haben Quadranten aufsteigend (weitere 4× „1032“). „i-tes Element → i-tes Feld“ trifft 78/108 Elemente (Zufall ~25 %). | `neu/src/fragetypen/Matrix.tsx:306-325` (kein useMischer); gelesen M01-702, M02-702, M05-702, M06-951, M07-950, M08-343: alle 0,1,2,3 | Poolreihenfolge → Elemente beim Anzeigen mischen (Wert bleibt Ursprungs-Index, wie Zuordnung) | frage-nutzer |
| P1-02 | Position | 2 | mtf: Aussagen nicht gemischt. Wahr je Position: 1. 17/18 · 2. 14/18 · 3. 9/18 · 4. 11/18 · 5. 0/7. | `Einfach.tsx` Mtf: `aussagen.map` ohne Mischer | Anzeige mischen | frage-nutzer |
| P1-03 | Länge | 2 | mc: richtige Antwort ist fast nie die längste (2,1 %) oder kürzeste (15,7 %), sondern die 2.-längste: 60,3 % (n=565; ab 25 Z. 62 %). Je Modul M07 52 % … M08 80 %; Stufe 4: 71 %. Folge der Regel „ein Distraktor länger“. | `m.js`; `pool_query.js laengen` Teil 3 | Bereits entschieden (E096 F6, nach der Prüfung, M08 zuerst) | frage-nutzer |
| P1-04 | Wortwahl | 2 | Klammern (Abkürzung ausgeschrieben, Erläuterung) stehen v. a. bei der richtigen: mc 21,8 % richtig vs 7,8 % falsch; genau eine Klammer-Option → 73/87 = 84 % richtig. mehrfach: „Option mit Klammer“ 93 % statt 64 % (n=41); szenario2 75 % statt 33 % (n=12). | gelesen u. a. M01-102, M02-107, M03-002, M04-011, M05-010, M06-042, M07-201, M08-010, M08-101: Tell bestätigt | Klammerzusatz in mindestens einen Distraktor setzen oder bei richtiger streichen; mit der Längenrunde erledigen | frage-nutzer |
| P1-05 | Wortwahl | 2 | Distraktoren tragen Begründungen („weil“, „damit“, „um … zu“): mc 25,4 % falsch vs 9,9 % richtig (streichen → 46 % statt 25 %, n=201); szenario2 30,4 vs 7,4 % (→ 60 % statt 33 %, n=29). | gelesen M03-036, M04-014, M07-019, M06-079 | Begründungen gleich verteilen | frage-nutzer |
| P1-06 | Wortwahl | 2 | Absolute Wörter (nur, alle, immer, nie, kein, ausschließlich, beliebig…): mc 36,6 % falsch vs 20,4 % richtig (streichen → 37,5 %, n=343); mehrfach 32,8 vs 15,1 % (→ 68 % statt 58 %). Genau eine Option ohne Absolutwort/Begründung (118 Fragen) → 64 % richtig. mtf: mit Absolutwort 44 % wahr, ohne 75 %. | gelesen M08-006, M08-101, M01-208, M04-033, M07-107 | „Nur/immer“ aus Distraktoren nehmen bzw. auch in richtige Aussagen | frage-nutzer |
| P1-07 | Zahlen | 2 | Reine Zahlenoptionen (81): Rang nach Wert 1.:4 · 2.:33 · 3.:37 · 4.:7. Größten und kleinsten streichen = 86 % richtig im Rest (43 % je Tipp statt 25 %). Im dropdown sichtbar, weil aufsteigend sortiert (56 Listen). | `m.js`; gelesen M01-002, M01-481, M07-102, M08-608 (Mitte), M03-033, M03-717, M06-018, M04-036 | je Rang ~25 %: in ~20 Listen Distraktoren so ändern, dass richtig = größter/kleinster Wert | frage-nutzer |
| P1-08 | Anzahl | 3 | mehrfach (144): 3 richtig 98×, 4 richtig 42×, 2 richtig 4×, nie 1/5/6; „3 von 6“ 55×. Wer „die Hälfte (gerundet)“ ankreuzt, liegt bei 96/144 in der Anzahl richtig. Längenstrategie wirkt nicht (60 % = Zufall). Alles ankreuzen bringt im Schnitt 27 % Teilpunkte (`teilpunkte.ts:75-81`: Treffer − Fehlgriffe). | `m.js` | Streuung 2–4 ausgleichen (mehr Fragen mit 2) | frage-nutzer |
| P1-09 | Anzahl | 3 | mtf: 51/79 wahr (65 %); je Frage immer 2 oder 3 wahr, nie 0/1/alle. | `m.js` | Ziel ~50 %, vereinzelt 1 oder alle wahr | frage-nutzer |
| P1-10 | Verteilung | 3 | AP1-Themenkreise ungleich: je Katalogpunkt 18 Fragen (04.05, 07.04, 03.03 ≈17) gegen 1 (04.03 Softwareauswahl 8, 06.02 Schutzbedarf 6, 07.03 Umsetzungsvarianten/Ticket 6, 07.05 Veränderung 15 bei 9 Punkten). **04.02 Hardwareauswahl und 04.08 relationale Datenbanken: 0 Fragen mit diesem Tag** – Inhalt kann unter 03.x/anderem Tag liegen (angenommen, nicht gelesen). A4 „Einweisen“ nur 72 = 5,8 % von AP1. | Zählung `wichtigkeit.grund` T1-xx.yy (1231 von 1247) gegen `Buch/katalog/katalog_teil1.json` (176 Punkte). Katalog nennt keine Gewichte je Themenkreis (grep „%“: nur 20 % AP1 gesamt) | erst 04.02/04.08 mit `abdeckung.py` nachlesen; Ausbau bei 06.02, 07.03, 04.03 | frage-nutzer |
| P1-11 | Rechnen vs Wissen | 3 | 30 von 145 Rechenfragen ohne Rechenzeile („Zahl = Zahl“, Regex) in erklaerungKurz/Lang. | IDs: M01-008 M01-107 M01-501 M01-513 M01-514 M01-539 M02-006 M02-101 M03-009 M03-120 M03-531 M03-533 M03-541 M03-544 M03-727 M04-942 M04-943 M04-944 M04-945 M04-950 M07-010 M07-115 M07-536 M07-537 M07-543 M03-760 M03-761 M02-760 M07-760 M03-908 – **nicht gelesen** (Kandidaten, an P3) | Rechenweg ergänzen, wo er fehlt | frage-nutzer |

### Ohne Befund (gemessen)
- Länge: mehrfach 60,4 % = Zufall 60,1 %; dropdown 24,3 = 24,7 %; szenario2 38 % vs 33 %; bild 27 vs 26 % (n=28).
- Wortwiederholung Frage↔richtige Antwort: mc 28 % vs 25 % (eindeutiges Maximum, n=243); bei Vorsprung ≥ 2 Wörter 40 % (n=60, schwach, kleine Menge).
- „weiche“ Wörter (kann, meist …), Verneinung, Komma: kein Gefälle.
- „alle/keine der genannten“: keine Sammel-Option (3 Regex-Treffer, alle normaler Satz).
- Grammatik: 59 Fragen mit Artikel direkt vor der Lücke – ob Optionen am Genus scheitern, **nicht geprüft**.
- Positionsverweise in Erklärungen („erste Antwort“): 1 Treffer M07-006, Fehlalarm („erste Antwort auf ein Ticket“).
- fehlersuche: letzte Zeile fehlerhaft 9/29 (31 %) vs Zufall 23 % – gering.
- zuordnung: 123/144 sind 1:1, davon nur 17 ohne Zusatz-Distraktor.

### Rechen- gegen Wissensfragen
| | n | Stufe 1/2/3/4 (%) | Fragetext (Median Z.) | Erklärung kurz/lang | mit Rechenzeile |
|---|---|---|---|---|---|
| Rechnen (rechenassistent, kalkulation, trace, Feld `rechner`) | 145 (9 AP2) | 0/21/57/22 | 217 | 121/416 | 79 % |
| Wissen | 1368 (257 AP2) | 14/38/38/11 | 152 | 150/537 | 6 % |

Rechnen: M03 56, M04 24, M02 22, M07 19, M01 15, M06 9, M05/M08 0. Keine Rechenfrage Stufe 1 (Einstieg fehlt). Antwortmuster: siehe P1-07.

### Stufen und Teile
Stufe 1–4: 187 / 546 / 595 / 185. AP1 1247 (82 %), AP2 266 (18 %). AP1-Gebiete: A1 14,2 · A2 21,7 · A3 40,6 · A4 5,8 · A5 17,7 % (`tools/gebiete_stand.py`). M05 klein (65), Stufe 3+4 dort 21.

### Vorschläge für automatische Prüfregeln
1. **Code:** matrix/mtf über `useMischer`; Test „angezeigte Reihenfolge hängt am Mischer“ (P1-01/02).
2. `test_didaktik.js`: Ratsche „einzige Klammer-Option ist richtig“ (heute 84 %, Ziel ≤ 40 %).
3. Ratsche „Anteil Begründungs-/Absolutwörter falsch minus richtig“ (heute +15,5 / +16,2 Punkte, Ziel ≤ 5).
4. Ratsche „richtige Zahl ist 2./3. nach Wert“ (heute 86 %, Ziel ≤ 60 %).
5. mtf-Anteil wahr 40–60 %; mehrfach: kein k mit > 50 % Anteil (heute k=3: 68 %).
6. Alle Ratschen VOR der Längenrunde einbauen, sonst entsteht beim Umschreiben das nächste Muster (Lehre `regeln/messen.md` „einseitiger Wächter“).

### Nicht geprüft / Rest
Genus-Hinweise (59 Fragen) · Inhalt zu Katalog 04.02/04.08 · die 30 Rechenfragen aus P1-11 · hotspot-/kreuztabelle-Muster nur gezählt (kreuztabelle 8/17 genau ein Kreuz je Zeile).

Messskripte: Scratchpad der Sitzung (`m.js`, `m2.js`); Regexe: Absolut = immer|nie|alle|nur|kein…|jede…|stets|ausschließlich|grundsätzlich|automatisch|vollständig|garantiert|zwingend|sofort|beliebig|lediglich|komplett|sämtliche; Begründung = weil|da|damit|sodass|um … zu.

---

## Befund P3 (zp-rechnen), 10.12.2026 – TEILBERICHT (Abbruch an der 50-%-Kontextgrenze)

### Zusammenfassung
- Geprüft: rechenassistent 27/27 (inkl. Varianten M02-535/M04-538, teils nur Auszug), kalkulation 23/23, trace 24/24 nachgerechnet (von Hand): **keine falsche Rechen-Lösung**.
- Zufallsaufgaben: je 4000 Ziehungen, keine negativen Werte (außer gewollt M07-760), keine offenen Platzhalter.
- Bewertung mit echten Funktionen aus `neu/src/kern` gemessen: Eingabeformate, Teilpunkte mehrfach/zuordnung/reihenfolge (alle), Stichwortsalat freitext/erklaeren (151/151).
- Funde: Schwere 1: 3 · Schwere 2: 5 · Schwere 3: 2.
- Muster: Fehler sitzen nicht im Pool, sondern im Eingabevergleich (Text statt Zahl).
- Prüfregel-Vorschlag: Test „jede Zahl-Lösung wird ohne Tausenderpunkt angenommen, gekürzt abgelehnt“ + „jede Lösungszelle ist auf der Tastatur tippbar“.
- Code-Verhalten ist per Lauf belegt; **kein Fund vom Agenten `pruefer` gegengelesen**.

### Funde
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

### NICHT geprüft (Rest für eine Folgesitzung)
1. freitext/erklaeren in eigenen Worten (richtige Antwort als falsch?): Stichprobe 64 liegt fertig in `P3_freitext_stichprobe64.txt`, keine Antwort getestet. Gemessen nur: alle 151 Musterlösungen gelten als richtig.
2. lueckentext (21) und konsole (24): fehlende Schreibweisen/Befehle.
3. mc/bild/dropdown/fehlersuche u. a. mit Rechnung: nachrechnen.
4. „generator“: `neu/src/kern/generatoren.ts` (Grenzfälle).
5. Prüfungssimulation (Punkte, Zeit, Note, Fälle), 9 Fälle.
6. Rundungsabweichung exakt gerechnet vs. App-Zwischenrundung nicht systematisch gemessen.

Messwerte roh: `P3_messwerte.txt` (gleicher Ordner). Repo unverändert (Testdateien entfernt).

---

## Befund P4 (zp-aussehen) – Aussehen, Sprache, Bedienung

### Zusammenfassung
- Im Browser (Live-Seite, `#frage=ID`, bucht nicht): **250/250** bei 1280×800 und 1024×768 dunkel (vor und nach „Aufgeben“), **250/250** bei 390 px im hellen Design. Automatisch gemessen, nicht 250-mal angesehen.
- Bilder: alle 23 Bild-/Hotspot-/Beschriftungsfragen als Übersicht angesehen (9 hotspot, 6 beschriftung, 8 bild) – alle zeichnen vollständig; im dunklen Design liegen sie auf hellem Grund und sind lesbar (M01-991 auf der echten Seite bestätigt). Einzige Schwäche: kleine Diagrammschrift.
- Darstellung: 0 Seitenüberlauf (alle drei Breiten), 0 Konsolenfehler, 0 nicht ladende Fragen. Dunkel (1280) Kontrast nur bei 7 Rechenfragen unter 4,5.
- Sprache: **nur 25/250 ganz gelesen** (Block M03-994 … M04-594). Für die übrigen 225 nur Skript: Doppelwörter, Satzzeichen, Wörter, die im Pool genau einmal vorkommen (1320, gelesen). Grammatik dort NICHT geprüft.
- Tastatur: 21 Typen je 1 Frage – kein anklickbares Element ohne Fokusmöglichkeit (gemessen per DOM, Tab-Reihenfolge nicht durchgespielt).
- Funde: Schwere 1: 0 · Schwere 2: 0 · Schwere 3: 14 Zeilen (6 Tippfehler, 8 für den Nutzer). Keine Lösung betroffen, daher kein `pruefer`.
- Prüfregeln-Vorschläge: (a) alte Rechtschreibung als Wortliste (numerier, plazier, daß); (b) SVG-Schrift: kleinste gerenderte Größe bei 1024 px ≥ 9 px.

### Funde

| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |
|---|---|---|---|---|---|---|
| M03-930 | Sprache | 3 | alte Schreibung | `erklaerungLang` | „numeriert Segmente“ → „nummeriert Segmente“ | tippfehler |
| M04-206 | Sprache | 3 | Grammatik | `musterloesung`, letzter Punkt | „wird MitarbeiterID als Fremdschlüssel gespeichert, die auf die Mitarbeiter-Tabelle verweist“ → „…, der auf die Mitarbeiter-Tabelle verweist“ | tippfehler |
| M04-106 | Sprache | 3 | Komma fehlt | `erklaerungKurz` | „Die while-Schleife läuft solange x > 2.“ → „Die while-Schleife läuft, solange x > 2.“ | tippfehler |
| M04-051 | Sprache | 3 | schiefer Satz (nicht der Test fällt auf) | `erklaerungLang`, 1. Punkt | „Ein Test mit Beispieldaten fällt also nicht auf.“ → „Bei einem Test mit Beispieldaten fällt der Fehler also nicht auf.“ | tippfehler |
| M04-514 | Sprache | 3 | Abkürzung ohne Leerzeichen | `erklaerungKurz` | „z.B.“ → „z. B.“ | tippfehler |
| M04-108 | Sprache | 3 | Abkürzung ohne Punkt | `erklaerungLang` | „-2 Mrd bis +2 Mrd.“ → „-2 Mrd. bis +2 Mrd.“ | tippfehler |
| M04-205 | Verständlichkeit | 3 | ungelenke Fragestellung | `frage` | „…repräsentiert der Primärschlüssel einer Tabelle welche zwei Eigenschaften?“ → „Welche zwei Eigenschaften hat der Primärschlüssel einer Tabelle?“ | frage-nutzer |
| M04-206 | Bedienung | 3 | „Zeichnen Sie ein Mini-ER-Modell“, Antwort ist aber ein Textfeld | `frage` | „Zeichnen Sie“ → „Beschreiben Sie“ | frage-nutzer |
| M01-481, M01-486 | Bild, 1024 px | 3 | Diagrammschrift ca. 5,7 px (1280: 7,3–7,6 px). Vergrößern-Knopf funktioniert (M01-481 geprüft, 918 px) | SVG-Messung; Screenshot M01-481 | Schrift im SVG größer | frage-nutzer |
| M05-009, M02-117, M08-335, M04-591, M01-054 | Bild, 1024 px | 3 | Diagrammschrift 7,1–8,9 px | SVG-Messung | wie oben | frage-nutzer |
| M01-510, M02-943, M03-314, M03-941, M07-942, M01-050 | Darstellung | 3 | Tabelle/Diagramm nur mit Querscrollen: 1280 px M01-510 (66 px), M02-943 (31), M03-314 (88); 1024 px bis 210 px (M03-314), dazu M03-941, M07-942, M01-050 | scrollWidth − clientWidth | Spalten umbrechen lassen | frage-nutzer |
| M01-501, M01-513, M01-539, M02-535, M03-727, M03-908, M07-760 | Kontrast | 3 | Einheiten-Beschriftungen („Tag“, „Punkte“) in Rechenfeldern: 2,3–2,6 dunkel, 1,9–2,0 hell (Soll 4,5) | Farbmessung; nicht per Screenshot bestätigt | Farbe der Einheit ohne Zusatz-Abschwächung | frage-nutzer |
| App (81 der 250) | Kontrast hell | 3 | Zeile „Diese Bedienhilfe nicht mehr z…“ 4,3 statt 4,5 | Farbmessung | etwas dunkler | frage-nutzer |
| App | dunkles Design | 3 | Bildlaufleiste der Karte erscheint hell/weiß | Screenshot M07-219, 1280 dunkel | `color-scheme: dark` setzen (Ursache angenommen) | frage-nutzer |

### Ohne Fund
- Schmal (390 px, hell): kein waagrechter Seitenüberlauf, nichts ragt rechts hinaus (innen scrollende Bereiche nicht gezählt).
- Sehr lange Texte (größte Karten: M02-313 ca. 3300 Zeichen, M06-621, M03-790, M03-848): nichts abgeschnitten (kein `overflow:hidden`-Verlust gemessen).
- Hotspot-Klickflächen (M01-510, M03-052, M03-702, M03-970, M03-975, M05-701, M03-982, M01-991, M03-994): liegen im Bild, kleinste 26×24 px.
- SVG-Texte: keine Überlappung, nichts außerhalb des Bildrands (Rechteck-Messung).

### Nicht geprüft
- Sprache von 225/250 Fragen (nur Skript, s. o.). Rest-Textblöcke erzeugt `scratchpad/dump.js` (je 25 Fragen) – eigener Durchgang nötig.
- Kontrast innerhalb von SVG-Bildern; Kontrast nach dem Auflösen im hellen Design nur automatisch.
- Tab-Reihenfolge/Bedienung per Tastatur von Hand; Screenreader.

---

## Befund P5 – Verständlichkeit, Dubletten, Lösungsverrat (10.12.2026)

### Zusammenfassung
- (A) **149 von 250** gelesen (M01-013 … M04-983 in ID-Reihenfolge); **101 nicht gelesen** (ab M04-993, M05–M08): `probe_P5_rest.json`. Abbruch an der 50-%-Kontextgrenze.
- Lesetiefe: `erklaerungLang` bei keiner Frage gelesen; ab M04-059 Erklärung/Distraktortexte gekürzt. Katalogabgleich NICHT gemacht (Katalogdatei nicht geöffnet), keine Websuche.
- (B) ganzer Pool per Skript (Wortgewichtung, gleicher Wissenspunkt ausgenommen): 30 Paare über der Schwelle, 28 als Kurzzeile angesehen, 3 Funde. Wörtlicher Verrat (richtige mc-Option im Fragetext einer anderen Frage): 0. Eigenverrat: 1 Treffer (M06-018), Fehlalarm.
- Funde: Schwere 1: 0 · Schwere 2: 3 · Schwere 3: 13.
- **Keiner der Funde ist vom Agenten `pruefer` bestätigt** (Kontextgrenze) – die drei Schwere-2-Funde vor einer Änderung gegenprüfen.
- Ohne Rückfrage behebbar: M01-512, M04-033 (tippfehler).
- Muster: Optionen/Fragetext verraten die Lösung durch Aufbau; Stufe 3 bei reinen Ablese-Aufgaben.
- Regel-Vorschläge: (1) Erklärung enthält "x=<Zahl>"/"y=<Zahl>" → Fehler. (2) Frage mit "vollständig" und nur einer Mehrfach-Option → Hinweis. (3) hotspot, dessen richtiges Zonen-Label dem Fragebegriff entspricht, mit Stufe ≥3 → Hinweis.

### Funde
| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |
|---|---|---|---|---|---|---|
| M04-013 | Erklärung | 2 | EK zählt das ER-Modell zu den UML-Diagrammen (ER ist kein UML) | EK | "UML-Diagramme sind …" → "Modelle zeigen unterschiedliche Sichten …" | frage-nutzer |
| M02-018 | Lösung verraten | 2 | "Welche Antwort nennt die Störquellen vollständig?" – nur eine Option nennt mehr als eine; ohne Wissen lösbar | frage/optionen | Mehrfachauswahl oder Zweierkombinationen als Distraktoren | frage-nutzer |
| M04-119 | Lösung verraten | 2 | Frage zählt "Start, Aktion, Entscheidung, Ende" auf; nur Option 1 nennt genau diese Elemente | frage/optionen | Klammer aus der Frage streichen: "Welches UML-Diagramm ist dargestellt?" und Elementlisten aus den Optionen | frage-nutzer |
| M01-512 | Erklärung | 3 | Erklärung nennt Pixelkoordinaten, die der Lernende nie sieht | EK | "(x=190)" und "(x=550)" streichen | tippfehler |
| M04-033 | Verständlichkeit | 3 | Option 3 verdreht: "unwirksam, weil … abweichen dürfen" | optionen[2] | "abweichen dürfen" → "nicht voneinander abweichen dürfen" | tippfehler |
| M01-207 | Lösung verraten | 3 | Optionen bewerten sich selbst ("Änderungen … nicht vorgesehen/teuer" vs. "sind normal") | optionen | Wertungen aus den Optionstexten nehmen | frage-nutzer |
| M03-118 | Schwierigkeit | 3 | S3, aber nur die zwei kleinsten Wattzahlen ablesen; Stunden/Tage/Preis überflüssig; Bild enthält Rechenhinweis | frage, svg | S1 oder nach Kostendifferenz in EUR fragen | frage-nutzer |
| M01-970 | Schwierigkeit | 3 | S3 für "Klicke das Feld FEZ an" | frage | S3 → S1 | frage-nutzer |
| M01-119 | Schwierigkeit | 3 | S3, GP=0 steht im Fragetext, längerer Pfad = kritisch | frage | S3 → S1/S2 | frage-nutzer |
| M03-613 | Verständlichkeit | 3 | "IEEE-802.11-Nomenklatur (Wi-Fi 1 bis 6)": die Wi-Fi-Nummern vergibt die Wi-Fi Alliance, nicht IEEE | frage | "der Bezeichnungen der Wi-Fi Alliance" | frage-nutzer |
| M03-606 | Verständlichkeit | 3 | Option NTFS sprachlich unverständlich: "Schreib-Kompatibilität muss unterstützt werden" | optionen[1] | "… auf dem Mac nur lesbar; Schreiben braucht Zusatzsoftware" | frage-nutzer |
| M04-318 | Verständlichkeit | 3 | Prämisse ungenau: bei abgelaufener Lease sucht der Client zuerst neu; APIPA erst, wenn kein DHCP-Server antwortet (Fachwissen, ohne Websuche) | frage | "Wenn die Lease abläuft und kein DHCP-Server antwortet, …" | frage-nutzer |
| M04-538 | Lösung verraten | 3 | Schritttext 4 nennt "je Subnet +32 Adressen" und nimmt damit das Ergebnis der Schritte 1–3 vorweg | schritte[3].text, auch Varianten | Klammer streichen | frage-nutzer |
| M03-933 / M03-854 | Dublette | 3 | 933 (Hub, Switch, Router, Repeater → Schicht) ist vollständig in 854 enthalten, anderer Wissenspunkt | pool_laden, beide gelesen | 933 durch andere Komponenten ersetzen oder wissenspunkt angleichen | frage-nutzer |
| M07-105 / M01-786 | Dublette (themenübergreifend) | 3 | gleiche Kernaussage Gewährleistung gesetzlich / Garantie freiwillig, verschiedene Wissenspunkte | beide gelesen | als Gegenstücke verknüpfen | frage-nutzer |
| M06-940 / M06-024 | Verrat | 3 | wahre Aussage 1 in 940 nennt die 72-h-Frist, die 024 abfragt | beide gelesen | Aussage in 940 ersetzen | frage-nutzer |

---

## Anhang: ungelesene IDs aus P5

```json
{"n":101,"ids":["M04-993","M04-994","M04-997","M05-006","M05-007","M05-010","M05-012","M05-013","M05-014","M05-102","M05-105","M05-106","M05-203","M05-306","M05-311","M05-401","M05-440","M05-603","M05-703","M05-705","M05-706","M05-770","M05-952","M05-964","M06-003","M06-008","M06-030","M06-040","M06-045","M06-056","M06-074","M06-078","M06-079","M06-113","M06-120","M06-219","M06-220","M06-306","M06-312","M06-461","M06-544","M06-545","M06-549","M06-552","M06-623","M06-624","M06-702","M06-738","M06-772","M06-773","M06-941","M06-942","M06-952","M06-971","M07-005","M07-008","M07-011","M07-016","M07-021","M07-026","M07-029","M07-040","M07-044","M07-051","M07-053","M07-101","M07-112","M07-202","M07-209","M07-210","M07-218","M07-219","M07-305","M07-314","M07-409","M07-414","M07-701","M07-712","M07-771","M07-922","M07-930","M07-942","M08-002","M08-006","M08-105","M08-114","M08-116","M08-302","M08-309","M08-327","M08-334","M08-335","M08-344","M08-346","M08-351","M08-364","M08-366","M08-604","M08-607","M08-610","M08-702"]}
```
