# EINSTIEG - der kurze Weg in einen Chat

⛔ **ERZEUGT VON `tools/einstieg.py` - NICHT VON HAND AENDERN.** Jede Zeile stammt aus
`START_PROMPT.md`, `BUILD_LOG.md` oder `aufgaben.json` (Nutzer-Zeile); `check.sh` 4f-einstieg meldet, sobald sie driften.
⚠️ **Diese Datei reicht fuer WERKZEUG- und NEUBAU-Arbeit.** Wer Pool, Frage, Verweis oder
Lehrtext anfasst, liest `START_PROMPT.md`, `regeln/pool.md` und `regeln/messen.md` GANZ (Tabelle unten).

## 1. Anfangen - EIN Aufruf

```
bash tools/start.sh --neuer-chat <gmail|web.de>
```
Er misst Umgebung, Baum, Push-Stand, CI-URTEIL, den Plugin-Stand je Konto und zeigt den
naechsten Griff. Verbrauch: die `[limits]`-Zeilen des Plugin-Hooks (seit 12.10. massgeblich,
`tools/wache.py` nur noch Notfall, wenn keine Zeile kommt - E077).

## 2. Stand (aus START_PROMPT.md gezogen)

**APP_VERSION 2.14.39 · app-sw ap1-app-2.14.39 · Pool 1623 Fragen + 9 Fälle · 7 von 7 Suiten GRÜN**
**LIVE beim Lerner: v2.14.39 · committet auf main: v2.14.39 · PUSH DURCH**

## 3. Naechster Griff (letzter BUILD_LOG-Eintrag)

**Damit offen:** Audit AU18-1: `semver` 7.8.5 (GHSA-rfgr-cjwv-66j6, moderate) über `@stryker-mutator/*` in `neu/` dev – `npm audit fix` (nur Lockfile), `check.sh`, Nachtlauf; Frist laut SECURITY.md 90 Tage ab 18.12.2026 · Fragen-Audit FQ-1: 6 Struktogramm/PAP-Fragen (M04-130/131/701/973/974, M05-973) stehen in AP1 mit ap1 3, der Katalog (2. Aufl.) hat Struktogramm/PAP für AP1 gestrichen; `struktogramm` steht entgegen F6 in `SIM_ZUSATZ` – Nutzer-Entscheid einholen (wie RAID/ER einordnen, aus der AP1-Simulation nehmen) · Fragen-Audit FQ-2: 22 von 92 Rechenweg-Musterwegen enthalten Zeilen, die die App nicht nachrechnet (Zahl in der Beschriftung, „;“-Ketten, SAZ = FAZ + GP = …, „% von“, 10^12, €/h, Wh) – Ursache je Muster am Zeilen-Parser messen, dann Parser erweitern oder Musterwege umformulieren (Nutzer-Entscheid) · Fragen-Audit FQ-3: SQL-Fragen M04-988/989 verweisen auf 4.8 Kardinalitäten, Kurs 04 und Spickzettel enthalten kein SQL – kurzer SQL-Abschnitt oder anderer Verweis (Nutzer-Entscheid, AP2-Stoff) · Nachtlauf Mutation 18.12. (Run 50259113164, 51f56ec) OHNE Ergebnis: Stryker rc 1 nach 6 min, kein Artefakt `mutation-json` (wie 16.12.; 17.12. lief 5,5 h, 87,33 % < 91, Issue 126) – zuerst Ursache am PC `gh run view 50259113164 --log-failed`, dann Plan referenz M4: nach dem nächsten Nachtlauf `gh run download <id> -n mutation-json` (Artefakt seit BUILD_LOG 428), je Mutant `killedBy` auswerten (Mutanten, die nur ein Gleichheitstest tötet), Ergebnis in `docs/plaene/PLAN_REFERENZ_ABLOESEN.md`; dann Stufe 2 (W/G/B, AskUserQuestion mit gemessener Empfehlung). Dieselbe Datei liefert den Mutationswert von `src/kern/neutypen` (A142) · G3b (geht mit Paket N, `Desktop/Prüfungen AP1 digital/_uebergabe/G3b_stand.patch`): pruefer-Fund 1 und F2 entscheiden; danach G3 (auf `U1_stand.patch`, nie vorab pushen), N (Entwürfe `Desktop/Prüfungen AP1 digital/_uebergabe/R_rechenweg_<termin>.json`) · ER-Modell/SQL kam in 6 von 9 AP1-Terminen He21–He25 vor (55 P.); nach dem Katalog seit 2025 nur Teil 2 – beobachten, ob AP1 2026/27 es noch bringt · erste Sonnet-Etappe mit `/advisor opus` messen · Mutationswert von `src/kern/neutypen` im nächsten Nachtlauf lesen (Schwelle 91 %)

**Nutzer:** Audit AU18-6: in den Repo-Einstellungen (Code security) „Secret scanning – non-provider patterns“ und „validity checks“ einschalten (öffentliches Repo, kostenlos) · computer-use, scheduled-tasks, mcp-registry in der App abschalten (Maßnahme 5 Kontext-Sparen, je 0 Aufrufe) · Sitzung „Leitung Cloud: Stand nach BUILD_LOG 378“ von Hand archivieren (Nutzer; Auto-Modus lehnte archive_session ab) · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar)

## 4. Die harten Grenzen der Bruecke

* Jeder Aufruf **60 s** - alles Laengere per `nohup` im Hintergrund, auf die `.fertig`-Marke warten.
* Jeder Aufruf **~8190 Zeichen** - STILL gekuerzt, Rueckgabewert 0. Ueber 4000 Zeichen
  schliesst der Befehl mit einer eigenen Zeile `#ENDE`; ueber ~6000 in Stuecken schreiben,
  danach `wc -c` lesen.
* Tests, Bau, git und Push laufen ueber die **Training Shell**, nicht ueber `device_bash`.

## 5. Arbeitsregeln (Kurztitel - Volltext in START_PROMPT.md Abschnitt 5)

  1. **RÜCKFRAGE-PFLICHT (AskUserQuestion):** Bei jeder Design-/Umfangs-/Formulierungs-Entscheidung
  2. **PUSH MACHT DER CHAT SELBST** (Nutzer-Entscheid 17.09.2026): `bash tools/gitc.sh push origin main`
  3. **Pool NUR in `pool/*.json`; gelesen wird er NUR über `tools/pool_laden.js`** (E40 – `fragen.js`/
  4. **Verifikation ist NIE Agentensache** – Suiten selbst fahren, jeden Diff lesen, Zahlen selbst
  6. **PRÜFLAUF: DER WEG WIRD JE SITZUNG GEMESSEN, NICHT GEGLAUBT** (Nutzer-Entscheid 07.09.).
  7. **`bash ci2.sh` läuft über die Training Shell** (`gh` gibt es nur auf Windows). Rückgabewert

## 6. WANN DIE VOLLFASSUNG PFLICHT IST

  PFLICHT: Pool-Datei, Frage, Verweis, Lehrtext oder Spickzettel anfassen → `regeln/pool.md` + `regeln/messen.md`
  PFLICHT: einen Wächter, eine Prüfung, eine Gegenprobe oder ein Messwerkzeug bauen/ändern → `regeln/messen.md`
  PFLICHT: eine Kennzahl, Quote oder Mengenaussage melden → `regeln/messen.md`
  PFLICHT: ein Python-Skript, das Projektdateien schreibt → `regeln/bruecke.md`
  PFLICHT: mehr als einen Einzeiler über die Brücke schicken, Rechner- oder Kontowechsel → `regeln/bruecke.md`
  PFLICHT: committen, pushen, Release, Aussage über den Stand beim Lerner → `regeln/git.md`
  PFLICHT: eine Steuer- oder Protokolldatei suchen → `regeln/dateien.md`
  PFLICHT: einen Nutzer-Entscheid festhalten (ab E072 je eine Datei) → `entscheide/README.md`
  PFLICHT: ein Mess- oder Hilfsskript schreiben wollen → `WERKZEUGE.md` (es gibt es meist schon)
  PFLICHT: am Neubau `neu/` arbeiten → `SCHIENE_NEU.md` und `docs/plaene/PLAN_NEUBAU.md`
  PFLICHT: Agenten einsetzen → `tools/plugin/fisi/skills/fisi-lernapp/agenten.md`; Ausgaben kürzen, Tooling-Fallstricke → `TASKLIST.md`
  PFLICHT: eine Inhaltsrunde (Katalog-Luecken) planen oder fahren → `docs/plaene/PLAN_INHALT.md`
