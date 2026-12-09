# Plan E3: Fehler-Deck auf Wissenspunkte (A112)

Stand 08.12.2026, Leitung 10 (gmail), Opus. Gilt für den Bau (Sonnet). Grundlage: `docs/plaene/PLAN_UEBEN_EINSTIEG.md`
(Ziel, Formel, Etappen), `docs/plaene/WISSENSPUNKTE_PILOT_M05.md` (Pilot E2, Zahlen), `pool/wissenspunkte/M05.json`.

## Ziel
Ist eine Fehler-Deck-Karte mit Wissenspunkt fällig, kommt nicht dieselbe Frage wieder. Stattdessen kommt eine **andere Frage
desselben Punkts**, die zur aktuellen Auswahl passt. Ist der Punkt sicher, verlässt die Karte das Deck und das Original kehrt in den Pool zurück.
Fragen ohne `wissenspunkt` (heute alles außer M05) verhalten sich **genau wie heute**.

## Entscheide (Nutzer)
| Datum | Frage | Entscheid |
|---|---|---|
| 07.12. | Formel | Gutschrift = Typpunkte × Nähe (kern 1, rand 0,5); sicher bei Gutschrift ≥ Ziel = max(2, Typpunkte der falschen Frage); Rhythmus 1/3/7 Tage; falsche ähnliche Frage → Gutschrift 0, Tag 1 |
| 07.12. | Zählt eine ähnliche Frage mehrfach? | nein, jede einmal |
| 08.12. | Zähler „Fehler-Deck fällig“ nach Auswahl? | nein, **gesamt** lassen (A113 verworfen) |
| 08.12. | Deck-Eintrag | **ein Eintrag je Frage** (wie heute; zwei falsche Fragen im selben Punkt = zwei Einträge) |
| 08.12. | Kein Gegenstück in der Auswahl | „prüfen wo diese fälle auftreten können und dort für diesen fall fragen neu schreiben“ → siehe „Lücken je Thema“ |
| 08.12. | Liste „fehlende Fragen“ | **nur im Werkzeug** (`tools/wissenspunkte_pruefen.py --bericht`), nicht in der App |
| 08.12. | Austritt einer Punkt-Karte | **nur wenn der Punkt sicher ist** (Gutschrift ≥ Ziel). Ein Treffer auf das Original selbst (Pool, Tagesserie) verschiebt nur den Rhythmus |
| 08.12. | Kein freies Gegenstück | **Karte wartet** (wird übersprungen), das Original kommt nie aus dem Deck |

## Messungen (Grundlage)
| Befund | Befehl/Datei |
|---|---|
| Deck = `Record<id, {streak, due}>`; `fdOnWrong` (Tag 1, M09: 0), `fdOnCorrect` (3/7 Tage, raus bei `fdStreakWeg` = 3), `fdDue` | `neu/src/kern/lernen.ts` 215–245, `tabellen/konfig.ts` 24–29 |
| Deck-Zug: `faelligeAusDeck(k, passt)` – existiert, `passt`, nicht unter letzten 10, nicht gekonnt; jede 5. Ziehung | `neu/src/kern/ziehen.ts` 112–145 |
| Üben übergibt `passt = uebenUndAuswahl` (Teil ∧ (Gebiet ∈ G ∨ Thema ∈ T)) | `neu/src/schirme/Ueben.tsx` 34–35, `kern/auswahl.ts` 96 |
| Verbuchen: `bucheDeck` ruft `fdOnCorrect`/`fdOnWrong` nach `frage.id`; Aufruf aus `huelle/useLernstand.ts` 55 mit `VerbuchOptionen` | `neu/src/kern/verbuchen.ts` 48–85 |
| Zug trägt `herkunft`; `uebenablauf.ts` reicht sie ins Ergebnis weiter | `ziehen.ts` 82, `uebenablauf.ts` 35/58/177 |
| Stand-Prüfung Deck: `istObjekt ∧ istZahl(streak) ∧ istZahl(due)`, `siebe` behält Objekte ganz | `neu/src/kern/stand.ts` 203, 209ff |
| Pool kommt ganz durch (`lies` prüft nur Pflichtfelder) → `wissenspunkt` ist zur Laufzeit da, im Typ fehlt es | `neu/src/daten/laden.ts`, `daten/frage.generiert.ts` (kein Treffer `wissenspunkt`) |
| Typpunkte je Fragetyp (mc 1, zuordnung 2, erklaeren 3 …) | `neu/src/kern/tabellen/fragetypen.ts` |
| M05: 61 Fragen, 11 Punkte, alle Gebiet A3, alle AP1-Wichtigkeit > 0; Punkte kreuzen Themen (kvp-anwenden 3 Themen, qm-grundbegriffe 2) | python über `pool/pool_m*.json` (Leitung 08.12.) |
| Engste Auswahl (nur das Thema von X): **4 von 61** Fragen ohne genug Gegenstück – M05-604, M05-770 (kvp-anwenden, 0 von 2), M05-705, M05-951 (qm-grundbegriffe, 1 von 2) | dieselbe Messung |

## Lücken je Thema (Nutzer-Entscheid 08.12.)
Erledigt von der Sitzung `m05-gegenstuecke` (08.12., Commit `0cb1ecc` auf Zweig `claude/admiring-thompson-8244ab`, NICHT auf main – die Pool-Änderung braucht den v2-Bau und kommt mit dem E3-Release; die Bau-Leitung übernimmt den Zweig zuerst per `cherry-pick -n`). Neue Fragen M05-122 bis M05-125: `tools/wissenspunkte_pruefen.py` bekommt den
Befund „im eigenen Thema nicht erreichbar“ (`--bericht`, `--pruefe`, Wächter 4e20 rot), und für die vier Fälle werden neue M05-Fragen
geschrieben. Damit gilt als Invariante, die der Wächter hält: **jede Frage mit Punkt hat im eigenen `thema` genug Gegenstücke.**
E4 (Ausrollen je Modul) erbt diese Prüfung, es kommt kein Modul ohne geschlossene Lücken.
Fälle, die die Invariante nicht abdeckt (Gegenstücke sind gekonnt oder liegen unter den letzten 10; seit A120 nicht mehr: „haben einen eigenen Eintrag“ – andere Deck-Karten desselben Punkts dienen als Ersatz, Nutzer-Entscheid 08.12.): Die **Karte wartet**
(Nutzer-Entscheid 08.12.), das Original kommt nicht. Gemessen: 61 von 61 Zielen sind erreichbar, und kommen Gegenstücke, erreicht jede M05-Karte
ihr Ziel spätestens mit dem 3. Treffer (0 von 61 Ausnahmen, python, Leitung 08.12.).

## Bau

### 1. Schema und Typ (Pflicht, aus E2 offen)
- `tools/build_schema.js`: Feld `wissenspunkt` = `{type: "object", required: ["id", "naehe"], additionalProperties: false,
  properties: {id: S(1), naehe: {enum: ["kern", "rand"]}}}`, optional, in den gemeinsamen Eigenschaften (neben `verweis`).
- `node tools/build_schema.js` → `tools/schema/frage.schema.json` und `neu/src/daten/frage.generiert.ts` neu (beide GENERIERT,
  nicht von Hand). Danach `node tools/validate_schema.js` OK, `tsc` grün.
- Optional: der Wächter in `tools/wissenspunkte_pruefen.py --pruefe` kann bleiben, weil er mehr prüft als das Schema (Kennung in der Punkt-Liste).

### 2. Punkt-Liste in die App
- `neu/src/daten/pooldaten.ts`: `import.meta.glob("@pool/wissenspunkte/*.json", { eager: true })` im Pool-Chunk (NICHT im Einstieg).
- `neu/src/daten/laden.ts`: `punktTitel(id): string | undefined`, das erst nach `ladePool()` gilt (⛔ `modulebene.test.ts`: nichts auf Modulebene lesen).
- `nachPunkt(id): readonly Frage[]` als Index, der beim Laden gebaut wird (wie `nachId`).

### 3. Deck-Eintrag
`DeckEintrag` (`kern/lernen.ts` und `kern/stand.ts` 43, beide gleich) bekommt zwei **optionale** Felder:
`gut?: number` (Gutschrift) und `gez?: string[]` (schon gutgeschriebene Frage-IDs).
- Keine `STAND_VERSION` 4, keine Migration: Fehlen heißt 0 bzw. leer. Alte Einträge zu M05-Fragen werden ab der nächsten
  Fälligkeit nach Punkt behandelt, weil der Punkt **zur Laufzeit aus der Frage** gelesen wird und nicht im Eintrag steht.
- `stand.ts` Regel `fehlerDeck`: zusätzlich `gut` fehlt oder `istZahl`, `gez` fehlt oder eine Liste aus Texten. Test: ein Stand
  der Fassung 3 ohne die Felder lädt **ohne** Reparatur-Meldung. Ein Stand mit den Feldern übersteht Speichern und Laden unverändert.

### 4. Ziehen (`kern/ziehen.ts`)
Neue reine Funktion `deckKandidat(k, passt, id): string | null` für eine fällige Karte `id`:
0. Nur wenn `Ziehkontext.punktDeck === true` – das setzt **allein Üben** (`Ueben.tsx` `zieheImUeben`). Die Klausur (`kern/klausur.ts` 176/186,
   ihr Ergebnis baut sie in Zeile 199 selbst) und alle anderen Aufrufer ziehen wie heute (pruefer Fund 1).
1. Hat die Frage keinen `wissenspunkt`, liefert sie `id` (heute). Ist die Karte K selbst gekonnt (`istGekonnt`), liefert sie `null` (pruefer Fund 3).
2. Sonst sind die Gegenstücke = `nachPunkt(P)` ohne `id`, ohne `gez`, ohne gekonnte Fragen,
   ohne die letzten 10. **Jedes Gegenstück muss `passt(f)` erfüllen** (`uebenUndAuswahl` aus Üben, Pflicht laut Brief, weil Punkte
   Themengrenzen kreuzen). Erst `kern`, dann `rand`. Innerhalb davon zieht `rng`.
   **A120 (Nutzer-Entscheid 08.12.):** Fragen ohne eigenen Deck-Eintrag zuerst; gibt es keine, dürfen andere Deck-Karten desselben
   Punkts Gegenstück sein (sonst blockierten sich z. B. M05-123 + M05-604 dauerhaft). Die Antwort bucht dann beide Karten
   (`bucheGegenstueck` + `bucheEigeneKarte`, `kern/ziehen.ts` `gegenstuecke`).
3. Gibt es kein Gegenstück: `null` – **die Karte wartet** (Nutzer-Entscheid 08.12.), das Original kommt nicht.
- `faelligeAusDeck` liefert die fälligen Karten, für die `deckKandidat` nicht `null` ist. Der Zug liefert `id = Kandidat` und
  ein neues Feld **`fuer = Karte`** (`Zug.fuer?: string`, nur bei `herkunft: "fehlerdeck"`).
- ⛔ `faelligImUeben` (Zähler) bleibt bei `uebenPasst`: Der Zähler bleibt nach Nutzer-Entscheid gesamt, je Karte und nicht je Kandidat.

### 5. Durchreichen
`uebenablauf.ts`: Das Ergebnis `art: "pool"` bekommt `fuer`, und `fuer` wird in `VerlaufEintrag` (24–28, Reducer 85–94) **abgelegt**, sonst ist es
bei der Antwort weg (pruefer Fund 4). Gebucht wird in `UebenKarte` (`Ueben.tsx` 122–124) nur bei `istLive`; das verhindert schon heute eine Doppelbuchung
beim Zurückblättern. `buche` bekommt eine Hülle, die `deckFuer` mitgibt (`schirme/useKartenbuchung.ts` 47 gibt heute nur `keinFehlerDeck` weiter)
→ `useLernstand.ts` 55 → `VerbuchOptionen.deckFuer?: string`.
Andere Aufrufer (Tagesserie, Simulation, gekonnt, Generator) geben nichts weiter, dort bleibt das Verhalten von heute.

### 6. Verbuchen (`kern/verbuchen.ts` `bucheDeck`, Regeln in `kern/lernen.ts`)
Neue Regeln in `lernen.ts` neben `fdOnCorrect`/`fdOnWrong`: `fdPunktRichtig(deck, karte, frage, now)` und `fdPunktFalsch(deck, karte, now)`.
- `deckFuer = K` und `K ≠ frage.id`:
  - richtig: wenn `frage.id ∉ gez`, dann `gut += Typpunkte(frage) × (kern 1 | rand 0,5)` und `gez.push(frage.id)`. Danach `streak + 1`,
    `due` wie bei `fdOnCorrect` (3, dann 7 Tage). Ist `gut ≥ max(2, Typpunkte(Original K))`, wird **K gelöscht** (sicher).
  - falsch: K → `gut 0`, `gez []`, `streak 0`, `due now + 1 Tag` (M09 wie heute über `fdTage`). Die falsche Frage selbst bekommt
    wie heute einen eigenen Eintrag (Entscheid „je Frage“).
  - „halb gewusst“ (`keinFehlerDeck: true`, `korrekt: false`, `verbuchen.ts` 179): setzt K zurück wie falsch, bekommt aber **keinen** eigenen
    Eintrag (wie heute: die Mitte setzt einen Eintrag zurück, legt aber keinen an; pruefer Fund 5).
  - Fehlt `deck[K]` beim Antworten (inzwischen gekonnt oder in einem zweiten Tab gelöscht), passiert nichts, es wird kein Eintrag neu angelegt (pruefer Fund 7).
- Antwort auf das **Original K selbst**, wenn K einen Punkt hat (normale Pool-Ziehung, Tagesserie `tagesserie.ts` 123/126): richtig → `streak + 1`,
  `due` 3/7 Tage, aber **kein Austritt** über `fdStreakWeg` (Nutzer-Entscheid 08.12. „nur wenn Punkt sicher“). Falsch → wie heute `fdOnWrong`.
  `fdOnCorrect` bekommt dafür keinen Sonderfall, sondern `bucheDeck` ruft für Karten mit Punkt `fdPunktOriginalRichtig` auf (pruefer Fund 2).
- `deckFuer` fehlt oder `= frage.id`, und die Frage hat keinen Punkt: genau wie heute (`fdOnCorrect`/`fdOnWrong`).
- Ziel wird nie gespeichert, sondern aus dem Original berechnet (eine Quelle).

### 7. Fehler-Deck-Schirm (`neu/src/schirme/Fehlerdeck.tsx`, `kern/fehlerdeck.ts` `deckStand`)
- `DeckEintrag` (Anzeige) bekommt `punkt?: {id, titel, gut, ziel}`. Zeile zeigt den Punkt-Titel und „Gutschrift 1 von 2“.
- Hinweistext einmal oben, wenn ein Punkt-Eintrag da ist: „Wiederholt wird mit anderen Fragen zum selben Wissenspunkt.“
- Keine Liste „fehlende Fragen“ (Entscheid: nur Werkzeug).

### 8. Tests (vitest, alle neu außer wo genannt)
| Test | Hält fest |
|---|---|
| `kern/fehlerdeck.auswahl.test.ts` (erweitern) | jede Deck-Ziehung, **auch jedes Gegenstück**, erfüllt `uebenUndAuswahl`. Gegenprobe mit `uebenPasst` sieht Gegenstücke außerhalb (sonst beweist der Test nichts) |
| `kern/deckpunkt.test.ts` | Gegenstück statt Original; kern vor rand; ohne `gez`/gekonnte/letzte 10; eigene Einträge nur, wenn kein freies Gegenstück (A120); Karte gekonnt → `null`; kein Gegenstück → `null` (wartet, nie das Original); Fragen ohne Punkt unverändert |
| `kern/verbuchen.punkt.test.ts` | Gutschrift (mc kern 1, zuordnung rand 1), einmal je Frage, sicher → gelöscht, falsch → 0 und Tag 1, halb gewusst → zurück ohne eigenen Eintrag, `deck[K]` fehlt → nichts, Original 3× richtig → bleibt im Deck, M09 Tag 0, ohne Punkt unverändert |
| `kern/klausur.test.ts` (bestehend, plus 1 Fall) | Klausur zieht eine fällige M05-Karte als Original (`punktDeck` nicht gesetzt) |
| `kern/stand.test.ts` (erweitern) | Fassung 3 ohne Felder lädt ohne Reparatur, mit Feldern verlustfrei |
| `schirme/Fehlerdeck.test.tsx` (erweitern) | Punkt-Titel und Gutschrift sichtbar |
| bestehend | `test_logik.js` FD-Fälle, `einstieg.test.ts`, `modulebene.test.ts` grün |

## Zerlegung des Baus (Sonnet)
| Teil | Dateien | Sitzung |
|---|---|---|
| A Kern | `tools/build_schema.js` + Generate, `daten/pooldaten.ts`, `daten/laden.ts`, `kern/lernen.ts`, `kern/stand.ts`, `kern/ziehen.ts`, `kern/uebenablauf.ts`, `kern/verbuchen.ts`, `huelle/useLernstand.ts`, `schirme/Ueben.tsx`, `schirme/useKartenbuchung.ts` (ggf. `Karteikarte`) + Tests 1–4 und Klausur-Fall | Worktree A |
| B Schirm | `kern/fehlerdeck.ts` (`deckStand`), `schirme/Fehlerdeck.tsx` + Test 5 | Worktree B, gegen die Eintragsform aus Abschnitt 3 (`gut?`, `gez?`) und `punktTitel` aus 2. B legt eine eigene Hilfsattrappe an, falls A noch fehlt |
| Pool | neue M05-Fragen + Werkzeug | läuft schon (`m05-gegenstuecke`) |

Die Leitung übernimmt per `cherry-pick -n`, baut `v2` (`cd neu && npx vite build`, `git add -A v2`), fährt einen vollen `check.sh` und macht
einen Commit und einen Push. **Release** (Version-Bump) vorher beim Nutzer erfragen: Pool und App ändern sich, also ein Release für beides.
Danach Live-Prüfung im eingebauten Browser: eine M05-Frage falsch beantworten, Uhr per Test-Stand vorstellen, das Gegenstück erscheint,
der Schirm zeigt den Punkt.

## Gegenprüfung
`pruefer` (Opus, frischer Kontext, 08.12.): 7 Funde, alle eingearbeitet. Fund 1 Klausur → Schalter `punktDeck`, Fund 2 zwei Austrittsregeln → Nutzer-Entscheid
„nur wenn sicher“, Fund 3 gekonnte Karte, Fund 4 Ablage von `fuer`, Fund 5 „halb gewusst“, Fund 6 Rückfall → Nutzer-Entscheid „Karte wartet“, Fund 7 Eintrag fehlt.
Ohne Befund: optionale Felder überstehen `siebe`/`jsonKopie`, Filter und Gesamtzähler, Schema-Eintrag.

## Nicht in E3
- E4 Ausrollen (M06 zuerst), je Modul eine Sitzung. Prüfung „im eigenen Thema erreichbar“ gilt dort ab Tag 1.
- Gutschrift aus normalem Üben (ohne Deck-Zug) – bewusst nicht: nur ein Deck-Zug schreibt gut (eine Quelle, kein Doppelzählen).
