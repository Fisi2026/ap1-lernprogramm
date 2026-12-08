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

**APP_VERSION 2.14.22 · app-sw ap1-app-2.14.22 · Pool 1453 Fragen + 9 Fälle · 7 von 7 Suiten GRÜN**
**LIVE beim Lerner: v2.14.22 · committet auf main: v2.14.22 · PUSH DURCH**

## 3. Naechster Griff (letzter BUILD_LOG-Eintrag)

**Damit offen:** E3 Bau nach `docs/plaene/PLAN_E3_DECK_WISSENSPUNKTE.md` (Sonnet, zwei Worktrees: A Kern+Schema, B Fehler-Deck-Schirm); zuerst Zweig `claude/admiring-thompson-8244ab` (0cb1ecc: M05-122..125, Prüfregel 5) per cherry-pick -n übernehmen; Release mit Nutzer-Frage · Meldung 23 bauen: Kreuztabelle über volle Kartenbreite (Frage oben, Tabelle darunter: `Karteikarte.tsx`, `Zufallskarte.tsx`) + Spaltenköpfe umbrechend in normaler Schreibung (`fragetypen/Tabellen.tsx` KOPF, `whitespace-nowrap` aus `components/ui/table.tsx`); Ziel gemessen 1280 → 0 px, 1024 → 13 px Überlauf; danach 17 Kreuztabellen + 24 Trace-Tabellen nachmessen (Sonnet, parallel zu E3-Bau) · E4 Wissenspunkte ausrollen (M06 zuerst) · Teilfilter Rest: Fehler-Deck „Kommt später“ zeigt nicht ziehbare Karten; `startseite.ts` poolZahlen auf `imTeil` · A100 Rest: rechnerweite Sperre für den vollen check.sh; Worktree-Einrichtung mit Junctions in `regeln/git.md`; Hauptbaum-Laufzeit im Leerlauf messen · Nutzer-Plan für eine größere Üben-Änderung besprechen (Nutzer 07.12., Opus) · Werkzeug-Release fisi 1.3.31 (Schwelle 50 %, BUILD_LOG 384): `bash tools/werkzeug_release.sh`, .plugin per SendUserFile, Installation in beiden Konten, Prüfsummen, `tools/plugin/installiert.txt` – gmail erledigt (BUILD_LOG 385), web.de offen · Start-Kosten nach der Plugin-Aufräumung (Nutzer 07.12.): erste `[limits]`-Zeile eines neuen Chats und `usage` des ersten Aufrufs im Protokoll ablesen (vorher 71 054 Token) · Leitung 8 (`local_28098d65`) archivieren (Postfach PR 2, Nachtrag 07.12.) – nur im web.de-Konto auffindbar · Skill fisi-lernapp: Übergabe-Satz um „Start nur im Nutzer-Zug, sonst melden und auf Antwort starten“ ergänzen (`regeln/git.md` Block 07.12. BUILD_LOG 383), nächste Plugin-Version (1.3.32) – Version-Bump vorher erfragen · PC: Training Shell älter als das Repo (`bash tools/training-shell/einspielen.sh`, App neu starten); node_modules ws/minimatch abweichend (`bash tools/einrichten.sh`) · `neu/`-Paket-Updates (nur Patch/Minor) – nur auf Zuruf; Hauptversionen jsdom 31, jest-dom 8, @types/node 26 mit Nutzer-Entscheid · Vorgemerkt aus der Sichtprüfung 03.12. (nur auf Nutzer-Zuruf): Kurstext in der App – Verweis „Siehe Modul 0X, Abschnitt X.Y“ anklickbar machen (groß: Opus-Plan + Nutzer-Entscheid); App-Version in den Einstellungen und Umbruch der Gebiets-Reiter an der Teilgrenze A|B erledigt mit BUILD_LOG 366 · Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · erste Sonnet-Etappe mit `/advisor opus` messen

**Nutzer:** autoMode-Regeln in `~/.claude/settings.json` nach `claude auto-mode critique` (07.12.) schärfen: exakte Werkzeugnamen statt `mcp__ccd_session__*`, nur selbst gestartete Sitzungen archivieren, Skripte kurz beschreiben (Nutzer-Entscheid) · Sitzung „Leitung Cloud: Stand nach BUILD_LOG 378“ von Hand archivieren (Nutzer; Auto-Modus lehnte archive_session ab) · Nutzer: Konto-Skills in claude.ai, computer-use/claude-artifacts in der App abschalten, danach erste [limits]-Zeile eines neuen Chats ablesen (vorher ~74–75k) · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer)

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
  PFLICHT: Agenten einsetzen → Skill `fisi:agenten-orchestrierung`; Ausgaben kürzen, Tooling-Fallstricke → `TASKLIST.md`
  PFLICHT: eine Inhaltsrunde (Katalog-Luecken) planen oder fahren → `docs/plaene/PLAN_INHALT.md`
