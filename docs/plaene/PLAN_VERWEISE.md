# PLAN A67 – Verweise „Siehe Modul 0X, Abschnitt X.Y“ anklickbar machen

Stand 09.12.2026 · Opus-Plan (Unter-Sitzung, Zweig `claude/plan-a67-verweise-3a6d08`) · **nur Plan, kein Bau**.
Herkunft: Sichtprüfung 03.12.2026 (BUILD_LOG_ARCHIV Eintrag 362, „Kurstext in der App vorgemerkt (A67)“), `aufgaben.json` A67.
Nach dem Nutzer-Entscheid (Abschnitt 5) baut die Leitung in parallelen Sonnet-Sitzungen (Abschnitt 8).

Die Mess-Skripte dieses Plans liegen nicht im Repo (Einweg); jeder Wert nennt seinen Befehl bzw. die Datei.
Ungemessenes ist als **angenommen** markiert.

---

## 1. Ziel

Auf der **Rückseite** der Karteikarte steht heute `Siehe Modul 03, Abschnitt 3.1 – …` als reiner Text
(`neu/src/schirme/Rueckseite.tsx` Z. 79–80). Ziel: Ein Klick auf „Modul 03, Abschnitt 3.1“ zeigt dem Lerner
**den Lehrtext dieses Abschnitts in der App**, mit Rückweg zur Karte, ohne Lernstand oder Kartenstand zu verlieren.

⛔ **Die eigentliche Arbeit ist nicht der Link, sondern der Kurstext:** er ist heute gar nicht in der App (Abschnitt 2.3).
Jeder Weg muss zuerst die acht Kursdateien `01_…md` bis `08_…md` in die App bringen.

---

## 2. Messungen

### 2.1 Verweisformen im Pool (Quelle `pool/*.json` über `tools/pool_laden.js`)

Gemessen mit einem Node-Einwegskript über `laden()` (Fragen + Fälle + Teilaufgaben), Regex auf `verweis`:

| Wert | Messung |
|---|---|
| Fragen / Fälle / Teilaufgaben | 1513 / 9 / 45 |
| Fragen mit `verweis` | **1513 von 1513** (0 ohne) |
| Verweistexte gesamt (Fragen + Teilaufgaben) | **1558**, davon 883 verschiedene |
| Alle beginnen mit | `Modul …` (1558 von 1558) – das „Siehe “ setzt erst `Rueckseite.tsx` davor |
| Zielnummern X.Y gesamt (Regex aus `tools/e3_gegenprobe.py` Z. 90, auch Listen) | **1611** |
| davon auf einen Abschnitt, den es **nicht** gibt | **0** |
| Verweise mit mehreren Modulen („…; DHCP siehe Modul 04, Abschnitt 4.5“) | **10** |
| Verweise mit Liste im selben Modul („Abschnitt 3.1 und 3.3“, „3.1, 3.3 und 3.4“) | **40** |
| Schreibweise „Abschnitte 5.1 und 5.2“ (Plural) | **1** |
| Wort „Kapitel“, „Abschn.“, „Kap.“ | **0** (nur „Abschnitt“: 1571 Vorkommen) |
| Bereiche „3.1–3.4“ / „bis“ | **0** (Regex `\d+\.\d+\s*[–-]\s*\d+\.\d+` ohne Treffer außerhalb der Listen) |
| Unterabschnitte X.Y.Z | **0** – kein Verweis und keine Kursüberschrift hat drei Stufen |
| Text nach Gedankenstrich („Abschnitt 3.1 – Topologie bewerten“) | 1200 Verweise; nur **724** davon finden eine passende H3-Überschrift im Abschnitt (Wortvergleich, normalisiert) |
| Abschnitts-Nennungen in anderen Feldern | `erklaerungLang`: 2 · Teilaufgaben-`verweis`: 45 (in obigen 1558 enthalten) |
| angesprochene Abschnitte | 41 von 42; am häufigsten 3.1 (172), 6.4 (151), 4.5 (111), 1.1 (95), 3.3 (92) |

**Folgerung:** Ein einziges Muster `Modul 0X, Abschnitt(e) X.Y[(, | und ) X.Z]*` deckt alle 1611 Ziele ab; tote Ziele
gibt es heute keine. Feinere Sprünge auf H3 wären nur zu ~60 % (724/1200) sicher zuzuordnen.

### 2.2 Die Kursdateien `0[1-8]_*.md` (Wurzel)

| Wert | Messung (`wc -c`, `grep`, awk über `^## X.Y `) |
|---|---|
| Größe | 510 734 Byte roh (mit `00_Themenuebersicht.md`), 01–08 gzip -9: **177 247 Byte** |
| Abschnitte `## X.Y` | **42**; Länge Median 10 670 Zeichen (7.4), Max 29 990 (3.1), Min 2 070 (6.2) |
| Ankerschreibweise `{#31-…}` an der Überschrift | 25 von 42 tragen eine, 17 nicht – **kein verlässlicher Anker** |
| Inhaltsverzeichnis-Links `](#21-…)` | in 02, 03, 04, 05, 06, 08 (32 `](`-Stellen gesamt, `grep -o "\]("`) |
| Querverweise im Kurstext selbst („Abschnitt 3.2“) | **34**, davon tot **0** (bewacht von `check.sh` 4e2f) |
| HTML im Text | `<details>`/`<summary>` je **154**, `<strong>` 19, `<br>` 8, `<include>`/`<extend>`/`<interface>` 9 (UML-Text in Code) |
| Codeblöcke ```` ``` ```` | 28 (04: 21) · Tabellenzeilen: 1056 · Bilder/Mermaid: **0** |

### 2.3 Wie `neu/` heute den Verweis und Markdown zeigt

| Frage | Befund (Datei) |
|---|---|
| Wo erscheint der Verweis? | Nur in `Rueckseite.tsx` (Z. 43, 79–80), eingebunden einzig in `Karteikarte.tsx` Z. 265 (`grep -rn "<Rueckseite"`). Die Karteikarte steckt in **Üben, Tagesserie, Markiert, Einzelfrage** (`grep -rln "<Karteikarte" neu/src/schirme`); Simulation und Klausurvorbereitung zeigen keine Rückseite. Die 45 Teilaufgaben-Verweise der Fälle rendert `neu/` **nirgends** – A67 deckt sie nicht ab. |
| Ist der Kurs in der App? | **Nein.** `Rueckseite.tsx` Z. 9–12: „DER VERWEIS IST TEXT, KEIN LINK (Nutzer-Entscheid 17.09.2026)“ – die alte App verlinkte die `.md`, beim Lerner 404. Ausgeliefert wird nur `v2/` (`wrangler.jsonc`, `.assetsignore`); `ls v2` zeigt keine `.md`. |
| Gibt es einen Kurs-Bereich? | **Nein.** `BEREICHE` in `neu/src/kern/route.ts` Z. 17–22 kennt 16 Bereiche, keinen Kurs. |
| Markdown-Weg | **Keine Markdown-Bibliothek** (`neu/package.json`: kein react-markdown/remark/marked). Der Spickzettel läuft über einen eigenen Parser `neu/src/kern/spickzettel.ts` (144 Zeilen): Blöcke `ueberschrift`, `zitat`, `liste`, `tabelle`, `absatz`; Inline `text`/`fett`/`kursiv`/`code`. Es fehlen für den Kurs: `<details>`/`<summary>`, Codeblöcke, Links, `<br>`, Überschriftenebenen mit IDs, `{#…}` abschneiden. |
| Wie kommt Markdown in den Bau? | `tools/build_spick.py` erzeugt `neu/src/kern/tabellen/spickzettel.ts` (Zeichenkette) aus `99_Spickzettel.md`; `spickzettel.gleichheit.test.ts` hält beide gleich. Geparst wird **zur Laufzeit** im faul geladenen Schirm (`huelle/faulschirme.ts` Z. 36). |
| Anker/IDs für Abschnitte | Keine – der Spickzettel nutzt ein Accordion ohne IDs. |
| Routing | Hash-Routing über `location.hash` (`route.ts` Z. 9, `huelle/useRoute.ts` Z. 16, 24) – jeder Wechsel ist ein Verlaufseintrag, **Browser-Zurück funktioniert**. Adressen tragen heute nur `frage=ID` als Wert. |
| Was passiert beim Bereichswechsel? | `App.tsx` Z. 196–199 rendert **genau einen** Bereich (`Bereichsgrenze key={bereich}`) – ein Sprung von `#ueben` (ebenso `#serie`, `#markiert`) nach `#kurs` **hängt den Schirm aus**; die gerade gezeigte Karte ist danach weg (Lernstand bleibt, er ist gebucht). `#frage=ID` überlebt, weil die ID in der Adresse steht. |
| Fokus beim Bereichswechsel | `App.tsx` Z. 125–133 (`useTitelUndFokus`): nach jedem Bereichswechsel geht der Fokus auf die h1; der Eltern-Effekt läuft nach dem des Kindes und überschreibt einen Fokus, den ein Schirm selbst setzt (pruefer 09.12.). |
| Offline | Der Service-Worker legt faul geladene Teile vorab ab (`v2/app-sw.js`, u. a. `assets/Spickzettel-….js`) – ein Kurs-Teil wäre ebenso offline da. |
| Bündel | `pooldaten-…js` 3,35 MB, `index-…js` 537 KB, `Spickzettel-…js` 20 KB (`ls -la v2/assets`). Ein Kurs-Teil (~510 KB roh, ~177 KB gzip) liegt in der Größenordnung von `index`, aber **faul geladen** – kein Einfluss auf den Start (angenommen; im Bau messen, Abschnitt 7). |
| UI-Bausteine | `components/ui/dialog.tsx` vorhanden; kein Sheet. |

### 2.4 Was heute schon wacht

`check.sh` 4e2 → `tools/waechter/4e2e_verweise.sh` → `python3 tools/e3_gegenprobe.py --alle`: **FEHLER**, wenn ein
Pool-Verweis auf einen nicht existierenden Abschnitt zeigt; 4e2f (`--intern`) dasselbe für Kurs→Kurs.
Lücken:
- (a) `e3_gegenprobe.py` liest nur `fragen()` (Z. 85) – die 45 Teilaufgaben-Verweise prüft er nicht (heute 0 tot, aber unbewacht).
- (b) Er ordnet alle Ziele eines Verweises dem **ersten** `Modul NN` zu (Z. 98). Bei den 10 Verweisen mit mehreren Modulen wird
  ein totes Ziel im zweiten Modul verschluckt, solange irgendein Ziel Text liefert (Z. 113). Sein Regex (Z. 90) kennt auch
  `bis` und `/` als Trenner und liest nur eine Ziffer je Stelle (Z. 52; heute harmlos, Modul 08 endet bei 8.9: `grep "^## 8\."`).
- (c) Niemand prüft, dass **der App-Parser** dieselben Ziele findet.
- (d) `check.sh doku` lässt jede Wurzel-`*.md` ohne vollen Lauf durch (`check.sh` Z. 272); `tools/ungepusht.py` und
  `4e2b2_ungepusht.sh` Z. 10–11 werten `*.md` als „nicht ausgeliefert“. Das gilt heute schon für `99_Spickzettel.md` und gälte
  dann auch für den Kurs.

---

## 3. Wege mit Preis

Alle drei brauchen den Kurstext in der App. Gemeinsamer Unterbau (in jedem Weg gleich):
`tools/build_kurs.py` erzeugt `neu/src/kern/tabellen/kurs.ts` aus `01…08_*.md` (wie `build_spick.py`, Umwandlung **beim
Bau**, Text bleibt Zeichenkette); ein Kurs-Parser zerlegt ihn **zur Laufzeit** im faul geladenen Teil; jede
`## X.Y`-Überschrift bekommt die feste ID `kurs-X-Y` (aus der Nummer, nicht aus dem Titel – 17 von 42 haben keinen `{#…}`).

| Weg | Was der Lerner sieht | Preis |
|---|---|---|
| **A. Dialog über der Karte + Kurs-Bereich `#kurs=X.Y`** | Klick auf „Abschnitt 3.1“ öffnet einen Dialog mit genau diesem Abschnitt (bei „3.1 und 3.3“ beide untereinander). Schließen = zurück zur Karte, nichts geht verloren. Im Dialog „Ganzes Modul lesen“ → Bereich `#kurs=3.1` (scrollt, hebt hervor). | Zwei Darstellungen (Dialog + Bereich) über **einen** Renderer; +1 Bereich in `route.ts`/`App.tsx`. Größter Bau, aber kein Zustandsverlust (`App.tsx` Z. 196). |
| **B. Nur Kurs-Bereich `#kurs=X.Y`** | Klick springt in den Kurs-Bereich, Ziel gescrollt und hervorgehoben; zurück per Browser-Zurück oder Knopf „Zurück“. | Kleiner als A. Aber: aus `#ueben`/`#serie`/`#markiert` ist **die gezeigte Karte danach weg** (gemessen `App.tsx` Z. 196); Rücksprung landet auf einer neu gezogenen Karte. Tagesserie: `serienLauf` liegt in `App` (überlebt, angenommen – im Bau messen). |
| **C. Nur Dialog (kein Kurs-Bereich)** | Wie A ohne „Ganzes Modul lesen“. | Wie A ohne Bereich. Abschnitte bis 29 990 Zeichen (3.1) im Dialog – Lesen in einem Fenster (angenommen: noch bedienbar mit Rollbereich). Kein Ort, an dem man den Kurs von vorn liest. |
| ~~D. Link auf GitHub (öffentliches Repo)~~ | Externe Seite. | Verlässt die App, nur online (PWA-Offline bricht), GitHub ignoriert `{#…}` (angenommen) → 17+ Sprungziele unsicher; widerspricht dem Grund des Entscheids 17.09. (Link ins Leere). **Nicht empfohlen**, nur der Vollständigkeit halber. |

**Markdown-Renderer – zwei Bauarten (gilt für A–C):**

| Bauart | Preis |
|---|---|
| **R1. Eigener Parser** `neu/src/kern/kursmd.ts`, Modell wie `kern/spickzettel.ts`, ergänzt um `details`, `codeblock`, `link`, Ebenen mit ID, `<br>`/`<strong>` als Inline | Keine neue Abhängigkeit (N41 Lieferkette, `regeln`), voll testbar, gleiche Optik wie Spickzettel. Aufwand ~250–350 Zeilen + Tests (angenommen). Unbekanntes HTML wird **Text**, nie HTML → kein XSS-Weg. |
| R2. `react-markdown` + `remark-gfm` + `rehype-raw` (+ Säuberung) | Weniger eigener Code; aber 3–4 neue Pakete (N41/Scorecard, Renovate), `rehype-raw` nötig für 154 `<details>` → rohes HTML im DOM, Säuberung Pflicht (CSP-Prüfung). Größe +40–60 KB (angenommen, nicht gemessen). |

## 4. Empfehlung (gemessen)

**Weg A mit Renderer R1.**
- A statt B: der Sprung aus Üben hängt die Karte aus (`App.tsx` Z. 196, ein Bereich zur Zeit) – der Lerner liest den
  Verweis aber genau dann, wenn er die Karte gerade falsch hatte (`Rueckseite.tsx` Z. 13: „aufgeklappt nach einer falschen
  Antwort“). Ein Dialog lässt die Karte stehen.
- A statt C: Median-Abschnitt 10 670 Zeichen ist dialogtauglich, aber „Modul von vorn lesen“ geht nur mit Bereich;
  der Bereich kostet wenig, weil er denselben Renderer nutzt.
- R1 statt R2: es gibt schon den eigenen Parser (`kern/spickzettel.ts`, 144 Zeilen) samt Tabellen-/Listen-Logik;
  keine Markdown-Bibliothek im Projekt (`neu/package.json`), und R2 bräuchte rohes HTML (154 `<details>`).
- Sprungziel nur **H2-Abschnitt** (`kurs-X-Y`): 1611 von 1611 Zielen eindeutig (2.1); H3 nur 724 von 1200.

## 5. Offene Nutzer-Entscheide (je mit Empfehlung und Beleg)

| Nr. | Frage | Empfehlung | Beleg |
|---|---|---|---|
| V1 | Wo öffnet ein Verweis? Dialog + Bereich (A) · nur Bereich (B) · nur Dialog (C) | **A** | `App.tsx` Z. 196 (Karte geht bei B verloren), Abschnittslängen 2.2 |
| V2 | Markdown: eigener Parser (R1) oder Bibliothek (R2)? | **R1** | `kern/spickzettel.ts` vorhanden; `package.json` ohne Markdown-Paket; 154 `<details>` bräuchten bei R2 rohes HTML |
| V3 | Sprungziel: Abschnitt X.Y oder auch die H3-Unterüberschrift nach dem Gedankenstrich? | **nur X.Y** | 1611/1611 eindeutig vs. 724/1200 H3-Treffer |
| V4 | Kurs als eigener Eintrag in der Schiene (dann 15 Einträge) oder nur über Verweis + Startseite erreichbar? | **Eintrag in der Schiene** – angenommen (keine Messung zur Nutzung möglich); Handy-Platz ist A68 und bleibt raus | `huelle/Schiene.tsx`; A68 zurückgestellt |
| V5 | Nutzer-Entscheid 17.09.2026 „Verweis ist Text, kein Link“ ablösen (neue Datei `entscheide/E094-…`) | **ja** – sein Grund (Link ins Leere, 404) entfällt, wenn der Kurs in der App liegt | `Rueckseite.tsx` Z. 9–12 |
| V6 | Kurs-interne Verweise (34 im Text + Inhaltsverzeichnis-Links) ebenfalls anklickbar? | **ja** – gleiche Funktion, 0 tot | 2.2, `check.sh` 4e2f |
| V7 | Release-Regel: Kursdateien gehören jetzt zur App → Änderung an `0[1-8]_*.md` löst wie `pool/` ein Release aus | **ja** – sonst kommt geänderter Kurstext nie beim Lerner an | Skill-Regel 7 „Release nur bei Änderung an `pool/` oder `99_Spickzettel.md`“ |
| V7b | Damit V7 wirkt: `0[1-8]_*.md` (und `99_Spickzettel.md`) im Pfad-Tor von `check.sh doku` **nicht** als Doku zulassen und in `tools/ungepusht.py` als ausgeliefert führen | **ja** | 2.4 (d), `check.sh` Z. 272 |
| V9 | „Ganzes Modul lesen“ im Dialog verlässt die Karte: mit Rückfrage („Die Karte wird verlassen – weiter?“) oder nur mit Hinweistext? | **Rückfrage** – angenommen (Bedienung nicht messbar); ohne sie entsteht genau der Verlust, den Weg A vermeidet | `App.tsx` Z. 196 |
| V8 | Version-Bump am Ende des Baus | erst nach dem Bau fragen (Regel: Bump vorher beim Nutzer erfragen) | `CLAUDE.md` Riegel |

## 6. Hervorhebung, Sprung, Rücksprung (Weg A)

- **Adresse:** `#kurs=3.1` (Modul aus der Nummer ableitbar); `#kurs` ohne Wert = Kursübersicht (Module 01–08).
  Ungültig (`#kurs=9.9`) → Übersicht mit Hinweis „Abschnitt 9.9 gibt es nicht“, **nie** still auf Start (Lehre N8: nichts erfinden).
  `route.ts`: `Route` bekommt neben `frageId` ein Feld `ziel` (oder `frageId` wird zu allgemeinem `wert` – Bauentscheid T4).
  ⚠️ Mitziehen (pruefer): `useRoute.ts` Z. 13 setzt den Wert nur bei `frage`; `gleich` (`route.ts` Z. 57–59) vergleicht nur
  `bereich`/`frageId`, sonst hält `setRoute` bei `#kurs=3.1` → `#kurs=4.5` den alten Stand (`useRoute.ts` Z. 9); Signatur von
  `geheZu` im `SchirmKontext` (`App.tsx` Z. 67). `Bereichsgrenze key={bereich}` hängt bei gleichem Bereich nicht neu ein, also
  scrollt `Kurs` auf einen Zielwechsel selbst (Effekt auf `ziel`).
- **Fokus:** `useTitelUndFokus` (`App.tsx` Z. 125–133) überschreibt den Fokus des Schirms. Ausnahme festlegen: bei `kurs` mit Ziel
  fokussiert der Schirm die Zielüberschrift, App lässt die h1 aus (sonst wird der Fokustest rot oder wackelt).
- **Sprung im Bereich:** nach dem Laden `scrollIntoView` auf `#kurs-3-1`, Überschrift `tabIndex=-1` + Fokus (Bildschirmleser,
  vgl. `titelfokus.jsdom.test.tsx`), Ring 2–3 s; `prefers-reduced-motion` → ohne weiches Scrollen.
- **Dialog** (shadcn `Dialog` mit `DialogTitle` und `DialogDescription` für aria-describedby): Titel „Modul 03 · Abschnitt 3.1 – <Überschrift>“, Inhalt des/der Abschnitte, Knopf „Ganzes Modul lesen“
  (→ `#kurs=3.1`; Rückfrage nach V9, weil die Karte verlassen wird) und „Schließen“ (Esc). Fokus kehrt auf den Link zurück.
- **Rücksprung aus dem Bereich:** Browser-Zurück (Hash-Verlauf, `useRoute.ts`) plus Knopf „Zurück“, der `history.back()`
  nur ruft, wenn der Bereich aus der App heraus geöffnet wurde (sonst „Zur Startseite“).
- **Link-Darstellung:** nur das Zielstück „Modul 03, Abschnitt 3.1“ (bzw. jede Nummer einer Liste) wird Knopf/Link; der Rest
  des Verweistexts bleibt Text. Ein Verweis, den der Parser nicht versteht, bleibt **ganz Text** (heutiges Verhalten).

## 7. Prüfschritt für tote Verweise und Tests (vitest)

**Wächter (check.sh):**
1. 4e2 bleibt (Python, Pool→Kurs). Ergänzen: `e3_gegenprobe.py` liest auch die Teilaufgaben der Fälle und ordnet
   jedes Ziel seinem **eigenen** `Modul NN` zu (Lücken 2.4 a, b).
2. Neu **in vitest** (läuft in `check.sh` 4f mit): `verweis.bestand.test.ts` – der **App-Parser** über alle 1558 Verweise.
   Geprüft werden die **Paare (Modul, Abschnitt)**, nicht nur ihre Zahl: Sollwert 1611 Ziele, jedes Paar existiert als
   `kurs-X-Y`, die Abschnittsnummer passt zum Modul. (Nicht „derselbe Regex wie der Wächter“ – dessen Regex weicht ab, 2.4 b.)
3. `kurs.gleichheit.test.ts` – `tabellen/kurs.ts` == `0[1-8]_*.md` (wie `spickzettel.gleichheit.test.ts`); wer den Kurs ändert
   und `build_kurs.py` vergisst, wird rot.
4. Testzahl-Sollwert in `check.sh` 4f nachziehen (Leitung).
5. Pfad-Tor `check.sh doku` und `ungepusht.py` nach V7b (Leitung).

**Tests je Teil:**
- `kern/verweis.test.ts`: einfache Form; Liste „3.1 und 3.3“, „3.1, 3.3 und 3.4“; Plural „Abschnitte 5.1 und 5.2“; Mehrfach mit
  „siehe Modul 04, Abschnitt 4.5“; Modul ohne Abschnitt (1 Fall) bleibt Text; Modul≠Abschnittsnummer (z. B. „Modul 03, Abschnitt 4.5“)
  → Text, nicht Link; „Modul 3“ ohne führende Null; Groß/Klein („modul 03, abschnitt“); Modul 08; eine Zahl X.Y im Titel
  nach dem Gedankenstrich (z. B. „– Version 2.0“) wird **kein** Ziel; Text vor/nach dem Ziel bleibt zeichengleich
  (Zusammensetzen der Teile == Eingabe; `rueckseite.jsdom.test.tsx` Z. 75 erwartet den textContent exakt).
- `kern/kursmd.test.ts`: `details`/`summary`, Codeblock (mit `<include>` als Text!), Tabelle, Liste, `{#…}` abgeschnitten,
  IDs `kurs-X-Y` eindeutig über alle 8 Module (42), unbekanntes HTML → Text, Kurs-Links nur auf `#`-Ziele (`javascript:` u. ä. → Text),
  kein `dangerouslySetInnerHTML`.
- `schirme/kurs.jsdom.test.tsx`: `#kurs=3.1` → Überschrift 3.1 im Dokument und fokussiert; `#kurs=9.9` → Hinweis.
- `schirme/rueckseite…jsdom`: Link sichtbar nach dem Prüfen, Klick öffnet Dialog mit „3.1“, Esc schließt, Karte unverändert.
- `kern/route` Fälle: `lies("#kurs=3.1")`, `schreibe(...)`, Rundweg.
- Schnappschuss (`huelle/schnappschuss`): gewollte Änderung (Link statt Text, ggf. Schiene) mit `-u`, Diff im BUILD_LOG begründen.
- Sabotage je neuem Test (SCHIENE_NEU §3): Muster einmal ersetzen → rot.
- Messen im Bau: Größe des Kurs-Teils (`ls -la v2/assets`), Start-Bündel unverändert, axe-Ratsche (N46) grün.

## 8. Zerlegung des Baus (parallel, getrennte Dateien)

Schnittstelle vorab festgelegt, damit T1–T3 ohne einander laufen:
`neu/src/kern/tabellen/kurs.ts` exportiert `KURS: Readonly<Record<"01"|…|"08", string>>` (roher Markdown-Text je Modul, LF).

| Teil | Dateien (nur diese) | Fertig = | Hängt ab von |
|---|---|---|---|
| **T1 Kursdaten** | `tools/build_kurs.py`, `neu/src/kern/tabellen/kurs.ts` (erzeugt), `neu/src/kern/kurs.gleichheit.test.ts` | Skript schreibt LF (`newline=""`), Gleichheitstest grün + Sabotage rot | – |
| **T2 Verweis-Parser** | `neu/src/kern/verweis.ts`, `verweis.test.ts`, `verweis.bestand.test.ts` (liest `../0X_*.md` selbst per `fs` für die Existenzprobe) | Funktion `zerlegeVerweis(text) → Teil[]` (`{art:"text"}` / `{art:"ziel", modul, abschnitt}`); Bestand 1611 Ziele, 0 tot | – |
| **T3 Kurs-Renderer** | `neu/src/kern/kursmd.ts`, `kursmd.test.ts`, `neu/src/schirme/Kurstext.tsx` (Render-Komponente, nimmt Markdown-Text + optional Abschnittsliste) + `kurstext.jsdom.test.tsx` | Rendert Testfälle aus 7 (eigene Fixtures, nicht `kurs.ts`) | – (darf `teile` aus `kern/spickzettel.ts` importieren, **ändert die Datei nicht**) |
| **T4 Einbau** (nach T1–T3) | `kern/route.ts`, `huelle/useRoute.ts`, `App.tsx` (SCHIRME, TITEL, `OHNE_POOL` – der Kurs braucht den 3,35-MB-Pool nicht, `useTitelUndFokus`), `huelle/faulschirme.ts`, `huelle/Schiene.tsx` + `huelle/kopf_schiene.faelle.jsdom.test.tsx` Z. 74 (14 → 15 Knöpfe, bei V4), `huelle/ohnepool.test.ts` Z. 39, neuer `schirme/Kurs.tsx`, `schirme/Rueckseite.tsx` (+ Dialog), Schnappschuss, `entscheide/E094-…md` | Abschnitt 6 bedienbar, Tests 7 grün, Sichtprüfung im eingebauten Browser | T1–T3 |
| **Leitung** | `check.sh` (Sollwert), `tools/e3_gegenprobe.py` (Teilaufgaben), Regel V7, `BUILD_LOG.md`, `aufgaben.json` | ein voller `check.sh`, ein Commit, ein Push | T4 |

T1, T2, T3 berühren keine gemeinsame Datei → drei Sonnet-Worktree-Sitzungen gleichzeitig. T4 ist eine Sitzung (Sonnet),
weil `App.tsx`/`route.ts`/`Rueckseite.tsx` ineinandergreifen. Aufwand gesamt angenommen 1–2 Tage.

## 9. Ausdrücklich nicht dabei

- **Handy (A68):** untere Navigation, zusammenklappbarer Gebiets-Filter, Einrückung „B1“ – zurückgestellt (Nutzer 03.12.).
  Die Schiene bekommt höchstens einen Eintrag (V4), keine Umgestaltung.
- Sprung auf H3-Unterüberschriften (V3) und Volltextsuche im Kurs.
- Änderungen am Kurstext selbst oder an `pool/*.json` (Verweistexte bleiben, wie sie sind).
- Lesefortschritt/„gelesen“-Buchung im Lernstand (kein neues Lernstand-Feld).
- Verweise in `erklaerungLang` (2 Nennungen) – bleiben Text.
- `00_Themenuebersicht.md` und `99_Spickzettel.md` im Kurs-Bereich (Spickzettel hat seinen eigenen Schirm).
- Release und Version-Bump (V8, nur die Hauptsitzung).
