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

**APP_VERSION 2.14.34 · app-sw ap1-app-2.14.34 · Pool 1513 Fragen + 9 Fälle · 7 von 7 Suiten GRÜN**
**LIVE beim Lerner: v2.14.34 · committet auf main: v2.14.34 · PUSH DURCH**

## 3. Naechster Griff (letzter BUILD_LOG-Eintrag)

**Damit offen:** Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · erste Sonnet-Etappe mit `/advisor opus` messen · neue IHK-Aufgabentypen papiertreu: Stufe 1 und T5, T6, T7, T8a sind auf main, Startpaket (Einstieg 167 KB) auch; Nutzer-OK 16.12. für Pool-Aufnahme + Release v2.14.35 NACH der T7-Gegenprüfung: die 27 Batch-Fragen `tools/batches/neu_*.json` in den Pool (M08-960 bis 962 nach M04 umnummerieren, `ids` der Stichproben füllen, `schema.deckung.test.ts`, `GRUPPEN` im Treiber, `SIM_ZUSATZ` ab 3 Fragen je Typ außer SQL, Sichtprüfung 375 px); T7-Prüfung, T8b und R laufen als Unter-Sitzungen (Patches nach `_to_delete/helfer/t7-gantt|t8b|r-rechenweg/`), danach G3, N (Plan 7 und 8); vor N prüfen, ob #ihk-Aufgaben Attribute an Beziehungen oder ternäre Beziehungen brauchen; #ihk-Patch U1 (`_uebergabe/U1_stand.patch`) erst live, wenn alle neuen Typen fertig sind (Entscheide 5 und 17) · Mutationswert von `src/kern/neutypen` im nächsten Nachtlauf lesen (Schwelle 91 %) · Dependabot-PRs 80, 116, 117 (Checks grün) prüfen und mergen – Nutzer-Entscheid 16.12. „Prüfen und mergen“

**Nutzer:** computer-use, scheduled-tasks, mcp-registry in der App abschalten (Maßnahme 5 Kontext-Sparen, je 0 Aufrufe) · Sitzung „Leitung Cloud: Stand nach BUILD_LOG 378“ von Hand archivieren (Nutzer; Auto-Modus lehnte archive_session ab) · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar)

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
