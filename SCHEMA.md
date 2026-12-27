# SCHEMA.md – Fragen-Schema des AP1-Lernprogramms (#81)

⚠️ **Seit N37 U3 (27.09.2026, E60):** Die Felder je Typ stehen maschinenlesbar in `tools/schema/frage.schema.json`
(erzeugt von `tools/build_schema.js`); daraus werden die TS-Typen `neu/src/daten/frage.generiert.ts` erzeugt.
Ausfuehrbar prueft `validateFragen` in `neu/src/kern/validierung.ts` (seit N34, vorher `logik.js`); wo Schema und
Kern bewusst verschieden pruefen, haelt `neu/src/daten/schema.deckung.test.ts` fest. Dieses Dokument ist die
menschenlesbare Referenz – **bei Widerspruch gilt das Schema**. Der Pool liegt in `pool/pool_m*.json` (Arrays von Frage-Objekten) und wird ueber
`tools/pool_laden.js` gelesen und geprueft (seit N29 Teil 2; `fragen.js`/`build_fragen.py` entfielen).

Prüfen: `node tools/fragenwerkstatt.js --batch <batch.json>` (neue Fragen, alle Regeln in einem Aufruf) · `node tools/validate_pool.js` (ganzer Pool) · `node tools/pool_query.js idcheck` (IDs) ·
`node tools/validate_batch.js <batch.json>` (neuer Batch gegen Bestand) ·
`node tools/validate_schema.js` (#22: deklaratives JSON-Schema, s. u.).

**Deklaratives JSON-Schema (#22, G1.1):** `tools/schema/frage.schema.json` (Draft-07, pro Typ streng) ist der
maschinenlesbare Spiegel von `L.validateFragen` – GENERIERT aus `tools/build_schema.js` (wie fragen.js: nicht
von Hand editieren, sondern Builder anpassen + `node tools/build_schema.js`). `validate_schema.js` prüft den
gebauten Pool (inkl. gemergter `varianten`) mit **ajv** dagegen; die kanonische `thema`-Enum wird zur Laufzeit aus
`L.THEMA_RELEVANZ` injiziert (driftfrei). Läuft in `check.sh` (nach validate_pool) und im CI. ajv liegt persistent
in `.tooling/` (gitignored, wie jsdom). Bei Schema-Regeländerung: build_schema.js anpassen → neu bauen → check.sh.

## Pflichtfelder (jede Frage)
| Feld | Typ | Regel |
|---|---|---|
| `id` | String | Format `M0X-NNN` (z. B. `M03-742`); eindeutig; Präfix == `modul`. |
| `modul` | String | `M01`…`M08` (`M09` = Unterricht, eigener Bestand). |
| `thema` | String | **Kanonisches Thema**: Schlüssel von `THEMA_RELEVANZ` in `neu/src/kern/tabellen/gebiete.ts`. |
| `gebiet` | String | `A1`…`A5`, `B1`…`B3`, `M9`; ergibt sich aus `THEMA_GEBIET` (gleiche Datei). |
| `typ` | String | Einer der 28 Typen unten. |
| `schwierigkeit` | Integer | 1 Begriff erkennen · 2 verstehen oder ein Rechenschritt · 3 auf einen Fall anwenden · 4 mehrere Angaben abwägen oder mehrschrittig rechnen. |
| `pruefungsteil` | String | `AP1` oder `AP2`, siehe „AP1 oder AP2“. |
| `frage` | String | Aufgabentext. Bei `lueckentext`/`dropdown`: enthält `___`-Platzhalter. |
| `erklaerungKurz` | String | Lösung und Grund in einem bis zwei Sätzen. |

Neue Fragen brauchen zusätzlich `wichtigkeit`, `wissenspunkt`, `erklaerungLang` und `verweis` (`tools/fragenwerkstatt.js` prüft, was sich prüfen lässt).

## Typen und ihre Felder
Kurzfassung von `tools/schema/frage.schema.json` (Stand 23.12.2026), `?` = freiwillig. Bewertet wird in `neu/src/kern/bewertung.ts` und `neu/src/kern/neutypen/`.

| Typ | Felder |
|---|---|
| `mc` | `optionen` (genau 4), `loesungIndex` (ab 0), `distraktorErklaerungen` (4, `""` bei der richtigen) |
| `mehrfach` | `optionen` (Vorgabe 4–6), `loesungIndizes` (2–4), `distraktorErklaerungen`? (bei neuen Fragen Pflicht) |
| `mtf` | `aussagen[]` {`text`, `wahr`}, ab 3 |
| `kreuztabelle` | `zeilen`, `spalten` (je ab 2), `loesung` (Wahrheitswerte je Zeile und Spalte) |
| `szenario2` | `schritt1`, `schritt2` je {`frage`, `optionen`, `loesungIndex`}, `feedback1` |
| `dropdown` | `luecken[]` {`optionen`, `loesung` (Index), `akzeptiert`?}, `freitext`?; so viele `___` wie Lücken |
| `lueckentext` | `luecken[]`, je Lücke die Liste akzeptierter Eingaben; so viele `___` wie Lücken |
| `zuordnung` | `paare[]` [links, rechts], ab 3, `extra`? (überzählige rechte Seiten); bewertet wird der Text, rechts darf doppelt sein |
| `reihenfolge` | `schritte[]` in richtiger Folge, ab 3 |
| `hotspot` | `svg` mit `viewBox`, `zonen[]` {`x`,`y`,`w`,`h`,`richtig`?,`label`?}, genau eine richtig; Zonen liegen im `viewBox` und genau auf einem gezeichneten Rechteck |
| `beschriftung` | `svg`, `ziele[]` {`loesung`}, `labels` |
| `bild` | `svg`, `unterTyp` `mc`, `dropdown` oder `lueckentext` mit dessen Feldern |
| `matrix` | `quadranten` (4), `elemente[]` {`text`, `quadrant`}, `xAchse`?, `yAchse`? |
| `fehlersuche` | `zeilen` (ab 2), `fehlerZeile` (Index) |
| `trace` | `code`, `spalten`, `zeilen`, `folgeformeln`? |
| `konsole` | `aufgaben[]` {`prompt`, `akzeptiert[]`} |
| `baukasten` | `geruest`, `ziele[]` {`loesung`}, `bausteine` |
| `kalkulation` | `kopf`, `zeilen`, `folgeformeln`? |
| `rechenassistent` | `schritte[]`, siehe unten |
| `rechenweg` | `zwischen[]` und `ergebnis` {`id`, `wert`, `punkte`, `toleranz`?, `folge`?}, `einheit`?, `wege`? (weitere richtige Wege), `musterweg`? |
| `freitext`, `erklaeren` | `musterloesung`, `punkteliste`? {`punkte[]` {`id`, `text`, `punkte`, `begriffe`, `paar`?}, `nennungen`?}, `schluesselbegriffe`? {`pflicht`, `kuer`?}; neue Fragen brauchen `punkteliste`. Kernpunkte mit demselben `paar` sind Teile einer Nennung (Ursache und Maßnahme), der erste führt. `erklaeren` speist auch das Glossar |
| `felder` | `spalten`, `zeilen[]` aus Zellen (`fest` oder eine Eingabe mit `art` und `punkte`), `zeilenFrei`? mit `nennungen` |
| `netzplan` | `vorgaenge[]` {`id`, `dauer`, `vorgaenger`}, `abfrage`, `gewichte`, `gegeben`? |
| `gantt` | `zeitachse`, `vorgaenge[]`, `abfrage`, `gewichte`, `gegeben`? |
| `code` | `sprache` `sql` (mit `sql.elemente`) oder `pseudocode` (mit `zeilen`), `musterloesung`, `vorgabe`? |
| `struktogramm` | `bausteine`, `soll`, `alternativ`?, `vorgabe`? |
| `diagramm` | `palette` `er`, `usecase`, `aktivitaet` oder `klasse`, `soll` {`knoten`, `kanten`}, `vorgabe`?, `sammel`? |

**`folgeformeln`** (`kalkulation`, `trace`, seit 25.12.2026): Folgefehler kosten in der Simulation nur einmal.
- Objekt `{"z4s2": "z3s2 * 0.02"}`: Zelle Zeile 4, Spalte 2 folgt aus Zeile 3. Gezählt wird ab 1 in `zeilen`, der Kopf zählt nicht mit.
- Eine Formel bekommt nur eine Zelle, die aus **anderen Zellen** folgt; Zahlen aus der Aufgabe stehen als Zahl darin, mit Dezimalpunkt (`15 %` = `0.15`). Verweisen darf sie auch auf vorgegebene Zahlenzellen.
- Es gelten `+ - * / ( )`, `min(a, b)`, `max(a, b)`, `div(a, b)`, `mod(a, b)`. Textzellen (Liste, Ja/Nein) bekommen keine Formel.
- `node tools/validate_pool.js` rechnet jede Formel mit der Lösung nach und lehnt falsche und im Kreis laufende ab. Es rechnet nur mit den Musterwerten: Zeigt eine Formel auf eine falsche Zelle mit zufällig gleichem Wert, fällt das nicht auf, also von Hand gegenlesen. Gerechnet wird in `neu/src/kern/folgewerte.ts`.

**`rechenassistent`**, zwei Bauformen, das Schema erzwingt genau eine:
- Mindestens zwei Schritte, je Schritt freiwillig `einheit` (steht neben dem Feld).
- *klassisch*: je Schritt {`text`, `loesung[]`} (akzeptierte Schreibweisen).
- *mit wechselnden Zahlen*: die Frage trägt `variablen: {name:{min,max,schritt}}`, je Schritt {`text`, `formel`, `dezimalen`?}. In der Formel gelten `+ - * / ( )`, Variablennamen und `s1..sN` (frühere Ergebnisse).
  Ohne `dezimalen` gelten zwei Nachkommastellen; rundet ein Schritt, muss sein Text das sagen. Gerechnet und mit Toleranz geprüft wird in `neu/src/kern/rechenaufgabe.ts` und `bewertung.ts`.
  Platzhalter in `frage`, `text` und Erklärungen: `{variable}`, `{ausdruck}`, `{ausdruck|N}` für feste Nachkommastellen, z. B. `{preisCent/100|2}`. Variablen dürfen nicht `s1`, `s2`, … heißen.

## Freiwillige Felder (alle Typen)
`erklaerungLang` (Kernsatz, mindestens zwei Zeilen mit „• “, letzte Zeile „Merke: …“) · `verweis` (Fundstelle im Kurs) · `wichtigkeit` {`ap1`, `ap2` je 0–3, `grund`} · `wissenspunkt` {`id`, `naehe` `kern`/`rand`} · `varianten` · `rechner` ·
`tipp` (höchstens 160 Zeichen, Denkweg oder Formel, nie die Lösung; Regeln und Prüfer: `tools/tipp_regeln.js`; nicht in Fällen).

## AP1 oder AP2
**Nicht AP1:** RAID, SQL, Normalformen, Netzwerktopologien (dazu VLAN, NAT/PAT, STP, DHCPv6), IDS/IPS, Netz-Firewall-Regelwerk und DMZ, Primär-, Sekundär- und Tertiärbereich,
Vertragsanbahnung, Struktogramm und PAP, ganz M08. **AP1 ist** dagegen Subnetting (Entscheid 17.12.2026), das einfache ER-Modell (Entscheid 26.12.2026), ebenso Personal Firewall, Patchpanel und Kabellängen.
Bestandsfragen behalten ihren Teil. `wichtigkeit.ap1` ab 1 nur, wenn der Prüfungskatalog genau diesen Stoff nennt (E087); weitere Entscheide: E091, E092.

## Fest vereinbart
- `thema` streng aus der Liste; ein neues Thema zuerst in `THEMA_RELEVANZ` und `THEMA_GEBIET` aufnehmen.
- Schreibregeln und bekannte Fehler: `regeln/pool.md` Abschnitt 9. Vor dem Eintragen: `node tools/fragenwerkstatt.js --batch <datei>`.
