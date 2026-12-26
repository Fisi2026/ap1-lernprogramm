# Plan: alte App in `referenz/` ablösen – Messungen und Prüfungen (Entwurf 17.12.2026, L80)

**Auftrag (Nutzer 17.12.2026):** „plane messungen was genau daran hängt und wie wir das ändern oder ob einige test und überprüfungen davon sogar einfach weg können“.
**Ausgangsmessung (L80, Grep `altQuelle\(|referenz/` über `neu/src`, `tools`, `check.sh`, `tests`, `.github`):** 135 Fundstellen in 63 Dateien.
Davon echt abhängig: 17 `*.gleichheit.test.ts` (auswahl, bewertung, freitext, generator, generatoren, glossartip, lernen, markiert, pruefung, rechner,
schalter, tabellen/daten, tabellen/tabellen, tagesserie, typhilfe, validierung, verbuchen), außerdem `testhilfe/altquelle(.test).ts`, `daten/bestand.test.ts`,
`validierung.faelle.test.ts`, `zahlen.faelle.test.ts`, `generatoren.k3/.mutanten.test.ts`, `testhilfe/eingabe.treiber.ts`; `check.sh` 14 Stellen; `tools/` ~20 Stellen.
In `neu/src/kern/*.ts` (App-Code) stehen laut Augenschein nur Herkunftskommentare – **M1 muss das belegen**.
**Anlass:** Jede gewollte Abweichung von der alten App kostet Ausnahmen in mehreren Tests (K2 14.10., Subnetting → A3 17.12.); `referenz/logik.js` ist per
Prüfsumme eingefroren (`neu/src/testhilfe/altquelle.test.ts`, Ausnahme nur per Nutzer-Entscheid 18.10.2026).

## Stufe 1 – Messen (nur lesen, eine Worktree-Unter-Sitzung, Sonnet reicht; Ergebnis `_to_delete/helfer/referenz/befund.md`)

| Nr. | Messung | Befehl / Weg | Ergebnis je Zeile |
|---|---|---|---|
| M1 | Laufzeit-Abhängigkeit: importiert irgendetwas außerhalb von Tests `referenz/` oder `altQuelle`? | Grep `import|require` mit `referenz|altquelle` in `neu/src` ohne `*.test.*`/`testhilfe`; `npx vite build` und Bündel nach `logik` durchsuchen | Datei · Kommentar oder Code |
| M2 | Je abhängiger Test: was wird verglichen, wie viele Fälle, Laufzeit | `npx vitest run <datei> --reporter=json` (Anzahl, Dauer); Kopfkommentar lesen | Datei · Tests · Sekunden · verglichene Funktionen |
| M3 | Einzigartige Abdeckung: welche Zeilen deckt NUR der Gleichheitstest | `npx vitest run --coverage` einmal mit, einmal ohne `*.gleichheit.test.ts` (`--exclude`); Differenz je Datei | Datei · Zeilen nur durch Gleichheit gedeckt |
| M4 | Einzigartiger Mutantenwert | letzter Nachtlauf Stryker (GitHub-Artefakt, NIE lokal – Nutzer-Entscheid 16.12.): `killedBy` je Mutant; Mutanten, die nur ein Gleichheitstest tötet | Datei · getötete Mutanten nur durch Gleichheit |
| M5 | Ausnahmen-Last | Grep `NEU_K2|K2_THEMEN|bewusste Abweichung|Ausnahme` in den 17 Dateien; `git log -S` auf diese Listen (wie oft geändert) | Datei · Ausnahmen · Änderungen seit 01.10. |
| M6 | `check.sh` und `tools/`: wozu dient jede Stelle | die 14 Stellen in `check.sh` (warte_ende, `node --check`, styles.css …) und tools (`pool_laden.js`, `schnappschuss.js`, `ungepusht.py`, `qualitaet_ratsche.py`, `sabotage.sh`, `work_dateien.sh`, Wächter 4e14/4e/4f/antimuster/offline/utf8, `umzug_v3_probe.sh`) einzeln lesen | Stelle · Zweck · nötig ohne referenz? |
| M7 | Wird `referenz/` ausgeliefert oder deployt? | `tools/deploy_inhalt.py`, `.github/workflows/*`, Cloudflare-Inhalt (`v2/` only?) | ja/nein mit Zeile |
| M8 | Größe und Dauer | `du -sh referenz`; Anteil der 17 Tests an der vitest-Gesamtdauer (aus M2) | Byte · Sekunden · % |

## Stufe 2 – Einordnen (Leitung, dann AskUserQuestion mit gemessener Empfehlung)

Jeder abhängige Test bekommt GENAU eine Klasse:
- **W – weg:** M3 = 0 einzigartige Zeilen UND M4 = 0 einzigartige Mutanten UND eigene `*.faelle`/Einzeltests decken die Funktion (Datei nennen).
- **G – einfrieren (Gold):** Der Vergleich hat Wert, braucht aber die alte App nicht. Die alte App rechnet die Eingaben EINMAL aus; die Ergebnisse kommen als JSON
  (`neu/src/testhilfe/gold/<name>.json`), der Test vergleicht die neue App gegen das JSON. Gewollte Abweichungen ändern dann das JSON, nicht eine Ausnahmeliste.
- **B – bleibt vorerst:** nur mit Begründung aus M2–M5 (z. B. Zufallsfolgen, die sich nicht sinnvoll einfrieren lassen).
`check.sh`/tools-Stellen: nötig · anpassen · weg (aus M6).

## Stufe 3 – Umbau (parallel nach Dateigruppen; Leitung übernimmt, ein check.sh, ein Commit)

1. Gold-Erzeuger `tools/gold_erzeugen.mjs` (liest `referenz/` ein letztes Mal, schreibt die JSONs; Eingaben aus den heutigen Tests übernehmen).
2. Tests der Klasse G auf Gold umstellen, Klasse W löschen – je Datei **Abgleich alt → neu** (Fälle vorher/nachher gezählt, Regel „Kürzen ohne Funktionsverlust“) + `pruefer`.
3. Gegenprobe: in jedem umgestellten Test einen Sollwert absichtlich verfälschen → rot (Sabotage), zurück → grün.
4. `referenz/` entfernen, `altquelle(.test).ts`, `check.sh`-Stellen und tools nach M6 anpassen; Kommentare „übernommen aus referenz/logik.js“ auf „aus alt-app-final (Tag)“ (der Git-Tag `alt-app-final` bleibt als Quelle).
5. Voller `check.sh`, Nachtlauf-Mutationswert darf nicht fallen (Schwelle 91 %, nicht senken).

## Sofort nötig, unabhängig von diesem Plan (Runde 426)
`referenz/logik.js` zurück auf HEAD und Subnetting → A3 als Ausnahme in den Gleichheitstests führen (Postfach PR 2, Nachtrag 2 L80). Erst wenn dieser Plan
umgesetzt ist, entfallen solche Ausnahmen.

**Preis (angenommen, nicht gemessen):** Stufe 1 eine Unter-Sitzung; Stufe 3 eine Runde mit 3–4 parallelen Sitzungen. Stufe 1 klärt die Zahl.

## Ergebnis M1 (L80, 17.12.2026, gemessen)
Keine Laufzeit-Abhängigkeit: Grep `(import|export|require).*(referenz|altquelle|testhilfe)` in `neu/src` ohne `*.test.*`/`testhilfe/` = 0 Treffer (einziger Treffer `freitext.ts:210` ist ein Parametername `referenz`). Ausgeliefertes Bündel `v2/`: 0 Treffer für `logik.js|alt-app`. Die alte App hängt also nur an Tests, `check.sh` und tools.

## Ergebnis M8/M5 (L80, 17.12.2026, gemessen, Teilmessung)
M8: `referenz/` = 1,6 MB, 26 Dateien (Testdauer-Anteil fehlt noch, kommt aus M2).
M5 (nur Zahl der Fundzeilen `NEU_K2|K2_THEMEN|bewusste Abweichung|Ausnahme`, ohne git-Historie): tabellen.gleichheit 6, tagesserie.gleichheit 3, lernen.gleichheit 3, verbuchen/pruefung/generatoren/freitext je 1, übrige 10 Gleichheitstests 0. Es sind 18 Dateien `*.gleichheit.test.ts` (kurs.gleichheit kam dazu, im Plan stehen 17).

## Ergebnis M7 (L80, 17.12.2026, gemessen)
Grep `referenz` in `.github/workflows/*`, `tools/deploy_inhalt.py`, wrangler/_headers/_redirects/.assetsignore = 0 Treffer; ausgeliefert wird nur `v2/` (siehe M1: 0 Treffer im Bündel). `referenz/` wird nicht deployt.

## Ergebnis M6 Teil check.sh (L80, 17.12.2026, gelesen)
`check.sh` Z. 120–126: `warte_ende` (Datei vollständig geschrieben?) für 6 referenz-Dateien + styles.css vorhanden – nur für referenz selbst da, entfällt mit ihr. Z. 130: `node --check referenz/logik.js` – entfällt mit ihr. Z. 135–137: Schleife über referenz-Module (Lesen/Prüfen, Zweck in Stufe 1 genauer lesen). Z. 449–450: Fingerabdruck über u. a. `referenz/*` – referenz-Teile streichen, Rest bleibt. Z. 532/554: nur Kommentare. **Befund:** keine check.sh-Stelle prüft etwas an der neuen App über referenz; alle entfallen oder schrumpfen mit dem Ordner. Offen in M6: die ~20 tools-Stellen.

## Ergebnis M6 Teil tools (L80, 17.12.2026, gelesen)
- **Nur Kommentare / Doku:** `ci_b5_entwurf.md`, `pool_laden.js` Z. 12, `qualitaet_ratsche.py` Z. 32, `sabotage.sh` Z. 5–6, `ungepusht.py` Z. 29, `4e_versionen.sh` Z. 23, `4f_umbau.sh` Z. 121 (Zählnotiz altQuelle – Ratschenwert prüfen!), `work_dateien.sh` Z. 23/25.
- **Testdaten-Beispiele:** `ungepusht.py` Z. 167–168 (Pfade als Fälle „keine Wirkung beim Lerner“) – Fälle auf andere Pfade umstellen.
- **Prüfen nur die alte App (entfallen mit ihr):** Wächter `antimuster.sh` Z. 6, `offline.sh` Z. 10, `utf8.sh` Z. 6 (referenz-Teil der Liste; pool/neu-Teil bleibt), `umgebung.sh` Z. 131 (eine von drei Proben-Dateien ersetzen).
- **Kopieren die alte App:** `work_dateien.sh` Z. 27–56 (flaches Testverzeichnis für die alten tests/*.js) und `schnappschuss.js` Z. 39 (Schnappschuss der ALTEN App) – messen, ob noch eine Suite/ein Aufruf sie braucht (`grep -rn work_dateien\|schnappschuss.js check.sh tools`).
- **Sperrlisten:** `umzug_v3_probe.sh` Z. 51, `4e14_veroeffentlichung.sh` Z. 24 (`referenz/batches_m09/M09_FAKTEN.md` nie veröffentlichen) – mit dem Ordner streichen.
**Befund:** auch in tools prüft nichts die neue App über referenz. Offen: Aufrufer von work_dateien.sh/schnappschuss.js, dann M2–M4.

## Ergebnis Aufrufer (L80, 17.12.2026, gemessen)
- `work_dateien.sh` wird von `check.sh` (Z. 239–288 `fuelle_work`) und `tools/suite.sh` (Z. 129–130) aufgerufen: es baut das flache Arbeitsverzeichnis für die 9 Suiten `tests/*.js`.
- Die Suiten brauchen fast nur den Pool (`require("./fragen.js")` 5x, `_harness.js` 7x); `_harness.js` lädt KEINE alte-App-Datei (Grep `logik|app_|readFileSync` = 0). **Einzige echte Nutzung:** `tests/test_entkommentiere.js` Z. 166–167 liest die alten `app_*.js` + `logik.js` als „Realbestand (>= 12)“ – dieser Fall muss auf neue Quelldateien umziehen oder entfallen. `tests/_m09fixture.js` Z. 22 nur Kommentar.
- Folge: die Kopierzeilen der alten App in `work_dateien.sh` (Z. 27–56) entfallen bis auf das, was test_entkommentiere braucht.
- `tools/schnappschuss.js` (DOM-Schnappschuss der ALTEN App): Aufruf nur noch in einem Kommentar von `tools/vorlauf.sh` – dort läuft der vitest-Schnappschuss der neuen App. **Kandidat „weg“** (vorher `grep -rn schnappschuss.js` über das ganze Repo bestätigen).

## Ergebnis M2 Teil (L80, 17.12.2026, statisch gezählt: it/test-Aufrufe · Zeilen · Datei; it.each zählt als 1)
```
13 211 kern/generatoren.gleichheit.test.ts
12 258 kern/auswahl.gleichheit.test.ts
12 220 kern/generator.gleichheit.test.ts
11 339 kern/freitext.gleichheit.test.ts
10 260 kern/bewertung.gleichheit.test.ts
10 234 kern/pruefung.gleichheit.test.ts
10 230 kern/lernen.gleichheit.test.ts
9 97 kern/typhilfe.gleichheit.test.ts
9 147 kern/markiert.gleichheit.test.ts
8 99 kern/schalter.gleichheit.test.ts
7 76 kern/tabellen/daten.gleichheit.test.ts
5 136 kern/validierung.gleichheit.test.ts
5 108 kern/tabellen/tabellen.gleichheit.test.ts
4 195 kern/verbuchen.gleichheit.test.ts
4 167 kern/tagesserie.gleichheit.test.ts
3 86 kern/glossartip.gleichheit.test.ts
3 178 kern/rechner.gleichheit.test.ts
2 26 kern/kurs.gleichheit.test.ts
```

## Ergebnis M2 Laufzeit (L80, 17.12.2026, gemessen)
`npx vitest run` nur die 18 Gleichheitstests: 18 Dateien, **265 Tests** grün (mit it.each ausgerollt), **6,4 s** (vitest gesamt im vollen Lauf: 3496 Tests). Zeitersparnis beim Ablösen also klein – Hauptgewinn ist der Wegfall der Ausnahmelisten, nicht die Dauer. Offen: M3 Abdeckung, M4 Mutanten.

## M4 Vorbereitung (L80, 17.12.2026)
Mutation-Workflow: Lauf 50013542980 (17.12. 08:47 UTC) läuft noch; letzter fertiger Lauf 49810542377 (16.12.) = failure. Artefakte für `killedBy` siehe unten bzw. `gh api repos/:owner/:repo/actions/runs/<id>/artifacts`. Stryker-JSON braucht `reporters: ["json"]` – in `neu/stryker*.json` prüfen.
Der fertige Lauf 49810542377 hat keine Artefakte (gh api: leer) – M4 braucht einen grünen Nachtlauf mit json-Reporter.

## Ergebnis tools/schnappschuss.js (L80, 17.12.2026, gemessen)
Kein Aufrufer: Treffer nur in Doku/Plänen; `uebenablauf.ts` und `vorlauf.sh` meinen den vitest-Schnappschuss der NEUEN App (`schnappschuss.jsdom.test.tsx`). Entscheid E043 (24.09.2026): aus check.sh genommen, „läuft so nicht“ (HTML in referenz/). **Klasse W (weg):** `tools/schnappschuss.js` + `tools/dom_referenz.json` + Zeile WERKZEUGE.md Z. 135 – Nutzer-OK in Stufe 2 einholen.
**Erledigt 26.12.2026:** beide Dateien gelöscht (Nutzer-Entscheid 25.12.2026, E099).

## Ergebnis test_entkommentiere (L80, 17.12.2026, gelesen)
`tests/test_entkommentiere.js` prüft `tools/entkommentiere.js` (Kommentar-Stripper der Wächter offline/utf8/antimuster/Rhaus). Nur der Block „Realbestand“ (Z. 164 ff.) nimmt die alten `app_*.js` + `logik.js` (>= 12 Dateien) als Stoff. Ohne referenz: Realbestand auf `neu/src/**/*.ts`/`tools/*.js` umstellen (Stripper kann TS? – messen) oder Block streichen; Rest der Suite bleibt. Zusätzlich klären: Die Wächter offline/antimuster scannen fast nur `referenz/` – ob sie für `neu/` noch etwas prüfen (eigene Ratsche/oxlint?), entscheidet, ob Stripper + Suite überhaupt bleiben.

## Ergebnis Wächter offline/antimuster/utf8 (L80, 17.12.2026, gelesen)
`offline.sh` Z. 10 und `antimuster.sh` Z. 6 scannen NUR `referenz/` → prüfen die neue App gar nicht; mit referenz entfallen (Klasse W) oder auf `v2/`/`neu/src` umziehen (Nutzer-Frage in Stufe 2: braucht die neue App einen Offline-/Antimuster-Wächter, oder deckt oxlint/Ratsche das?). `utf8.sh` Z. 6 prüft auch `pool/*.json` und `neu/src/kern/tabellen/*.ts` → bleibt, nur referenz-Teil der Liste streichen. Damit hängt `tools/entkommentiere.js` + `tests/test_entkommentiere.js` nach dem Ablösen nur noch an utf8.sh (und Rhaus – messen).

## Ergebnis entkommentiere (L80, 17.12.2026, gemessen)
`tools/entkommentiere.js` wird nur über `ohne_kommentare` in `check.sh` Z. 168–175 genutzt, und das rufen laut Kommentar Z. 169 nur `waechter/antimuster.sh` und `waechter/offline.sh` auf – beide scannen nur `referenz/`. (`einstieg.py` hat eine eigene, gleichnamige Python-Funktion, unabhängig.) **Folge:** Ziehen offline/antimuster nicht auf `v2/` um, entfallen mit referenz auch `tools/entkommentiere.js`, `tests/test_entkommentiere.js` (+ Sollwert in sollwerte.env) und `ohne_kommentare` in check.sh – Klasse W, Nutzer-OK in Stufe 2.

## Ergebnis sollwerte.env (L80, 17.12.2026)
`sollwerte.env` Z. 11 `entkommentiere=46` – entfällt mit der Suite. Für schnappschuss/offline/antimuster keine Einträge.

## Ergebnis M3 (Unter-Sitzung referenz-m3m4, 17.12.2026, gemessen; Rohdaten `_to_delete/helfer/referenz/befund.md`, `m3.json`)
`npx vitest run --coverage` einmal mit, einmal ohne `*.gleichheit.test.ts` (3497 bzw. 217 statt 235 Dateien, beide grün). **Nur durch Gleichheitstests gedeckt: 43 Statements (38 Zeilen), 87 Zweige** – in 10 Quelldateien: rechenaufgabe.ts 13 St./16 Zw., freitext.ts 7/8, lernen.ts 7/20, bewertung.ts 6/11, validierung.ts 4/3, pruefung.ts 3/13, generatoren.ts 1/7, markiert.ts 1/6, zufall.ts 1/2, Simulation.tsx 0/1.
**9 der 18 Gleichheitstests decken 0 einzigartige Zeilen/Zweige:** auswahl, glossartip, kurs, schalter, tagesserie, typhilfe, verbuchen, tabellen/daten, tabellen/tabellen (Zuordnung Test → Quelldatei nach Name/Import, angenommen). Die 43 Statements müssen bei W eigene Fälle bekommen oder bei G in den Gold-Daten bleiben.

## Ergebnis M4 (17.12.2026): noch nicht messbar – Artefakt ab BUILD_LOG 428
5 Nachtläufe geprüft (`gh api …/runs/<id>/artifacts`): 0 Artefakte; `mutation.json` ging mit dem Runner verloren. `neu/stryker.config.json` hat schon `coverageAnalysis: perTest` und den json-Reporter, `killedBy` steht also in der Datei.
**Nutzer-Entscheid 17.12.2026 („Schritt ergänzen“):** `.github/workflows/mutation.yml` legt `mutation.json` jetzt als Artefakt `mutation-json` ab (`if: always()`, 14 Tage). Nach dem nächsten Nachtlauf: `gh run download <id> -n mutation-json`, je Mutant `killedBy` → Testdatei, zählen, welche Mutanten nur ein Gleichheitstest tötet (Aufgabe A152). Vorher-Beleg für Mutantenwert: mit `validierung.gleichheit` 96,04 % statt 76,22 % an validierung.ts (BUILD_LOG 211, Kopf `neu/vitest.stryker.config.ts`). Bis M4 vorliegt, ist Klasse W für keinen Test zulässig (Regel Stufe 2).

