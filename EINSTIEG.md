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

**APP_VERSION 2.16.3 · app-sw ap1-app-2.16.3 · Pool 1690 Fragen + 15 Fälle · 7 von 7 Suiten GRÜN**
**LIVE beim Lerner: v2.16.3 · committet auf main: v2.16.3 · PUSH DURCH**

## 3. Naechster Griff (letzter BUILD_LOG-Eintrag)

**Damit offen:** Kurze Prüfung `check.sh werkzeug` nach dem Merge einmal echt fahren und die Dauer notieren; den Skill `fisi-lernapp` mit der nächsten Plugin-Fassung nachziehen (bis dahin gilt das Repo) · PR 179 (Dependabot, ruff 0.17.8 und shellcheck-py 0.12.0.1): rot, das neue shellcheck meldet drei Stellen in unseren Skripten. Stellen beheben und beide Fassungen in einem eigenen PR heben, nur mit Ja des Nutzers · Offene Hinweise der Code-Prüfung bewerten, beheben oder begründet schließen (Einzelheiten nur im Notizordner der Leitung) · PC-Programme aktualisieren, je mit Ja des Nutzers (Liste: `node tools/luecken.js`) · Alte Arbeitskopien aufräumen: 16 frühere Worktrees und eine Kopie im Temp-Ordner, neun davon mit mehr als 5 ungesicherten Dateien, drei mit eigenen Commits – je Kopie erst ansehen, dann dem Nutzer vorlegen, nichts ohne Ja löschen · Pakete im Hauptordner auf den Stand der Lockfiles bringen (dort `bash tools/einrichten.sh`), nur mit Ja des Nutzers · T6 abschließen (BUILD_LOG 455): Der Schalter „unveränderliche Releases“ ist an, jetzt muss das nächste Werkzeug-Release (Plugin 1.3.40) damit durchlaufen · gmail-Claude im Terminal, gesteuert von der Leitung: Plan und Einrichten mit dem Nutzer ab 04.01.2027, Test nach `docs/plaene/PLAN_GMAIL_TERMINAL.md` · Plugin fisi 1.3.40: erst drei Prüfrunden hintereinander ohne Fund (Stand 0 von 3, am besten ab 03.01.2027), dann veröffentlichen (nur mit eigenem Ja des Nutzers) und in beiden Konten installieren, `installiert.txt` nachziehen, Projekt-Dokument durch `tools/plugin/projekt_einstieg.md` ersetzen · Entscheide nach v2.16.0: Punktelisten offener Fragen und M06-119 bleiben vorerst wie sie sind, weitere Messung läuft, gebaut wird nur nach Entscheid des Nutzers; die übrigen Punkte mit Empfehlung in `docs/befunde/folge_2026-12/offen.md` vorlegen (bis 10.01.2027) · SessionStart-Haken (Nutzer-Entscheid 21.12.: umsetzen) zurückgestellt: In der Leit-Sitzung vom 30.12.2026 kam weder die Zeile `[postfach]` noch `[limits]` des Plugins an, nur der Haken zeigte die Übergabe. Erst klären, warum das Plugin schweigt, dann `postfach.sh start` ersetzen · Plan referenz M4: Bericht `_to_delete/helfer/a152/mutation_50872619112_richtig.json` (nur Hauptordner dieses PCs) oder `mutation-json` eines Laufs NACH BUILD_LOG 440 – im Artefakt von 50872619112 sind die Testnummern vertauscht, je Mutant `killedBy` auswerten (Mutanten, die nur ein Gleichheitstest tötet), Ergebnis in `docs/plaene/PLAN_REFERENZ_ABLOESEN.md`; dann Stufe 2 (W/G/B, AskUserQuestion mit gemessener Empfehlung) · G3b (geht mit Paket N, `Desktop/Prüfungen AP1 digital/_uebergabe/G3b_stand.patch`): Nutzer-Entscheide 17.12.: pruefer-Fund 1 „Starten fragt nach“ (noch bauen), F2 „Ablehnen wie bisher“ (kein Code); danach G3 (auf `U1_stand.patch`, nie vorab pushen), N (Entwürfe `Desktop/Prüfungen AP1 digital/_uebergabe/R_rechenweg_<termin>.json`) · erste Sonnet-Etappe mit `/advisor opus` messen

**Nutzer:** computer-use, scheduled-tasks, mcp-registry in der App abschalten (Maßnahme 5 Kontext-Sparen, je 0 Aufrufe) · Sitzung „Leitung Cloud: Stand nach BUILD_LOG 378“ von Hand archivieren (Nutzer; Auto-Modus lehnte archive_session ab) · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar)

## 4. Die harten Grenzen der Bruecke

* Jeder Aufruf **60 s** - alles Laengere per `nohup` im Hintergrund, auf die `.fertig`-Marke warten.
* Befehle ueber 4000 Zeichen schliessen mit einer eigenen Zeile `#ENDE`, sonst lehnt der Server ab.
* Tests, Bau, git und Push laufen ueber die **Training Shell**, nicht ueber `device_bash`.

## 5. Arbeitsregeln (Kurztitel - Volltext in START_PROMPT.md Abschnitt 5)

  1. **RÜCKFRAGE-PFLICHT (AskUserQuestion):** Bei jeder Design-/Umfangs-/Formulierungs-Entscheidung
  2. **PUSH MACHT DER CHAT SELBST** (Nutzer-Entscheid 17.09.2026): `bash tools/gitc.sh push origin main`
  3. **Pool NUR in `pool/*.json`; gelesen wird er NUR über `tools/pool_laden.js`** (E40 – `fragen.js`/
  4. **Verifikation ist NIE Agentensache** – Suiten selbst fahren, jeden Diff lesen, Zahlen selbst
  6. **PRÜFLAUF: DER WEG WIRD JE SITZUNG GEMESSEN, NICHT GEGLAUBT** (Nutzer-Entscheid 07.09.).
  7. **`bash ci2.sh` braucht `gh`:** Worktree-Sitzung eigenes Bash (der Hook sperrt dort die Training Shell), sonst Training Shell. Rückgabewert

## 6. WANN DIE VOLLFASSUNG PFLICHT IST

  PFLICHT: Pool-Datei, Frage, Verweis, Lehrtext oder Spickzettel anfassen → `regeln/pool.md` + `regeln/messen.md`
  PFLICHT: einen Wächter, eine Prüfung, eine Gegenprobe oder ein Messwerkzeug bauen/ändern → `regeln/messen.md`
  PFLICHT: eine Kennzahl, Quote oder Mengenaussage melden → `regeln/messen.md`
  PFLICHT: ein Python-Skript, das Projektdateien schreibt → `regeln/bruecke.md`
  PFLICHT: mehr als einen Einzeiler über die Brücke schicken, Rechner- oder Kontowechsel → `regeln/bruecke.md`
  PFLICHT: committen, pushen, Release, Aussage über den Stand beim Lerner, eine Sitzung starten, wecken, übernehmen oder archivieren → `regeln/git.md` (Regelkern; Herleitung `regeln/belege/git.md` nur bei Bedarf)
  PFLICHT: eine Steuer- oder Protokolldatei suchen → `regeln/dateien.md`
  PFLICHT: einen Nutzer-Entscheid festhalten (ab E072 je eine Datei) → `entscheide/README.md`
  PFLICHT: ein Mess- oder Hilfsskript schreiben wollen → `WERKZEUGE.md` (es gibt es meist schon)
  PFLICHT: am Neubau `neu/` arbeiten → `SCHIENE_NEU.md`, aus `docs/plaene/PLAN_NEUBAU.md` Abschnitt 4 und die Arbeitsanleitung N25
  PFLICHT: Agenten einsetzen → `tools/plugin/fisi/skills/fisi-lernapp/agenten.md`; Ausgaben kürzen, Tooling-Fallstricke → `TASKLIST.md`
  PFLICHT: eine Inhaltsrunde (Katalog-Luecken) planen oder fahren → `docs/plaene/PLAN_INHALT.md`
