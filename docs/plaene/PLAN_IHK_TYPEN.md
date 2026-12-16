# PLAN_IHK_TYPEN – Bauplan für die neuen Eingabearten (U6, U8 15.12.2026; zweite und dritte Gegenprüfung eingearbeitet 16.12.2026, Abschnitte 12 und 13)

Setzt die Nutzer-Entscheide vom 15.12.2026 um (Notizordner `_uebergabe\NUTZER_ENTSCHEIDE_15_12.md`):
**1** Umfang C, alle 900 P., eigener Editor (auch SQL und Struktogramm) · **2** Text/Diagramm: Vorschlag + Bestätigung durch den Lerner ·
**3** Rechenweg selbst finden, Zwischenwerte unabhängig von der Reihenfolge · **4** neue Typen gleich auch im Fragenpool ·
**5** #ihk geht erst mit den neuen Typen live · **6** 2025_fj 4c beide Ergebnisse voll richtig, Haupt 10.800 € ·
**8** Vereinfachen nur, wenn nichts verloren geht, was auf Papier lösbar ist · **9** F1–F9 wie empfohlen ·
**11/12** aus der Gegenprüfung `U6_plan_pruefung.md` gelten die Änderungen 1, 2, 3, 6, 7, 8 (4 und 5 nicht) ·
**13** Gantt mit `felder`-Eingabe, eigener Bewerter · **14** Code bleibt Typ `code` · **15** Diagramm mit Kanten als Zeilen, freien Namen, automatisch angeordnetem SVG ·
**16** Teilpunkte in einem IHK-Punkteblock anteilig je Feld · **17** #ihk wartet, bis alles fertig ist (Nutzer: wird vor dem 01.02. sein), kein Stichtag mit Teilstand.
Grundlage der Bedarfszahlen: `_uebergabe\TYPEN_OPTIONEN.md` (252 Teile, 900 P.). Dieser Plan ändert keinen Code.
„Gemessen“ heißt: Datei und Zeile oder Befehl stehen dabei (Stand 1c9d4b9; #ihk-Stellen: `U1_stand.patch`, dort sind die Zeilennummern der L57-Fassung um einige Zeilen verschoben – vor G3 neu messen). „Angenommen“ heißt: nicht gemessen.
Abschnitt 10 (Nachträge der ersten Gegenprüfung) ist in die Abschnitte 2–8 eingearbeitet und bleibt als Beleg stehen; Abschnitt 11 hält fest, was U8 geändert hat.

## 0. Was sich gegenüber TYPEN_OPTIONEN ändert
- TYPEN_OPTIONEN schlug ein **eigenes #ihk-Register** vor, damit Pool, Fehler-Deck und Simulation unberührt bleiben. Entscheid 4 hebt das auf:
  die neuen Typen werden **echte Fragetypen des Pools** (Schema, `FRAGETYPEN`, Register). #ihk nutzt sie über dasselbe Register.
- Die #ihk-Datei behält Format Version 1. Das optionale Teil-Feld `eingabe` ist **eine Frage nach dem Pool-Schema** mit einem neuen `typ`
  (kein eigenes Mini-Format). `frage` bleibt Pflicht und Rückfallebene. Ein Validator, ein Schema, ein Bewerter.
- Punkteliste ist kein neuer Typ, sondern ein optionales Feld der Typen `freitext`/`erklaeren`.

Neue Typ-Namen (fest, damit Pakete parallel laufen können): `felder`, `rechenweg`, `netzplan`, `code`, `struktogramm`, `gantt`, `diagramm`.

### 0.1 Was der Nutzer bis Februar davon hat (offen gesagt)
Wegen Entscheid 5 geht #ihk erst mit den neuen Typen live (Abschnitt 8). Bis dahin übt der Nutzer die neuen Eingabearten **nur an den
Pool-Fragen, die die Typ-Pakete mitliefern** – je Typ 3 (F8, `tools/batches/neu_<typ>.json`), zusammen etwa 21 Fragen, dazu die Punkteliste an den
Freitext-Fragen, die eine Punkteliste bekommen (angenommen: zunächst die mit Schlüsselbegriffen, Abschnitt 1). Die neun #ihk-Termine nutzen
die neuen Typen erst nach Paket N. Wer früher papiertreu üben will, braucht mehr Pool-Fragen je Typ – das ist Arbeit der Leitung (Pool-Schreiber), kein Paket dieses Plans.

## 1. Gemessene Zwangspunkte
| Befund | Beleg | Folge für den Bau |
|---|---|---|
| `TYP`-Schlüssel in `bewertung.ts` müssen gleich `referenz/logik.js` `L.TYPEN` sein | `kern/bewertung.gleichheit.test.ts:114`, `kern/tabellen/tabellen.gleichheit.test.ts:90`; Kopf `tabellen/fragetypen.ts:3` („wortgleich“ zu logik.js) | Neue Typen **nicht** in `BEWERTER`/`TYP_DATEN`. Eigene Tabelle `kern/tabellen/neutypen.ts` nach dem Muster `tabellen/simtypen.ts` (SIM_ZUSATZ); gelesen wird beides nur über die eine Sicht `typDaten(t)` (2.5) |
| `bewertung.ts` darf keinen neuen Export bekommen, ohne die Exportliste im Test zu ändern | `bewertung.gleichheit.test.ts:87` | Neue Bewerter wohnen in `kern/neutypen/*.ts`, nicht in `bewertung.ts` |
| Pool-Laden verwirft Fragen mit unbekanntem `typ` | `daten/laden.ts:32` (`FRAGETYPEN.some`) | `FRAGETYPEN` (`daten/typen.ts:11`) additiv erweitern, alle sieben Namen in einem Schritt (G0) |
| Simulation filtert ebenso | `kern/simulation.ts:92` | wie oben; Zug in die Simulation zusätzlich über `SIM_ZUSATZ` (`tabellen/simtypen.ts`) |
| Schema und TS-Typ werden erzeugt | `tools/build_schema.js:57` (Typ-Liste), `:109` (`branch(...)`), `:194` → `tools/schema/frage.schema.json`, `daten/frage.generiert.ts`; `check.sh:155` (`build_schema.js --pruefe`) verlangt ein aktuelles Generat | Zweig je Typ in eigener Datei (2.6); erzeugte Dateien erzeugt jedes Paket in seinem Worktree für `tsc`, endgültig nur die Leitung nach dem Zusammenführen |
| Kern-Dateien müssen unter Node laden (relativ, Endung `.ts`) und in `tools/kern.js` stehen | `tools/kern.js` Kopf und Liste `DATEIEN`; E49-Kommentare in `teilpunkte.ts`, `ihkpruefung.ts` | Neue `kern/neutypen/*.ts` relativ importieren und in `DATEIEN` eintragen, sonst sieht `validate_batch.js` sie nicht |
| Freitext-Urteil gibt es doppelt | `fragetypen/register.ts:67` und `kern/verbuchen.ts:313` (`EIGENES_URTEIL`) | G0 legt `BESTAETIGUNG` (nur die sieben neuen Typen) in `kern/typdaten.ts` an; das Register zeigt `EIGENES_URTEIL ∪ BESTAETIGUNG`, `verbuchen.ts` liest sie erst mit G1. Beide `EIGENES_URTEIL` bleiben `freitext`/`erklaeren` (2.7) |
| Selbstbewertung kennt nur 0 / ½ / 1 | `kern/teilpunkte.ts:22` (`SelbstWert`), `simulation.ts:117`, `simablauf.ts:68` | Für Elemente zu grob; Bestätigung trägt einen Anteil 0..1 (Abschnitt 3) |
| Lernstand speichert je Antwort nur `richtig: boolean` | `kern/stand.ts:77`, Prüfung `stand.ts:221`; Statistik `StatEintrag {richtig, gesamt}` (`stand.ts`) | Keine Stand-Migration nötig, keine neue `STAND_VERSION` |
| #ihk wählt die Frage an genau einer Stelle | `kern/ihkpruefung.ts:258` (`ihkKarten`) | `eingabe` statt `frage` dort einsetzen – Datei gehört U1 (Abschnitt 6) |
| #ihk-Schirm nimmt die Eingaben aus dem Register | `schirme/IhkPruefung.tsx:17` (`eingabeFuer`), Selbstbewertung `:22`, `:86`, `:280` | Neue Typen erscheinen dort ohne eigenen Schirm; nur die Bestätigung nach der Abgabe braucht einen Eingriff (U1-Datei) |
| Schnappschuss je Typ braucht eine Pool-Frage dieses Typs | `huelle/schnappschuss.jsdom.test.tsx:83` (`typ-${typ}.txt`) | Je Typ mindestens eine Pool-Frage, bevor der Schnappschuss entsteht (Pool schreibt die Leitung) |
| Qualitäts-Ratsche | `tools/qualitaet_ratsche.json`: `ox_ccn_ueber_15` 0, `ox_ccn_ueber_20` 0, `ox_zeilen_ueber_50` 19, `ox_zeilen_ueber_80` 0; dazu `tools/as_ratsche.py` | Keine Funktion über CCN 15 oder 50 Zeilen, kein neues `as`. Kritisch beim Diagramm-Editor: Tabellen statt `switch`, wie `teilpunkte.ts` (`TEIL`-Map) |
| Mutations-Schwelle | `neu/stryker.config.json:17` `"break": 91` (Ist 91,95 % laut BUILD_LOG 418); `:6` `mutate` = `src/kern/**/*.ts` **ohne** `src/kern/tabellen/**` | Jeder neue Bewerter `kern/neutypen/<typ>.ts` wird mutiert und braucht Tests, die Mutanten töten, sonst fällt der Lauf unter 91. Logik nicht in `kern/tabellen/` legen (dort ungeprüft) |
| Taschenrechner ist Vertrag | `kern/rechner.ts:7-9` (Gleichheit mit alter Fassung); `:87` nur EIN Trenner (`1.800` = 1,8); `:69-73` kennt `×`/`*`, nicht `·`/`x`; `:113` jedes andere Zeichen (z. B. `€`) ist Fehler; `:12` `%` = /100; `:97-105` keine Variablen | Rechenweg (4.3) darf `rechner.ts` nicht ändern; er bereitet den Term in eigener Datei vor und liest den Zeilenwert mit `zahlAusText` (`kern/zahlen.ts:35`: Tausenderpunkt, `€`, „1.019.60“) |
| Netzplan wird schon gerechnet | `kern/generatoren.ts:168` `netzplanBerechne` (setzt `fp` `:202`); `kern/netzplan.ts:4-5` verbietet Nachbauen dort; `fp` „bewusst nicht abgefragt“ `netzplan.ts:35-36` | T4 ruft `netzplanBerechne` auf und **fasst `kern/netzplan.ts` nicht an** |
| Gantt wird schon gerechnet | `kern/generatoren.ts:267` `ganttBerechne`: Start = 1 ohne Vorgänger, sonst max. Ende der Vorgänger + 1; Ende = Start + Dauer − 1 (`:272-281`) | Gantt-Bewerter (4.7) ruft `ganttBerechne` auf; `kern/gantt.ts` (Training) bleibt unberührt |
| Pool heute | `python` über `pool/*.json` (15.12.): 1.522 Einträge, 21 Typen; `freitext` 68 und `erklaeren` 83, alle 151 mit `schluesselbegriffe`; `kalkulation` 23 (Feld `zeilen`), `rechenassistent` 27 (Feld `schritte`); 9 Einträge ohne `typ` (nicht untersucht) | Punkteliste kann aus vorhandenen Schlüsselbegriffen vorbelegt werden; Rechenweg-Umstellung siehe Paket R (Abschnitt 7) |
| `prompts/fragetyp_neu.md` ist veraltet | laut TYPEN_OPTIONEN Abschnitt 2 | Nicht als Rezept nehmen; dieses Dokument Abschnitt 4 ersetzt es |

## 2. Gemeinsame Form aller neuen Typen
### 2.1 Element
Jede neue Frage zerlegt ihre Lösung in **Elemente** mit eindeutiger `id` (innerhalb der Frage) und `punkte` (> 0).
- **Punkteblöcke (Entscheid 16):** Die IHK vergibt Punkte oft je Block (2021HE-1c: je Vorgangskasten 1 bzw. 2 P.; 2025HE-4b: „Primärschlüssel in allen drei Tabellen: 1 Punkt“). Das Vielfache von 0,5 gilt für den **Block**;
  der Bewerter verteilt ihn gleichmäßig auf seine abgefragten Elemente (2 P. auf 6 Felder = je ⅓, 5 von 6 richtig = 1,67 P.). Im Element stehen deshalb auch Bruchteile; gerundet wird erst die Summe.
- **Reservierte Namen:** `punkte` auf Frage-Ebene ist immer eine Zahl (`ihkKarten` überschreibt es mit `t.punkte`, `pruefung.ts:89` liest es als Zahl) – Punkteverteilungen heißen `gewichte`. `loesung` auf Frage-Ebene ist `unknown[][]` (`bewertung.ts:39`) – Objekt-Lösungen heißen `soll`.
- Im Pool sind die Element-`punkte` Gewichte; der Anteil ist min(1, Summe(erreicht) / `maximum(frage)`). `maximum` ist die Summe aller Elemente; bei „nennen Sie n aus m“ (`nennungen` in 4.1, `zeilenFrei` in 4.2) die Summe der **n punktstärksten** – sonst kämen drei richtige von fünf hinterlegten Nennungen nur auf 60 %.
- In der #ihk-Datei gilt zusätzlich: `maximum(eingabe)` = `punkte` des Teils (Toleranz 1e-9), sonst Befund (Prüfregel aus TYPEN_OPTIONEN Abschnitt 7).

### 2.2 Antwort
```json
{ "werte": "…typabhängig…", "bestaetigt": { "e3": true, "e4": false }, "fertig": true }
```
- `werte` ist die eigentliche Eingabe. Der **Vorschlag** wird aus `werte` jedes Mal neu gerechnet und nie gespeichert (eine Regel, keine Kopie).
- Jedes Element ist entweder **sicher** (feste Werte: Zahl, Auswahl, Adresse, Netzplanfeld, Gantt-Feld, SQL-Klausel als Normalform-Treffer,
  Rechenzeile mit auswertbarem Term) oder **unsicher** (Text, Diagramm-Element ohne eindeutige Zuordnung, Rechenzeile mit nicht auswertbarem Term).
- `bestaetigt` enthält nur **unsichere** Elemente: der Lerner übernimmt oder dreht den Vorschlag. Ein unbestätigtes unsicheres Element zählt nicht (F1).
- `fertig` = der Lerner hat die Bestätigung der **unsicheren** Elemente abgeschlossen. Hat die Antwort kein unsicheres Element, braucht sie kein `fertig`: der Kern bucht sofort beim Prüfen (2.7). Keine Eingabe setzt `fertig` selbst.
- Sichere Elemente kann der Lerner nicht umstellen (F3).
- **Leer:** Ein Element ohne Eingabe ist **sicher ✗** (nichts zu bestätigen, keine Punkte für ein leeres Feld). Ist alles leer, meldet die Eingabe `undefined` statt `{ werte: {} }` – `hatGeantwortet` (`fragetypen/vertrag.ts`) hielte sonst jedes Objekt mit Schlüssel für eine Antwort.
- **Fragliche Treffer bestätigt der Lerner (Nutzer-Entscheid 16.12.2026 „Selbst bestätigen“):** ein Diagramm-Name, der nur über einen Tippfehler passt, und im Struktogramm alle Treffer, sobald Blöcke zu viel oder falsch eingeordnet sind, sind unsicher (Vorschlag ✓ mit Grund). `code` hält es ebenso (4.5).
- Bestätigt wird immer ein **Soll-Element**. Lerner-Elemente ohne Zuordnung sind nur Hinweis (kein eigenes Element, keine Punkte); der Lerner dreht dafür das passende offene Soll-Element.

### 2.3 Schnittstelle der neuen Typen (G0; Fund 1 und 4 der zweiten Gegenprüfung)
```ts
// kern/neutypen/vertrag.ts
interface ElementUrteil { id: string; punkte: number; vorschlag: boolean; sicher: boolean; grund?: string }
interface NeuTyp {
  bewerte(frage, werte: unknown): ElementUrteil[];   // wirft nie; leere/kaputte werte = alle Elemente vorschlag false
  pruefe(frage, need): void;                         // Befunde für validateFragen, `need` wie kern/validierung.ts:22
  maximum(frage): number;                            // Nenner, 2.1 (n punktstärkste bei freier Wahl)
  loesung(frage): unknown;                           // werte der Musterantwort: Summe der Vorschläge erreicht maximum
  falsch(frage): unknown;                            // sicher falsche werte: mindestens ein Element vorschlag false
}
// kern/neutypen/vorschlag.ts
anteil(urteile, bestaetigt, maximum): number // 0..1, leere Liste oder maximum 0 → 0; ab 1 − 1e-9 genau 1; sicher → vorschlag, unsicher → bestaetigt[id] === true
brauchtBestaetigung(urteile): boolean         // irgendein Element unsicher
```
- Je Typ **eine** Datei `kern/neutypen/<typ>.ts` mit **einem** Export in Großbuchstaben (`FELDER`, `RECHENWEG`, `NETZPLAN`, `CODE`, `STRUKTOGRAMM`, `GANTT`, `DIAGRAMM`); Helfer bleiben unexportiert oder in einer eigenen Datei des Pakets.
- `kern/neutypen/register.ts` (G0) sammelt sie als `NEUTYP_REGISTER` und trägt `neuUrteile(frage, antwort)`, `neuLoesung(frage)`, `neuGrade(frage, antwort)` (true nur, wenn die Liste nicht leer ist und die Vorschläge `maximum` erreichen – für Musterantwort-Proben, **nicht** zum Buchen).
- **Kein Importzyklus:** `freitext.ts:21` importiert `bewertung.ts`, und `import/no-cycle` ist `error` (`neu/.oxlintrc.json:36`). Deshalb importiert **`bewertung.ts` nie** das Register; `grade()` bleibt für neue Typen `null` und `bewertung.ts` bekommt keinen Rückfall.
  Erlaubte Leser des Registers: `validierung.ts`, `antwortform.ts`, `teilpunkte.ts`, `verbuchen.ts`/`kartenablauf.ts`, `fragetypen/*`, `tools/*`.
- `tools/kern.js` lädt `typdaten.ts` und `neutypen/register.ts` in `L` und setzt die Bewerter aus `neutypen/alle.ts` per `setzeNeutypen` (Startpaket B, 16.12.2026: in der App kommen sie mit dem Pool): `:23` wirft bei doppelten Exportnamen, so können sich zwei Pakete nicht in die Quere kommen.
- G0 legt für die sechs übrigen Typen Kern-Stubs (`bewerte` = `[]`, `pruefe` meldet „Typ noch nicht gebaut“), Komponenten-Stubs (Hinweiszeile; `Rechenweg.tsx`, `NetzplanEingabe.tsx`, `Code.tsx`, `Struktogramm.tsx`, `GanttEingabe.tsx`, `Diagramm.tsx`), Stichproben-Stubs (`testhilfe/neutypen/<typ>.stichprobe.ts`, nicht unter `kern/` – dort mutiert Stryker sie) und Schema-Stubs an, dazu `kern/neutypen/punkteliste.ts` mit fertigem `pruefePunkteliste`.
- `teilPunkte` liest `anteil` **vor** der 0,99-Kappung (`teilpunkte.ts:64-66`): `gradeSim` ist für neue Typen nie wahr, sonst käme eine voll bestätigte Antwort nur auf 0,99 und `pruefung.ts` zählte sie nicht als richtig (Schreiber G2).

### 2.4 Oberfläche
Ein gemeinsamer Baustein `fragetypen/Bestaetigung.tsx` (G0): Liste der Elemente mit Vorschlag (✓/✗), Grund, Häkchen für unsichere Elemente,
Knopf „Vorschläge übernehmen“, Summe „x von y Punkten“. Jeder neue Typ zeigt ihn nach dem Prüfen bzw. nach der Abgabe unter seiner Eingabe.
Tastatur und Weg ohne Ziehen sind Pflicht (WCAG 2.1.1, 2.5.7; TYPEN_OPTIONEN Abschnitt 4). Wo Tab einrückt (Code, 4.5), gibt es einen Ausweg
aus dem Feld per Tastatur (WCAG 2.1.2: Esc, danach führt Tab weiter; Hinweis am Feld).

### 2.5 Eine Sicht auf alte und neue Typen (G0)
Die getrennte Tabelle ist nötig (logik.js eingefroren; `bewertung.gleichheit.test.ts:3/:31`, Abschnitt 1). Damit nicht an jeder Lesestelle ein eigener
Rückfall „erst `TYP`, dann `neutypen`“ entsteht, legt G0 **eine** Sicht an: `kern/typdaten.ts` mit `ALLE_TYPEN` (alte Schlüssel aus `TYP_DATEN` +
die sieben neuen) und `typDaten(t)` (liefert den Eintrag aus `TYP_DATEN` oder `NEUTYPEN`, sonst `undefined`). Die Datei liegt bewusst **nicht** in
`kern/tabellen/`, weil Stryker diesen Ordner auslässt (`stryker.config.json:6`). `typdaten.ts` enthält nur Daten (`sek`, `punkte`, Namen, `BESTAETIGUNG`), keine Bewerter. Lesestellen, die G0 auf `ALLE_TYPEN`/`typDaten`
bzw. das Register umstellt (`grade` und `istAutomatischBewertbar` bleiben unverändert, 2.3):
Typ-Zulassung `validierung.ts:38`, Musterantwort `antwortform.ts:140`, Stichprobe `fragetypen/eingabe.stichprobe.ts`, Treiber `testhilfe/eingabe.treiber.ts:178/:290`,
`tools/validate_batch.js` (`korrektAntwort`/`selfGrade` über `L.neuLoesung`/`L.neuGrade`), Punkte und Zeit `pruefung.ts` `metaFuer` (G0) und `verbuchen.ts:49` `typpunkte` (G1) – beide lesen heute `TYP_META` und gäben jedem neuen Typ die Vorgabe; ebenso `tools/wissenspunkte_pruefen.py:25`.
`tools/katalog/abdeckung.py` hat keine Typliste; unbekannte Felder zählen dort als Substanz (`:105-113`). G0 nimmt `typ` und `art` in `NEBENTEXT_FELDER` auf und trennt falsche `optionen` in `felder.zeilen` ab, sonst gälten sie als geprüfter Stoff.
Startwerte `typdaten.ts` (angenommen, `sek`/`punkte`): `felder` 180/3, `rechenweg` 240/3, `netzplan` 480/3, `code` 240/3, `struktogramm` 420/3, `gantt` 300/3, `diagramm` 480/3 (`sek`: gut 1 min je IHK-Punkt; `punkte`: Skala 1–3 der alten Typen, siehe Abschnitt 14 Nr. 3); `simAuto` bleibt aus, bis F4 greift.

### 2.6 Schema in Teilen (G0, ersetzt 10.3)
`tools/build_schema.js` lädt je neuem Typ `tools/schema/neutypen/<typ>.js`. Jede Datei exportiert eine Funktion `(helfer) => Zweig` mit `helfer = { S, strArr, intRange, bool, branch, req, schluesselSchema }`; Rekursion (Struktogramm: `solange` in `wenn`) geht über `definitions`, die eine Typ-Datei zusätzlich liefern darf und G0 in `base` einhängt (`build_schema.js` hat heute weder `definitions` noch `$ref`; `schema.deckung.test.ts:26` ändert `$id`, die Verweise deshalb relativ `#/definitions/…`); ein `require` von `build_schema.js` aus der Typ-Datei würde den Bau starten. **G0 schreibt das Schema von `felder` vollständig** (alle `art`, `zeilenFrei`; Bewerter und Eingabe in G0 nur `text`, `zahl`, `auswahl` mit festen Zeilen, `pruefe` meldet den Rest bis T2 als „noch nicht gebaut“) und für die übrigen sechs
eine Stub-Datei mit dem Pflichtgerüst; **jedes Typ-Paket schreibt nur seine eigene Datei** und erzeugt Schema und `frage.generiert.ts` in seinem Worktree,
damit `tsc` und `check.sh:155` dort grün sind. Die Leitung erzeugt beides nach dem Zusammenführen neu (Konflikt in den erzeugten Dateien = neu erzeugen, nicht von Hand lösen).
Das Punkteliste-Feld (4.1) schreibt G0, damit T1 ab Stufe 1 parallel laufen kann (U6-Prüfung Änderung 3).
Verlust gegenüber 10.3: keiner auf Papier – es ändert sich nur, wann ein Zweig entsteht; der Preis ist ein Neuerzeugen je Zusammenführung durch die Leitung.

### 2.7 Wann gebucht wird (Fund 3, 6, 7; Schreiber G1)
| Fall | Buchung |
|---|---|
| neuer Typ, geprüft, `!brauchtBestaetigung(urteile)` | sofort beim Prüfen, `korrekt = anteil === 1`, `keinFehlerDeck = !korrekt && anteil ≥ ½` (G1: bei 100 % muss `false` stehen, sonst unterdrückt `verbuche` die Nachprüfung) |
| neuer Typ, geprüft, unsichere Elemente | `null`, bis `fertig`; dann wie oben |
| neuer Typ, aufgegeben | sofort falsch und Fehler-Deck (F9). Die Karte reicht `aufgegeben` an die Eingabe weiter; `Bestaetigung.tsx` zeigt dann nur Ergebnis und Lösung, keine Häkchen – sonst sähe der Lerner „6 von 6“, obwohl falsch gebucht ist |
| `freitext`/`erklaeren`, mit oder ohne Punkteliste | unverändert über `selbst` (`verbuchen.ts:332-336`, `Simulation.tsx:548`); Aufgeben bleibt `null` (`urteil.test.ts` „Aufgeben nimmt dem Menschen das Urteil NICHT ab“), F9 gilt hier **nicht** |

Die Entscheidung fällt im Kern, nicht in den sieben Komponenten: die Karte besitzt den Prüfen-Knopf (`Karteikarte.tsx:184`), die Eingabe erfährt nur `gesperrt`, und das ist auch nach „Aufgeben“ wahr (`kartenablauf.ts:53-54`).
**Punkteliste (T1):** beim Abschluss der Bestätigung setzt `Freitext.tsx` zusätzlich `selbst` aus dem Anteil: 1 → `true`, ≥ ½ → `null`, sonst `false`. Damit bucht das **Üben** ohne weiteren Eingriff. Die **Simulation** nicht: `AuswertungsEingabe` (`Simulation.tsx:543-549`) reicht nach der Abgabe nur `selbst` weiter, Häkchen sprängen zurück (seit G2 behoben: `mitBestaetigt` speichert `bestaetigt`/`fertig`). Üben und Simulation rechnen mit demselben `PUNKTELISTE`-Bewerter; bei „nennen Sie n“ zählt je ausgefüllter Nennung höchstens ein bestätigter Kernpunkt, die punktstärksten zuerst (`hoechstens`). Pool-Fragen mit `punkteliste` und mit neuen Typen kommen deshalb erst nach G1 **und** G2 in den Pool.
**Verlauf:** eine Karte aus dem Verlauf ist reine Anzeige (Nutzer-Entscheid 16.12.2026 „Ja, nur Anzeige“: `nurAnzeige` im Eingabe-Vertrag – keine aktiven Häkchen, kein Knopf „Bewertung abschließen“; unfertig steht dort „Die Bewertung wurde nicht abgeschlossen“). Die Simulation setzt `nurAnzeige`, sobald nichts mehr offen ist; G1 speichert `aufgegeben` neben der Antwort (`kartenStart` kennt heute nur die Antwort), sonst erschienen dort wieder Häkchen. `Karteikarte.tsx:115` (`aufklappen`) verlangt heute `automatisch` – G1 klappt auch bei falsch gebuchten neuen Typen auf.

## 3. Bestätigung in den Pool-Abläufen
| Ablauf | Heute (gemessen) | Neu |
|---|---|---|
| **Üben / Wiederholung** (Karte) | `urteilAus` (`verbuchen.ts:326`): bei `freitext`/`erklaeren` Buchung erst mit `selbst`; „halb“ = nicht richtig, aber kein Fehler-Deck. `zuBuchen` (`kartenablauf.ts:86`) bucht nach dem Prüfen mit der nächsten Antwort nach; `beurteilerFuer` (`:71-75`) bucht `grade() === null` beim Prüfen sofort als falsch | Alle sieben neuen Typen stehen in `BESTAETIGUNG` (10.4); mit unsicheren Elementen gibt `urteilAus` `null`, bis `fertig`, sonst bucht es sofort (2.7). Dann `korrekt = anteil === 1`, `keinFehlerDeck = anteil ≥ ½` (F2). G1 reicht die Frage bzw. den Anteil durch `beurteilerFuer` durch (10.5). Aufgeben = falsch und Fehler-Deck (F9) |
| **Fehler-Deck** | liest nur `korrekt`/`keinFehlerDeck` (keine Typ-Sonderfälle in `fehlerdeck.ts`, Grep auf `freitext` ohne Treffer) | keine Änderung; eine wiederkehrende Karte wird neu bestätigt |
| **Simulation** | offene Aufgaben zählen 0 bis zur Selbstbewertung (`simulation.ts:117`); `offeneFragen` `:121`; Fehler-Deck aus der Simulation erst unter ½ (Kopf `teilpunkte.ts`, F10); Nachbuchen `verbucheSelbstbewertung` `:200`; Schirm `Simulation.tsx:102/415/544` | `Selbst`/`SelbstWert` bleiben unverändert (10.6). Neue Aktion `bestaetigt` schreibt in `fertig.antworten[i]`, der Anteil kommt nur aus der Antwort; `offenNeu(frage, antwort)` neben `istOffen` (ruft `brauchtBestaetigung(urteile)` und prüft `fertig`). `verbucheSimulation` (`:181-185`) überspringt auch unfertige neue Typen, sonst lägen sie mit Anteil 0 sofort im Fehler-Deck; gebucht wird einmal bei `fertig`; Schirm zeigt nach der Abgabe den Baustein aus 2.4 statt der drei Knöpfe |
| **Statistik** | `StatEintrag {richtig, gesamt}` je Modul; Antwortliste nur `richtig` (`stand.ts:77`) | unverändert; gezählt wird erst nach der Bestätigung, wie heute bei `freitext` |
| **Tagesserie / Üben-Zug** | `tagesserie.ts:62` (`serienTauglich`) und `auswahl.ts:163` filtern keinen Typ | neue Pool-Fragen erscheinen dort sofort (Entscheid 4); SQL/Struktogramm bleiben in der Tagesserie (F6 betrifft nur die Simulation) |
| **#ihk** | `IhkPruefung.tsx:86` markiert das Ergebnis „vorläufig“, solange offene Aufgaben unbewertet sind | gleiche Regel für unbestätigte Elemente; Umsetzung erst nach U1 (Abschnitt 6) |

### Entschiedene Fragen (Nutzer 15.12.2026, Entscheid 9: alle wie empfohlen)
- **F1 – Zählt ein unbestätigter Vorschlag in Note und Punkten?** **Entschieden: nein, 0 und „vorläufig“**, Vorschlag sichtbar, ein Knopf übernimmt alle.
  Beleg: so rechnen heute Simulation (`simulation.ts:117`) und #ihk (`IhkPruefung.tsx:86`); sonst würde eine nie geprüfte Antwort Punkte bringen.
- **F2 – Wann gilt eine bestätigte Antwort in Wiederholung und Fehler-Deck als „richtig“?** **Entschieden: richtig nur bei 100 %; ab ½ kein Fehler-Deck.**
  Beleg: „Mitte zählt als nicht richtig, kommt aber nicht ins Fehler-Deck“ (`verbuchen.ts:316`) und „aus der Simulation erst unter ½ ins Deck“ (F10, Kopf `teilpunkte.ts`).
- **F3 – Darf der Lerner sichere Elemente (Zahl, Auswahl, Adresse, Netzplanfeld) umstellen?** **Entschieden: nein.** Beleg: diese Werte prüft die App heute schon ohne Lerner-Urteil (`gradeKalkulation`, `kern/netzplan.ts` `istRichtig`).
- **F4 – Kommen die neuen Typen in die AP1-Simulation?** **Entschieden: ja, je Typ sobald er im Pool ≥ 3 Fragen hat** (Schwelle bleibt angenommen), über `SIM_ZUSATZ`.
  Beleg: so kamen `rechenassistent`, `kalkulation`, `konsole`, `freitext`, `erklaeren` hinein (`tabellen/simtypen.ts`, A130). Üben und Tagesserie ziehen ohnehin sofort (10.8).
- **F5 – Rechenweg: darf der Lerner einen nicht erkannten, in sich richtigen Rechenschritt als Zwischenpunkt bestätigen?** **Entschieden: ja, als unsicheres Element**, aber nur wenn die Zeile in sich stimmt
  (Term nach Vorbereitung 4.3 mit `rechne` `kern/rechner.ts:234` ausgewertet = Zeilenwert). Sonst wäre ein ungewöhnlicher richtiger Weg schlechter gestellt als auf Papier (Entscheid 3).
- **F6 – SQL und Struktogramm im Pool:** laut `00_Themenuebersicht.md:6` seit 2025 nicht mehr AP1 (Befund 4 in `UEBERGABE_L58.md`; 39 von 900 P.). **Entschieden: Pool-Fragen dieser Typen nicht in die AP1-Simulation** (`SIM_ZUSATZ`), im Üben mit Hinweis „ältere Prüfungen“. Entscheid 1 (bauen) bleibt.
- **F7 – Ersetzt die Punkteliste die Selbstbewertung 0/½/1 bei `freitext`/`erklaeren` mit Punkteliste?** **Entschieden: ja, dort wo `punkteliste` gefüllt ist; sonst bleibt 0/½/1.** Beleg: alle 151 Pool-Fragen haben `schluesselbegriffe` (Messung Abschnitt 1); ob der Vorschlag gut trifft, ist nicht gemessen.
- **F8 – Wer schreibt die Pool-Fragen der neuen Typen?** `pool/*.json` schreibt nur die Leitung (Brief L59). **Entschieden:** jedes Typ-Paket liefert 3 Fragen als `tools/batches/neu_<typ>.json`, die Leitung übernimmt sie mit `validate_batch.js`.
- **F9 – Aufgeben bei Typen in `BESTAETIGUNG`:** **Entschieden: Aufgeben = falsch und ins Fehler-Deck**, wie bei automatischen Typen (`verbuchen.ts:338`), weil es keine Antwort zum Bestätigen gibt (10.9).

## 4. Datenform und Bewertung je Eingabeart
Alle Beispiele sind Pool-Fragen (Pflichtfelder des Pools wie heute: `id`, `modul`, `gebiet`, `frage`, `erklaerung` …, hier weggelassen).
In der #ihk-Datei steht dieselbe Frage unter `teil.eingabe` (`eingabe.id` = Teil-`id`).

### 4.1 Punkteliste (Zusatz zu `freitext`/`erklaeren`) – T 132 Teile/380 P.
```json
{ "typ": "freitext", "musterloesung": "…",
  "punkteliste": { "nennungen": 3, "punkte": [
    { "id": "p1", "text": "Daten bleiben bei Plattenausfall erhalten", "punkte": 2, "begriffe": [["Ausfall", "ausfällt"], "Redundanz"] } ] } }
```
- Antwort: `werte` = Liste der Nennungen (je Nennung ein Feld), wenn `nennungen` gesetzt; sonst ein Text wie heute.
  Die Freitext-Antwort wird nur **additiv** erweitert (`{ text, selbst?, nennungen?, bestaetigt?, fertig? }`, `text` bleibt Pflicht = Nennungen mit Zeilenumbruch, 10.7).
- Bewertung: je Nennung höchstens ein Kernpunkt, je Kernpunkt höchstens eine Nennung; nur die ersten `nennungen` zählen (IHK „nur die ersten n“).
  Treffer über dieselbe Begriffsregel wie `gradeTeilpunkte` (`kern/freitext.ts:270`, Synonyme, Tippfehler, Verneinung). Alle Elemente unsicher.
- `begriffe`: **alle** Einträge müssen treffen, eine innere Liste ist eine Liste gleichwertiger Alternativen (eine genügt) – dieselbe Lesart wie `schluesselbegriffe.pflicht` (Regel FB-R2a, `freitext.ts` `gradeTeilpunkte`). Der Vorschlag ist ohnehin unsicher, der Lerner kann ihn drehen.
- Prüfer: `pruefePunkteliste` (G0, `kern/neutypen/punkteliste.ts`), aufgerufen aus `pruefeFreitext` (`validierung.ts:75-82`) nur, wenn `punkteliste` da ist: `id` eindeutig, `punkte` > 0 und Vielfaches von 0,5, `begriffe` nicht leer, `nennungen` ganzzahlig ≥ 1.
- Hat der Lerner etwas Richtiges genannt, das auf der Liste fehlt, dreht er einen noch offenen Kernpunkt auf ✓ (2.2). Nenner: 2.1. Beim Vergleich `pflichtTreffer === pflichtGesamt` nehmen, nicht `stufe` – die ist schon ab einer Schwelle „richtig“ (`freitext.ts:303-306`).
- Daten: die `punkteliste` der Pool-Fragen schreibt die Leitung als eigenen Batch (Auswahl aus den 151 mit `schluesselbegriffe`), nach G1 und G2.
- Rückfall: ohne `punkteliste` bleibt `freitext` wie heute.

### 4.2 Feldertabelle `felder` – TB 28/125, AB 2/9, IP 8/29
```json
{ "typ": "felder", "spalten": ["Verfahren", "Vorteil"], "zeilenFrei": false,
  "zeilen": [[ { "fest": "RAID 1" },
               { "id": "a1", "art": "text", "punkte": 2, "begriffe": ["Spiegelung"], "muster": "…" } ],
             [ { "id": "a2", "art": "auswahl", "punkte": 1, "optionen": ["ja", "nein"], "loesungIndex": 0 },
               { "id": "a3", "art": "zahl", "punkte": 1, "loesung": [1500], "toleranz": 0.01, "einheit": "€" },
               { "id": "a4", "art": "adresse", "punkte": 1, "format": "ipv4", "loesung": ["192.168.10.1"] } ]] }
```
- Antwort: `werte = { [elementId]: string | number | number[] }`; bei `zeilenFrei` ist `werte = { zeilen: Array<{ [Spaltenindex]: … }> }` (T2: Index statt Name, Spaltennamen müssen nicht eindeutig sein) in Eingabe-Reihenfolge, die Soll-`id`s ergeben sich aus der Zuordnung. `fest`-Zellen haben keine `id`.
- `art`: `text` (unsicher, Begriffsregel wie 4.1), `zahl` (sicher, Regel unten), `auswahl` (sicher), `mehrfach` (sicher; mehrere Optionen, `loesungIndizes`, für Gantt „Vorgänger von X“, Schreiber T2), `adresse` (sicher; `ipv4`, `ipv6`, `cidr`, `mac`, `port`, normalisiert).
- **`zahl` (Fund 5):** `zahlAusText` allein genügt nicht („10.0.0.0“ → 10000, „1500 falsch“ → 1500, gemessen 16.12.), und `gradeKalkulation` liest die Lösung `1.125` als Text und damit als 1125 und kennt keine `toleranz`.
  G0 zieht deshalb nur `istAdressform` und `istIp` (`bewertung.ts:160`, `:173`, beide nicht exportiert) nach `kern/zahlform.ts`; `bewertung.ts` importiert sie von dort, seine Exportliste bleibt gleich (`bewertung.gleichheit.test.ts:87`).
  Die Formprüfung `saubereZahl(eingabe, einheit): number | null` liegt in `kern/neutypen/zahlfeld.ts` (Muster `zahlZelleTrifft`, `bewertung.ts:473`) und nutzt `normVorzeichen` und `zahlMitEinheit` (KiB/MiB/GB, Entscheid 10) aus `bewertung.ts`.
  **Einheit:** die Soll-Einheit des Feldes darf dastehen oder fehlen und wird zuerst abgestreift (auch wenn `EINHEITEN` sie nicht kennt, z. B. „12 Std.“ – `zahlMitEinheit` gibt dort `null`); eine **andere** Einheit ist falsch („1500 GB“ im €-Feld, „45 KB“ im KiB-Feld).
  Sie darf nicht in `zahlform.ts` stehen: dann importierten sich `bewertung.ts` und `zahlform.ts` gegenseitig.
  Verglichen wird dann Zahl gegen Zahl mit `toleranz` (Vorgabe `toleranzFuer()`). Pflicht-Tests: „12 Std.“ im Std.-Feld, fremde Einheit, Adresse, „Zahl + Wort“, KiB, drei Dezimalen („1,125“ richtig, „1125“ falsch), Tausenderpunkt, Minuszeichen.
- `zeilenFrei: true`: freie Wahl der Zeile („nennen Sie zwei …“) – Zuordnung Lerner-Zeile → Soll-Zeile mit höchster Trefferzahl, jede Soll-Zeile einmal.
- Deckt auch „Ankreuzen plus Begründung“ (Auswahl + Text in einer Zeile), Eingabemasken (Adressfelder) und Code-Aufgaben mit **nummerierten Lücken auf dem Papier** (Entscheid 14).
- Die Zeilen-/Feld-Eingabe ist zugleich die Eingabe von `gantt` (4.7); sie liegt deshalb als eigene Komponente `fragetypen/Feldzeilen.tsx`, die `Felder.tsx` und `Gantt.tsx` nutzen (Schreiber T2; T7 nach T2).

### 4.3 Rechenweg `rechenweg` – RW 29/101 (Entscheid 3, Prüfung Änderung 1, Entscheid 12)
```json
{ "typ": "rechenweg", "einheit": "€",
  "zwischen": [ { "id": "z1", "name": "Schulung", "wert": 1800, "punkte": 1, "toleranz": 0.01 },
                { "id": "z2", "wert": 5400, "punkte": 1, "toleranz": 0.01, "folge": "z1*3" } ],
  "ergebnis": { "id": "e", "wert": 10800, "punkte": 2, "toleranz": 0.01, "folge": "3600+z2+1800" },
  "wege": [ { "z2": 1800, "e": 7200 } ],
  "musterweg": ["1.800 € · 3 = 5.400 €", "…"] }
```
- Antwort: `werte = { zeilen: string[], ergebnis: string }`. Es gibt **keine vorgegebenen Teilschritte** (TYPEN_OPTIONEN Abschnitt 2).
- **Zeilenwert:** aus dem Text rechts vom **letzten** „=“ wird zuerst die erste Zahl (Ziffern, Punkte, Komma, Vorzeichen) per Muster herausgeschnitten und erst diese mit `zahlAusText` (`kern/zahlen.ts:35`) gelesen (Tausenderpunkt, „1.019.60“).
  Grund: `zahlAusText` entfernt nur Leerraum und `€` (`zahlen.ts:37-39`); bei „9.000 € Schulung“ greift die Tausenderregel nicht und `parseFloat` liefert 9 (gemessen: `node -e "parseFloat('9.000Schulung')"` = 9). Eine Zeile ohne „=“ ist nur ein Wert und zählt bei Treffer sicher. Das Feld `ergebnis` liest `saubereZahl` mit der Einheit der Frage (4.2), sonst gälte „10800 falsch“.
  Über den Zeilenwert wird zugeordnet. Grund: `rechne` liest „1.800“ als 1,8 (`rechner.ts:87`) und kennt kein `€` (`:113`) – der U6-Weg „Term auswerten“ scheitert schon am eigenen Musterweg „1.800 € · 3 = 5.400 €“.
- **Term als Begründung:** der Text links vom ersten „=“ wird in `kern/neutypen/rechenweg.ts` vorbereitet und dann mit `rechne` (`rechner.ts:234`, unverändert) ausgewertet.
  Vorbereitung: Tausenderpunkte und `€`/Einheiten entfernen (Regel von `zahlAusText` je Zahl), `·` und `x` zwischen Zahlen → `*` (`rechner.ts:69-73` kennt nur `×`/`*`),
  „a + 19 %“/„a − 3 %“ → `a*1,19`/`a*0,97` (Aufschlag; `rechner.ts:12` liest `%` sonst als /100), Ketten `a = b = c` (jede Gleichung einzeln, Zeilenwert = letzter Teil),
  benannte Größen (`Schulung`, `z1`) → Zeilenwert der Zeile, die sie benennt (`rechner.ts:97-105` kennt keine Variablen).
- **Urteil je Zeile (Entscheid 12):** Term auswertbar und = Zeilenwert (Toleranz des Soll-Werts) → Zeilenwert zählt, sicher.
  Term auswertbar und **weicht ab** → Vorschlag **✗ mit Grund** („3 · 1.800 ergibt 5.400, nicht 9.000“), sicher. Nur ein **nicht auswertbarer** Term → unsicher, der Lerner bestätigt.
- **Reihenfolge-unabhängig:** die Menge der Zeilenwerte wird gegen `zwischen` gelegt; jeder Soll-Wert höchstens einmal, jede Zeile höchstens einmal (gleiche Werte als Mehrfachmenge).
- **Folgefehler:** `folge` ist ein Ausdruck über andere `id`s. Liegt kein Zeilenwert auf `z1`, wird **jeder** Zeilenwert des Lerners als Kandidat für `z1` probiert und `z2` mit diesem nachgerechnet;
  die Wahl mit den meisten Treffern gilt (jede Zeile höchstens einmal). Treffer dann sicher, Grund „Folgefehler aus Zeile n“.
  **Auch eine ✗-Zeile (Term weicht ab) ist Kandidat:** wie auf Papier kostet ein Rechenfehler nur den eigenen Schritt, die folgenden Schritte mit dem falschen Wert punkten.
- `wege`: weitere voll richtige **Lösungswege** als Abweichungen je `id` (Entscheid 6: 2025_fj 4c, 10.800 € Haupt, 7.200 € voll). Jeder Weg wird ganz gerechnet, der beste zählt; ein Alternativwert nur am Ergebnis reicht nicht, weil der Lesart 7.200 € sonst der Zwischenpunkt 5.400 fehlte.
- **Form von `wege` (T3):** je `id` eine Zahl (neuer Soll ohne `folge`), `{ wert, folge? }` oder ein Text = die `id`, mit der der Schritt zusammenfällt (`{ "z2": "z1", "e": 7200 }`). Ein Nebenweg zählt nur, wenn einer seiner geänderten Schritte getroffen ist.
- **Festlegungen aus T3:** `folge` nennt nur frühere Schritte (`pruefe` meldet es). Das Ergebnis-Element liest nur das Feld `ergebnis`, nicht die Zeilen. Einheitenwörter (Std., Euro …) sind keine Namen. Beim Wegvergleich zählen unsichere Vorschläge voll.
- `folge` gibt es **auch am `ergebnis`**: wer mit einem falschen Zwischenwert richtig weiterrechnet, bekommt die Ergebnispunkte. Ausgewertet wird mit `evalFormel` (`rechenaufgabe.ts:31`, kennt Bezeichner, wirft bei Fehlern); `pruefe` probiert jede `folge` mit den Soll-Werten.
- Nicht zugeordnete, in sich richtige Zeilen: „weiterer Rechenschritt“ (F5): er macht höchstens **einen** nicht getroffenen Soll-Schritt zum unsicheren Element, den der Lerner bestätigen kann. Sind alle getroffen, entfällt er (keine Bestätigung, keine Extrapunkte). Ohne Soll-Wert gilt dort die Toleranz `toleranzFuer()` (`kern/zahlen.ts:27`, 1 Cent).
- Papiertreue gegenüber U6: unverändert lösbar ist jeder Weg, der auf Papier Punkte bringt; neu erkannt werden Zeilen mit Tausenderpunkt, `€`, `·`, Prozentaufschlag und Namen.

### 4.4 Netzplan `netzplan` – NP 4/25
```json
{ "typ": "netzplan",
  "vorgaenge": [ { "id": "A", "name": "Analyse", "dauer": 3, "vorgaenger": [] } ],
  "gegeben": { "A": { "faz": 0 } },
  "abfrage": { "felder": ["faz", "fez", "saz", "sez", "gp", "fp"], "kritischerPfad": true, "projektdauer": true },
  "gewichte": { "vorgang": { "A": 1 }, "vorgangSonst": 2, "kritischerPfad": 2, "projektdauer": 1 } }
```
- Lösung wird aus `vorgaenge` mit `netzplanBerechne` (`kern/generatoren.ts:168`) gerechnet; `fp` setzt die Funktion schon (`:202`). Nicht in der Datei gespeichert → keine Abweichung zwischen Daten und Lösung möglich.
  `kern/netzplan.ts` bleibt unberührt (Kopf `:4-5` verbietet dort Nachbauen; `fp` dort nur „nicht abgefragt“ `:35-36`, Prüfung Änderung 7).
- **Nur auf einer tiefen Kopie aufrufen:** `netzplanBerechne` schreibt `faz`…`fp` und `nachfolger` in die übergebenen Objekte (`:173`, `:180-203`), also in die Pool-Frage; unbekannte Vorgänger werfen, ein Zyklus gibt NaN, eine leere Liste −Infinity.
  `pruefe` meldet alle drei Fälle, `bewerte` fängt Würfe ab. `anordnung`/`kanten` verlangen `name: string` – ohne Namen die `id` nehmen. Dasselbe gilt für `ganttBerechne` (kopiert selbst, wirft aber ebenso).
- `gewichte`: Punkte je Vorgangskasten, anteilig auf die abgefragten, nicht gegebenen Felder verteilt (Entscheid 16). Ist die Aufteilung nicht gedruckt (2025FJ-3aa, 9 P.), steht `"gesamt": 9` statt der Kästen und verteilt sich auf alle Felder.
- Elemente: je Vorgang × Feld, kritischer Pfad als Menge, Projektdauer. Alle sicher. Folgefehler: jedes Feld gegen die Vorwerte **des Lerners** nachrechnen.
  Bezug für das Projektende ist nur das größte eigene FEZ; die eingetragene Projektdauer zählt nicht als Bezug (T4). GP gilt auch über SEZ − FEZ.
- Zählung ab 0 (FAZ des ersten Vorgangs, `netzplan.ts:14`), anders als Gantt (ab Tag 1) – nicht angleichen.
- Wiederverwendung: `anordnung`, `kanten` (`kern/netzplan.ts:130/162`) für die Zeichnung (nur lesen); der heutige Netzplan-Schirm bleibt als Übungsbereich.

### 4.5 Code und SQL `code` – SQ 7/23, CO 2/10 (Entscheid 14: Typ bleibt)
```json
{ "typ": "code", "sprache": "sql", "vorgabe": "-- Tabellen: Kunde(KdNr, Name, Ort) …",
  "sql": { "elemente": [
    { "id": "s1", "klausel": "select", "soll": [["name"], ["k.name"]], "punkte": 1 },
    { "id": "s2", "klausel": "where",  "soll": [["ort = 'köln'"]], "punkte": 1 },
    { "id": "s3", "klausel": "orderBy", "soll": [["name asc"], ["name"]], "punkte": 1 } ] },
  "musterloesung": "SELECT Name FROM Kunde WHERE Ort = 'Köln' ORDER BY Name;" }
```
```json
{ "typ": "code", "sprache": "pseudocode", "vorgabe": "…Code mit Fehlern…",
  "zeilen": [ { "id": "c1", "soll": ["while i < n"], "punkte": 2 } ], "musterloesung": "…" }
```
- SQL: eigene Klauselzerlegung (kein Paket, kein WebAssembly – `v2/_headers:8` erlaubt nur `script-src 'self'`, TYPEN_OPTIONEN Abschnitt 4).
  Je Klausel Liste der Teile, Groß/Klein und Leerraum egal; die Reihenfolge zählt bei `ORDER BY`, `VALUES`, `INSERT` und Joins, sonst nicht. Text in Anführungszeichen zählt mit Groß/Klein (`'r12'` ist nicht sicher `'R12'`).
  Ein Treffer ist nur sicher, wenn die Abfrage sonst passt (keine Klausel zu viel); alles andere ist unsicher mit Grund. Jede Klausel der Musterlösung braucht deshalb ein eigenes Element (`pruefe`).
- Code korrigieren/ergänzen: die `vorgabe` steht **vorbelegt und änderbar** im Feld; zeilenweise normalisiert (Leerraum, Groß/Klein bei Schlüsselwörtern), je Soll-Zeile ein Element;
  gezählt werden nur Zeilen über die Vorgabe hinaus, ihre Stelle ist egal. Treffer sicher, solange die richtigen Zeilen der Vorgabe noch da sind und nichts Fremdes dazukam; sonst unsicher. Wo das Papier **nummerierte Lücken** vorgibt, nimmt die Aufgabe `felder` (4.2), nicht `code`.
- Eingabe: Festbreite, mehrzeilig, Tab rückt ein; Esc verlässt das Feld (2.4, WCAG 2.1.2). Wiederverwendung: Normalisierung aus `normBefehl` (`bewertung.ts:344`) nur als Muster, nicht als Import (Gleichheitstest).

### 4.6 Struktogramm `struktogramm` – ST 2/16
```json
{ "typ": "struktogramm", "bausteine": ["Eingabe n", "summe := summe + i", "i := i + 1"],
  "vorgabe": { "art": "folge", "kinder": [ { "art": "anweisung", "text": "summe := 0" } ] },
  "soll": { "art": "folge", "kinder": [
    { "art": "anweisung", "text": "summe := 0", "id": "b1", "punkte": 1 },
    { "art": "solange", "bed": "i <= n", "id": "b2", "punkte": 2,
      "rumpf": [ { "art": "anweisung", "text": "summe := summe + i", "id": "b3", "punkte": 1 } ] },
    { "art": "wenn", "bed": "summe > 100", "id": "b4", "punkte": 2, "ja": [], "nein": [] } ] },
  "alternativ": [] }
```
- Blockarten: `anweisung`, `wenn` (ja/nein), `solange`, `wiederhole` (fußgesteuert), `zaehle`, `auswahl` (Fälle).
- Bewertung: Baumvergleich je Soll-Block: richtige Art + richtiger Platz (Elternblock und Reihenfolge unter Geschwistern) + Text.
  Text aus `bausteine` gewählt → sicher; frei getippt → unsicher. Bleiben Blöcke des Lerners ohne Platz, werden alle Treffer unsicher (2.2; sonst brächte „alle Bausteine einsetzen“ volle Punkte, gemessen an drei Beispielfragen).
  Vorgegebene Blöcke tragen weder `id` noch `punkte` (`pruefe` lehnt ab; `b1` im Beispiel oben ist überholt). `alternativ`: weitere gültige Bäume (unabhängige Anweisungen vertauscht).
- Bedienung: Elementliste mit „einfügen in / verschieben / einrücken“ per Tastatur; die Grafik ist Anzeige. Ziehen nur zusätzlich (`Reihenfolge.tsx:121` als Muster).
- Ein Baum, kein Graph: das Struktogramm kommt **nicht** in den Diagramm-Editor (4.8).

### 4.7 Gantt `gantt` – GA 1/6 (Entscheid 13)
```json
{ "typ": "gantt", "zeitachse": { "von": 1, "bis": 20, "einheit": "Tag" },
  "vorgaenge": [ { "id": "A", "name": "Planung", "dauer": 3, "vorgaenger": [] },
                 { "id": "B", "name": "Umsetzung", "dauer": 5, "vorgaenger": ["A"] } ],
  "gegeben": ["A"],
  "abfrage": { "balken": true, "abhaengigkeiten": true }, "gewichte": { "balken": 1, "abhaengigkeit": 0.5 } }
```
- **Eingabe** über die Zeilen-Komponente aus 4.2 (`Feldzeilen.tsx`): je Vorgang eine Zeile mit `Start` und `Ende` (Zahl) und, wenn `abhaengigkeiten`, einer
  Auswahl-Zeile „Vorgänger von X“ (Mehrfachauswahl aus den anderen Vorgängen). Darüber eine **Balken-Vorschau** (SVG, nur Anzeige, folgt den Feldern sofort).
  Ziehen auf dem Raster entfällt; auf Papier wird ein Balken durch Start und Ende bestimmt, die Lage ist mit den zwei Feldern vollständig angebbar – nichts Lösbares geht verloren.
- **Bewerter** `kern/neutypen/gantt.ts` (eigener Typ, nicht `felder`): Lösung aus `vorgaenge` mit `ganttBerechne` (`kern/generatoren.ts:267`, Start = max. Ende der Vorgänger + 1, Tag 1 = Projektstart `:272-281`).
  Elemente: je Balken **ein** Element, Start und Ende müssen beide stimmen (2023HE-4ba: „Je richtigem Vorgang 1 Punkt“); je Abhängigkeit ein Paar. Alle sicher.
  `gegeben`: vorgezeichnete Balken, nicht abgefragt. Nennt die IHK keine Punkte für Abhängigkeiten, bleibt `abhaengigkeiten` aus (2023HE-4ba: sechs Balken = 6 P.).
- **Folgefehler:** Start von X zählt auch, wenn er = Ende des **vom Lerner eingetragenen** Vorgängers + 1 ist (bei mehreren: Maximum; ohne Abfrage der Abhängigkeiten die Vorgänger aus `vorgaenge` mit den **Lerner-Enden**); dazu muss Ende = Start + Dauer − 1 zum Lerner-Start passen. Beides zusammen gibt den Balken-Punkt.
- **Gebaut (T7, 16.12.2026):** überzählig angekreuzte Vorgänger heben in ihrer Zeile je ein richtiges Paar auf (sonst brächte „alles ankreuzen“ volle Punkte). Sind Abhängigkeiten abgefragt, gilt der Folgefehler für die angekreuzten Vorgänger. `gegeben` nimmt nur den Balken aus der Abfrage.
- Abgrenzung: `kern/gantt.ts` (Training, Bereich `gantt`) und `schirme/Gantt.tsx` bleiben unberührt; die Pool-Komponente heißt `fragetypen/GanttEingabe.tsx` (Name angenommen, Kollision mit dem Schirm vermeiden).

### 4.8 Diagramm `diagramm` – ER 4/25, UA 1/9, UU 2/11, UK 1/8 (Entscheid 15)
```json
{ "typ": "diagramm", "palette": "er",
  "vorgabe": { "knoten": [ { "id": "v1", "art": "entitaet", "name": "Kunde" } ], "kanten": [] },
  "soll": {
    "knoten": [ { "id": "k1", "art": "entitaet", "name": ["Bestellung", "Auftrag"], "punkte": 1,
                  "attribute": [ { "name": ["BestNr"], "schluessel": true, "punkte": 0.5 } ] } ],
    "kanten": [ { "id": "r1", "art": "beziehung", "von": "v1", "nach": "k1", "name": ["gibt auf", "bestellt"],
                  "kard": ["1", "n"], "punkte": 1, "kardPunkte": 1 } ] },
  "sammel": [ { "id": "ps", "punkte": 1, "elemente": ["k1.attr0"] } ] }
```
- **Abgeleitete Element-`id`s:** Attribut `k1.attr0`, Methode `k1.meth0`, Kardinalität `r1.kard`. `sammel` verteilt einen IHK-Punkteblock anteilig auf mehrere Elemente (Entscheid 16); ein Element hat eigene Punkte **oder** steht in genau einem Block.
- Paletten (Knotenarten / Kantenarten): `er` (Entität, Attribut, Beziehung; Kardinalität 1/n/m bzw. Min-Max), `usecase` (Akteur, Anwendungsfall, Systemgrenze; Assoziation, include, extend, Generalisierung),
  `aktivitaet` (Start, Ende, Aktion, Entscheidung, Zusammenführung, Gabelung/Vereinigung, Schwimmbahn; Kontrollfluss mit Bedingung), `klasse` (Klasse mit Attributen/Methoden; Assoziation, Aggregation, Komposition, Vererbung, Multiplizität).
- **Eingabe als Zeilen:** Knoten-Zeilen „Art / Name (frei getippt) / Zusatz“ (Attribute mit Schlüssel-Häkchen, Methoden, Schwimmbahn, Lage innerhalb der Systemgrenze je nach Palette);
  Kanten-Zeilen „von / Art / nach / Kardinalität bzw. Multiplizität / Name / Bedingung (Aktivität: Wächter am Entscheidungs-Ausgang)“ (von/nach als Auswahl aus den eigenen Knoten). Hinzufügen, ändern, löschen per Tastatur.
- **Zeichnung:** SVG wird **automatisch angeordnet** und ist nur Anzeige; es gibt keine Lage `x/y` in der Antwort (die Lage wurde auch in U6 nie bewertet).
- Antwort: `werte = { knoten: [{ id, art, name, attribute?, methoden?, bahn?, inGrenze? }], kanten: [{ von, nach, art, name?, kard?, bedingung? }] }`
  (`inGrenze` ersetzt die Lage im Systemrahmen beim Use-Case; ob sie Punkte trägt, ist angenommen – sie bleibt jedenfalls angebbar).
- Bewertung: Knoten-Zuordnung über Art + **freien Namen** (**Gleichheit** nach `normFreitext`, dazu Synonyme; ein Tippfehler nur als Vorschlag, zu bestätigen – samt Attributen und Kanten an diesem Knoten („Ausleiher“ ist nicht sicher „Ausleihe“, 2.2); **nicht** `gradeTeilpunkte`, das trifft auch Teilwörter – „Kundengruppe“ gälte sicher als „Kunde“), dann Kanten über die zugeordneten Endpunkte + Art; Kardinalität als eigenes Element.
  Nur **eindeutige Treffer** sind sicher (✓). **Alles andere ist unsicher** und geht in die Bestätigung – jedes **ungetroffene Soll-Element**, sobald irgendein Lerner-Element **beliebiger Art** noch nicht zugeordnet ist (sonst ist es leer = sicher ✗, 2.2); nicht zuordenbare Lerner-Elemente stehen als Hinweis daneben (z. B. n:m als Zwischenentität modelliert); der Lerner kann ein gleichwertiges Modell also bestätigen wie in U6 (Entscheid 2: gleichwertige Modelle, andere Namen). Keine Namens-Bausteine (Entscheid 15).
- **Gebaut (T8a, 16.12.2026):** Namen werden ohne Leer- und Sonderzeichen verglichen. Falsche Kardinalität und abweichender Beziehungsname sind unsicher mit Grund; `0..n` und `(0,n)` gelten nicht als gleich (zählen an verschiedenen Enden). Unter der letzten Zeile steht immer eine leere (kein Knopf „Hinzufügen“).
  **Nicht ausdrückbar:** Attribute an einer Beziehung, Ergänzungen an vorgegebenen Elementen, Beziehungen mit drei Entitäten – vor Paket N prüfen, ob die Aufgaben das brauchen.
- Ratsche: Palette als Daten-Tabelle (Art → Form, erlaubte Kanten, Zusatzfelder der Zeile), keine `switch`-Kaskade.
- Papiertreue gegenüber U6: alles, was auf Papier bewertet wird (Elemente, Namen, Beziehungen, Kardinalitäten, Attribute), ist in Zeilen angebbar; weggefallen ist nur das freie Platzieren, das nie Punkte trug.

## 5. Berührte Dateien (gemessen: `grep -rln lueckentext neu/src tools` = 37 Dateien, davon fachlich 24; Rest Batches, Archiv, Rotationen)
| Bereich | Datei | Rolle (Fundstelle) | Wer |
|---|---|---|---|
| Schema | `tools/build_schema.js` | Typ-Liste `:57`, je Typ `branch(...)` `:109`, Freitext `:162`, TS-Erzeugung `:194` | G0 lädt `tools/schema/neutypen/<typ>.js`, schreibt `felder.js` voll, sechs Stubs und das Punkteliste-Feld (2.6) |
| Schema je Typ | `tools/schema/neutypen/<typ>.js` | Zweig des Typs | G0 (Stub, `felder` voll); je Typ-Paket nur seine Datei |
| Schema (erzeugt) | `tools/schema/frage.schema.json`, `neu/src/daten/frage.generiert.ts` | erzeugt | Pakete im eigenen Worktree; endgültig nur Leitung nach dem Zusammenführen |
| Daten | `neu/src/daten/typen.ts` | `FRAGETYPEN` `:11` | G0, alle sieben auf einmal |
| Daten-Test | `neu/src/daten/schema.deckung.test.ts` | Feldliste je Typ `:99`; `:120-142` vergleicht genaue Mengen mit dem Pool | **Leitung** im selben Commit wie die Pool-Übernahme (vorher und nachher wäre der Test rot); das Paket nennt die Zeilen in seiner Übergabe |
| Sicht | `neu/src/kern/typdaten.ts` (neu) | `ALLE_TYPEN`, `typDaten(t)` (2.5) | G0 |
| Validierung | `neu/src/kern/validierung.ts` | Typ-Zulassung `:38` (`TYPEN`, an logik.js gebunden), Prüfungen je Typ `:272` (`:279` gilt nur dem `bild`-Inneren) | G0: über `ALLE_TYPEN`/Register; Pakete: `pruefe` in ihrer Datei |
| Gleichheitstests | `validierung.gleichheit.test.ts:90/:99-106`, `bewertung.gleichheit.test.ts:130/:165` | vergleichen jede Pool-Frage mit logik.js | G0 filtert auf `L.TYPEN` und testet den Filter (10.2) |
| Werkzeug | `tools/validate_batch.js` | Lösung je Typ `:93`, Bewerter `:108` | G0: über `L.neuLoesung`/`L.neuGrade` aus dem neuen Register |
| Werkzeug | `tools/kern.js` | `DATEIEN` | G0 trägt nur `typdaten.ts` und `neutypen/register.ts` ein (2.3) |
| Bewertung | `neu/src/kern/bewertung.ts`, `kern/zahlform.ts` (neu) | `grade` `:567`, `istAutomatischBewertbar` `:574` bleiben unverändert | G0: nur `istAdressform`, `istIp` nach `zahlform.ts` (4.2); kein Rückfall auf neue Typen (2.3) |
| Tabellen | `neu/src/kern/tabellen/neutypen.ts` (neu) | `sek`, `punkte`, `simAuto` je neuem Typ – nur Daten, keine Bewerter | G0 |
| Typ-Register | `neu/src/kern/neutypen/vertrag.ts`, `vorschlag.ts`, `register.ts`, sieben `<typ>.ts`, `punkteliste.ts` (neu) | 2.3 | G0 (Stubs; `felder` voll) |
| Feste Mengen in Tests (Fund 11) | `schirme/rechnereinbindung.jsdom.test.tsx:60` (`RECHNER_TYPEN`), `fragetypen/register.faelle.test.tsx` (neue Menge der Karte) | fallen mit G0 | G0; `kern/urteil.test.ts:40`, `kern/verbuchen.test.ts:57` bleiben gültig, weil `EIGENES_URTEIL` unverändert ist – G1 ergänzt dort Fälle für `BESTAETIGUNG` |
| Karte | `schirme/Karteikarte.tsx:175/:185`, `fragetypen/vertrag.ts` | Urteilszeile und Knopftext für `BESTAETIGUNG`; Prop `aufgegeben?` | G0 (Mengen, Prop), G1 (Wert durchreichen) |
| Teilpunkte | `neu/src/kern/teilpunkte.ts` | `TEIL` `:119`, `istOffen` `:30`, `SelbstWert` `:22`, offene Frage = 0 `:62` | **nur G2** (Anteil je neuem Typ und Punkteliste; `Selbst` unverändert) |
| Punkte und Zeit | `neu/src/kern/pruefung.ts` `metaFuer`, `kern/verbuchen.ts` `typpunkte`, `tools/wissenspunkte_pruefen.py:25` | lesen `TYP_META`/`TYP_DATEN` | G0 (`pruefung.ts`, Python), G1 (`verbuchen.ts`); U1 ändert `pruefung.ts` ebenfalls – G3 führt zusammen |
| Ablauf Pool | `neu/src/kern/verbuchen.ts` | `EIGENES_URTEIL` `:313`, `urteilAus` `:326`, Aufgeben `:333/:338` | G1 |
| Ablauf Pool | `neu/src/kern/kartenablauf.ts` | `beurteilerFuer` `:71-75`, `zuBuchen` `:86`, Zustand `aufgegeben` | G1 (2.7, 10.5) |
| Tagesserie | `neu/src/kern/tagesserie.ts` | `serienTauglich` `:62` | G1 nur, falls SQL/Struktogramm dort ausgelassen werden sollen (10.8; nach F6 nicht nötig) |
| Register | `neu/src/fragetypen/register.ts` | `EINGABEN` `:26`, `VOLLE_BREITE` `:61`, `EIGENES_URTEIL` `:67` | G0 trägt alle sieben (Platzhalter) und `VOLLE_BREITE` (`felder`, `netzplan`, `struktogramm`, `gantt`, `diagramm`) ein; Pakete ersetzen nur ihre Komponente-Datei |
| Rechner-Klappe | `neu/src/kern/rechnertasten.ts` | `RECHNER_TYPEN` `:61` | G0 trägt `rechenweg` ein |
| Typhilfe | `neu/src/kern/typhilfe.ts`, `typhilfe.gleichheit.test.ts:49` | auf 10 alte Texte festgelegt; dazu `:60/:69` und `schirme/typhilfe.jsdom.test.tsx:69` („2 von 10“) | G0 schreibt alle sieben Bedientexte und passt die drei Tests an; Pakete melden Textwünsche |
| Antwortform | `neu/src/kern/antwortform.ts` | Musterantwort `:140`, falsche Antwort; `antwortform.test.ts:51/:67-68` verlangt ein wahres `grade`, `testhilfe/eingabe.treiber.ts` ebenso (`if (!L.grade(f, letzte))`) | G0 (Fund 8): `richtigeAntwort`/`falscheAntwort` holen neue Typen aus `loesung`/`falsch` des Registers; beide Tests prüfen neue Typen mit `neuGrade` statt `grade` |
| SVG-Alt-Text | `neu/src/kern/schalter.ts` | `svgAltFuer`-Tabelle `:42` | G0 (nur falls neue Typen ein SVG tragen) |
| Wirktyp | `neu/src/kern/wirktyp.ts` | `bild`-Hülle | unverändert (neue Typen nicht als `bild`-unterTyp) |
| Tests | `fragetypen/eingabe.stichprobe.ts`, `testhilfe/eingabe.treiber.ts` `:178/:290`, `fragetypen/register.faelle.test.tsx`, `kern/wirktyp.test.ts` | je Typ Stichprobe und Treiber; `TREIBER`, `GEBAUT`, `GRUPPEN` (`:284-294`) müssen deckungsgleich sein, IDs müssen im Pool liegen | G0 liest `testhilfe/neutypen/<typ>.stichprobe.ts`; Pakete füllen ihre Datei; in `GRUPPEN` trägt sie die **Leitung** bei der Pool-Übernahme ein |
| Schnappschuss | `huelle/schnappschuss.jsdom.test.tsx:83`, `huelle/__schnappschuss__/typ-<typ>.txt` | je Typ eine Datei | nach Pool-Übernahme, Leitung |
| Simulation | `kern/tabellen/simtypen.ts`, `kern/simulation.ts` `:92/:117/:121/:181/:200`, `kern/simablauf.ts` `:68/:133`, `schirme/Simulation.tsx` `:102/:415/:543-548` | Zug, offene Aufgaben, Nachbuchen | G2; `SIM_ZUSATZ` je Typ danach die **Leitung** bei der Pool-Übernahme (F4: ab 3 Fragen) |
| Fehler-Deck | `kern/fehlerdeck.ts`, `kern/deckpunkt.ts` | lesen nur `korrekt` | keine Änderung (nur Test in G1) |
| Statistik | `kern/stand.ts` `:77`, `kern/kennzahlen.ts` | `richtig` je Antwort | keine Änderung |
| Katalog | `tools/katalog/abdeckung.py` `:146` | Nebentext-Felder `:112`, falsche Optionen | G0 (2.5) |
| Ratsche | `tools/qualitaet_ratsche.py`/`.json`, `tools/as_ratsche.py`, `neu/stryker.config.json:17` | Grenzen Abschnitt 1 | jedes Paket: Zahl darf nicht steigen, Mutation ≥ 91 |
| Netzplan/Gantt-Rechnung | `kern/generatoren.ts:168/:267` | `netzplanBerechne`, `ganttBerechne` | nur lesen (T4, T7); `kern/netzplan.ts`, `kern/gantt.ts` unberührt |
| #ihk | `kern/ihkpruefung.ts` `:258` (`ihkKarten`), Prüfung `pruefeTeilFrage` `:133`; `schirme/IhkPruefung.tsx` `:22/:86/:280`; `tools/ihk_pruefen.js` (lädt nur) | `eingabe` wählen und prüfen, Bestätigung nach Abgabe | **G3, erst nach U1** |
| Neu je Typ | `kern/neutypen/<typ>.ts` (+ `.test.ts`), `fragetypen/<Typ>.tsx` (+ `.faelle.jsdom.test.tsx`), `tools/schema/neutypen/<typ>.js`, `tools/batches/neu_<typ>.json` | Bewerter, Eingabe, Schema-Zweig, Beispielfragen | je Typ-Paket allein |

## 6. Abhängigkeit zu U1
U1 ändert `schirme/IhkPruefung.tsx` und `kern/ihk*` (`ihkpruefung.ts`, `ihkablage.ts`), dazu `pruefung.ts`, `punkte.ts` (neu), `route.ts`, `App.tsx`, `Schiene.tsx`, `check.sh` und Schnappschüsse. **Kein Paket außer G3 fasst die #ihk-Dateien an**; nur `pruefung.ts` ändert auch G0 (2.5).
**U1 geht nicht vorab nach main** (Fund 2): Entscheid 5 verbietet den Push von #ihk vor den neuen Typen, und Cloudflare liefert jeden Push auf main aus (`regeln/git.md`).
G3 arbeitet deshalb auf einem ungepushten Zweig: main nach G0 + G2, darauf `_uebergabe/U1_stand.patch` (`--exclude=tools/plugin/installiert.txt`), darauf der #ihk-Anschluss. G3 sichert den Gesamtstand nach jedem Schritt als `_uebergabe/G3_stand.patch`
und zieht main nach jeder Zusammenführung nach. Gepusht wird alles zusammen beim Live-Gang (Abschnitt 8). Bis dahin laufen die neuen Typen im Pool und in der Simulation.
Für G3 nötig (gemessen an der L57-Fassung): `ihkKarten` setzt `t.eingabe` statt `t.frage`, wenn `eingabe.typ` bekannt ist und `validateFragen` sie ohne Befund annimmt;
unbekannter Typ oder Befund → `frage` plus Hinweis. `pruefeTeilFrage` prüft `eingabe` mit, dazu die Punktsummen-Regel (2.1) – `eingabe` in einem **eigenen** `validateFragen`-Lauf, weil `eingabe.id` = `frage.id` sonst „doppelte ID“ meldet. `IhkPruefung.tsx:280` bekommt die Bestätigung statt der Selbstbewertung.
Entscheid 7 (Durchgang sichern, nach Neuladen fortsetzen) gilt auch für die neue Antwortform: G3 testet, dass `{ werte, bestaetigt, fertig }` in der Ablage (`ihkablage.ts`, U1) gespeichert und nach Neuladen samt Bestätigung wiederhergestellt wird. `teilIds` (`ihkablage.ts`) vergleicht den **wirksamen** Typ (`eingabe` vor `frage`), sonst landet nach Paket N die alte Antwort `{text}` in der neuen Eingabe.

**Offene Punkte aus der L58-Prüfung** (`_uebergabe/L58_pruefer_nachtrag.md`, vor dem Live-Gang zu erledigen):
| Nr. | Punkt | Paket |
|---|---|---|
| 3 | `matrix`, `beschriftung`, `trace`, `baukasten`, `reihenfolge` ohne Teilpunkte → Einträge in `TEIL` | **G2** |
| 6 | `MischKontext.Provider` fehlt in `IhkPruefung.tsx` (Optionen mischen beim Zurückblättern neu) | G3 |
| 4 | `validateFragen` kann werfen → try/catch je Frage in `kern/ihkpruefung.ts`, Befund statt Abbruch; **nicht** in `validierung.ts` ändern: dort hält der Gleichheitstest auch die Würfe fest (Kopfkommentar `validierung.ts:30-31`) | G3 |
| 5 | `db ??= oeffne(idb)` merkt sich ein abgelehntes Promise; Fehler beim Auflisten und Löschen werden nicht gemeldet | G3 |
| 8 | `loesung: [12]` gilt als gültig, die Felder fehlen → Prüfung in `pruefeTeilFrage` (gleicher Grund wie 4, nicht in `validierung.ts`; nur für alte Typen – `felder.zahl` hat Zahlen) | G3 |
| 9 | `istEintrag` prüft `pruefung.aufgaben` nicht, ein kaputter Eintrag leert die Liste | G3 |
| 10 | Rundung je Teil und dann Summe (3 × ⅓ P. = 0,9) → erst summieren, dann runden | G3 |

G2 hält `istOffen`, `selbstFuerEingabe`, `selbstAnteil`, `Selbst`, `SelbstWert` unverändert (10.6), damit die U1-Dateien bis G3 unverändert bauen.

## 7. Pakete
Jedes Paket = eine Worktree-Sitzung mit getrennten Dateien. Aufwand in Unter-Sitzungen mit Prüfung (**angenommen**, wie TYPEN_OPTIONEN: S ≈ 1, M ≈ 2, L ≈ 3–5).

| Paket | Inhalt | Dateien (nur diese) | braucht | Aufwand |
|---|---|---|---|---|
| **G0 Grundlage + Durchstich `felder`** | 7 Typ-Namen, Sicht `typdaten.ts` (2.5), Tabelle `neutypen.ts`, Schnittstelle + Register `kern/neutypen/` mit Stubs (2.3), `zahlform.ts` (4.2), `pruefePunkteliste` (4.1), Eingabe-Register mit Platzhaltern, Typ-Zulassung und Gleichheitsfilter (10.1/10.2), Schema-Lader + `felder.js` voll + 6 Stubs + Punkteliste-Feld (2.6), `kern.js`, `VOLLE_BREITE`, `RECHNER_TYPEN`, Typhilfe-Ausnahme, Baustein `Bestaetigung.tsx`, `BESTAETIGUNG`-Menge; **`felder` lauffähig bis „Prüfen und Bestätigen sichtbar“** (Bewerter für `text`/`zahl`/`auswahl`, `Felder.tsx`, `Feldzeilen.tsx`, 3 Beispielfragen im Batch). Das **Buchen** im Üben ist erst mit G1 fertig: heute bucht `beurteilerFuer` (`kartenablauf.ts:71-75`) einen Typ ohne Bewerter sofort, `urteilAus` macht daraus „falsch“ (`verbuchen.ts:338-343`) – deshalb kommen `felder`-Fragen erst nach G1 in den Pool | Zeilen „G0“ in Abschnitt 5, `kern/neutypen/felder.ts`, `fragetypen/Felder.tsx`, `fragetypen/Feldzeilen.tsx` | – | L (angenommen 3) |
| **G1 Pool-Ablauf** (direkt nach G0, vor der ersten Pool-Frage eines neuen Typs) | Buchungsregel 2.7 (`urteilAus` für `BESTAETIGUNG`, sofort ohne unsichere Elemente, Aufgeben F9, `aufgegeben` an die Eingabe), Tests Karte → Fehler-Deck → Statistik | `verbuchen.ts`, `kartenablauf.ts`, `schirme/Karteikarte.tsx`, Tests in `kern/` (`urteil.test.ts`, `verbuchen.test.ts`) | G0 | S |
| **G2 Simulation + Teilpunkte** | Aktion `bestaetigt`, `offenNeu`, Nachbuchen einmal bei `fertig`, `verbucheSimulation` (Abschnitt 3), Schirm nach Abgabe, `TEIL`-Einträge der neuen Typen **und der Punkteliste** vor der 0,99-Kappung (2.3), Teilpunkte für fünf alte Typen (Abschnitt 6 Nr. 3) | `teilpunkte.ts`, `simulation.ts`, `simablauf.ts`, `Simulation.tsx`, `simtypen.ts` | G0 | M |
| **G3 #ihk-Anschluss** | Abschnitt 6 samt sechs offenen L58-Punkten, dazu #ihk-Teil von T1; ungepushter Zweig | `kern/ihkpruefung.ts`, `kern/ihkablage.ts`, `schirme/IhkPruefung.tsx`, Fixtures `kern/__fixtures__/` | `U1_stand.patch` (ungepusht), G0, G2 | S–M |
| **T1 Punkteliste** | 4.1 (Bewerter, Nennungsfelder, Bestätigung im Üben, `selbst` aus dem Anteil nach 2.7) | `kern/neutypen/punkteliste.ts`, `fragetypen/Freitext.tsx` | G0 (Schema-Feld aus G0; Anteil in der Simulation kommt mit G2) | S |
| **T2 Felder ausbauen** | 4.2 vollständig (`zeilenFrei`, alle `art`, Adressformate) über den G0-Durchstich hinaus | `kern/neutypen/felder*.ts`, `fragetypen/Felder.tsx`, `fragetypen/Feldzeilen.tsx`, `tools/schema/neutypen/felder.js` | G0 | M |
| **T3 Rechenweg** | 4.3 | eigene Dateien | G0 | M |
| **T4 Netzplan** | 4.4 (`netzplanBerechne` nur aufrufen) | eigene Dateien; `kern/netzplan.ts` **nicht** | G0 | S–M |
| **T5 Code/SQL** | 4.5; Hinweis „ältere Prüfungen“ bei `sprache: "sql"` (F6) | eigene Dateien | G0 | M |
| **T6 Struktogramm** | 4.6; Hinweis „ältere Prüfungen“ (F6) | eigene Dateien | G0 | M |
| **T7 Gantt** | 4.7 (Bewerter `kern/neutypen/gantt.ts`, Eingabe über `Feldzeilen.tsx` + Balken-Vorschau) | `kern/neutypen/gantt.ts`, `fragetypen/GanttEingabe.tsx`, Schema-Datei; `Feldzeilen.tsx` und `art: "mehrfach"` nur nutzen (Änderung daran meldet T7 der Leitung) | G0, **T2** (wegen `Feldzeilen.tsx`, `mehrfach`) | S–M |
| **T8a Diagramm-Kern + ER** | Zeilen-Eingabe, automatische Anordnung, Graphvergleich mit freien Namen, Palette `er` | `kern/neutypen/diagramm*.ts`, `fragetypen/Diagramm*.tsx` | G0 | L |
| **T8b Paletten UU/UA/UK** | drei Paletten als Daten + Bewertungsregeln | `kern/neutypen/diagramm_paletten.ts`, Tests | T8a | M |
| **R Rechenweg-Umstellung** | (a) **alle 29 #ihk-Rechnungen (101 P.)** – die 18 (55 P.) aus He21, Fj22, He22, Fj23, He25 (`TYPEN_OPTIONEN.md:57-59`) und die 11 (46 P.) aus He23, Fj24, He24, Fj25 samt 2025_fj 4c (Liste ebd. `:153-161`, Kürzel RW) – bekommen eine `eingabe` vom Typ `rechenweg` – R liefert sie als **Entwürfe** `_uebergabe/R_rechenweg_<termin>.json`, eingetragen in die #ihk-Dateien wird nur von N (ein Schreiber je Datei); (b) für den Pool je Rechen-Gebiet eine `rechenweg`-Fassung neben den 23 `kalkulation`/27 `rechenassistent`-Fragen als Batch `tools/batches/neu_rechenweg_umstellung.json` (Auswahl angenommen; die alten bleiben als geführter Lernweg, Entfernen wäre Qualitätsverlust beim Lernen) | Entwurfsdateien in `_uebergabe`; Batch-Datei | T3 | M–L (angenommen) |
| **N Nachziehen #ihk** | je Termin `eingabe`-Felder in die neun Dateien (Desktop, nie ins Repo); einziger Schreiber dieser Dateien, trägt auch die Rechnungs-Entwürfe aus R(a) ein; He24 2e (6 P., Schreibtischtest mit Begründung) wird `felder` | Desktop `Prüfungen AP1 digital` | G3 + jeweiliger Typ (für Rechnungen: R) | angenommen ½ je Termin |

Konfliktfrei parallel: nach G0 laufen G1, G2, T1, T2, T3, T4 gleichzeitig (eigene Dateien; `Freitext.tsx` gehört nur T1, `teilpunkte.ts` nur G2, `Feldzeilen.tsx` nach G0 nur T2; T7 nutzt sie nur).
Gemeinsam berührt und deshalb nur von der Leitung beim Zusammenführen: erzeugtes Schema, `frage.generiert.ts`, Schnappschüsse, `pool/*.json`, `schema.deckung.test.ts`, `GRUPPEN` im Treiber, `SIM_ZUSATZ` (nach G2), `punkteliste`-Daten.
**Live-Gang (Leitung):** G3-Zweig mit main zusammenführen, voller `check.sh`, Release beim Nutzer erfragen, ein Push, Sichtprüfung live.

## 8. Reihenfolge bis Anfang Februar (Termin AP1 ca. 24.02.2027)
| Stufe | Zeitraum (angenommen) | Pakete | Ergebnis |
|---|---|---|---|
| **1** | 16.12.–05.01. | G0 zuerst (allein, mit `felder`-Durchstich). Dann parallel G1, G2, **T1**, T2, T3, T4. G3 sobald G2 fertig ist, auf dem ungepushten U1-Stand (Abschnitt 6) | Text, Tabellen, Rechnungen, Netzplan: 792 von 900 P. papiertreu (TYPEN_OPTIONEN Abschnitt 5) |
| **2** | 06.01.–17.01. | T5, T6, T7 (nach T2), T8a parallel; R; N für die Stufe-1-Typen | 847 P. + ER |
| **3** | 18.01.–31.01. | T8b; N für Code, Struktogramm, Gantt, Diagramm | 900 P. |
| – | sobald Stufe 3 fertig ist, Ziel vor dem 01.02. | #ihk-Live-Gang (Entscheide 5 und 17: erst wenn **alles** fertig ist, kein Teilstand), danach üben und Fehler beheben (Übungsstand bis dahin: 0.1) | – |

Begründung der Reihenfolge: Punkteliste und Felder decken mit 380 + 163 P. am meisten; T1 läuft deshalb schon in Stufe 1 (Schema-Feld aus G0, Prüfung Änderung 3);
SQL und Struktogramm (39 P.) stehen seit 2025 nicht mehr im AP1-Katalog (F6) und kommen deshalb erst in Stufe 2; T8a startet trotz Stufe 3 schon in Stufe 2, weil er der größte Posten ist (L).
Summe Aufwand (angenommen): G0–G3 ≈ 7–8, T1–T8b ≈ 16–20, R ≈ 2–4, N ≈ 4–5 Unter-Sitzungen.

## 9. Fertig-Regeln je Paket
- Vitest auf die eigenen Pfade grün; `tools/suite.sh` des Bereichs; Ratschen-Zahlen nicht gestiegen; kein `as` dazu.
- **Mutationstest:** kein lokaler Lauf je Paket (Nutzer-Entscheid 16.12.2026, `regeln/git.md`): der nächtliche Lauf auf GitHub reicht; nach dem Merge dort den Wert lesen, Gesamtwert bleibt ≥ 91 % (`stryker.config.json:17`). Logik nicht in `kern/tabellen/` verstecken (dort nicht mutiert, `:6`).
- Je Typ: Bewerter-Tests mit richtigen, falschen, gleichwertig anderen und leeren Antworten; Reihenfolge-Tests beim Rechenweg; Folgefehler-Test bei Rechenweg, Netzplan und Gantt;
  beim Rechenweg je ein Test für Tausenderpunkt, `€`, „Zahl + Wort“ („9.000 € Schulung“), „Zahl + Std.“, ✗-Zeile als Folgefehler-Kandidat, `·`, Prozentaufschlag, Kette, benannte Größe, abweichenden Term (✗ sicher) und nicht auswertbaren Term (unsicher).
- Tastaturweg je Eingabe in einem jsdom-Test (`fragetypen/*.faelle.jsdom.test.tsx`-Muster); wo Tab einrückt, zusätzlich der Ausweg mit Esc (WCAG 2.1.2).
- Prüfung auf schmalem Bildschirm (375 px, `resize_window` Preset mobile im eingebauten Browser): keine waagerechte Rollleiste außerhalb der Tabelle/Zeichnung, alle Felder erreichbar.
- Je Typ zusätzlich: leere Antwort (alles sicher ✗, Anteil 0), kaputte Daten (wirft nicht), Musterantwort erreicht `maximum`, Aufruf ändert die Frage nicht (Vorher/Nachher-Vergleich).
- Beispielfragen in `tools/batches/neu_<typ>.json`, `node tools/validate_batch.js` grün.
- Kein Prüfungsinhalt im Repo (Brief L59); #ihk-Dateien bleiben auf dem Desktop.

## 10. Nachträge aus der Gegenprüfung (pruefer, 15.12.2026; 12 Befunde, 5 hoch – eingearbeitet, Kernstellen selbst nachgesehen)
Seit U8 in die Abschnitte 2–8 eingearbeitet; hier als Beleg. Wo 10.3 und 2.6 abweichen, gilt 2.6.
1. **Typ-Zulassung (hoch):** `validierung.ts:38` lässt nur `TYPEN` (logik.js) zu – neue Typen fielen in `validateFragen`, `validate_batch.js` und `ihkKarten` durch.
   G0 ergänzt dort den Rückfall über `ALLE_TYPEN` (2.5).
2. **Gleichheitstests am Pool (hoch):** `validierung.gleichheit.test.ts:90/:99-106` und `bewertung.gleichheit.test.ts:130/:165` vergleichen jede Pool-Frage mit logik.js.
   G0 filtert diese Vergleiche auf `L.TYPEN` und testet den Filter selbst (sonst rot, sobald die erste Pool-Frage eines neuen Typs da ist).
3. **Erzeugtes Schema (hoch):** `check.sh:155` (`build_schema.js --pruefe`) und `tsc` (`FrageVon<"felder">` sonst `never`) verlangen ein aktuelles Generat.
   ~~G0 schreibt alle sieben Zweige endgültig~~ → ersetzt durch 2.6 (U6-Prüfung Änderung 2, Entscheid 12): G0 schreibt `felder` voll, Stubs für die übrigen und das Punkteliste-Feld;
   jedes Paket schreibt seine Schema-Datei und erzeugt im eigenen Worktree; die Leitung erzeugt nach dem Zusammenführen neu.
4. **Bestätigung je Antwort, nicht je Typ (hoch):** `beurteilerFuer` (`kartenablauf.ts:71-75`) bucht `grade() === null` beim Prüfen sofort als falsch; `urteilAus` (`verbuchen.ts:332-336`) wartet bei `EIGENES_URTEIL` auf das Urteil.
   Regel: **alle sieben neuen Typen stehen in `BESTAETIGUNG`**; gebucht wird nach 2.7. ~~Die Eingabe setzt `fertig` selbst beim Prüfen~~ → ersetzt durch 2.7: ohne unsichere Elemente bucht der Kern sofort, `fertig` gibt es nur nach der Bestätigung.
   `istAutomatischBewertbar` (`bewertung.ts:574`) liest nur `TYP` – neue Typen gelten dort als nicht automatisch; das ist mit dieser Regel gewollt.
5. **G1 braucht die Frage:** `urteilAus(typ, antwort, maschinenUrteil)` kennt die Frage nicht und kann `anteil` nicht rechnen. G1 ändert deshalb auch `beurteilerFuer` (`kartenablauf.ts:71-75`) und übergibt Frage oder Anteil.
6. **G2 und U1 (hoch):** `IhkPruefung.tsx:21-22/:253/:280-281` und `ihkpruefung.test.ts:8` nutzen `istOffen`, `selbstFuerEingabe`, `selbstAnteil`, `Selbst`, `SelbstWert` (0|½|1).
   G2 ändert diese Schnittstellen **nur additiv** (neue Funktionen und eine neue Aktion; ~~`Selbst` als `SelbstWert | number`~~ → `Selbst` bleibt, der Typ fiele auf `number` zusammen und bräche `selbstFuerEingabe`, Abschnitt 3), damit die U1-Dateien unverändert bauen. Die Umstellung des #ihk-Schirms macht G3.
7. **Punkteliste (T1):** `teilPunkte` gibt offenen Fragen pauschal 0 (`teilpunkte.ts:62`), `Simulation.tsx:543-548` und `IhkPruefung.tsx:280` bauen die Freitext-Antwort fest als `{text, selbst}`.
   Deshalb: Freitext-Antwort nur **additiv** erweitern (`{ text, selbst?, nennungen?, bestaetigt?, fertig? }`, `text` bleibt Pflicht = Nennungen mit Zeilenumbruch verbunden).
   Der Punkteliste-Anteil in `teilpunkte.ts` kommt in **G2** (einziger Schreiber dieser Datei); ~~T1 startet nach G2~~ → T1 startet in Stufe 1 parallel (Schema-Feld aus G0); bis G2 fertig ist, zählt die Punkteliste in der Simulation wie heute 0/½/1; der #ihk-Teil von T1 kommt in G3.
8. **Ziehen in Üben und Tagesserie:** `tagesserie.ts:62` (`serienTauglich`) und `auswahl.ts:163` filtern keinen Typ – neue Pool-Fragen erscheinen dort sofort (gewollt nach Entscheid 4).
   F4 betrifft deshalb nur die Simulation (`SIM_ZUSATZ`). Für F6 (SQL/Struktogramm nicht in die AP1-Simulation) reicht `SIM_ZUSATZ`; soll die Tagesserie sie auch auslassen, ändert G1 `serienTauglich`.
9. **Aufgeben – F9:** `verbuchen.ts:333` bucht bei Aufgeben für `EIGENES_URTEIL` nichts (der Mensch urteilt noch). Entschieden für `BESTAETIGUNG`: **Aufgeben = falsch und ins Fehler-Deck**, wie bei automatischen Typen (`verbuchen.ts:338`),
   weil es keine Antwort zum Bestätigen gibt. G1 testet beide Fälle.
10. **Weitere Stellen je Typ:** `kern/rechnertasten.ts:61` `RECHNER_TYPEN` bekommt `rechenweg` (Rechner-Klappe; Schreiber G0, damit T3 die Datei nicht braucht);
    `register.ts:61` `VOLLE_BREITE` bekommt in G0 `felder`, `netzplan`, `struktogramm`, `gantt`, `diagramm`; `kern/typhilfe.ts` mit `typhilfe.gleichheit.test.ts:49` (auf 10 alte Texte festgelegt) –
    Bedienhilfe der Editoren braucht in G0 eine Testausnahme; `antwortform.test.ts:51` verlangt je Bestandstyp eine Pool-Frage (mit Platzhaltern unkritisch).
11. **Nicht geprüft** (weder pruefer noch ich): Verhalten einer `fertig`-Antwort nach Neuladen einer Karte; Generator-Karten (`kern/generator.ts`) – angenommen unberührt, weil sie keine neuen Typen erzeugen.

## 11. Änderungen U8 (15.12.2026) gegenüber U6
- F1–F9 als entschieden markiert (Entscheid 9).
- Aus `U6_plan_pruefung.md` übernommen (Entscheid 12): **1** Rechenweg über den Zeilenwert, Term als Begründung mit Vorbereitung, ✗-Regel, Folgefehler über alle Zeilenwerte (4.3);
  **2** G0 als Durchstich mit `felder`, Schema-Zweige je Paket (2.6, 7); **3** Punkteliste-Feld in G0, T1 in Stufe 1 (2.6, 8); **6** Mutationsschwelle 91 % (1, 9);
  **7** Netzplan über `netzplanBerechne`, `kern/netzplan.ts` unberührt (1, 4.4, 7); **8** Esc-Ausweg und schmaler Bildschirm (2.4, 4.5, 9).
- **Nicht** übernommen (Entscheid 11/12): Änderung 4 (Gantt/Pseudocode als bloße `felder`) und 5 (Diagramm mit Namens-Bausteinen). Stattdessen Entscheid 13 (Gantt: `felder`-Eingabe + eigener Bewerter mit Folgefehler, 4.7),
  14 (`code` bleibt, `felder` nur bei nummerierten Lücken, 4.5), 15 (Diagramm: Zeilen, freie Namen, automatische Anordnung, 4.8).
- Aus dem „Weiter:“-Absatz: eine Sicht `ALLE_TYPEN`/`typDaten(t)` (2.5); Struktogramm nicht in den Diagramm-Editor (4.6); Netzplan (ab 0) und Gantt (ab Tag 1) getrennt (4.4, 4.7);
  Paket R für die Rechenweg-Umstellung (7); Übungsstand bis Februar offen gesagt (0.1).
- Messkorrektur: die „18 Rechnungen (55 P.)“ stehen in den #ihk-Dateien (`TYPEN_OPTIONEN.md:57-59`), nicht im Pool; im Pool sind es 23 `kalkulation` + 27 `rechenassistent` (Python über `pool/*.json`, 15.12.).

## 12. Zweite Gegenprüfung (pruefer 16.12.2026, 12 Funde) – alle am Code nachgemessen und eingearbeitet
| Fund | Beleg | Eingearbeitet |
|---|---|---|
| 1 Importzyklus | `freitext.ts:21`, `.oxlintrc.json:36` | 2.3, 2.5, 5 |
| 2 G3 gegen Entscheid 5 | `regeln/git.md` (Deploy je Push) | 6, 7, 8 |
| 3 Punkteliste wird nicht gebucht | `verbuchen.ts:332-336` | 2.7, T1 |
| 4 Schnittstelle fehlt | `tools/kern.js:23`, `build_schema.js:18-32` ohne Export | 2.3, 2.6 |
| 5 Zahlfeld seit A140 | `bewertung.ts:160/:473`, `zahlen.ts:35` | 4.2 |
| 6 Wer setzt `fertig` | `Karteikarte.tsx:184`, `kartenablauf.ts:53-54`, `vertrag.ts` (nur `gesperrt`) | 2.2, 2.7, 10.4 |
| 7 `BESTAETIGUNG` widersprüchlich | `verbuchen.ts:332-333`, `Karteikarte.tsx:175/185` | 1, 2.7, 5 |
| 8 Musterantwort-Tests | `antwortform.test.ts:67-68`, `eingabe.treiber.ts` (`!L.grade`) | 2.3, 5 |
| 9 Prüfer und Trefferregel der Punkteliste | `validierung.ts:75-82` | 4.1 |
| 10 0,99-Kappung | `teilpunkte.ts:64-66` | 2.3, G2 |
| 11 Feste Mengen in Tests | `rechnereinbindung.jsdom.test.tsx:60` fällt sicher; die drei `EIGENES_URTEIL`-Tests nur, wenn die Menge wüchse – sie bleibt | 5 |
| 12 Zeilennummern | `grep -n`: `grade` 567, `istAutomatischBewertbar` 574, `normBefehl` 344 | 4.5, 5, 10.4 |

## 13. Dritte Gegenprüfung (zwei pruefer, L64, 16.12.2026) – ganzer Plan
A = Logik, Entscheide, Zahlen, Pakete (15 Funde); B = Codebelege (17 Funde). Einzelheiten und Nachmessung: `_uebergabe/L64_plan_pruefung.md`.
| Fund | Eingearbeitet |
|---|---|
| A1 „n aus m“ nie 100 % | 2.1, 2.3 (`maximum`), 4.1 |
| A2 IHK-Punkte je Block | 2.1, 4.4, 4.7, 4.8 (Entscheid 16) |
| A3 Rechenweg: Lösungswege, Folgefehler am Ergebnis, weiterer Schritt, Lesen des Ergebnisses | 4.3 |
| A4 Diagramm ohne Element-`id`, B12 Teilwort als sicherer Name | 2.2, 4.8 |
| A5/B5 Häkchen in der Simulation, A7/B6 zu frühe Buchung, A8/B8 `Selbst` | 2.7, 3, 7 (G2), 10.6 |
| A6 nur 18 von 29 Rechnungen | 7 (R, N) |
| A9 leere Antworten | 2.2, 2.3, 9 |
| A10 Arbeiten ohne Paket, B16 | 4.1, 5, 7 |
| A11 Stichtag | 8 (Entscheid 17) |
| A12 Gantt ein Element je Balken | 4.7 |
| A13, A14, A15, B17 | Kopf, 2.7, 3, 6, 8, 10 |
| B1 `punkte` als Objekt, B2 `loesung` als Objekt | 2.1, 4.4, 4.6, 4.7, 4.8 (`gewichte`, `soll`) |
| B3 `netzplanBerechne` ändert die Eingabe | 4.4, 9 |
| B4 Einheit im Zahlfeld | 4.2 |
| B7 Punkte und Zeit je Typ | 2.5, 5 |
| B9 Tests gegen den Pool-Bestand | 5, 7 |
| B10 rekursives Schema | 2.6 |
| B11 alter Durchgang nach Paket N | 6 |
| B13 `abdeckung.py`, B14 `evalFormel`, B15 Typhilfe | 2.5, 4.3, 5 |

Damit offen: Bau von G0 durch die Leitung; G3 auf dem ungepushten U1-Stand nach G2; Auswahl der Pool-Rechnungen für R(b); F4-Schwelle „≥ 3“ bleibt angenommen.

## 14. Vierte Gegenprüfung (pruefer, L65, 16.12.2026) – nur die in Abschnitt 13 geänderten Stellen
**Diese Tabelle geht den älteren Stellen des Plans vor.** „nachgemessen“ = von L65 am Code oder Plantext gelesen.

| Nr. | Paket | Fund | Regel ab jetzt | Stand |
|---|---|---|---|---|
| 1 | G0/T2 | `zeilenFrei` ohne Anzahl: „2 aus 5“ nicht rechenbar (2.1, 4.2) | Feld `nennungen` (ganze Zahl ab 1, Pflicht bei `zeilenFrei: true`); es zählt **Zeilen**, `maximum` = Summe der n punktstärksten Zeilen | nachgemessen; gehört ins Schema von G0 |
| 2 | G0 | `kern/pruefung.gleichheit.test.ts:113-117` vergleicht `metaFuer` für jede Pool-Frage mit logik.js | auch dort auf `L.TYPEN` filtern (wie 10.2) | nachgemessen; offen |
| 3 | G0 | `punkte` 4–9 steuern das Fehler-Deck (`deckpunkt.ts` `punktZiel`, Gutschrift = Typpunkte × Nähe) | alle sieben Typen 3; IHK-Punkte stehen im Teil | nachgemessen; gebaut |
| 4 | G0 | Zahlfeld ohne Soll-Einheit war offen | ohne Soll-Einheit zählt jede bekannte Einheit (Entscheid 10); „Euro“ = „€“ | gebaut, Tests in `zahlfeld.test.ts` |
| 5 | G0 | „Typhilfe-Ausnahme“ (7, 10.10) gegen „alle sieben Bedientexte“ (5) | es gilt Abschnitt 5 | offen |
| 6 | T3 | Entscheid 6: beim Weg 7.200 € sind z1 und z2 beide 1.800, eine Zeile zählt nur einmal; `z2: 1800` widerspricht `folge: "z1*3"` | je Weg darf `folge` ersetzt werden und ein Schritt mit einem anderen zusammenfallen; Pflicht-Test: eine Zeile 1.800 + Ergebnis 7.200 = volle Punkte | nachgemessen (4.3); offen |
| 7 | Leitung | 7 (Zeilen G0, G1) und 10 nennen nur G1 als Voraussetzung für Pool-Fragen | erst nach G1 **und** G2 (2.7) | – |
| 8 | T8a | `k1.attr0` hat eigene Punkte und steht im Block `sammel` | ein Element im Block hat keine eigenen `punkte`; im Schema optional | nicht nachgemessen |
| 9 | T1 | „Alle Elemente unsicher“ gegen „leer = sicher ✗“ (2.2) | unsicher, sobald eine Nennung nicht leer ist; sonst alle sicher ✗ | – |
| 10 | G0 | `art` in `NEBENTEXT_FELDER` wirkt nicht, `abdeckung.py` prüft nur die oberste Ebene | `zeilen` von `felder` eigens zerlegen (`id`, `art` weglassen, falsche `optionen` = Nebentext) | nachgemessen; offen |
