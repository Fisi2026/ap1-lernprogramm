# PLAN A130 – Bau der gewählten Vorschläge aus der Bewertung der Lernersysteme

Stand 09.12.2026 · Opus-Plan (Unter-Sitzung, Zweig `claude/a130-plan-910cef`) · **nur Plan, kein Bau**.
Grundlage: `entscheide/E095-bewertung-lernersysteme.md` und die vier Berichte `docs/bewertung/2026-12-09_{fragetypen,ziehung,lernstand-hilfen,wissenspunkte}.md`
(im Plan kurz **FT**, **ZI**, **LS**, **WP**; „ZI V4“ = Ziehung, Vorschlag V4). Gewählt: FT V1–V11, ZI V1–V9 + V11 (V10 entfällt),
LS V1–V8, WP V1–V7 (WP V3 als „automatisch jede 3. bei > 10 fälligen“).

Jeder Wert nennt Befehl oder Datei. Die Mess-Skripte dieses Plans liegen unter `_to_delete/a130/` (Einweg, nicht im Repo).
Ungemessenes heißt **angenommen**.

---

## 1. Ziel

Die gewählten 36 Vorschläge (11 + 10 + 8 + 7) so bauen, dass **jede Regel genau eine Stelle** hat. Vier Überschneidungen (Abschnitt 3) werden vorher
zu je einer Regel zusammengeführt. Reihenfolge nach Wirkung für den Lerner bis zur AP1 (ca. 24.02.2027, **unbestätigt**; heute 09.12.2026
→ 77 Tage, also ca. 11 Wochen).

---

## 2. Neue Messungen (offen gebliebene Punkte der Berichte)

### 2.1 ZI V5 – `stufeMinKandidaten` neu gemessen (Entscheid 09.09.2026)

Befehl: `node _to_delete/a130/stufen.js` (liest den Pool über `tools/pool_laden.js`, rechnet `aufStufeFiltern` aus
`neu/src/kern/auswahl.ts` Z. 120–138 für den Fall „alle Themen auf Stufe 4“ nach).

| Messwert | heute (Pool 1513) | 09.09.2026 (`docs/befunde/BEFUNDE_LERNFLUSS.md` Z. 242–284) |
|---|---|---|
| Fragen je Stufe 1/2/3/4 | **187 / 546 / 595 / 185** | Stufe 4: 97 Fragen (Z. 403) |
| Feinthemen M01–M08 | **85** | ~77 (Z. 402) |
| Themen mit < 3 Stufe-4-Fragen / mit 0 | **64 / 22** | – |
| `minN = 3` (gesetzt), alle Themen auf Stufe 4: Kandidaten / ausgeschlossen | **563 / 950 (62,8 %)**; 41 Themen mit ≤ 5 Kandidaten | – |
| `minN = 6` | 809 / 704 (46,5 %); 2 Themen mit ≤ 5 Kandidaten | – |
| Beispiel `M07\|Vertragsarten` (ZI B7) Stufe 1/2/3/4 | 1 / 9 / 6 / 3 → auf Stufe 4 mit minN 3 nur **3** Kandidaten (`3 < 3` ist falsch, `auswahl.ts` Z. 133 ergänzt nicht) – das Kreisen ist schärfer als im Bericht | – |
| Anteil Stufe 1–3 am Pool (= Zuganteil, wenn alle Stufen in die Runde kommen) | (187 + 546 + 595) / 1513 = **87,8 %** | – |
| Zum Vergleich: Anteil, **falls** das Gewicht ×0,3 auf die Häufigkeit wirkte | 68,3 % (`stufen.js` Z. 19–20) | – |

Grenzen von `stufen.js`: zählt ohne Teilfilter (AP2-Gebiete eingeschlossen) und ohne „Kann ich schon“; mit ZI V7 (`"ap1"`) ändern
sich die Zahlen – Sim S rechnet mit Teil `ap1`.

**Befund 2.1a – der Vorschlag ZI V5 „Gewicht ×0,3“ wirkt in der heutigen Ziehung nicht so, wie er klingt.** `deckPick`
(`neu/src/kern/lernen.ts` Z. 28–54) zieht jede Kandidatin **einmal je Runde**; das Gewicht ordnet nur die Reihenfolge (ZI B3).
Nimmt man die unteren Stufen mit ×0,3 in die Kandidaten auf, kommen sie also **genauso oft** wie die aktuelle Stufe, nur später in
der Runde – bei Stufe-4-Lernern stammen dann ~88 % der Züge aus Stufe 1–3 (Pool-Anteil, Messung oben). Die Adaptivität wäre
faktisch aus. ⇒ **ZI V5 lässt sich nur zusammen mit ZI V2 („Gewicht wirkt auf die Häufigkeit“) bauen**; beide bekommen einen
Mechanismus (Regel R5, Abschnitt 3).

**Befund 2.1b – die Begründung vom 09.09. trägt nicht mehr.** Damals war 3 „der letzte Wert, der Stufe 4 nicht unter ihren
Pool-Anteil drückt“, gemessen bei 97 Stufe-4-Fragen. Heute sind es 185, und 22 Themen haben **gar keine** Stufe-4-Frage. Die
Tabelle vom 09.09. (Stufenanteile je `minN`) muss mit dem Sim-Gleis (Teil S, Abschnitt 6) neu gefahren werden, bevor Werte
festgelegt werden – die Zahlen oben zeigen nur die Kandidatenmenge, keine Zugverteilung.

### 2.2 Live-Prüfung am Live-Stand (eingebauter Browser, 09.12.2026, frisches Browserprofil)

Seite `https://ap1-lernprogramm.fisi2026lernapp.workers.dev/#start` (der Live-Stand leitet `/v2/` dorthin; `localStorage` war vor
der Prüfung leer, `javascript_tool`: `Object.keys(localStorage) = []`).

| Punkt | Gemessen | Urteil |
|---|---|---|
| **ZI B8** (Vorgabe „beide“) | Einstieg fragt „1. Welcher Prüfungsteil?“ mit AP1/AP2/Beide; **„Beide“ ist vorgewählt** (`aria-pressed="true"`). „Start – alles im Teil“: **Beide 1513 Fragen, AP1 1247** | Bestätigt und **größer als im Bericht**: wer nicht umstellt, übt **266 von 1513 = 17,6 %** AP2-Fragen (Bericht-Sim: 10 %). Der Einstieg fragt zwar, nimmt aber „Beide“ vorweg. |
| **ZI B12** (Herkunft sichtbar?) | Karte 1 (Deck): kein Hinweis. Karte 2 (Generator, `GEN-dhcpbereich`): Abzeichen **„Zufallsaufgabe“** + Satz „Rechenaufgabe mit frischen Zufallswerten …“. Code `neu/src/schirme/Merkmalzeile.tsx` Z. 22–31: `fehlerdeck` → „Wiederholung (Fehler-Deck)“, `serie` → „mehr zu diesem Thema“, `verlauf` → „aus dem Verlauf …“ | **Teilweise schon da.** Es fehlt: wofür (Punkt-Titel, Datum des Fehlers, Gutschrift „1 von 2“). Die Fehler-Deck-Zeile selbst wurde live nicht gesehen (braucht eine fällige Karte, also ≥ 1 Tag Stand) – Code gelesen, **live angenommen**. |
| **LS „Kartenhilfen“** | An `#frage=M04-001` (mc) vor dem Prüfen: Markieren ★, Vorlesen, **Begriff-Knopf „Begriff: Lastenheft“** (Glossar-Tipp), „⚑ Frage melden“; nach dem Prüfen zusätzlich „Ausführliche Erklärung“. In Üben (Karte 1): „Abruf-Übung – Optionen zeigen“, „Kann ich schon“; Generator-Karte: Taschenrechner, „Kann ich schon“ je Art | Alle genannten Hilfen sind live erreichbar. **Nicht gemessen:** wie viele Fragen einen Begriff-Knopf tragen, Typ-Hilfe, Spickzettel-Bezug an der Karte, Meldungsliste. Kein Vorschlag (LS V1–V8) hängt daran – nur zur Vollständigkeit. |

Nebenwirkung der Prüfung: Im Profil des eingebauten Browsers liegt jetzt ein Lernstand mit 2 geübten Fragen und Teil „AP1“
(Löschen per `localStorage.clear()` hat der Auto-Modus abgelehnt). Für spätere Live-Prüfungen: vorher „Lernstand zurücksetzen“
in den Einstellungen oder die Zahl mitdenken.

### 2.3 Lernstand-Schema: braucht der Bau eine neue `STAND_VERSION`?

- `neu/src/kern/stand.ts` Z. 33: `STAND_VERSION = 3`. Z. 42–44: E3 hat `gut`/`gez` am Deck-Eintrag **optional ohne neue Version**
  eingeführt („fehlen heißt 0 bzw. leer“). Unbekannte Felder werden beim Laden einzeln verworfen und gemeldet (LS-Bericht PROBE6b).
- `themaTrack` (Z. 73) taugt **nicht** für LS V2: `adaptivBuchen` (`lernen.ts` Z. 199–211) leert die Liste nach jedem Block und
  bucht nur im Modus „auto“. LS V2 braucht ein eigenes Feld.
- ⚠️ **Das Muster E3 deckt nur Felder IM Deck-Eintrag** (`INHALT` Z. 205–207 lässt fehlende `gut`/`gez` zu). Ein neues
  **oberstes** Feld wie `themaVerlauf` fehlt in jedem bestehenden Stand → `pruefe` meldet „Feld … fehlte – Vorgabe gesetzt“
  (`stand.ts` Z. 300, 314–315), `lade` sichert den Rohtext und meldet eine Reparatur (Z. 432–434) – bei **jedem** Lerner. Genau
  dafür gibt es die Schritte 1→2 und 2→3 (Z. 236–243). Eine **alte** App-Fassung (zweiter Tab, Cache) verwirft das unbekannte Feld
  (Z. 316–319) und schreibt ohne es zurück; mit Version 4 greift Z. 418 (Sicherung + Meldung). Der LS-Bericht V2 verlangt selbst
  „neue `STAND_VERSION` + Migration“. ⇒ **`STAND_VERSION` 4 mit Schritt 3→4** (Regel R4, Nutzerfrage F8).
- Felder **im** Deck-Eintrag (`art`, `seit`) bleiben optional wie E3 – eine alte Fassung zieht Nachprüf-Karten dann als
  Fehler-Karten (harmlos, gemeldet über Version 4).

### 2.4 Last-Abschätzung Fehler-Deck (Grundlage für R1–R3, aus den Berichtszahlen gerechnet, nicht simuliert)

| Größe | Wert | Quelle |
|---|---|---|
| neue Fehler-Karten je Tag (40/Tag, 70 % richtig) | 416 / 50 Tage = **8,3** | ZI Sim A |
| Deck-Züge je Austritt heute | 208 / 95 = **2,2** | WP M8, Zeile „40/Tag“ |
| zusätzlich je Karte durch WP V2 (7-Tage-Bestätigung) | **+1** Zug (angenommen: ein Treffer genügt) | WP V2 |
| erste Antwort richtig je Tag (Kandidaten für ZI V4) | 612 / 50 = **12,2** | ZI Sim A, B5 |
| Bedarf Deck-Züge je Tag (Dauerzustand) | 8,3 × 3,2 + 12,2 × 1 ≈ **39 von 40** | Rechnung |
| Angebot heute (jede 5.) / jede 3. / jede 2. | 8 / 13 / 20 Züge bei 40/Tag | `ziehen.ts` Z. 196 |

**Befund 2.4 – alle drei Wiederholungs-Vorschläge zusammen (ZI V1, ZI V4, WP V2) übersteigen die Kapazität, wenn sie über
denselben Deck-Platz laufen.** Mit WP V5 (Gutschrift je Punkt, weniger Doppelarbeit) und abnehmenden Erstbegegnungen sinkt der
Bedarf (angenommen; WP B5: 6–9 Punkte mit mehreren Karten). Deshalb: (a) feste Vorrangfolge (R1), (b) ZI V4 auf einen eigenen,
gedeckelten Platz (R3), (c) **vor dem Festlegen der Quoten das Sim-Gleis fahren** (Teil S).

### 2.5 Nebenbefund zu FT V6 (MC-Längenmuster)

`tools/pool_query.js` Z. 68: der Wächter `laengen` misst „richtige = längste“ (Tell) und verlangt laut `regeln/messen.md` (Block 0b,
„Klasse 6 verlangte mindestens ein Distraktor länger“) einen längeren Distraktor. Das erklärt plausibel das gemessene Muster „richtige
= zweitlängste“ in 63 % (FT B3) – **Ursache angenommen, nicht nachgewiesen**. FT V6 muss deshalb den Wächter um eine Rang-Regel
ergänzen (Fenster statt Einseite, Lehre 0b), sonst erzeugt die Inhaltsrunde das Muster neu.

---

## 3. Zusammengeführte Regeln (eine Regel, eine Stelle)

| Regel | fasst zusammen | Inhalt | einzige Stelle |
|---|---|---|---|
| **R1 Deck-Platz** | ZI V1, ZI V11, WP V3 | Quote dynamisch statt „jede 5.“: **> 10 fällige → jede 3.** (WP V3 wörtlich), **1–10 fällige → jede 5.**, 0 → keine. Innerhalb des Platzes **älteste Fälligkeit zuerst** (ZI V1). Die Tagesserie liest dieselbe Schwelle: > 10 fällig → bis 3 von 5 Deck-Karten (ZI V11), sonst 2. ⚠️ ZI V1 sagt „fällige zuerst“ – ob das „jeder Zug, solange fällig“ heißt, ist **Nutzerfrage F1**. | `kern/ziehen.ts` (`EINSTREUUNG` → Funktion `deckQuote(faellig)`), `kern/tagesserie.ts` importiert sie |
| **R2 Austritt** | WP V1, WP V2, WP V5 | Eine Karte (je **Wissenspunkt**, WP V5) tritt aus, wenn Gutschrift ≥ Ziel **und** ein Treffer mit ≥ 7 Tagen Abstand zum ersten Eintrag vorliegt (WP V2). „Kann ich schon“ auf das Original = Austritt; auf ein Gegenstück = Buchung mit `deckFuer` (WP V1). Ein Treffer schreibt **allen** Karten desselben Punkts gut (WP V5). Nutzer-Entscheid 10.12.2026: das gilt bei **jedem** richtigen Treffer einer Frage mit Wissenspunkt (auch Tagesserie, Regelfall, Markiert – `frageZu` geben Tagesserie, Markiert und Üben über `schirme/bucheMitPunkt.ts` mit), nicht nur beim Gegenstück-Zug (`deckFuer`), und nur für Fehler-Karten. | `kern/deckpunkt.ts` (Regel), `kern/verbuchen.ts` (Buchung), `kern/gekonnt.ts` + `schirme/useKartenbuchung.ts` (Weg „Kann ich schon“) |
| **R3 Späte Wiederholung** | ZI V4, WP V2 | **Ein** Kartentyp „Nachprüfung“ im Fehler-Deck-Speicher (`art: "pruefung"`, optional): (a) nach der ersten richtigen Antwort einer Frage (MC zuerst, ZI V4) fällig nach **21 Tagen** (Mitte von 2–4 Wochen, angenommen), (b) WP V2 nutzt **denselben** Termin-Mechanismus für die 7-Tage-Bestätigung. Nachprüfungen laufen **nicht** über den Fehler-Platz R1, sondern über einen eigenen Platz „höchstens jede 6. Ziehung“ (angenommen, Sim-Gleis legt fest). Treffer → Karte weg; Fehler → normale Fehler-Karte. | `kern/fehlerdeck.ts` (Typ, `faellig`), `kern/ziehen.ts` (Platz), `kern/verbuchen.ts` (Anlegen) |
| **R4 Stand-Schema** | LS V2, ZI V4, WP V5, ZI V7, LS V5 | **`STAND_VERSION` 4 mit Schritt 3→4** für oberste Felder; Felder im Deck-Eintrag optional (Abschnitt 2.3, F8): `themaVerlauf: Record<thema, (0\|1)[]>` (letzte 10, LS V2), Deck-Eintrag `art?: "fehler"\|"pruefung"`, `seit?: number` (erster Eintrag, für den 7-Tage-Abstand). WP V5 braucht **kein** neues Feld (Gutschrift wird beim Buchen auf alle Karten des Punkts verteilt). Nutzer-Entscheid 10.12.2026: die **anderen** Karten des Punkts bekommen nur `gut`/`gez` (`fdPunktNurGut`), `streak`/`due` bleiben; der Austritt bei gut ≥ Ziel über `fdAustritt` bleibt. Vorgaben im `leererStand` nur für **neue** Stände: `uebenAP: "ap1"` (ZI V7; gültig sind nur `"ap1"|"ap2"|"beide"`, `wichtigkeit.ts` Z. 28–29), `pruefungsdatum` nach F4. Bestehende Stände werden nicht umgeschrieben. | `kern/stand.ts` (einziger Ort für Typ, `SCHEMA` Z. 146, `INHALT` Z. 194–210, Vorgaben) |
| **R5 Umlauf** | ZI V2, ZI V5, ZI V6, ZI V8 | Das Gewicht wirkt auf die **Häufigkeit**: statt „jede Kandidatin einmal je Runde“ eine Sperre je Frage, deren Länge mit dem Gewicht sinkt (schwach/wichtig kommt früher wieder). Stufe weich: je Thema kommt die aktuelle Stufe mit Anteil p (Vorschlag 0,7), die Stufen darunter mit 1 − p – **Anteil je Thema, kein Gewichtsfaktor** (Befund 2.1a). Direkte Wiederholung immer verboten, Sperrfrist ≤ Kandidaten − 1 (ZI V6). Generator-Quote je Art nach 3 Treffern in Folge halbiert (ZI V8). | `kern/lernen.ts` (`deckPick`, `gewichteFrage`), `kern/auswahl.ts` (`aufStufeFiltern`), `kern/tabellen/konfig.ts`; ZI V8 in `kern/ziehen.ts` (gehört zum Platz-Code, also zu Teil D) |
| **R6 Herkunft** | ZI V9, WP V4, WP V6 | Eine Zeile je Zug in der Merkmalzeile: Fehler-Deck → „Wiederholung zu *Punkt-Titel* (Fehler vom TT.MM., Gutschrift 1 von 2)“; Nachprüfung → „Nachprüfung: vor 3 Wochen richtig“; Generator/Serie wie heute. WP V6 (Satz „aus dem Deck nur über Üben“) steht einmal im Fehler-Deck-Schirm. | `schirme/Merkmalzeile.tsx` (Anzeige), `kern/ziehen.ts` liefert `fuer` schon (Z. 201); Texte in `schirme/Fehlerdeck.tsx` |

---

## 4. Vorschläge ohne Überschneidung (unverändert übernommen)

| Bereich | Vorschläge | Kern der Änderung |
|---|---|---|
| Antwortprüfung | FT V1, V5, V7, V8, V9, V10 | Freitext-Vorschlag nicht vormarkieren + Verneinung; Konsole Schalter normalisieren + Markierung je Zeile; Prozent-Anzeige; Zahlen `%`/`0.xxx`; Lücken ohne Leerzeichen/Bindestrich; Synonyme trennen |
| Simulation | FT V2, V3, V4, V11 | Rechen-/Befehls-Typen `simAuto`, Note aus gewichteten Teilpunkten, offene Aufgaben mit Selbstbewertung nach Abgabe, Startschirm-Text |
| Bereitschaft/Statistik | LS V1, V2, V6, V8 | Abdeckung + Mindestzahl, Zeitfenster aus `themaVerlauf` (R4), Simulationsverlauf + Aktivität, Kommentare |
| Einstieg | LS V3, V4, V7 | „Als Nächstes“-Zeile, toten Startschirm löschen, Update-Hinweis nicht über Knöpfen |
| Inhalt/Pool | FT V6, ZI V3, WP V7 | MC-Längenrang (mit Wächter-Fenster, 2.5), Ebel-Werte spreizen, knappe Fragen zählen + Gegenstücke |

---

## 5. Kollisionen mit A67 (Kurs-Verweise, läuft parallel)

A67 berührt laut `docs/plaene/PLAN_VERWEISE.md` Abschnitt 8: `kern/route.ts`, `huelle/useRoute.ts`, `App.tsx`, `huelle/faulschirme.ts`,
`huelle/Schiene.tsx`, `huelle/kopf_schiene.faelle.jsdom.test.tsx`, `huelle/ohnepool.test.ts`, `schirme/Kurs.tsx`, `schirme/Rueckseite.tsx`,
`kern/spickzettel.ts` (nur lesen), `check.sh`, `tools/e3_gegenprobe.py`.

| A130-Teil | Berührung | Regel |
|---|---|---|
| alle | **keiner** der Teile unten ändert eine A67-Datei | Brief-Satz: „`App.tsx`, `route.ts`, `useRoute.ts`, `faulschirme.ts`, `Schiene.tsx`, `Rueckseite.tsx` nicht anfassen“ |
| E (Einstieg, LS V4) | löscht `schirme/Startseite.tsx` – A67 nicht betroffen (`grep -rln "schirme/Startseite" neu/src` findet nur `schirme/startseite.faelle.test.tsx`) | erst nach Merge von A67-T4 löschen, falls A67 `faulschirme.ts` neu ordnet (angenommen: kein Bezug) |
| E (LS V3, Tage bis AP1) | der Kopf mit der Tageszahl steht in `App.tsx` Z. 144–146 | „Als Nächstes“ **nur im Einstieg**; der Kopf bleibt, wie er ist |
| D, H | Fehler-Deck-Zahl im Kopf (`App.tsx`) ändert ihre Bedeutung (R1/R3) | Zählweise in `kern/` (nicht im Kopf) ändern; Nachprüfungen **nicht** in „Fehler-Deck fällig“ zählen (sonst wirkt die Zahl größer, F2) |
| Leitung | `check.sh` (Sollwerte) | A67-Leitung und A130-Leitung nacheinander, nie gleichzeitig |

---

## 6. Zerlegung des Baus (parallel, getrennte Dateien)

Schnittstellen vorab (damit die Teile ohne einander laufen):
- **Teil A** legt in `kern/stand.ts` die Felder aus R4 fest. Alle anderen Teile lesen sie optional (`?? []`, `?? "fehler"`).
- **Teil D** exportiert aus `kern/ziehen.ts`: `deckQuote(faellig: number): number` und `Herkunft` erweitert um `"pruefung"`.
- Neue Teilpunkt-Funktionen (FT V3) kommen in die **neue** Datei `kern/teilpunkte.ts`, damit `kern/bewertung.ts` nur Teil B gehört.

| Teil | Dateien (nur diese, + ihre Tests) | Fertig = | hängt ab von | Modell | Aufwand |
|---|---|---|---|---|---|
| **S Sim-Gleis** | `_to_delete/sim/*` (Einweg, Muster `docs/bewertung/2026-12-09_ziehung_sim.ts.txt`), Ergebnis nach `docs/bewertung/2026-12-XX_sim_a130.md` | R1/R3/R5 an echtem Pool + echtem Code (Teile D/F im Zweig) gerechnet: Deckgröße, fällig > 7 T., Abdeckung, Stufenanteile je `minN`/p, 20/Tag und 40/Tag; Quoten-Empfehlung mit Zahlen | Stufe 1: heutiger Code (Grundlinie); Stufe 2: D + F | Opus | M |
| **A Stand-Schema** | `kern/stand.ts`, `kern/stand*.test.ts`, `kern/lernstanddatei*.test.ts` | R4-Felder + Prüfer + Vorgaben; Export/Import verlustfrei mit neuen Feldern; alter Stand lädt ohne Meldung | F3/F4 (nur die Vorgabewerte) | Sonnet | S |
| **B Antwortprüfung** | `kern/freitext.ts`, `kern/freitext-synonyme.ts`, `fragetypen/Freitext.tsx`, `kern/bewertung.ts` (`normBefehl`, `gradeKonsole`, `gradeLuecke*`), `kern/zahlen.ts`, `fragetypen/Konsole.tsx`, `tools/mess_freitext.js` | FT V1, V5, V7, V8, V9, V10; Probe-Tabelle FT-Bericht als Testfälle (falsch-positiv „Keine Verschlüsselung …“ → nicht richtig; `ping -n 4 127.0.0.1` → richtig); Messgleis Freitext neu gefahren | – | Sonnet | M |
| **C Simulation** | `kern/pruefung.ts`, `kern/simulation.ts`, `kern/simablauf.ts`, `kern/teilpunkte.ts` (neu), `kern/tabellen/fragetypen.ts`, `schirme/Simulation.tsx` | FT V2, V3, V4, V11; **eine** Punktzahl (Befund FT B2 „zwei Punktzahlen“); `pruefung.gleichheit.test.ts` bewusst nachgezogen | F5 | Sonnet (Opus für die Notenformel, falls F5 offen) | M–L |
| **D Deck-Regeln** | `kern/ziehen.ts`, `kern/fehlerdeck.ts`, `kern/deckpunkt.ts`, `kern/verbuchen.ts`, `kern/gekonnt.ts`, `kern/tagesserie.ts`, `schirme/useKartenbuchung.ts`, `schirme/Fehlerdeck.tsx`, `kern/klausur.ts` (Kommentar Z. 74) | R1, R2, R3, ZI V8, WP V6; Sim „Kann ich schon 15 %“ ohne Zombie-Karten; Tests `ziehen.test.ts` (5er-Rhythmus) bewusst ersetzt | A; Quoten aus S | **Opus** (Regelgeflecht, Nutzer-Entscheide 07./08.12. betroffen) | L |
| **E Einstieg** | `schirme/Einstieg.tsx`, `kern/startseite.ts`, `schirme/Startseite.tsx` (löschen) + Test, `huelle/Updatehinweis.tsx` | LS V3 (fällige Karten, schwächstes/ungeübtes Gebiet, Tagesziel, Tage bis AP1, ein Knopf), LS V4, LS V7; Sichtprüfung 1280×800 und 768 px | – (liest `pruefungsdatum`, egal ob gesetzt) | Sonnet | S–M |
| **F Umlauf** | `kern/lernen.ts` (nur `deckPick`, `gewichteFrage`), `kern/auswahl.ts`, `kern/tabellen/konfig.ts`, `lernen.gleichheit.test.ts` | R5 ohne ZI V8; `stufeMinKandidaten` neu begründet (Sim S); B7-Kreisen weg (Sim E: keine Frage zweimal hintereinander) | S Stufe 1 | Opus | M |
| **G Bereitschaft** | `kern/bereitschaft.ts` (neu), `schirme/Statistik.tsx`, `kern/kennzahlen.ts` | LS V1, V2 (liest `themaVerlauf`), V6, V8; PROBE1 (1 Antwort) ≠ grün; Fuß „x von 85 Themen geübt“ | A | Sonnet | M |
| **H Herkunft** | `schirme/Merkmalzeile.tsx`, `schirme/Ueben.tsx` (reicht `fuer` durch), `kern/uebenablauf.ts` | R6 sichtbar, live geprüft mit einer fälligen Karte | D | Sonnet | S |
| **I Inhalt** | Werkzeuge: `tools/pool_query.js` (Rang-Messung `laengen`), Wächter-Fenster (`laengen_ausnahmen.json` `grenzwerte`, `tests/test_didaktik.js`), `tools/wissenspunkte_pruefen.py --bericht`; Pool-Änderungen **als Patch-Listen**, die nur die Leitung in `pool/*.json` schreibt | FT V6 (Rang 1–4 je ~25 %), ZI V3 (≤ 50 % Ebel 3), WP V7 (knappe zählen, Gegenstücke für Punkte mit ≤ 3 Fragen) | F6; je Modul eine Runde | Sonnet | L (Inhalt) |
| **Leitung** | `BUILD_LOG.md`, `aufgaben.json`, `check.sh` (Sollwerte), `pool/*.json`, Entscheid-Datei `E096-…` (R1–R6 + Antworten auf F1–F7), Release | je Welle ein `check.sh`, ein Commit, ein Push; Live-Prüfung im eingebauten Browser | alle | Opus/Sonnet | – |

Dateien doppelt? Geprüft: `kern/ziehen.ts` nur D (ZI V8 deshalb in D, nicht F); `kern/lernen.ts` nur F (die alte Bereitschaft
dort bleibt stehen, bis die Leitung nach G den toten Rest entfernt); `kern/stand.ts` nur A; `kern/bewertung.ts` nur B.

### Wellen (Reihenfolge nach Wirkung für den Lerner bis Ende Februar)

| Welle | Teile parallel | Warum zuerst | Wirkung beim Lerner |
|---|---|---|---|
| **1** (sofort) | **B**, **A**, **E**, **C**, **S** (Stufe 1) | B stoppt live belegte Falschbuchungen ins Fehler-Deck (FT B1, B4); A ist Schnittstelle; E/C sind unabhängig und groß im Nutzen | ehrliche Freitext-/Konsolen-Urteile, Simulation mit Rechnen, „Als Nächstes“ |
| **2** | **D**, **F**, **G** | brauchen A (und S für Quoten) | Fehler kommen nach 1/3/7 Tagen wieder, Deck schrumpft, Abdeckung wird sichtbar |
| **3** | **H**, **S** (Stufe 2), dann **I** | H braucht D; I ist Inhaltsarbeit über viele Runden | Herkunft verständlich; Raten über Länge entfällt |

Ein Release je Welle (Bump vorher beim Nutzer erfragen; Release-Pflicht nur bei `pool/` oder `99_Spickzettel.md`, also Welle 1–2 ohne Pflicht).
Aufwand gesamt **angenommen** 5–7 Arbeitstage Bau + Inhalt I über mehrere Runden; Welle 1 + 2 bis ca. 20.12.2026 bringt die
Deck-Wirkung noch ~9 Wochen vor die Prüfung.

---

## 7. Neue Nutzer-Fragen (mit gemessener Empfehlung – nicht entschieden)

| # | Frage | Empfehlung (Beleg) | Alternativen und ihr Preis |
|---|---|---|---|
| **F1** | ZI V1 „fällige zuerst“ und WP V3 „jede 3. bei > 10“ widersprechen sich. Welche Quote gilt? | **Stufen-Quote R1: > 10 fällig → jede 3., 1–10 → jede 5.** – Beleg 2.4: schon „jede 3.“ liefert 13 von ~39 nötigen Deck-Zügen/Tag; „jeder Zug, solange fällig“ macht Üben bei 40 fälligen Karten (WP-Sim 20/Tag, Tag 30) zur reinen Deck-Sitzung ohne neue Fragen. Endgültige Zahl nach Sim S. | „Fällige zuerst“ wörtlich: höchster Abbau, aber keine neuen Fragen bei Rückstau · fest jede 3.: einfacher, Rückstau bei 20/Tag bleibt (angenommen) |
| **F2** | Die späte Wiederholung (ZI V4) erzeugt ~12 Karten/Tag (2.4). Sollen Nachprüfungen in die Zahl „Fehler-Deck fällig“ im Kopf? | **Nein, eigene kleine Zahl im Deck-Schirm** – Beleg 2.4: sonst steigt die Kopfzahl um das 1,5-Fache der Fehler-Karten, WP B4 nennt die wachsende Zahl schon heute demotivierend | Mitzählen: eine Zahl, aber sie wächst sichtbar |
| **F3** | ZI V7: Vorgabe „AP1“ nur für **neue** Lernstände oder auch bestehende mit „beide“ umstellen? | **Nur neue** – Bericht ZI V7 „bestehende Lernstände nicht umschreiben“; live gemessen (2.2) übt „Beide“ 17,6 % AP2 | Alle umstellen: ein Lerner, der bewusst „Beide“ wählte, verliert das still |
| **F4** | LS V5: Prüfungsdatum vorbelegen – **ist der 24.02.2027 bestätigt?** | **Erst bestätigen, dann vorbelegen** (E095 „Folgen“; Datum steht nur als „ca.“ in `regeln`/Memory) | Beim ersten Start abfragen: kein falsches Datum, ein Klick mehr |
| **F5** | FT V2/V4: Simulation mit offenen Aufgaben braucht ein Zeitbudget je Typ und eine Notenformel aus Teilpunkten. Gewichtung „Typ-Punkte“ (`TYP_DATEN.punkte` 1–3) oder „Aufgabenpunkte“ (heute schon gewürfelt, `simulation.ts` `jeAufgabe`)? | **Aufgabenpunkte** – Beleg FT B2: sie sind schon da und summieren auf ~100 wie die AP1; Typ-Punkte wirken heute nirgends | Typ-Punkte: neue Skala, kein AP1-Gegenstück |
| **F6** | FT V6: Der Längenwächter verlangt „ein Distraktor länger“ (2.5) und erzeugt vermutlich das Rang-2-Muster. Wächter auf ein Rang-Fenster umstellen (Lehre 0b) – Inhaltsrunde über 486 MC-Fragen? | **Ja, erst Wächter, dann Inhalt modulweise** – Beleg FT B3 (306 von 486 Rang 2) und `regeln/messen.md` 0b „einseitiger Wächter erzeugt den Fehler in der Gegenrichtung“ | Nur Inhalt ohne Wächter: Muster kehrt bei neuen Fragen zurück |
| **F7** | WP V2 ändert die Austrittsformel vom 07.12., R2 macht den 7-Tage-Abstand zur Pflicht für **jeden** Austritt. Gilt das auch für Karten, die heute schon im Deck liegen? | **Ja, ab dem nächsten Treffer** (fehlendes `seit` = Zeitpunkt des ersten Eintrags unbekannt → ab Umstellung zählen) – Beleg 2.3: optionale Felder, keine Migration | Alte Karten nach alter Regel: zwei Regeln im Code für ~60 Karten (WP-Sim Deckgröße) |

---

## 8. Ausdrücklich nicht dabei

- ZI V10 (Faktoren entfernen) – entfällt laut E095.
- Kein Umbau des Kopfes in `App.tsx` (A67-Kollision, Abschnitt 5).
- Kein Löschen von Hilfen an der Karte (LS: Urteil „Ballast“ offen; 2.2 hat alle live erreichbar gefunden).
- Kein neuer Deck-Übungsweg im Fehler-Deck-Schirm (WP V3 als „automatisch“ gewählt, kein Knopf).

---

## 9. Gegenprüfung (`pruefer`, Opus, 09.12.2026) – verbindliche Korrekturen

Diese Punkte **gehen den Tabellen in 3, 5, 6 und 7 vor**; wer einen Teil baut, liest sie mit. Die Rechnungen in 2.4 hat der
`pruefer` nachgerechnet: 8,32 · 2,19 · 12,24 · 38,8 · 8/13,3/20 stimmen.

**9.1 Regeln**
- **R2/R3 festgelegt:** Erreicht eine Fehler-Karte gut ≥ Ziel **vor** `seit + 7 Tage`, wird sie `art: "pruefung"` mit
  `due = seit + 7 Tage` (heute löscht `fdPunktRichtig` sie, `verbuchen.ts` Z. 94/110). Sie läuft dann über den **Nachprüf-Platz**,
  nicht über den Fehler-Platz; Treffer → weg, Fehler → wieder Fehler-Karte mit **neuem** `seit`. Die Punkt-Gutschrift (WP V5) gilt
  nur für Fehler-Karten.
- **Neu gerechneter Bedarf (2.4):** Fehler-Platz 8,3 × 2,2 ≈ **18 Züge/Tag**; Nachprüf-Platz 8,3 (WP V2) + 12,2 (ZI V4) ≈ **20,5**.
  Ein Nachprüf-Platz „jede 6.“ böte nur 6,7 → Rückstau +14/Tag (Rechnung, keine Simulation). ⇒ ZI V4 muss eingeschränkt werden
  (Nutzerfrage **F9**), und Sim S legt die Quoten fest.
- **ZI V4 „erste richtige Antwort“ ist heute nicht feststellbar** (`antworten` ohne ID, `stand.ts` Z. 65; `seen` wird je Runde
  geleert, `lernen.ts` Z. 40) → sonst legt jede richtige Antwort eine neue Nachprüfung an. R4 bekommt ein Feld
  `geprueft: Record<id, ms>` (einmal je Frage).
- **ZI V8** braucht eine Serie je Generator-Art (`GEN:<art>` hat nur `richtig`/`gesamt`, `stand.ts` Z. 41) → R4-Feld
  `genSerie: Record<art, number>`; die Art wird in `kern/generator.ts` Z. 136–146 gewürfelt → Datei zu **Teil D**.
- **Plätze als disjunkte Restklassen** (`ziehen.ts` Z. 196/210): „jede 3.“ (`% 3 === 0`) träfe den Generator (`% 4 === 2`) bei
  6, 18, 30 … und senkt ihn still auf 1/6; ein Platz „jede 6.“ läge immer auf einem 3er-Platz. Teil D legt einen Zyklus fest
  (z. B. 12er-Zyklus mit festen Positionen je Platz) und misst die Anteile im Test.
- **Eine Funktion `istFehlerKarte(e)`** in `kern/fehlerdeck.ts` (Teil D). Pflicht-Aufrufstellen: `kennzahlen.ts` Z. 63 `imDeck`
  (Teil G), `schirme/Ueben.tsx` Z. 256 (Teil H), `kern/klausur.ts` Z. 113 „gefestigt“ (Teil D), `ziehen.ts` Z. 155 Gegenstücke
  (Teil D), `deckStand`/`faelligImUeben` (Z. 39–117, Teil D → Kopfzahl `App.tsx` Z. 175 bleibt unberührt).

**9.2 Dateien je Teil (Ergänzungen)**
- **D** zusätzlich: `kern/generator.ts`, `schirme/serienlauf.ts` (Z. 18, Aufruf von `baueTagesserie`), `tagesserie.ts` Z. 42
  `TAGESSERIE_DECK_MAX` und Z. 123 `imFD` (nur fällige Fehler-Karten), `tagesserie.gleichheit.test.ts` bewusst nachziehen;
  **`fdOnWrong`/`fdOnCorrect` in `kern/lernen.ts` Z. 228–242** (setzen `seit`; `simulation.ts` Z. 159 ruft `fdOnWrong`);
  **D bucht `themaVerlauf`** in `verbuchen.ts` Z. 153–179.
- **F** darf in `kern/lernen.ts` nur `deckPick`/`gewichteFrage` ändern; weil D in derselben Datei arbeitet, startet **F erst nach
  dem Merge von D** (Welle 3 statt 2).
- **G** hängt von **D** ab (liest `themaVerlauf`). G ändert über `kennzahlen.ts` Z. 100–117 auch, was **E** im Einstieg zeigt
  (`startseite.ts` Z. 17/109) – E baut gegen die heutige Funktion, die Leitung prüft nach G den Einstieg erneut. LS V1: G zeigt
  einmalig einen Hinweis „Die Bereitschaft rechnet jetzt mit Abdeckung“ (Bericht: „ankündigen“).
- **H** zusätzlich: `schirme/Karteikarte.tsx` (Merkmalzeile wird nur dort gerendert, Z. 110/247).
- **C:** was ins Fehler-Deck kommt bei Teilpunkten oder Selbstbewertung ½/0 (`simulation.ts` Z. 158–159) → Nutzerfrage **F10**.

**9.3 A67-Kollisionen (Ergänzung zu 5)**
- `huelle/schnappschuss.jsdom.test.tsx` (enthält `fehlerDeck` Z. 45 und den Kopf): D, E, H und A67-T4 können ihn ändern →
  **nur die Leitung** zieht ihn nach, nach A67.
- `BUILD_LOG.md`, `aufgaben.json`, `check.sh` gehören beiden Leitungen → nacheinander.
- `kern/startseite.ts` Z. 16 importiert den Typ `Bereich` aus `./route` → E baut erst, wenn A67-T4 `route.ts` gemergt hat, oder
  importiert unverändert (nur lesen).

**9.4 Zusätzliche Nutzerfragen (still entschieden, jetzt offen)**

| # | Frage | Empfehlung (Beleg) | Preis der Alternative |
|---|---|---|---|
| **F8** | Neues oberstes Feld `themaVerlauf` (LS V2) + `geprueft` + `genSerie`: `STAND_VERSION` 4 mit Migrationsschritt? | **Ja, Version 4, Schritt 3→4 legt leere Felder an** – Beleg 2.3 (`stand.ts` Z. 300/314/432: sonst Reparatur-Meldung bei jedem Lerner) und LS-Bericht V2 | optionale Liste in `pruefe`: kein Versionssprung, aber eine alte Fassung im zweiten Tab löscht die Felder still |
| **F9** | ZI V4 (späte Wiederholung) erzeugt ~12 Karten/Tag, der Platz trägt ~7: einschränken worauf? | **Nur MC/mehrfach/mtf und nur einmal je Frage** – Beleg FT-Messung: mc 564 + mehrfach 135 + mtf 18 = 717 von 1522 = 47 % → ~5,8 Karten/Tag; „MC bevorzugt“ steht im Bericht ZI V4 | alle Typen: Rückstau +14/Tag (9.1) |
| **F10** | Simulation mit Teilpunkten/Selbstbewertung: wann kommt eine Frage ins Fehler-Deck? | **unter ½ der Punkte** – angenommen, Sim S misst die Wirkung; heute: jede nicht ganz richtige (`simulation.ts` Z. 158–159) | jede nicht volle: mehr Deck-Last |
| **F11** | ZI V11: Schwelle der Tagesserie „> 10 fällig“ (wie WP V3) statt „> 20“ (Bericht ZI V11, `2026-12-09_ziehung.md` Z. 66)? | **> 10, eine Schwelle für beide** (R1, eine Stelle) | zwei Schwellen im Code |
| **F12** | WP V2: 7 Tage Abstand **ab dem ersten Eintrag** (`seit`) – oder ab dem ersten Treffer? | **ab Eintrag** – braucht nur `seit`; der Bericht sagt nur „Abstand ≥ 7 Tage“ | ab Treffer: zweites Feld, Karten bleiben länger (Last) |
| **F13** | R1 senkt durch Platz-Kollision die Generator-Quote (heute 1 von 4, Nutzer-Rhythmus): fest halten oder mitsinken lassen? | **fest 1 von 4 im Zyklus halten**, ZI V8 senkt je Art – Beleg 9.1 (Restklassen) | mitsinken: Rechnen fällt still von 20 % auf ~17 % |

Belege, die der `pruefer` als schwach markierte: F2 „1,5-Fache“ (12,2/8,3 = 1,47, aber auf der widerlegten Platz-Annahme – gilt
nach F9 mit ~5,8/8,3 = 0,7-Fachem); F7 „~60 Karten“ = WP-Bericht M8, Tabelle Zeile „E3, alles AP1, 40/Tag“: 58 Karten nach 30 Tagen.
