# BEFUNDE_FRAGEN_2026-12-18 – fachliches Audit der Fragen seit der Zugprobe (Cloud-Sitzung, Konto gmail)

Nutzer-Auftrag 18.12.2026: „mache jetzt auch einen für die fragen“. Nur gelesen und gemessen, keine Frage geändert.
Regeln gelesen: `regeln/pool.md`, `regeln/messen.md` (ganz).

**Nenner:** Die Zugprobe (10.12.2026, `docs/archiv/plaene/PLAN_ZUGPROBE.md`) hat den Pool bis v2.14.31 (`6293825`) geprüft. Seitdem sind
**110 Fragen neu** (rechenweg 78, felder 6, diagramm 6, freitext 5, gantt/netzplan/erklaeren/struktogramm/code je 3) und
**133 geändert** (103 × Punkteliste ergänzt, 14 × auf Rechenweg umgestellt, 16 × Prüfungsteil/Gebiet neu eingeordnet u. a.) –
gemessen mit `tools/pool_laden.js` auf beiden Ständen (Pool 1513 → 1623). Dieses Audit prüft diese 243 Fragen.

## Zusammenfassung

| Schwere | Anzahl | Nummern |
|---|---|---|
| hoch | 0 | – |
| mittel | 1 | FQ-1 |
| niedrig | 2 | FQ-2, FQ-3 |

## Maschinelle Prüfungen (ganzer Nenner)

| Prüfung | Ergebnis | Beleg |
|---|---|---|
| Rechenweg: jede `folge` mit den Zwischenwerten nachgerechnet | 92 Fragen: 0 Abweichungen (M03-983: 6.000 / 5.101,82 = 1,18 → „1,2 Jahre“, Frage verlangt eine Nachkommastelle, `toleranz` 0,1 – kein Befund) | Einwegskript `rechenweg_pruef.js` (unabhängig von `kern/`) |
| Rechenweg: jede Musterweg-Zeile „links = rechts“ nachgerechnet | 274 Zeilen, 248 maschinell lesbar: 0 Rechenfehler; 26 nicht lesbar (Text-Zeilen, „≥“-Vergleiche) | dasselbe Skript |
| Neue Typen: Musterantwort durch die App bewertet | rechenweg 92/92, felder 6/6, diagramm 6/6, gantt 3/3, netzplan 3/3, struktogramm 3/3, code 3/3 erreichen das Maximum; eine sicher falsche Antwort erreicht es in keinem Fall | Einweg-vitest über `neuGrade`, `neuLoesung`, `neuFalsch` (`kern/neutypen/register.ts`) |
| Punkteliste: Lösung voll; Musterlösung als freier Text trifft mindestens so viele Punkte, wie genannt werden sollen | 111/111 und 111/111 (alle Fragen mit Punkteliste, nicht nur die 103 neuen) | Einweg-vitest über `PUNKTELISTE` (Regel wie `punkteliste.batch.test.ts`, dort nur 3 Batch-Fragen) |
| Einordnung nach dem Katalog-Entscheid vom 17.12. | RAID 37, ER 15, Topologien 63, Vertragsanbahnung 6: alle AP2 mit `ap1` 0; Subnetting 16: AP1 | Zählung über `pruefungsteil`/`wichtigkeit` |
| Schema, Wächter, Freitext-Trennschärfe, Längen, SVG | grün | `bash check.sh` ALLES GRÜN (BUILD_LOG 435) |

## Stichprobe (fachlich gelesen)

30 Fragen, geschichtet und mit festem Startwert gezogen (`stichprobe.js`, Startwert 20261218): je eine neue gantt, netzplan, felder, diagramm,
struktogramm, code; 8 neue und 2 umgestellte Rechenwege; 6 mit neuer Punkteliste; 3 neue Freitext/Erklären; 3 neu eingeordnete; 3 geänderte mc/mehrfach/dropdown.
Gelesen und selbst nachgerechnet: M01-984 (Balken C 4–5 … G 16–17), M01-989 (kritisch A–B–D–E, 10 Tage, C 2 Tage Puffer), M02-984, M02-985,
M03-920/979/983/986, M04-002/037/057/058/060/061 (Subnetting), M07-010/104/982/984/966 (Strafe 60 €/Tag, Deckel ab dem 17. Werktag),
M04-565 (DHCP T1/T2 50 %/87,5 %), M01-965 (Toleranz 5 % deckt sich mit Kurs 07 Z. 1001), M01-996, M03-115, M03-617, M04-750, M06-998, M07-112, M07-604,
M04-957, M04-974, M04-988. **Fachlich richtig: 30 von 30.** Funde zur Einordnung und zum Verweis: FQ-1, FQ-3.

## Befunde

| Nr | Klasse | Befund | Schwere | Beleg | Vorschlag |
|---|---|---|---|---|---|
| **FQ-1** Struktogramm/PAP im AP1-Teil | Einordnung gegen den Katalog | Alle 6 Fragen zu Struktogramm/PAP (M04-130, M04-131, M04-701, M04-973, M04-974, M05-973) stehen im Prüfungsteil AP1 mit `wichtigkeit.ap1` 3. Laut Katalog (2. Auflage) wurden Struktogramm und PAP für AP1 gestrichen; die App sagt das selbst („Struktogramme stehen seit 2025 nicht mehr im AP1-Katalog“). Entscheid F6 (PLAN_IHK_TYPEN) wollte diese Typen **nicht** in der AP1-Simulation – `struktogramm` steht aber in `SIM_ZUSATZ` und damit in `SIM_TYPEN_AP1`. Der Katalog-Entscheid vom 17.12. (RAID/ER/Topologien/Vertragsanbahnung → `ap1` 0) hat Struktogramm/PAP nicht erfasst. Folge: Die Ziehung gewichtet gestrichenen Stoff wie Kernstoff (3), und die Simulation kann eine Struktogramm-Aufgabe bringen. | mittel | `00_Themenuebersicht.md:6`; `neu/src/fragetypen/Struktogramm.tsx:40`; `neu/src/kern/tabellen/simtypen.ts:20-25`; `docs/plaene/PLAN_IHK_TYPEN.md:155`; Zählung `Struktogramm\|Programmablaufplan\|PAP` → 6 Fragen, alle AP1 | Nutzer-Entscheid: wie RAID/ER einordnen (`ap1` 0 bzw. 1 „ältere Prüfungen“) und `struktogramm` aus `SIM_ZUSATZ` nehmen – oder F6 bewusst ändern |
| **FQ-2** Musterweg, den die App nicht nachrechnet | Bewertung / Bedienung | In 22 von 92 Rechenweg-Fragen enthält die Musterlösung selbst Zeilen, die die App „nicht nachrechnen“ kann – wer genau so rechnet, muss diese Zeilen bestätigen (Punkte gibt es trotzdem). Muster der 28 Zeilen (aus dem Wortlaut abgeleitet, Ursache im Parser **angenommen**): Zahl in der Beschriftung vor dem Doppelpunkt („4 Jahre: …“, „Mit 25 % Reserve: …“, „Ausfallanteil 0,3 %: …“), zwei Rechnungen in einer Zeile mit „;“, Formelzeilen „SAZ = FAZ + GP = 9 + 5 = 14“, „20 % von 1.800 €“, „6 · 10^12“, Einheiten wie „€/h“ und „Wh“. | niedrig | Einweg-vitest: Urteile der Musterantwort mit `sicher: false` in M01-980, M01-981, M02-984, M02-988, M03-120, M03-226, M03-783, M03-921, M03-923, M03-936, M03-937, M03-948, M03-955, M03-956, M03-958, M03-978, M03-986, M06-989, M07-010, M07-983, M07-984, M07-990; z. B. M07-010 „Ist-Kosten: 48 h · 90 €/h = 4.320 €“, M03-956 „kWh: 12.600 Wh / 1.000 = 12,6 kWh“ | Erst die Ursache je Muster am Zeilen-Parser messen (`kern/neutypen/rechenweg_zeile.ts`), dann entscheiden: Parser erweitern (hilft auch Lernern, die so schreiben) oder Musterwege umformulieren |
| **FQ-3** SQL ohne Lehrtext | Verweis / Lernunterlage | M04-988 und M04-989 (SQL, AP2) verweisen auf „Modul 04, Abschnitt 4.8 – Kardinalitäten“. Kurs 04 und Spickzettel enthalten kein SQL. Wer die Frage falsch hat und dem Verweis folgt, findet dort nichts zu SELECT/WHERE/ORDER BY. AP2-Stoff, „ältere Prüfungen“. | niedrig | `grep -c SELECT 04_*.md 99_Spickzettel.md` → 0/0; Überschriften in 4.8: ER-Modell, Kardinalitäten, Schlüssel und Normalisierung, Praxisbeispiele | Kurzen SQL-Abschnitt in 4.8 (SELECT, WHERE, ORDER BY, JOIN) oder Verweis auf „Schlüssel und Normalisierung“ mit Hinweis; Nutzer-Entscheid, ob AP2-Stoff Lehrtext bekommt |

## Nicht geprüft
- Fragen, die seit der Zugprobe unverändert sind (1380): dort gilt die Zugprobe vom 10.12. (Stichprobe je Leseprüfung ~250).
- Die übrigen 213 der 243 Fragen nur maschinell, nicht fachlich gelesen.
- Darstellung der neuen Typen im Browser (zuletzt `n48p4.js` am 18.12. für bild/hotspot/dropdown/Sonderzeichen, nicht für die neuen Typen); Lehrtext gegen Pool.
- Rechtsstand von Zahlen (Fristen, Prozentsätze) mit Websuche: in der Stichprobe kam keine solche Angabe vor.

## Umsetzung und Messung (18.12.2026, Nutzer-Entscheide im selben Zug)

| Nr | Stand | Beleg |
|---|---|---|
| FQ-1 | erledigt (zweiter Entscheid) | „Wie RAID/ER“ (AP2, `ap1` 0) gemessen gesperrt: Teil-Guard in `check.sh` – ein Thema gehört zu genau einem Teil, die 6 Fragen teilen ihre Themen mit 58 bzw. 13 AP1-Fragen. Nutzer-Entscheid danach: AP1 mit `wichtigkeit.ap1` 1 („ältere Prüfungen“, `grund` ergänzt), `struktogramm` aus `SIM_ZUSATZ`; `validate_pool.js` OK, `wichtigkeit.py --pruefe` OK 1623, AP1-Nenner unverändert 1366 |
| FQ-2 | erledigt (Nutzer-Entscheid „Parser U1–U3 + U5, Rest umschreiben“) | Ursache: `liesZeilen` über alle 92 Musterwege, 55 nicht auswertbare Teile – U1 Etikett vor „:“ ≈ 20, U2 „;“-Ketten 10, U3 Einheit = Name einer anderen Zeile ≈ 10, U4 Netzplan-Kürzel 4, U5 „% von“ 2, U6 Mischformen 4. Umsetzung `neu/src/kern/neutypen/rechenweg_zeile.ts`: Etikett als Ersatzlesart nur, wenn die Zeile damit vollständig und stimmig ist (Sicherung „300 Euro : 2 = 150“ bleibt unklar); „;“-Ketten mit Weiterrechnen; Wort direkt hinter einer Zahl ist Einheit, kein Name; „% von“ → „% ·“; Name vor einer Klammer benennt die Zeile. U4/U6 umformuliert (M01-980, M01-981, M06-989, M07-986, M07-989). Nachher: 0 nicht auswertbare Teile, 0 von 92 Musterlösungen mit Bestätigung, 92/92 voll, falsche Antwort nie voll. Tests `rechenweg.schreibweisen.test.ts` (15); Sabotage: alter Leser 12 rot, Klammer-Regel aus 1 rot |
| FQ-3 | erledigt | `04_IT-Loesungen_Software_Programmierung.md` neuer Abschnitt „SQL-Abfragen (AP2 – in AP1 nur bis 2024)“ in 4.8 (SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, Aggregatfunktionen, INNER JOIN, WHERE vs. HAVING); `verweis_setzen.py --batch` für M04-988/989 |
