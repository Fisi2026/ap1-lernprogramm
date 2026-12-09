# Bewertung: Antwortprüfung, Fragetypen und Übungsformen (09.12.2026)

Sitzung `bew-fragetypen` (Unter-Sitzung, nur bewerten, kein App-Code geändert). Stand: main `ff982c7`, live v2.14.28.
Sicht: AP1-Prüfling FISI, Prüfung ca. 24.02.2027.

## Kurzurteil

Die **geschlossenen Typen** (mc, mehrfach, zuordnung, dropdown, reihenfolge, matrix, hotspot …) werden korrekt und
robust bewertet; die Zahlenprüfung des Rechenassistenten ist großzügig und sinnvoll (Komma/Punkt, Tausenderpunkt, €/EUR,
1 Cent Toleranz). Die Testabdeckung ist hoch (848 Tests grün). **Die Schwächen liegen dort, wo die AP1 punktet:**
1. **Freitext/Erklären** (151 Fragen) wird nur über einen Begriffs-Abgleich „eingeschätzt“ – eine **inhaltlich falsche
   Antwort mit den richtigen Wörtern bekommt „wahrscheinlich richtig“ als Vorschlag** (live belegt), und dieser
   Vorschlag ist in der Selbsteinschätzung vormarkiert.
2. **Die Prüfungssimulation enthält keine offene Aufgabe**: nur 8 automatisch bewertbare, geschlossene Typen
   (`simAuto`), kein Rechnen, kein Erklären, kein Befehl – und bewertet jede Frage ganz oder gar nicht. Die echte AP1
   ist ungebunden (Nennen, Erklären, Berechnen, Teilpunkte). Die Note der Simulation sagt daher wenig über die AP1-Note.
3. **MC-Fragen tragen ein Längenmuster**: die richtige Option ist in 306 von 486 MC-Fragen (63 %) die *zweitlängste*,
   nur in 26 (5 %) die längste – ein prüfungsschlauer Lerner kann raten, ohne zu wissen.

## Messungen

| Was | Befehl / Datei | Ergebnis |
|---|---|---|
| Fragetypen im Pool | Python über `pool/*.json` (Feld `typ`) | 1522 Einträge; mc 564, zuordnung 144, mehrfach 135, dropdown 126, erklaeren 83, freitext 68, hotspot 39, szenario2 34, bild 30, reihenfolge 29, fehlersuche 29, rechenassistent 27, beschriftung 27, baukasten 26, matrix 25, trace 24, konsole 24, kalkulation 23, lueckentext 21, mtf 18, kreuztabelle 17; 9 Fälle (`pool_faelle.json`, ohne `typ`) |
| vitest des Bereichs | `cd neu && npx vitest run src/kern/{bewertung,freitext,antwortform,pruefe,validierung,zahlen,generator,rechner,simulation,simablauf,netzplan,gantt,klausur,pruefung,kennzahlen,urteil} src/fragetypen --reporter=dot` | 48 Dateien, **848 Tests grün** (rc 0) |
| Probe-Eingaben | `node _to_delete/probe.ts` (Wegwerf, ruft die echten Bewerter) | Tabelle unten |
| Sim-Eignung | Pool M01–M07, Typen mit `simAuto` (`neu/src/kern/tabellen/fragetypen.ts`) | 847 simfähig, **326 nie in der Simulation** (freitext 52, erklaeren 46, hotspot 26, fehlersuche 26, baukasten 26, trace 24, kalkulation 23, beschriftung 23, konsole 23, matrix 22, rechenassistent 22, szenario2 7, kreuztabelle 6) |
| MC-Längenmuster | Länge der richtigen Option gegen die drei Distraktoren, 486 MC-Fragen mit `loesungIndex` | Rang nach Länge (1 = längste): **1 → 26, 2 → 306, 3 → 94, 4 → 60** (Zufall wäre je ~121) |
| Konsole-Varianten | `aufgaben[].akzeptiert` | 71 Aufgaben, nur 29 mit mehr als einer akzeptierten Schreibweise |
| Freitext-Grundlage | `schluesselbegriffe` in freitext/erklaeren | 120 von 120 (M01–M07) haben Pflicht/Kür-Begriffe; meist 3 Pflichtbegriffe (92) |

### Probe-Ergebnisse (Auszug, `_to_delete/probe.ts`)

| Typ | Eingabe → Soll | Ergebnis | Urteil |
|---|---|---|---|
| Freitext (Pflicht Verschlüsselung, Vertraulichkeit) | „**Keine** Verschlüsselung, die Vertraulichkeit ist egal.“ | richtig | **falsch-positiv** (Verneinung unerkannt) |
| Freitext | „Verschlüsselung Vertraulichkeit“ (nur zwei Wörter) | richtig | falsch-positiv (Stichwortliste reicht) |
| Freitext | „Die Daten werden chiffriert, damit Unbefugte sie nicht lesen können.“ | teilweise | vertretbar (Vertraulichkeit nicht genannt) |
| Freitext (Pflicht Verfügbarkeit) | „hohe Ausfallsicherheit“ | richtig | Synonymgruppe `ausfallsicherheit = verfuegbarkeit` – fachlich unscharf |
| Freitext (Pflicht TCO) | „die Gesamtkosten“ | richtig | Synonym `gesamtkosten = tco` – unscharf |
| Freitext (Pflicht Inkrementelle Sicherung) | „differentielle Sicherung“ | unvollständig | richtig abgelehnt |
| Konsole (`ping 127.0.0.1`) | `ping -n 4 127.0.0.1` | falsch | **falsch-negativ**, live bestätigt |
| Konsole (`ipconfig /all`) | `ipconfig -all`, `ipconfig.exe /all` | falsch | falsch-negativ (Windows akzeptiert beides) |
| Konsole (`ping -n 4 8.8.8.8`) | `ping 8.8.8.8 -n 4` | falsch | falsch-negativ (Reihenfolge der Schalter) |
| Rechenassistent 1234,5 | `1.234,50`, `1234.50`, `1 234,50 €`, `1234,50 EUR`, `1234,5 Euro` | richtig | gut |
| Rechenassistent 1234,5 | `1234,50falsch` | richtig | falsch-positiv (parseFloat liest Präfix; Kalkulation lehnt dasselbe ab) – harmlos |
| Rechenassistent 0,25 | `25%`, `25 %` | falsch | falsch-negativ, wenn die Aufgabe einen Anteil verlangt (angenommen: selten, Einheit steht am Feld) |
| Rechenassistent | `0.500` (englische Dezimalschreibweise) | wird als **500** gelesen | falsch-negativ bei 3 Nachkommastellen mit Punkt |
| Rechenassistent 1500 | `1.500` | richtig | gut |
| Lückentext (tolerant, ab 6 Zeichen) | „Bridges“ für „Bridge“, „Angebote“ für „Angebot“ | richtig | gewollt (Distanz 1) |
| Lückentext | „Lieferanten“ für „Lieferant“, „Kundenaufträge“ | falsch | Plural mit 2 Zeichen Abstand – streng |
| Lückentext | „RAID5“ für „RAID 5“, „Email“ für „E-Mail“, „25 %“ für „25%“ | falsch | Leerzeichen/Bindestrich nicht normalisiert; im Pool betrifft es derzeit keine Lücke mit % oder Einheit (54 Lücken gemessen) |
| Mehrfach | 2 von 3 richtigen gewählt | falsch | ganz oder gar nicht – Anzeige zeigt Teiltreffer nicht |
| Mtf | 4 von 5 Aussagen richtig | falsch (Wertung) | Teiltreffer nur angezeigt (`mtfTreffer`) |

## Befunde

**B1 – Freitext-Einschätzung belohnt Stichwörter, nicht Inhalt (hoch).**
Beleg live: `…/v2/#frage=M01-007`, Antwort „Vermindern ist hier falsch. Keine Vertretung und kein anderer Lieferant.“ →
„Automatische Einschätzung: 3 von 3 Kernpunkten getroffen (+ 0 von 4 Zusatzpunkten) (60 %) → **wahrscheinlich richtig**“,
und „Wusste ich (Vorschlag)“ ist vormarkiert. Code: `neu/src/kern/freitext.ts` `gradeTeilpunkte` (Treffer = Teilstring,
keine Verneinung), `neu/src/fragetypen/Freitext.tsx` Z. 107 (`vorschlag={VORSCHLAG[befund.stufe]}`).
Wirkung: Der Lerner bekommt Bestätigung für Falsches; die Selbsteinschätzung „zählt für die Statistik“ und damit fürs
Fehler-Deck. Gerade Erklär-Aufgaben sind AP1-typisch. Positiv: Der Hinweis „Näherung … maßgeblich ist deine eigene
Einschätzung“ steht da, und die Musterlösung wird gezeigt.
Nebenbefund: „3 von 3 … (60 %) → wahrscheinlich richtig“ ist widersprüchlich lesbar (Regel FB-R2a: alle Pflicht = richtig,
Prozent zählt Kür mit).

**B2 – Simulation ohne offene Aufgaben, ohne Teilpunkte (hoch).**
Beleg: `neu/src/kern/pruefung.ts` `baueAP1Pruefung` filtert `simBewertbar` (nur `simAuto`-Typen aus
`tabellen/fragetypen.ts`: mc, lueckentext, zuordnung, bild, mehrfach, mtf, reihenfolge, dropdown); 326 Fragen M01–M07
fallen heraus, darunter alle 22 Rechenassistent-, 23 Kalkulations- und 23 Konsolen-Fragen. `simErgebnis` zählt jede
Frage als 1 Punkt, ganz oder gar nicht (`korrekt.filter(Boolean).length / fragen.length`); die gewürfelten
Aufgabenpunkte wirken nur in der Tabelle „je Aufgabe“ (`simulation.ts` `jeAufgabe`), nicht in der Note. Weil die
Fragenzahl je Aufgabe schon proportional zu den Punkten gezogen wird (`pruefung.ts` Z. 192, mindestens 3), verzerrt das
die Note nur wenig; die Typ-Punkte 1–3 (`TYP_DATEN.punkte`) wirken nirgends. Sichtbar für den Lerner:
`Simulation.tsx` Z. 402 zeigt „x / y Punkte“ als Zahl richtiger Fragen, die Tabelle „je Aufgabe“ gerundete
Aufgabenpunkte mit Summe ~100 – **zwei Punktzahlen, die nicht zueinander passen** (Befund des `pruefer`).
Live: der Startschirm verspricht „eine gemeinsame Ausgangssituation — wie in der echten AP1“; tatsächlich ist höchstens
eine Fallaufgabe dabei, der Rest sind Einzelfragen.
Wirkung: Ein Lerner kann in der Simulation „bestanden“ sehen, ohne je eine Rechnung oder Erklärung unter Zeitdruck
geschrieben zu haben. Die Rechentypen sind (anders als Freitext) **automatisch bewertbar** – ihr Ausschluss ist eine
Einstellung (`simAuto: false`), keine technische Grenze (Kommentar Z. 20–27 in `tabellen/fragetypen.ts` belegt, dass die
Simulation denselben Renderer nutzt).

**B3 – Längenmuster bei MC (mittel, Inhalt).**
Beleg: Messung oben (Rang 2 in 63 %). Methode: alle 486 MC-Fragen in `pool/pool_m0*.json` mit ganzzahligem
`loesungIndex` (die übrigen der 564 liegen in anderen Pool-Dateien bzw. ohne Index); alle 486 haben genau 4 Optionen;
Länge = Zeichenzahl; bei gleich langen Optionen zählt der bessere Rang. Die Optionen werden zwar je Anzeige gemischt (`fragetypen/mischung.ts`), die
Länge bleibt aber. `loesungIndex` steht in 393 von 486 Fällen auf 0 – durch das Mischen ohne Wirkung beim Lerner.
Wirkung: Testschlauheit statt Wissen; in der AP1 gibt es kaum MC, das Muster trainiert also nichts Nützliches.

**B4 – Konsole zu streng, ohne Rückmeldung je Zeile (mittel).**
Beleg live `…/#frage=M04-052`: `ping -n 4 127.0.0.1` → „Nicht richtig.“; angezeigt wird „akzeptiert: …“ je Zeile, aber
keine Markierung, *welche* der vier Zeilen falsch war (Screenshot im Verlauf der Sitzung, alle Zeilen gleich grau).
Code `bewertung.ts` `normBefehl`/`gradeKonsole`: exakter Vergleich nach Kleinschreibung und Leerraum; nur 29 von
71 Aufgaben haben Varianten. Wirkung: richtige Befehle gelten als Fehler und landen im Fehler-Deck.

**B5 – Alles-oder-nichts bei mehrteiligen Typen (mittel).**
mehrfach, mtf, kreuztabelle, szenario2, zuordnung, lueckentext, trace, kalkulation: ein Fehler = ganze Frage falsch
(`bewertung.ts`). Teiltreffer werden für mtf/szenario2/kreuztabelle nur angezeigt. Die AP1 vergibt Teilpunkte. Für das
Fehler-Deck ist „ganz richtig“ als Lernziel vertretbar; für die Simulationsnote verzerrt es nach unten.

**B6 – Zahl-/Textnormalisierung: kleine Lücken (niedrig).**
`zahlAusText("0.500") = 500` (`zahlen.ts` Regel „3.000 = dreitausend“); `25 %` nicht als 0,25; im Lückentext werden
Leerzeichen/Bindestrich nicht angeglichen (`RAID5`, `Email`). `gradeRechenassistent` nimmt `1234,50falsch` an
(Kalkulation nicht) – uneinheitlich, aber für den Lerner harmlos.

**B7 – Freitext-Synonyme fachlich zu weit (niedrig).**
`freitext-synonyme.ts`: `ausfallsicherheit = verfuegbarkeit = hochverfuegbarkeit`, `tco = gesamtkosten`,
`pc = rechner = computer`. Folge: Begriffe, die die AP1 unterscheidet, zählen gleich (angenommen: selten entscheidend).

**Positiv (beibehalten):** Rechenassistent-Toleranz und Zahlenleser; Distanz-1-Tippfehler nur ab 6 Zeichen und ohne
Ziffern (`gradeLueckeTolerant`, `konfig.ts` `TIPP_MINLAENGE = 6`), mit Nachbarschutz im Freitext (`toleranzFreigabe`);
Rückseite mit Kurz-/Langerklärung und Modulverweis (live gesehen); Gegenprobe richtige/falsche Antwort je Pool-Frage
(`antwortform.ts`, Test grün); Konsole übt die Diagnose-Reihenfolge („von innen nach außen“) – sehr AP1-nah.

## Vorschläge

| # | Art | Vorschlag | Nutzen für den Lerner | Aufwand | Risiko |
|---|---|---|---|---|---|
| V1 | ändern | Freitext: Vorschlag „Wusste ich“ **nicht vormarkieren**; bei „richtig“ höchstens „Teilweise“ vorschlagen; Verneinung (`kein/keine/nicht/ohne` direkt vor einem Treffer) als Nicht-Treffer werten | keine Bestätigung für Falsches | S | gering (Kalibrierung `freitext.gleichheit.test.ts` anpassen; Messgleise `tools/mess_freitext.js` neu laufen) |
| V2 | ändern | Simulation: rechenassistent, kalkulation, konsole (und ggf. fehlersuche, matrix, beschriftung) auf `simAuto: true`; Note aus **gewichteten Aufgabenpunkten** statt Fragenzahl | Simulation übt Rechnen/Befehle unter Zeit; Note näher an der AP1 | M | mittel (Zeitbudget `sek`, Gleichheitstest `pruefung.gleichheit.test.ts`) |
| V3 | verbessern | Simulation: Teilpunkte je Frage (mtfTreffer/kreuztabelleTreffer/szenario2Treffer gibt es schon; mehrfach, zuordnung, lückentext analog) | realistischere Punktzahl | M | gering |
| V4 | ändern | Simulation: offene Aufgaben (freitext/erklaeren) mit Selbstbewertung **nach** Abgabe gegen die Musterlösung (Punkte 0/½/1) | AP1-Kernform „Erklären Sie …“ unter Zeit | M | mittel (UI, Ehrlichkeit des Lerners) |
| V5 | verbessern | Konsole: Schalter normalisieren (`-`/`/`, `.exe`, Reihenfolge der Schalter, `-n`/`-c` Anzahl optional) oder Varianten im Pool ergänzen; **Markierung je Zeile** richtig/falsch | weniger falsche Fehler, klare Rückmeldung | S–M | gering |
| V6 | ändern (Pool) | MC-Längenmuster brechen: Werkzeug misst je Frage den Längenrang; Distraktoren angleichen, bis Rang 1–4 je ~25 % | kein Raten über Länge | M (Inhaltsarbeit, viele Fragen) | gering |
| V7 | verbessern | Anzeige „3 von 3 Kernpunkten (60 %)“ → Prozent weglassen oder „alle Pflichtpunkte“ zeigen | weniger Verwirrung | S | keins |
| V8 | verbessern | Zahlen: `%` am Ende als /100 lesen, wenn der Sollwert < 1 ist; `0.xxx` mit führender 0 als Dezimal | weniger falsch-negativ | S | gering (Tests `zahlen.faelle.test.ts`) |
| V9 | verbessern | Lückentext/Dropdown-Text: Leerzeichen und Bindestrich beim Vergleich ignorieren (`RAID 5`/`RAID5`, `E-Mail`/`Email`) | weniger falsch-negativ | S | gering (Paare wie „stufe 1/stufe 3“ bleiben getrennt, da Ziffern erhalten) |
| V10 | ändern | Synonymgruppen schärfen: `ausfallsicherheit`↔`verfuegbarkeit`, `gesamtkosten`↔`tco` trennen | fachliche Genauigkeit | S | gering (Messgleise) |
| V11 | ändern | Startschirm-Text „eine gemeinsame Ausgangssituation — wie in der echten AP1“ an die Wirklichkeit anpassen oder die Simulation um eine durchgehende Ausgangssituation je Lauf bauen | ehrliche Erwartung | S (Text) / L (Bau) | keins / mittel |

Entfernen: nichts zwingend. Kandidat zur Prüfung (angenommen, nicht gemessen): `hotspot` (39) und `bild` (30) üben vor
allem Wiedererkennen; die AP1 fragt Bilder meist mit Beschriften/Erklären ab – bei Platzbedarf eher umwandeln als neu
schreiben.

## Top-3

1. **V2 + V3 – Simulation mit Rechen-/Befehls-Aufgaben und gewichteter Teilpunkt-Note** (M): größter Abstand zur echten
   AP1, technisch nur Einstellung + Gewichtung, da die Bewerter existieren.
2. **V1 – Freitext-Vorschlag nicht vormarkieren, Verneinung erkennen** (S): stoppt live belegte Falschbestätigung bei
   151 Erklär-/Freitextfragen.
3. **V5 – Konsole: Schalter normalisieren und Fehler je Zeile markieren** (S–M): richtige Befehle gelten heute als
   falsch, und der Lerner sieht nicht, welcher.

## Grenzen dieser Bewertung

- Live geprüft: konsole (falsch-negativ), freitext (falsch-positiv), Startschirm der Simulation. Eine Simulation wurde
  **nicht** gestartet und nicht abgegeben (gemeinsamer Lernstand im Browserprofil mit drei parallelen Sitzungen); die
  übrigen Typen sind über die echten Bewerter (Probe-Skript) und die grünen jsdom-Tests belegt, nicht je Typ live.
- Für die Live-Probe wurde im Browser „Hier weiterarbeiten“ geklickt (die App war in einem anderen Tab offen); direkt
  aufgerufene Fragen zählen laut App nicht für Statistik und Fehler-Deck.
- Ob Rechenassistent-Aufgaben Prozent als Anteil verlangen (B6), ist angenommen, nicht gezählt.
- Netzplan, Gantt, Rechen-Generator, Klausurvorbereitung: Tests grün (im vitest-Lauf enthalten), inhaltlich nicht vertieft.

## Gegenprüfung

`pruefer`-Agent (Opus, frischer Kontext, nur gelesen): Code-Aussagen B1–B7 bestätigt (Freitext.tsx:107,
freitext.ts:67–74, bewertung.ts:208–218, zahlen.ts:42, freitext-synonyme.ts:26/35/58); V2 tragfähig (Simulation rendert
jeden Typ über `eingabeFuer`, `instanziiere` läuft vor dem Anzeigen und Bewerten, `simablauf.ts:126`); Ergänzungen
eingearbeitet: Gewichtung in B2 abgeschwächt, doppelte Punktanzeige ergänzt, MC-Methode genannt.
