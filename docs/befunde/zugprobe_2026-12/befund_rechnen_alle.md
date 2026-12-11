# Befund „Rechnen alle“ (Zugprobe), 10.12.2026 – ZWISCHENSTAND

Auftrag (Nutzer 10.12.): „mache noch eine prüfung für alle rechnungen ob sie korrekt sind und ob die lösungen richtig angenommen werden“.
Stand gemessen auf `origin/main` b7f4d9c + `LEITUNG40_stand.patch`. **Zwischenstand:** Abbruch an der 50-%-Kontextschwelle; Teil 2 (Nachrechnen) ist für 159 Fragen offen (unten).

## 1. Zählung und Auswahlregel
Skript `rechnen_alle_skripte/auswahl.js` (Pool nur über `node tools/pool_laden.js --json fragen|faelle`; `--probe` 5/5, darunter eine Frage ohne Ziffer, die nicht gewählt werden darf).
- Bestand: **1558** = 1513 Fragen + 45 Fall-Teilaufgaben (9 Fälle).
- Regel (eine genügt): **R1** typ `rechenassistent`/`kalkulation` · **R2** `rechner: true` · **R3** die Lösung (richtige Option(en), Lücken, Trace-/Kalkulationszellen, Musterlösung, wahre Aussagen, richtige Zonen/Ziele) enthält eine Zahl, die im Fragetext (mit svg/code/kopf/Festzellen/variablen) **nicht** vorkommt, und der Fragetext enthält eine Zahl.
- **Ausgewählt: 314** (`rechnen_alle_auswahl.txt`, je Zeile ID, Typ, Regel, neue Zahlen). Je Typ: mc 97, freitext 41, dropdown 32, rechenassistent 27, kalkulation 23, erklaeren 23, trace 21, mehrfach 19, lueckentext 9, szenario2 7, mtf 4, bild 3, beschriftung 3, baukasten 2, hotspot 2, konsole 1.
- **Gegenprobe:** 249 Fragen mit Ziffer in der Lösung, aber nicht ausgewählt (`rechnen_alle_gegenprobe.txt`). **Nicht gelesen** (Zeit) – nur erzeugt. R3 ist zudem ein Kandidatenfilter mit Fehlalarmen (z. B. Portnummern, Jahreszahlen als „neue Zahl“).

## 2. Nachrechnen (Teil 2) – teilweise
- Von den 314 sind **155 schon nachgerechnet** (Vorarbeit, Skripte/Listen genannt): rechenassistent 27, kalkulation 23, trace 21 (`befund_P3.md` Z. 4, von Hand) und 102 IDs aus `P3_rest_rechnen_offen48.txt`, `P3_rest_rechnen_geprueft25.txt`, `befund_P3_rest.md`, `befund_P3.md`, `befund_P3_rest2.md` (Überschneidungen einmal gezählt; Zählung im Skriptaufruf dieses Laufs).
- **Neu gemessen nach LEITUNG40_stand.patch:** `node P3_rest2_skripte/rechne48.js` → **65/65 OK, 0 ABWEICHUNG** (`rechnen_alle_rechne48_lauf.txt`) – die Pool-Änderungen haben keine der 48 Rechenlösungen verändert.
- **OFFEN: 159 Fragen** nicht nachgerechnet (`rechnen_alle_offen_nachrechnen.txt`; mc 63, freitext 28, erklaeren 19, mehrfach 17, dropdown 17, mtf 4, szenario2 4, bild 3, beschriftung 2, baukasten 2). Viele davon sind vermutlich R3-Fehlalarme (angenommen, nicht gelesen).

## 3. Annahme der Lösungen (Teil 3) – über die echte App-Bewertung
Skript `rechnen_alle_skripte/bewertung_alle.js` ruft `gradeLueckeTolerant` (lueckentext), `gradeLuecke`+`dropdownAkzeptiert` (dropdown-Freitextmodus), `gradeLuecke` (trace), `gradeKalkulation` (kalkulation) und `einschaetzen` (freitext/erklaeren) aus `neu/src/kern/bewertung.ts`/`freitext.ts` direkt auf.
`--probe`: 35.000/„2 TB“/„1,5“ – 7/7 richtige angenommen, **11/11 falsche abgelehnt** („35“ für 35.000, ×1000, /1000, +1, „2 GiB“ für 2 TB …); Sabotage-Gegenprobe (Bewertung nimmt alles an) → 8 Funde, also beißt die Probe.
Lauf über alle 314 (`rechnen_alle_bewertung_lauf.txt`): **462 Zahlenfelder**, richtige Schreibweisen **576/578 angenommen**, falsche **1375/1378 abgelehnt**. Musterlösung selbst nie abgelehnt; Freitext-Musterlösungen ohne Tausenderpunkte nie abgestuft.
Rechenassistent: nicht neu gelaufen (numerisch mit 1-Cent-Toleranz, Formate in `befund_P3.md` Z. 26 gemessen).

## 4. Generatoren (Teil 4)
`node P3_rest2_skripte/gen1000.js` auf dem neuen Stand (`rechnen_alle_generatoren_lauf.txt`): **11/11 Arten × 1000, 0 Rechenabweichungen**, keine NaN/negativen Werte. Die P3_rest2-Formatfunde sind behoben: Zahl+Einheit 1000/1000 bei uebertragung/raid/datenmengen, Binär 8 Bit 130/130, Nibbles von rechts 130/130, Hex „h“ 264/264. „Minuten“ 0/881 ist eine ungerundete Probe-Eingabe („1,0666… min“) – **kein Fund**.

## Funde
| ID | Prüfung | Schwere | Ist | Soll | Beleg |
|---|---|---|---|---|---|
| M03-722 (1.024), M03-783 L3 (1875/1.875), M02-922 K4,1 (1.666,00); Klasse: 83 getippte Felder mit Tausenderpunkt-Lösung in 22 Fragen | Annahme (Code) | 2 | „1,024“ (= 1,024) gilt als richtig für 1.024; „35,000“ für 35.000; „1,875“ für 1875 | ablehnen (der Kommentar über `ZAHL_TEXT` sagt selbst: „1,500“ ist 1,5, „1.500“ ist 1500) | `gradeLuecke(["1.024"],"1,024")=true`, `gradeLuecke(["35.000"],"35,000")=true`. **Codestelle** `neu/src/kern/bewertung.ts:72-76` (`normAntwort` macht „,“ zu „.“) und `:92-95` (der Textvergleich kommt vor `zahlTrifft`). Testfall: `expect(gradeLuecke(["1.024"],"1,024")).toBe(false)`. Liegt am Entscheid vom 04.08. (Kommentar Z. 68-71: Zielkonflikt, Nutzer) → **frage-nutzer**, nicht geändert |
| M03-119 (577,50), M03-303 (460,80) | Annahme (Code) | 3 | „577.5“ (Dezimalpunkt, ohne Schlussnull) falsch; „577,5“ und „577,50“ richtig | englische Schreibweise annehmen? | `rechnen_alle_bewertung_lauf.txt`; `zahlMitEinheit` kennt nur das Dezimalkomma (`ZAHL_TEXT`, bewertung.ts:117), Text „577.50“≠„577.5“. Gleicher Zielkonflikt wie oben → frage-nutzer |

**Pool-Fehler: keine gefunden** → keine `aenderungen_rechnen.json`.

## NICHT geprüft
1. 159 Rechenfragen nicht nachgerechnet (Liste oben). 2. 249 Gegenprobe-Kandidaten nicht gelesen. 3. Fall-Teilaufgaben nur über die Auswahl (R1–R3) erfasst, nicht einzeln gelesen. 4. Rechenassistent-Formeln nicht neu über alle Variablen gelaufen (`pool_query.js zufall`, `check.sh` 4e5, deckt das ab – angenommen, nicht gefahren). 5. Kein pruefer (7T-Limit 85 %, Vorgabe der Leitung).

## Fortsetzung S1, 11.12.2026 (ersetzt Punkt 1 in „NICHT geprüft“)
**159/159 offene Fragen geprüft** (gelesen und nachgerechnet; Ausgabe über `rechnen_alle_skripte/dump_kompakt.js`, Eingaben `fragen.json`/`faelle.json` aus `tools/pool_laden.js --json`, im selben Ordner wie das Skript). Alle richtigen Lösungen stimmen: **0 Lösungsfehler**, 1 Fund im Erklärtext.
Grenzen: lange Musterlösungen und Erklärungen sind teils gekürzt gelesen (Erklärung meist nur die ersten 100 Zeichen, bei den letzten 69 Fragen gar nicht; Musterlösungen dort nach 450 Zeichen); Distraktor-Erklärungen und `erklaerungLang` nicht geprüft. M01-486/M01-487: Balkenlage aus dem Erklärtext übernommen, SVG-Balken nicht vermessen.

| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |
|---|---|---|---|---|---|---|
| M04-104 | Erklärung nachrechnen | 2 (pruefer AUSSTEHEND) | `erklaerungKurz` nennt IPv6 die „doppelte Länge von IPv4“; 128 Bit sind das Vierfache von 32 Bit | `node tools/pool_laden.js --json fragen`, M04-104 `erklaerungKurz` | „IPv6 ist 128 Bit (doppelte Länge von IPv4).“ → „IPv6 ist 128 Bit (vierfache Länge der 32 Bit von IPv4).“ | loesung |

## Rest (Übergabe, Abbruch an der 50-%-Schwelle)
1. **249 Gegenprobe-Kandidaten (`rechnen_alle_gegenprobe.txt`): 0/249 gelesen.** Aufruf: `node dump_kompakt.js <pfad>/rechnen_alle_gegenprobe.txt g` (rund 245.000 Zeichen – für eine frische Sitzung stärker kürzen: nur Frage + richtige Lösung).
2. M04-104 vom `pruefer` bestätigen lassen, dann `aenderungen_rechnen.json` (Format `aenderungen_pool_c.json`).

## Gegenprobe, 11.12.2026 (S1b)
Gelesen über `rechnen_alle_skripte/dump_kompakt.js <ordner> rechnen_alle_gegenprobe.txt <block>` (nur Frage + richtige Lösung; Gantt-Fragen M01-481/482/484/485/512 an den SVG-Balkenkoordinaten nachgemessen).
**249/249 gelesen** (Blöcke 0–4; 90 mc, 38 erklaeren, 28 mehrfach, 22 freitext, 14 dropdown, 12 konsole, 11 bild, 7 szenario2, 6 Fall-Teilaufgaben, 6 mtf, 6 hotspot, 4 baukasten, 3 trace, 2 lueckentext). **0 Lösungsfehler gefunden, kein neuer Fund.**
Von der Auswahl R1–R3 verpasste Rechen-/Ablesefragen (16, nachgerechnet, alle richtig): M01-054, M01-116, M01-201, M01-481, M01-482, M01-484, M01-512, M03-033, M03-725, M03-994, M04-036, M04-061, M04-945, M04-946, M04-953, M06-046. Die Zählung „Rechenfrage“ ist mein Urteil beim Lesen, kein Skript.
Grenzen: Erklärtexte nicht gelesen; in Blöcken 0–2 Musterlösungen nach 280 Zeichen (mit Rechenzeichen 700) gekürzt, in Blöcken 3–4 (`KURZ=1`) von Musterlösungen nur die Stellen mit Ziffern (höchstens 450 Zeichen) und von deren Fragen 200 Zeichen; lange Fall-Szenarien nach 250 Zeichen.

### Rest (Stopp an der 50-%-Schwelle, 51 %)
Nur M04-104: `pruefer`-Bestätigung steht aus, `aenderungen_rechnen.json` deshalb noch nicht angelegt. Nach Bestätigung diese Datei mit genau diesem Inhalt anlegen (alt-Text am Pool gemessen, `pool/pool_m04.json:2674`; „doppelt“ steht in keinem anderen Feld der Frage):
```json
[
 {"id":"M04-104","pfad":["erklaerungKurz"],
  "alt":"IPv6 ist 128 Bit (doppelte Länge von IPv4). Link-Local-Adressen beginnen mit fe80 und ermöglichen lokale Kommunikation ohne DHCP.",
  "neu":"IPv6 ist 128 Bit (vierfache Länge der 32 Bit von IPv4). Link-Local-Adressen beginnen mit fe80 und ermöglichen lokale Kommunikation ohne DHCP.",
  "fund":"rechnen M04-104","beleg":"128 / 32 = 4"}
]
```
`pruefe_aenderungen.js` liest fest `aenderungen_pool_c.json` – für diese Datei den Dateinamen im Aufruf anpassen oder nur den alt-Abgleich fahren.
