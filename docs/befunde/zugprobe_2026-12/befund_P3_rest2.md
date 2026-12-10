# Befund P3-Rest2 (Rechnen, Generatoren, Simulation), 10.12.2026

## Zusammenfassung
- **Rechenfragen:** **48 von 48** aus `P3_rest_rechnen_offen48.txt` selbst nachgerechnet (65 Teilwerte, Skript `P3_rest2_skripte/rechne48.js`, Lauf `P3_rest2_rechnen48_lauf.txt`): **0 falsche Lösungen**. Volltext der Fragen: `P3_rest2_skripte/voll.js`.
- **Generatoren:** **11 von 11** Arten in `neu/src/kern/generatoren.ts` je **1000 Läufe** (fester Seed) gegen eigene, aus dem FRAGETEXT gerechnete Lösung über die echte `bewerteZufall` (`P3_rest2_skripte/gen1000.js`, Lauf `P3_rest2_generatoren_lauf.txt`): **0 Rechenabweichungen**, keine NaN/undefined/negativen Werte, keine Rückfälle (USV/Netzteil stets ganzzahlig, Netzplan nie ohne Puffer, Gantt nie NaN, DHCP-Ausschluss nie über Bereichsende, Netzteil nie über 1200 W). Funde nur beim **Eingabeformat**.
- **Simulation:** Punkteverteilung (10.000×), Notenschlüssel an allen Grenzen, 300 Läufe à 40 Fragen über die echten Kernfunktionen (`P3_rest2_skripte/sim.js`, Lauf `P3_rest2_simulation_lauf.txt`): Summe immer 100, je Aufgabe 20–30; Noten 92/81/67/50/30 exakt wie `NOTEN_SCHLUESSEL`; bestanden ab 50. **`gradeSim` = false bei freitext/erklaeren wirkt NICHT auf die Note**: `bewerte()` (simulation.ts:108) nimmt für offene Typen die Selbstbewertung; ohne Selbstbewertung zählen sie 0 und der Schirm sagt „vorläufig (offene Aufgaben zählen 0)“ (Simulation.tsx:419, 432-436). Messung der Wirkung: alles richtig + keine Selbstbewertung → median 90,1 % (min 74,7 %), Note 1/2/3 = 135/160/5; mit Selbstbewertung → 100 %, Note 1 (300/300). Bei 70 % richtig kippt „bestanden“ in 11 von 300 Läufen, wenn die Selbstbewertung fehlt.
- Funde: Schwere 1: 0 · Schwere 2: 1 · Schwere 3: 6.
- Muster: Gerechnet wird überall richtig; falsch gewertet werden fachlich übliche **Schreibweisen** (Binär 8-stellig, Einheit nach der Zahl) – dieselbe Klasse wie die Lücken-Einheiten in `befund_P3_rest.md`.
- Prüfregel-Vorschläge: (a) Generator-Test „jede Art akzeptiert Zahl + eigene Einheit“ (die K3-Arten tun es per `zahlAntwort`, die sechs alten nicht); (b) Test „Binärantwort mit führenden Nullen bis 8 Bit und Nibbles von rechts“; (c) `rechne48.js` als Muster: Rechenfragen mit `rechner: true` automatisch gegen eine hinterlegte Formel prüfen; (d) Wächter „Note-Kachel zeigt ‚vorläufig‘, solange `offeneFragen` > 0“.
- **pruefer:** siehe Abschnitt „Gegenprüfung“.

## Funde
| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |
|---|---|---|---|---|---|---|
| GEN zahlensysteme (Ziel Binär) | Eingabeformat Generator | 2 | Bei 5–7-stelligen Binärergebnissen (Werte 16..127) gelten die üblichen Schreibweisen als **falsch**: 8 Bit mit führenden Nullen „01010100“ (0/130) und Nibbles von rechts „101 0100“ (0/130); die unübliche Gruppierung von links „1010 100“ gilt als richtig | `P3_rest2_generatoren_lauf.txt` („EINGABE-VARIANTEN“); generatoren.ts:324 Regex `^(.{4})(.{1,4})$`; `lueckenSchluessel` bewertung.ts:87 lässt Leerzeichen zwischen Ziffern stehen | Akzeptanz: Ziel auf 8 Stellen mit Nullen auffüllen + Nibbles von rechts (`padStart(8,"0")`, Gruppen ab rechts); oder führende Nullen vor dem Vergleich streichen | frage-nutzer (Code) |
| GEN uebertragung, raid, datenmengen | Eingabeformat Generator | 3 | Zahl mit der gefragten Einheit gilt als falsch: „64 s“, „2000 GB“, „3,725 Gibit/s“ (je 0/1000); die K3-Arten raidk3/usv/netzteil nehmen „… GB/W/VA“ an (je 1000/1000). Bei raid gilt „2 TB“ als richtig, „2000 GB“ (gefragte Einheit) nicht | `P3_rest2_generatoren_lauf.txt`; generatoren.ts:58, 76-77 (nur `String(netto)` + `…tb`), 420 `zahlAntwort` nur für K3 | Die alten Arten über `zahlAntwort(wert, einheit)` füllen (Gleichheitstest gegen `referenz/logik.js` beachten – dort wortgleich gehalten) | frage-nutzer (Code) |
| GEN zahlensysteme (Ziel Hex) | Eingabeformat Generator | 3 | „E6h“ (Suffix h) falsch, „0xE6“ richtig (0/264) | `P3_rest2_generatoren_lauf.txt` | Suffix „h“ akzeptieren | frage-nutzer (Code) |
| Simulation, Auswertungsschirm | Anzeige Note | 3 | Solange offene Aufgaben ohne Selbstbewertung sind, steht bei **Punkte** „vorläufig“, bei der **Note**-Kachel und „Bestanden/Nicht bestanden“ nicht; gemessen kippt „bestanden“ dadurch in 11/300 Läufen (70 % richtig) | Simulation.tsx:419-427; `P3_rest2_simulation_lauf.txt` | „vorläufig“ auch an Note und Bestanden-Kachel | frage-nutzer (Code) |
| Simulation, Dauer | Zeit | 3 | Vorgeschlagene Dauer bei 40 Fragen median **55 min** (47–64), Summe der Typ-Richtwerte; die echte AP1 dauert 90 min (angenommen, im Repo nicht belegt gefunden) – der Lerner übt mit anderem Zeitdruck | `P3_rest2_simulation_lauf.txt`; simulation.ts:98-101, fragetypen.ts:16-43 | Nutzer entscheidet: Richtwerte so lassen oder Vorschlag an 90 min koppeln | frage-nutzer |
| M02-104 | Erklärung | 3 | Lösung der Lücke ist „Gesamtnutzwert“, die Kurz-Erklärung sagt „Summe aller Teilnutzwerte = **Gesamtpunktzahl**“ | `node P3_rest2_skripte/voll.js` (erklaerungKurz) | „= Gesamtpunktzahl.“ → „= Gesamtnutzwert.“ | tippfehler |
| M03-224, M03-226 | Rechenannahme | 3 | „Kredit … am Ende in einer Summe zurückgezahlt“: Lösung rechnet einfachen Zins (1.000 € / 1.500 €); bei Zinseszins wären es 1.025 € / 1.560,80 € (Pool-Lösung bleibt die Lehrbuch-Lesart, die Optionen enthalten 1.025 nicht) | `P3_rest2_rechnen48_lauf.txt` | Satz ergänzen „die Zinsen werden jährlich gezahlt“ | frage-nutzer |

Ohne Befund nachgerechnet (48): M01-101, M01-117, M02-007, M02-104, M02-118, M02-302 (18,37 %), M03-006, M03-007, M03-016 (η ist Ablenker, 150 W sind Eingangsleistung), M03-076, M03-086, M03-101, M03-102, M03-104, M03-119, M03-224, M03-226, M03-303, M03-304, M03-305, M03-317, M03-709 (7,276 TiB), M03-715, M03-723 (465,66), M04-065, M04-907, M06-028, M06-045, M06-088, M06-092, M07-102, M07-104 (Deckel greift ab 17 Tagen), M07-118, M07-314, M03-778, M03-783, M06-545, M06-551, M06-552, M03-626, M03-628, M03-629, M01-990, M01-991, M01-992, M02-926 (3.648,00 / 3.673,85), M03-910, M03-771.
Generatoren ohne Befund in der Rechnung: uebertragung, subnetting (auch „/28“ statt Maske richtig, 369/369), zahlensysteme, datenmengen, raid, netzplan, raidk3, usv, dhcpbereich, netzteil, gantt.

## Gegenprüfung (pruefer)
Agent `pruefer` (Opus, frischer Kontext, nur lesen), 10.12.2026, für den einzigen Fund der Schwere 2:
- Binär-Fund: **bestätigt** (generatoren.ts:317 Werte 16..255; 320-321 nur `ziel`, Kleinschreibung, Gruppierung von links; generator.ts:181 strenges `gradeLuecke` ohne Toleranz; bewertung.ts:90 Leerzeichen zwischen Ziffern bleiben). Betroffen nur 5–7 Stellen (16..127); bei 8 Stellen sind links/rechts gleich. Fachlich: volles Byte mit führenden Nullen und Nibbles von rechts sind richtige Antworten (Einschätzung des Agenten aus Prüfungspraxis, nicht gemessen).
- Hex-Suffix „h“: **bestätigt** (generatoren.ts:322).
- Einheiten-Fund (Schwere 3): vom pruefer **nicht geprüft** – nur durch den Lauf belegt.

## NICHT geprüft
1. Simulation: ob die Rundung (je Aufgabe auf 0,1, dann Summe; Abweichung zur exakten Summe > 0,05 in 125/300 Läufen, höchstens 0,2 Punkte) je eine Note an der Grenze kippt – nur die Größe gemessen, nicht das Kippen.
2. `simulation.ts`/`simablauf.ts` laden in Node nicht (`@/`-Typimport); die Hüllen `punkteVerteilung`, `bauePruefung`, `vorschlagMinuten`, `ergebnis` sind in `sim.js` aus dem Quelltext nachgebaut (je 1–3 Zeilen, Fundstellen im Skript), nicht direkt aufgerufen. `verbucheSimulation`/`verbucheSelbstbewertung` (Historie) nur gelesen.
3. `klausur.ts` (Klausur K3: Takt, Themenwahl nach Punkten, Klausurende) – nicht gemessen; dort wird keine Note gerechnet (gelesen: Exporte Z. 40-151).
4. Teilpunkte je Typ (`teilpunkte.ts` teilInner) – nicht gegen eigene Rechnung geprüft.
5. Die 9 Fälle der Simulation einzeln – nicht geprüft (nur gezogen).
6. Der IHK-Zeitrahmen (90 min) ist angenommen, im Repo nicht belegt gefunden.

Repo unverändert außer dieser Datei und `P3_rest2_*` in diesem Ordner.
