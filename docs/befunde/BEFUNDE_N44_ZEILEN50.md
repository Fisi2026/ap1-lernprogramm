# N44 – Funktionen über 50 Zeilen (Sichtung, A76)

Stand 04.12.2026, Baum `1cbcd4a`. Nur gesichtet, nichts zerlegt. Entschieden wird je Funktion durch den Nutzer.

## Messweg

Wie die Ratsche (`tools/qualitaet_ratsche.py`, `ox_umfang`): oxlint mit `tools/oxlint_qualitaet.json` auf `neu/src`, ohne Tests, `testhilfe/` und erzeugte Dateien; Zeilen ohne Leer- und Kommentarzeilen. CCN: derselbe Lauf mit `complexity.max = 0`. Ergebnis: **36** Funktionen, gleich `ox_zeilen_ueber_50`. Keine liegt über 80 Zeilen oder CCN 15.

## Ergebnis

**(a) zerlegen lohnt: 17** · **(b) begründet lassen: 19**

Die Einstufung ist ein Urteil aus dem gelesenen Code. Dass ein Schnitt eine Funktion unter 50 Zeilen bringt, ist **angenommen**, nicht gemessen. Aufwand: S = Teile verschieben, M = Hook oder Zustand umziehen, L = keiner eingestuft. Testnamen sind ohne Endung; gefunden über die Importe der Moduldatei (nicht über Abdeckung gemessen).

### Top 5 nach Nutzen

1. `Klausurvorbereitung` + `Ueben`: ein gemeinsamer Hook beseitigt doppelte Ablauflogik (M).
2. `Meldungsliste`: Datenzugriff aus der Ansicht (M).
3. `Uebersprungen`: doppelter Zeilenblock (S).
4. `Melden`: CCN 14, knapp unter der Ratschen-Grenze 15 (M).
5. `Reihenfolge`: Zieh-Logik wird einzeln prüfbar (M).

## (a) zerlegen lohnt (nach Nutzen)

| Funktion | Datei:Zeile (unter `neu/`) | Zeilen | CCN | Aufwand | Grund und Schnitt | Betroffene Tests |
|---|---|---|---|---|---|---|
| `Klausurvorbereitung` | src/schirme/Klausurvorbereitung.tsx:88 | 68 | 5 | M | Zieht, bucht und bietet Serien fast gleich wie `Ueben` (`zieheNaechste`, `useEffectEvent`, `aufErgebnis`). Schnitt: gemeinsamer Hook `useZiehung(zieher, ausloeser)`. | klausurvorbereitung.faelle, ueben.faelle, gekonnt.faelle |
| `Ueben` | src/schirme/Ueben.tsx:39 | 51 | 4 | M | Gegenstueck zu `Klausurvorbereitung`; im selben Zug erledigen (eine Aenderung, zwei Funktionen). | ueben.faelle, gekonnt.faelle |
| `Meldungsliste` | src/schirme/Meldungsliste.tsx:143 | 73 | 10 | M | Laden, Nachladen, Statuswechsel und Effekt liegen in der Ansicht (CCN 10). Schnitt: Hook `useMeldungen(schluessel, filter, sende)`. | meldungen.jsdom, Meldungsliste.faelle, startseite.jsdom |
| `Uebersprungen` | src/schirme/Markiert.tsx:155 | 74 | 4 | S | Zwei fast gleiche `Item`-Bloecke (Art / Frage). Schnitt: `UebersprungenZeile`. | gekonnt.faelle, Markiert.faelle |
| `Melden` | src/schirme/Melden.tsx:36 | 75 | 14 | M | CCN 14 (Grenze 15): Zustand, Versand und Anzeige gemischt. Schnitt: `MeldeStatus` + Hook `useMeldung`. | Melden.faelle, Karteikarte.faelle, gekonnt.faelle |
| `Reihenfolge` | src/fragetypen/Reihenfolge.tsx:26 | 76 | 4 | M | Zieh-Logik (`einfuegestelle`, `lasseLos`, Pointer-Zustand) mitten im Bauteil. Schnitt: Hook `useZiehSortieren` + Zeilen-Bauteil. | Reihenfolge.faelle, register.faelle |
| `App` | src/App.tsx:126 | 68 | 10 | M | Routing (`wechsle`, `geheZu`, hashchange) und Lauf der Tagesserie vermischt. Schnitt: `useRoute`, `useSerienLauf`. Reihenfolge der Effekte beachten. | 27 Testdateien importieren `App` (u. a. schnappschuss, ohnepool, zuschauer) |
| `Karteikarte` | src/schirme/Karteikarte.tsx:45 | 60 | 13 | M | CCN 13: Buchen (`tu`, `kannIchSchon`) neben Zeichnen. Schnitt: Hook `useKartenbuchung`. Kernpfad, darum vorsichtig. | Karteikarte.faelle, karte.jsdom, ueben.jsdom, gekonnt.faelle, rueckseite.jsdom, schalter.jsdom |
| `UebenKarte` | src/schirme/Ueben.tsx:139 | 54 | 14 | S | CCN 14: verschachtelte Dreifach-Verzweigung mit Callbacks im JSX. Schnitt: Zufalls-Zweig als eigenes Bauteil. | ueben.faelle, gekonnt.faelle |
| `Fragenseite` | src/schirme/Karteikarte.tsx:257 | 55 | 12 | S | CCN 12 durch viele Herkunfts-Merkmale. Schnitt: `Merkmalzeile`. | Karteikarte.faelle, karte.jsdom, rueckseite.jsdom |
| `Rechner` | src/schirme/Rechner.tsx:36 | 73 | 2 | M | Rechenzustand und Tastenbehandlung sind reine Logik im Bauteil. Schnitt: Hook `useRechner` (oder Reducer in `kern/`). | Rechner.faelle, rechner.jsdom |
| `Tagesserie` | src/schirme/Tagesserie.tsx:26 | 79 | 7 | S | Drei Ansichten (leer, Ergebnis, Lauf) in einer Funktion; laengste ueberhaupt. Schnitt: `SerieErgebnis`, `SerieLeer`. | tagesserie.jsdom, schalter.jsdom |
| `Generator` | src/fragetypen/Generator.tsx:19 | 76 | 9 | S | Eingabefeld und Loesungsblock inline, `urteil.every` doppelt. Schnitt: `GeneratorFeld`, `GeneratorUrteil`. Auch von `Zufallskarte`/`AufgabenKarte` genutzt. | auswahl.faelle (dazu zufallskarte.faelle, RechenGenerator.faelle ueber die Aufrufer – angenommen) |
| `Auswertungsschirm` | src/schirme/Simulation.tsx:396 | 77 | 2 | S | Drei unabhaengige Karten. Schnitt: `JeAufgabe`, `FragenUeberblick`. | simulation.faelle, glossartip.jsdom, schalter.jsdom, typhilfe.jsdom |
| `Plan` | src/schirme/Netzplan.tsx:98 | 69 | 1 | S | Pfeil-SVG und Knoten sind zwei eigene Teile. Schnitt: `Pfeile`, `Knoten`. | netzplan.faelle |
| `Statistik` | src/schirme/Statistik.tsx:35 | 66 | 7 | S | Gebietstabelle ist abgeschlossen. Schnitt: `Gebietstabelle`. | statistik.faelle |
| `Rechenassistent` | src/fragetypen/Rechnen.tsx:46 | 63 | 4 | S | `InputGroupInput` und `Input` tragen dieselben Props doppelt. Schnitt: `SchrittFeld`. Kleiner Nutzen. | Rechnen.faelle, register.faelle |

## (b) begründet lassen

| Funktion | Datei:Zeile (unter `neu/`) | Zeilen | CCN | Grund | Tests |
|---|---|---|---|---|---|
| `Kreuztabelle` | src/fragetypen/Tabellen.tsx:103 | 72 | 6 | JSX-Tabelle, Logik nur `kippe`. | auswahl.faelle, register.faelle |
| `werte` | src/kern/rechner.ts:156 | 71 | 3 | Rekursiver Abstiegsparser; die inneren Funktionen teilen `pos`. Auslagern hiesse Zustand durchreichen. | rechner.test, rechner.gleichheit, eigenschaften |
| `genDatenmengen` | src/kern/generatoren.ts:342 | 70 | 6 | Fuenf lineare Varianten aus Text und Rechnung, keine geteilte Logik (CCN 6). | generatoren.gleichheit, generatoren.k3, generator.gleichheit |
| `Lueckentext` | src/fragetypen/Lueckentext.tsx:31 | 68 | 6 | Zwei Darstellungen desselben Feldes, ueberwiegend JSX. | Lueckentext.faelle, register.faelle |
| `Simulation` | src/schirme/Simulation.tsx:44 | 67 | 3 | Ablauf liegt schon im Reducer `kern/simablauf.ts`; es bleiben Uhr, Lernstand und drei Rueckgaben (CCN 3). | simulation.faelle, schalter.jsdom |
| `Kalkulation` | src/fragetypen/Rechnen.tsx:131 | 67 | 4 | JSX-Tabelle. | Rechnen.faelle, register.faelle |
| `genSubnetting` | src/kern/generatoren.ts:93 | 64 | 5 | Drei lineare Varianten, ueberwiegend Loesungstexte. | generatoren.gleichheit, generatoren.k3, generator.gleichheit |
| `Trace` | src/fragetypen/Tabellen.tsx:30 | 62 | 7 | JSX-Tabelle. | auswahl.faelle, register.faelle |
| `Startschirm` | src/schirme/Simulation.tsx:135 | 57 | 4 | Flacher JSX-Baum; `Historie` ist schon ausgelagert. | simulation.faelle |
| `Planungstabelle` | src/schirme/Gantt.tsx:106 | 57 | 1 | Tabelle (CCN 1). | gantt.faelle |
| `Zufallskarte` | src/schirme/Zufallskarte.tsx:21 | 57 | 5 | Flacher JSX-Baum, zwei kurze Zustaende. | zufallskarte.faelle, rechnereinbindung.jsdom |
| `AufgabenKarte` | src/schirme/RechenGenerator.tsx:99 | 55 | 2 | Kartenlayout ohne Logik (CCN 2). | RechenGenerator.faelle |
| `evalFormel` | src/kern/rechenaufgabe.ts:31 | 55 | 9 | Parser mit geteiltem Zustand wie `werte`. Moeglich waere nur, die Zerlegung in Token auszulagern (S, kleiner Nutzen). | generatoren.gleichheit |
| `LernstandDatei` | src/schirme/Einstellungen.tsx:267 | 54 | 4 | Drei kurze Handler plus Formular; Rueckfrage schon ausgelagert. | Einstellungen.faelle |
| `Abschnitt` | src/schirme/Fehlerdeck.tsx:75 | 54 | 4 | Liste mit einer Zeilenart, JSX. | fehlerdeck.faelle |
| `RechenGenerator` | src/schirme/RechenGenerator.tsx:29 | 53 | 5 | Wenig Logik, Karte schon ausgelagert; 3 Zeilen ueber der Grenze. | RechenGenerator.faelle |
| `erzeugeTabSperre` | src/kern/lernstandort.ts:175 | 53 | 1 | Fabrik mit geteiltem Zustand (`gen`, `lebt`, `warten`), CCN 1; Auftrennen gefaehrdet die Sperr-Reihenfolge. | lernstandort.test, zuschauer.jsdom, useLernstand.jsdom |
| `Trefferliste` | src/schirme/Glossar.tsx:131 | 52 | 4 | Zwei Listenzweige, 2 Zeilen ueber der Grenze. | glossar.faelle |
| `Bloecke` | src/schirme/Spickzettel.tsx:40 | 51 | 1 | Verteiler je Blockart, JSX; 1 Zeile ueber der Grenze. | Spickzettel.faelle |

## Nebenbefund (nicht in der Zählung)

`Trace`, `Kreuztabelle` (`fragetypen/Tabellen.tsx`), `Kalkulation` (`Rechnen.tsx`) und `Lueckentext` tragen denselben Lösungskasten (`div` mit Rahmen und Überschrift in `b`). Daneben gibt es `fragetypen/RichtigWaere.tsx` mit festem Titel „Richtig wäre“. Ein Titel-Parameter dort würde die vier Kopien ersetzen (S). Die vier Funktionen blieben damit voraussichtlich über 50 Zeilen (angenommen).
