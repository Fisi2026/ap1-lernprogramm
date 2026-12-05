# BEFUNDE_TRAINING_SHELL – Training Shell geprüft und gemessen (04.12.2026)

Auftrag (Nutzer 04.12.2026, über Orchestrator `local_fa788ff8…`): „checke training shell ob wir da was verbessern und evtl die
gewollten funktionen neu schreiben, prüfe und messe das“. Unter-Sitzung, Zweig `claude/training-shell-pruef-4cf5ee`, Modell Opus 5.5.
Gemessen in einer Code-Tab-Sitzung der Desktop-App (Windows 10, Git Bash 2.56.1, node 24.19.0) mit dem echten Werkzeug
`mcp__Training_Shell__run`, Server 1.1.2/61e162d5. Während der Messung liefen 4–5 `check.sh` und vitest anderer Sitzungen (Last).
**Nicht eingespielt** – die laufende Shell ist unverändert.

## 1. Bestand (Quelle `tools/training-shell/index.js`, 438 Zeilen, keine Fremdabhängigkeit)

| Funktion | Stelle | Gewollt genutzt? (Beleg) |
|---|---|---|
| `run` – Bash-Befehl im Projektordner | `fuehreAus` | ja, Hauptweg (Skill fisi-lernapp „Welche Shell wofür“) |
| `info` – Umgebung in einem Aufruf | `INFO` | ja, Start/Einrichtung (Skill, `regeln/bruecke.md` 26.09.) |
| Hintergrund nach 50 s (`auto-…`, `.fertig` im hinter.sh-Format) | `wechsel` | ja (Skill „Grenzen“: abholen mit `warte.sh <name> 45`) |
| Zeitgrenze `timeout_ms` (600 s, max 900 s), `taskkill /T` | `abbruch`, `baumBeenden` | ja (still, Schutz) |
| `#ENDE`-Pflicht ab 4000 Zeichen | `behandle` | ja (Skill „Länge“) – Grund widerlegt, s. M3 |
| Kopfzeile `BEFEHL=<n> Zeichen` | `kopf` | ja (Skill „Länge“) |
| Antwort ≤ 40 000 Zeichen, voll in `letzte_ausgabe.txt` | `antwortText` | ja (Werkzeugbeschreibung); geteilt zwischen Sitzungen, s. M8 |
| Fassungswarnung (`SERVER=<f>/<sha8>`, ⚠️ bei Abweichung) | `fassungsWarnung` | ja (Skill „Training Shell veraltet“) |
| Kladde `ausgabe_kladde.log` (eine Zeile je Aufruf) | `kladdeSchreiben` | **nur noch Notfall**: einzig `tools/wache.py` liest sie; der `[limits]`-Hook ersetzt die Wache (Skill „Verbrauch“). Kein toter Code, aber Nebenweg |
| Projektordner-Rückfall (`${…}` → `~/Claude/Projects/Training`) | `projektOrdner` | ja (Manifest-Variable wird nicht ersetzt, 26.09.) |
| Protokollversion gespiegelt, `ping` | `behandle` | still, Schutz |

Tot im Sinne „nie aufgerufen“ ist nichts. Veraltet ist die **Begründung** der Sentinel-Pflicht (M3).

## 2. Messungen (je Befund der Befehl)

| # | Was | Befehl (über `mcp__Training_Shell__run`, sonst genannt) | Ergebnis |
|---|---|---|---|
| M1 | Leerlauf je Aufruf (Code-Tab) | drei Aufrufe in einer Nachricht: `echo A $(date +%s%3N); sleep 3; echo A $(date +%s%3N)` (A/B/C) | Aufrufe laufen **nacheinander**; Ende A → Start B = 576 ms, davon ~310 ms Bash-Start (M2). **Client-Lücke ≈ 0,25 s, kein ~4 s.** Die ~4 s im Skill gelten (angenommen) für die Brücke aus Chat/Cowork (`remote-devices`) – von hier nicht messbar |
| M2 | Kosten `bash -lc` vs `-c` | `for m in -c -lc; do … 5× "$B" $m true …` | `-c` 93 ms, **`-lc` 311 ms** je Start (Login-Profil) |
| M3 | Länge ~8190 | 8726-Zeichen-Befehl `echo LAENGE_START` … 86 Kommentarzeilen … `echo LAENGE_ENDE` `#ENDE` | Kopf `BEFEHL=8726` (**kam ganz an**), rc 0, aber nur `LAENGE_START` lief – **still gekürzt HINTER dem Server** |
| M3b | Wo genau | `node ts_len.js` (spawnSync bash mit `echo ${#BASH_EXECUTION_STRING}`) | 8182 → 8182; **8193 / 9002 / 20002 → 8186**; `-c` ohne `-l` ebenso 8186; 1200 `echo`-Zeilen (12 103 Z.) brechen bei `L828` ab; **über stdin 20 000 Zeichen ganz**. Ursache: Git Bash (MSYS) kappt das Kommandozeilen-Argument. Der Kommentar „SIE LIEGT VOR DIESEM SERVER“ in `index.js` war falsch; Beleg dafür schon 26.09. („Angekommen: 8813 Zeichen“, `regeln/bruecke.md`) |
| M4 | Grenze 50 s | `echo START; sleep 56; echo ENDE` | Antwort nach **50,0 s** „IM HINTERGRUND … auto-210716-18700“; `warte.sh … 45` danach: rc 0, beide Zeilen, 4,8 s |
| M5 | `warte.sh 45` ~47 s | `bash tools/hinter.sh tsprobe 'sleep 120; …'`, dann `s=$(date +%s%3N); bash tools/warte.sh tsprobe 45; …` | **51 837 ms** – rissen die 50-s-Grenze, der Abholaufruf ging selbst in den Hintergrund (`auto-210816-14540`). Ursache: `warte.sh` zählt Schlafrunden (`t+=2`), nicht Wanduhr; unter Last kosteten `10× sleep 2` 23 842 ms (+19 %) |
| M6 | Umlaute | `printf 'äöüß €'`; `python3 -c "print('äöüß €')"`; `node -e …`; `cmd //c echo äöü` | bash und node richtig; **python → `���� �`** (`sys.stdout.encoding` = cp1252, `PYTHONUTF8` leer); cmd ebenso kaputt |
| M7 | CRLF / Backslash | `cat > ts_probe.txt <<'EOF'` mit `äö` und `\n`; `od -c` | LF, UTF-8 (`303 244`), `\ n` erhalten – kein CRLF, kein Backslash-Verlust |
| M8 | Parallele Sitzungen | `mcp-server-Training Shell.log` (Desktop-Logs), Kladde | eine Server-Instanz seit 19:13Z (einziges „Initializing“), Code-Sitzungen kamen später dazu; Kladde heute 70 Aufrufe aus mehreren Sitzungen gemischt; `letzte_ausgabe.txt` überschreibt jeder Aufruf jeder Sitzung (angenommen: eine gemeinsame Instanz; Werkzeug-Aufrufe loggt die App seit 18.10. nicht mehr) |
| M9 | stdin | Probe 15 (`cat; echo NACH_CAT`, `timeout_ms` 5000) gegen 1.1.2 | **hängt bis zur Zeitgrenze** (stdin des Kindes ist eine offene Pipe des Servers); Vorgabe 600 s |
| M10 | Arbeitsordner | Kopfzeile jedes Aufrufs | `CWD=C:\Users\…\Training` = **Hauptbaum**, auch aus einer Worktree-Sitzung. `info` zeigte die uncommitteten A75-Dateien einer anderen Sitzung |
| M11 | `info` | `mcp__Training_Shell__info` | 4,6 s (u. a. `gh auth status` übers Netz) |

## 3. Schwächen und Vorschläge (Nutzen · Preis · Risiko)

| # | Vorschlag | Nutzen (gemessen) | Preis | Risiko |
|---|---|---|---|---|
| V1 **(Empfohlen)** | Befehl als Datei an bash (`bash -l <datei>`), stdin zu (`"ignore"`) – **Prototyp 1.2.0 im Zweig** | 8186-Grenze weg (M3/M3b, Probe 13: 9000+ Zeichen ganz); kein Hängen bei stdin-Lesern (M9, Probe 15); Stückeln mit `cat >>` entfällt | einspielen + App-Neustart (Nutzer); +1 Datei je Aufruf in `_to_delete/helfer/`, danach gelöscht | `$0`/`BASH_EXECUTION_STRING` anders (`git grep BASH_EXECUTION_STRING`: kein Treffer im Repo) |
| V2 **(Empfohlen)** | `PYTHONUTF8=1`, `PYTHONIOENCODING=utf-8` fürs Kind – **im Prototyp** | Python-Umlaute lesbar (M6, Probe 14) | keiner | Python-`open()` ohne `encoding=` schreibt dann UTF-8 statt cp1252 – passt zum Repo (UTF-8), Zeilenenden unverändert |
| V3 **(Empfohlen)** | `warte.sh` misst Wanduhr (`$SECONDS`, `sleep 1`) – **im Zweig** | 45 s bleiben 45–46 s statt 51,8 s (M5) | 3 Zeilen | keins erkennbar |
| V4 **(verworfen 05.12.2026)** | Sentinel `#ENDE` lockern (Warnung statt Ablehnung) | eine Regel weniger in Skill/Doku | Skill, `regeln/bruecke.md`, Beschreibung ändern | Brückenweg (Chat/Cowork) nicht gemessen; 26.09. kamen dort 8813 Zeichen an. **Erst nach V1 auf der Brücke messen** – bis dahin Pflicht lassen (Prototyp lässt sie) |
| V5 | Abholen im Server: `run` mit `abholen: <name>` wartet ohne Bash-Forks bis 45 s | kein `warte.sh`-Fork, genaue Zeit | ~30 Zeilen + Proben | gering; V3 löst das Messproblem schon billiger |
| V6 | `letzte_ausgabe.txt` je Lauf eindeutig (`ausgabe-<pid>-<n>.txt` in der GEKUERZT-Zeile) | keine Fremdausgabe bei parallelen Sitzungen (M8) | ~5 Zeilen | Aufräumen nötig |
| V7 | Worktree-Sitzungen: Training Shell nicht für git/Tests nutzen, sondern das eigene Bash-Werkzeug (oder `cd <worktree>`) | keine Befehle am falschen Baum (M10) | Satz in Skill/Brief | – |
| V8 | `-l` weglassen | −0,22 s je Aufruf (M2) | – | PATH/Profil fehlen (nicht gemessen) – **nicht empfohlen** |
| V9 | Kladde abschaffen | weniger Schreiben | `wache.py` (Notfallweg) verliert Messpunkt | **nicht empfohlen**, solange `wache.py` Notfall bleibt |

**Sicherheit:** Der Server führt jeden Befehl als der Nutzer aus; eine Positivliste wäre Scheinsicherheit (Kommentar im Kopf von `index.js`,
bleibt richtig). Prompt-Injektion trifft ihn wie jede Shell. Neu durch V1: Befehlsdateien im gitignorierten `_to_delete/helfer/`, gelöscht nach Ende.

**Neu schreiben? Nein.** 438 Zeilen ohne Abhängigkeit, 44 bestehende Proben grün; jede gemessene Schwäche sitzt an einer Stelle
(`spawn`-Aufruf, Umgebung, `warte.sh`). Der Prototyp ändert ~20 Zeilen; Probe jetzt 50 Fälle grün, **Gegenprobe**: dieselbe Probe gegen
1.1.2 ist an 13/14/15 rot (3 Abweichungen) – die Proben fangen die Befunde.

## 4. Prototyp (Zweig `claude/training-shell-pruef-4cf5ee`, nicht eingespielt)

- `tools/training-shell/index.js` 1.2.0: Datei statt `-lc`, stdin zu, `PYTHONUTF8`, Kommentar zur Kürzung korrigiert; Sentinel unverändert.
- `tools/training-shell/manifest.json` 1.2.0 (Manifest-Abweichung → einmal `.mcpb` neu installieren, laut `einspielen.sh`).
- `tools/training-shell/probe.py`: Proben 13–15. `python3 tools/training-shell/probe.py` → PROBE GRUEN (50 Proben), 44 s.
- `tools/warte.sh`: Wanduhr.

## 5. Entscheidungen

**Entschieden (Nutzer 04.12.2026, über Orchestrator `local_8bef192c…`): V1–V3 + V7 übernehmen.** V1–V3 liegen im Zweig; V7 schreibt die
Leitung in den Skill. Einspielen nach dem Merge: `bash tools/training-shell/einspielen.sh` (meldet „manifest weicht ab“) → die
gepackte `tools/training-shell/training-shell.mcpb` in der Desktop-App von Hand neu installieren → App beenden und neu starten → Kopfzeile
muss `SERVER=1.2.0/…` ohne ⚠️ zeigen; Gegenprobe: ein Befehl über 8186 Zeichen läuft bis zur letzten Zeile.

**Entschieden (Nutzer 05.12.2026, Leitung Code-Tab web.de): V4 gestrichen – `#ENDE` ab 4000 Zeichen bleibt dauerhaft Pflicht.** Grund: die
Pflicht kostet eine Zeile je langem Befehl und fängt jede Kürzung ab (ohne `#ENDE` lehnt der Server ab), egal wo sie entsteht; die
Brücken-Messung hätte nur entschieden, ob sie gelockert wird. Aus dem Code-Tab ist die Brücke nicht messbar (kein Werkzeug startet eine
Chat-/Cowork-Sitzung; `start_session` startet nur Code-Sitzungen) – der Nutzer hat sie darum selbst gemessen (Abschnitt 7). Der Skill-Satz „Pflicht, bis der Nutzer nach der V4-Messung entscheidet“
wird beim nächsten Plugin-Release angepasst (A85).

Damals offen (Stand vor dem Entscheid):

1. V1–V3 übernehmen und einspielen (`einspielen.sh`, `.mcpb` neu installieren, App neu starten)? Empfohlen, Beleg M3/M5/M6/M9 + Gegenprobe.
2. Danach V4: Sentinel auf der Brücke (Chat/Cowork) mit >8186 Zeichen messen, dann Pflicht lockern?
3. V7 in Skill und Sitzungs-Briefe aufnehmen (Worktree-Sitzungen nutzen ihr eigenes Bash)?
4. Skill-Satz „jeder Brücken-Aufruf kostet ~4 s“ auf „Brücke ~4 s (angenommen), Code-Tab ≈ 0,5 s (M1)“ ändern? (Skill-Änderung = Plugin-Release, nur Leitung.)

## 6. Prüfauftrag 04.12. – drei Befunde (Fassung 1.2.1)

Gemessen 04.12.2026 von der Leitung an `tools/training-shell/index.js` 1.2.0 (sha1 e6970f1f…); die Fixes sind in 1.2.1, Probe 16–17 in `probe.py`.

| Befund | bestätigt | Beleg | Fix |
|---|---|---|---|
| 1. Texte der Werkzeugbeschreibung `run` und des Ablehnungstexts (und Skill „Grenzen der Training Shell“ → „Länge“) sagen noch „kürzt bei ~8190 Zeichen STILL ab“ / „Stücke unter ~6000“ | ja | Seit 1.2.0 geht der Befehl als Datei an bash; 9608 Zeichen kamen ganz an (BEFEHL=9608, letzte Zeile lief); Kürzung lag in Git Bash `-c` bei 8186 | Texte neu: Sentinel `#ENDE` ab 4000 Zeichen bleibt Pflicht (Nutzer-Entscheid offen bis V4 auf der Brücke Chat/Cowork gemessen); Code-Tab 9000+ laufen ganz; Brücke ungemessen. Skill gleich (Plugin 1.3.26) |
| 2. `timeout_ms` = "abc" → `parseInt` = NaN → Lauf bricht nach ~0,3 s ab („ABGEBROCHEN: Zeitgrenze NaN s“) | ja | Gegenprobe: Probe 16 am Stand 1.2.0 rot für "abc" (für "" und weggelassen ok) | `parseInt(arg.timeout_ms, 10) \|\| ZEIT_VORGABE` vor dem Klemmen |
| 3. `befehl-<pid>-<n>.sh` in `_to_delete/helfer/` bleiben bei hartem Prozessende liegen (gemessen: `taskkill /F` mitten in `sleep 20`) | ja | Gegenprobe: Probe 17 am Stand 1.2.0 rot (Datei mit toter pid bleibt) | Beim Serverstart alle `befehl-<pid>-*.sh` löschen, deren pid nicht läuft (`process.kill(pid, 0)`; eigene pid nie; EPERM = lebt) |

Probe nach den Fixes: `python3 tools/training-shell/probe.py` → PROBE GRUEN (57 Proben). Nicht gemessen: Verhalten unter Windows/Git Bash (Probe lief in der Cloud, Linux) – das Einspielen und `taskkill`-Wiederholung am PC bleiben offen (A81).

## 7. Gegenprobe am PC nach dem Einspielen (05.12.2026, Code-Tab, Konto web.de)

Kopfzeile `SERVER=1.2.1/3fb6251a` ohne ⚠️ (`mcp__Training_Shell__info`). Befehl mit 8468 Zeichen (`echo LAENGE_START`, 85 Kommentarzeilen,
Marken `MARKE_10`…`MARKE_80`, `echo LAENGE_ENDE`, `#ENDE`): Kopf `BEFEHL=8468`, rc 0, 0,5 s, **alle Marken bis `LAENGE_ENDE` liefen** –
die 8186-Grenze (M3/M3b) ist im Code-Tab weg. **Brücke (Chat/Cowork), gemessen vom Nutzer 05.12.2026:** Probe `_to_delete/helfer/v4_bruecke_auftrag.txt` (95 Füllzeilen, Marken
`MARKE_10`…`MARKE_90`, `#ENDE`) → Kopf `BEFEHL=9381 Zeichen`, rc 0, letzte Zeile `LAENGE_ENDE`, alle Marken liefen. Die Brücke kürzt
mindestens bis 9381 Zeichen nicht. Am Entscheid (Abschnitt 5: `#ENDE` bleibt Pflicht) ändert das nichts.
