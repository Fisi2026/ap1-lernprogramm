# Befund P1 – Antwortmuster (Zugprobe, 10.12.2026, Stand main 321312b)

## Zusammenfassung
- Geprüft per Skript: 1513 Fragen + 9 Fälle (1179 Auswahl-Einheiten). Selbst gelesen: 49 Fragen aus M01–M08. Nichts im Repo geändert.
- Schwere 1: 0 · Schwere 2: 7 (Muster, die die Lösung verraten) · Schwere 3: 4.
- Stärkste Muster: **mc: 2.-längste Option wählen = 60 % statt 25 %** (bekannt, E096 F6) · **mc mit genau EINER Klammer-Option: diese ist zu 84 % richtig** (73/87, neu)
  · **matrix: Element i → Feld i löst 16 von 25 Fragen ganz** (App mischt nicht, neu) · **mtf: Aussage 1 ist in 17/18 wahr** (nicht gemischt, neu)
  · **Zahlenantworten: 2.- oder 3.-größter Wert in 70 von 81** (86 % statt 50 %).
- Gemischt wird in der App: mc, mehrfach, dropdown (Zahlenlisten absichtlich aufsteigend), szenario2, zuordnung (Auswahlliste), beschriftung, baukasten, reihenfolge; auch Simulation (gleiche Komponenten, ein Mischer je Lauf). NICHT: matrix-Elemente, mtf-Aussagen.
- Prüfregeln (Vorschlag, Ratschen in `tests/test_didaktik.js`, nur sinkend): R-A Klammer-Anteil richtig/falsch · R-B Matrix/MTF mischen (Code + Test) · R-C Rang richtiger Zahlen · R-D „weil/damit/nur“ in Distraktoren · bestehende Rang-2-Ratsche.
- Agent `pruefer` nicht eingesetzt: alle Funde sind Zählungen/Codestellen, keine Urteile über eine einzelne Lösung. Kontextgrenze 50 % erreicht, Bericht deshalb knapp.

## Funde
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

## Ohne Befund (gemessen)
- Länge: mehrfach 60,4 % = Zufall 60,1 %; dropdown 24,3 = 24,7 %; szenario2 38 % vs 33 %; bild 27 vs 26 % (n=28).
- Wortwiederholung Frage↔richtige Antwort: mc 28 % vs 25 % (eindeutiges Maximum, n=243); bei Vorsprung ≥ 2 Wörter 40 % (n=60, schwach, kleine Menge).
- „weiche“ Wörter (kann, meist …), Verneinung, Komma: kein Gefälle.
- „alle/keine der genannten“: keine Sammel-Option (3 Regex-Treffer, alle normaler Satz).
- Grammatik: 59 Fragen mit Artikel direkt vor der Lücke – ob Optionen am Genus scheitern, **nicht geprüft**.
- Positionsverweise in Erklärungen („erste Antwort“): 1 Treffer M07-006, Fehlalarm („erste Antwort auf ein Ticket“).
- fehlersuche: letzte Zeile fehlerhaft 9/29 (31 %) vs Zufall 23 % – gering.
- zuordnung: 123/144 sind 1:1, davon nur 17 ohne Zusatz-Distraktor.

## Rechen- gegen Wissensfragen
| | n | Stufe 1/2/3/4 (%) | Fragetext (Median Z.) | Erklärung kurz/lang | mit Rechenzeile |
|---|---|---|---|---|---|
| Rechnen (rechenassistent, kalkulation, trace, Feld `rechner`) | 145 (9 AP2) | 0/21/57/22 | 217 | 121/416 | 79 % |
| Wissen | 1368 (257 AP2) | 14/38/38/11 | 152 | 150/537 | 6 % |

Rechnen: M03 56, M04 24, M02 22, M07 19, M01 15, M06 9, M05/M08 0. Keine Rechenfrage Stufe 1 (Einstieg fehlt). Antwortmuster: siehe P1-07.

## Stufen und Teile
Stufe 1–4: 187 / 546 / 595 / 185. AP1 1247 (82 %), AP2 266 (18 %). AP1-Gebiete: A1 14,2 · A2 21,7 · A3 40,6 · A4 5,8 · A5 17,7 % (`tools/gebiete_stand.py`). M05 klein (65), Stufe 3+4 dort 21.

## Vorschläge für automatische Prüfregeln
1. **Code:** matrix/mtf über `useMischer`; Test „angezeigte Reihenfolge hängt am Mischer“ (P1-01/02).
2. `test_didaktik.js`: Ratsche „einzige Klammer-Option ist richtig“ (heute 84 %, Ziel ≤ 40 %).
3. Ratsche „Anteil Begründungs-/Absolutwörter falsch minus richtig“ (heute +15,5 / +16,2 Punkte, Ziel ≤ 5).
4. Ratsche „richtige Zahl ist 2./3. nach Wert“ (heute 86 %, Ziel ≤ 60 %).
5. mtf-Anteil wahr 40–60 %; mehrfach: kein k mit > 50 % Anteil (heute k=3: 68 %).
6. Alle Ratschen VOR der Längenrunde einbauen, sonst entsteht beim Umschreiben das nächste Muster (Lehre `regeln/messen.md` „einseitiger Wächter“).

## Nicht geprüft / Rest
Genus-Hinweise (59 Fragen) · Inhalt zu Katalog 04.02/04.08 · die 30 Rechenfragen aus P1-11 · hotspot-/kreuztabelle-Muster nur gezählt (kreuztabelle 8/17 genau ein Kreuz je Zeile).

Messskripte: Scratchpad der Sitzung (`m.js`, `m2.js`); Regexe: Absolut = immer|nie|alle|nur|kein…|jede…|stets|ausschließlich|grundsätzlich|automatisch|vollständig|garantiert|zwingend|sofort|beliebig|lediglich|komplett|sämtliche; Begründung = weil|da|damit|sodass|um … zu.
