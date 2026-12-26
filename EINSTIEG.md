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

**APP_VERSION 2.15.0 · app-sw ap1-app-2.15.0 · Pool 1674 Fragen + 15 Fälle · 7 von 7 Suiten GRÜN**
**LIVE beim Lerner: v2.15.0 · committet auf main: v2.15.0 · PUSH DURCH**

## 3. Naechster Griff (letzter BUILD_LOG-Eintrag)

**Damit offen:** Folgeplan nach der großen Prüfung (Nutzer-Entscheide 25.12.2026 zu allen 15 Punkten der Freigabeseite): Pakete, Stand und Ablauf in `docs/befunde/folge_2026-12/` auf dem Zweig `folge/2026-12`, drei stündliche Cloud-Läufe auf gmail · Skill `fisi-lernapp` richtigstellen (Audit P1–P3, `docs/befunde/BEFUNDE_PROMPT_AUDIT_2026-12-21.md`): Werkzeug-Release nicht mehr „nur über die Training Shell“ (dazu `regeln/git.md` Abschnitt Release; vorher messen, ob es im eigenen Bash läuft), Satz zur Skill-Liste, Satz „jeder Nachricht [limits]“ – mit der nächsten Plugin-Version, Bump vorher erfragen · Probe-Sammlung für Regeländerungen (Nutzer-Entscheid 21.12.): 20–50 echte Fehlerfälle aus BUILD_LOG/Belegen, gegen die Änderungen an Regeln und Skill geprüft werden – eigene Etappe, Plan zuerst (Opus) · Nachtlauf Mutation nach BUILD_LOG 440 lesen (erster Lauf kalt, Cache stryker-inc3-, je Teil ~119 Min. geplant): Gesamtwert ≥ 91 (rechnerisch 92,47 %), `freitext-synonyme.ts` 602 ignoriert; dann Issue „Mutationstest unter Schwelle“ nur mit Nutzer-OK schließen · SessionStart-Haken (Nutzer-Entscheid 21.12.: umsetzen): sobald gmail fisi 1.3.39 hat (A168), `postfach.sh start` durch `alt_klon_weiche.sh` ersetzen bzw. nur mit matcher `compact` behalten (doppelt zur Zeile `[postfach]`) · Skill `fisi-lernapp` kürzen: Abschnitt „Parallel arbeiten“ steht inhaltlich auch in `regeln/git.md` Abschnitt 6 – Doppeltes messen, Abgleich alt→neu Zeile für Zeile, pruefer, Nutzer-Entscheid · Plan referenz M4: Bericht `_to_delete/helfer/a152/mutation_50872619112_richtig.json` (nur Hauptordner dieses PCs) oder `mutation-json` eines Laufs NACH BUILD_LOG 440 – im Artefakt von 50872619112 sind die Testnummern vertauscht, je Mutant `killedBy` auswerten (Mutanten, die nur ein Gleichheitstest tötet), Ergebnis in `docs/plaene/PLAN_REFERENZ_ABLOESEN.md`; dann Stufe 2 (W/G/B, AskUserQuestion mit gemessener Empfehlung) · G3b (geht mit Paket N, `Desktop/Prüfungen AP1 digital/_uebergabe/G3b_stand.patch`): Nutzer-Entscheide 17.12.: pruefer-Fund 1 „Starten fragt nach“ (noch bauen), F2 „Ablehnen wie bisher“ (kein Code); danach G3 (auf `U1_stand.patch`, nie vorab pushen), N (Entwürfe `Desktop/Prüfungen AP1 digital/_uebergabe/R_rechenweg_<termin>.json`) · ER-Modell/SQL kam in 6 von 9 AP1-Terminen He21–He25 vor (55 P.); nach dem Katalog seit 2025 nur Teil 2 – beobachten, ob AP1 2026/27 es noch bringt · erste Sonnet-Etappe mit `/advisor opus` messen

**Nutzer:** fisi 1.3.39 in gmail installieren (hat 1.3.38; web.de erledigt 21.12.), danach `installiert.txt` nachziehen · Audit AU18-6: in den Repo-Einstellungen (Code security) „Secret scanning – non-provider patterns“ und „validity checks“ einschalten (öffentliches Repo, kostenlos) · computer-use, scheduled-tasks, mcp-registry in der App abschalten (Maßnahme 5 Kontext-Sparen, je 0 Aufrufe) · Sitzung „Leitung Cloud: Stand nach BUILD_LOG 378“ von Hand archivieren (Nutzer; Auto-Modus lehnte archive_session ab) · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar)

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
  PFLICHT: committen, pushen, Release, Aussage über den Stand beim Lerner → `regeln/git.md` (Regelkern; Herleitung `regeln/belege/git.md` nur bei Bedarf)
  PFLICHT: eine Steuer- oder Protokolldatei suchen → `regeln/dateien.md`
  PFLICHT: einen Nutzer-Entscheid festhalten (ab E072 je eine Datei) → `entscheide/README.md`
  PFLICHT: ein Mess- oder Hilfsskript schreiben wollen → `WERKZEUGE.md` (es gibt es meist schon)
  PFLICHT: am Neubau `neu/` arbeiten → `SCHIENE_NEU.md`, aus `docs/plaene/PLAN_NEUBAU.md` Abschnitt 4 und die Arbeitsanleitung N25
  PFLICHT: Agenten einsetzen → `tools/plugin/fisi/skills/fisi-lernapp/agenten.md`; Ausgaben kürzen, Tooling-Fallstricke → `TASKLIST.md`
  PFLICHT: eine Inhaltsrunde (Katalog-Luecken) planen oder fahren → `docs/plaene/PLAN_INHALT.md`
