# P2: Entwürfe zu beiden Wegen (nur zum Messen und Prüfen, nichts übernommen)
`P2_messen.py --wege` liest die Blöcke zwischen den Marken, misst sie und prüft beide `git.md`-Fassungen mit `tools/regelkern.py`.

<!-- A-SKILL -->
## Parallel arbeiten = Standard und Orchestrator (Nutzer-Entscheide 01.12.2026; einzige Stelle, Belege `regeln/belege/git.md`)

Gilt ohne dass der Nutzer es sagt. Sitzungs-Werkzeuge: Code-Tab `start_session` / `SendMessage` / `archive_session`;
MCP `claude-code-remote` `create_session` (`prompt` = ganzer Brief, dazu `title`, `tags`) / `send_message` / `archive_session` – die Werkzeugliste entscheidet.

0. **Zerlegungssatz VOR dem ersten Arbeitsschritt:** bevor der Orchestrator in einer Etappe die erste Datei ändert, schreibt er
   dem Nutzer EINEN Satz – welche Teile jetzt parallel als Worktree-Sitzung starten und welchen er selbst macht, oder warum die
   Etappe nicht teilbar ist (Dateien nennen). Ohne diesen Satz kein Arbeitsschritt; nicht um Erlaubnis fragen, starten statt ankündigen. Erinnerung: Hook-Zeile `[regeln]` (`limits.ts`, Wächter 4e15).
1. Zerlegen in unabhängige Teile mit getrennten Dateien (z. B. Pool ↔ Kursdatei/Spickzettel ↔ Werkzeug/Doku).
2. Jeden abtrennbaren Teil SOFORT als eigene Sitzung starten (`target: "local"`, `use_worktree: true`; Cloud nur auf Zuruf, eine Cloud-Sitzung
   kann sich nicht auf den PC umhängen); Brief: Dateien, Ziel, „fertig“ = …, nur eigener Zweig, diese Regeln + Orchestrator-ID (`local_…`).
   **Der Brief trägt die nötigen Regeln selbst** (die Unter-Sitzung lädt diesen Skill nicht, Ausnahme oben): mindestens Shell-Satz (eigenes Bash,
   nie die Training Shell – V7), Commit-Weg (kein eigener Commit bzw. nur `gitc.sh`), gemeinsame Dateien tabu (Nr. 4), Orchestrator-Regel (Nr. 5),
   Schwelle 60 % (Notiz + Meldung), „keine Aussage ohne Messung“, kein voller `check.sh` – Einzelprüfung (`bash tools/suite.sh <name>`,
   `npx vitest run <pfade> --reporter=dot`, bei `neu/` tsc + `npx vite build` + `git add -A v2`), Stand als Zweig mit Dateiliste oder `git format-patch`
   unter `_to_delete/helfer/`, Ausnahme: der Auftrag IST die Messung von `check.sh` –, kein Version-Bump (Nr. 7), bei Commits im Worktree
   `git config user.email/name` (4e14), bei Subagenten der Pfad `tools/plugin/fisi/skills/fisi-lernapp/agenten.md`, Meldungen an die Leitung höchstens
   2 Zeilen, auch die Schlussmeldung (Ergebnis mit Zahl, Dateipfad; Befunde, Tabellen, Diffs als Datei unter `_to_delete/helfer/<auftrag>/` oder im
   Notizordner, A133) – und jede weitere Regel, die der Teil braucht.
3. Eine Leitung übernimmt die Zweige per `git cherry-pick -n`, fährt EIN volles `check.sh`, EINEN Commit, EINEN Push.
4. Gemeinsame Dateien (`BUILD_LOG.md`, `aufgaben.json`, `pool/*.json`) schreibt nur die Leitung.
5. **Nur der Orchestrator** (die Sitzung, mit der der Nutzer spricht) startet Sitzungen. Ein Unterchat ruft NIE `start_session`/
   `create_session` oder `hand_off_to_session` – auch nicht an der Schwelle. Stattdessen: Übergabe-Notiz in den gemeinsamen
   Notizordner, Meldung per `SendMessage`/`send_message` an die Orchestrator-ID, Zug beenden. Unterchats schreiben einander nicht.
6. **Archivieren im selben Zug:** ist eine Unter-Sitzung fertig (Zweig per `cherry-pick -n` ohne Konflikt übernommen, PR gemergt, Befund gelesen
   oder sauber übergeben) → in derselben Antwort `archive_session` für genau diese Sitzung; „Auto-Archiv bei PR-Schluss“ ersetzt das nicht.
   Verweigert der Auto-Modus es, dem Nutzer sofort sagen, welche Sitzung offen blieb.
   **Gestoppte Unter-Sitzung** (`live: false`) mit offenem Rest: per `SendMessage` an ihre `local_…`-ID wecken (startet ihren Zug)
   statt neu zu starten; Brief = nur der Rest + neue Orchestrator-ID. Vorher ihren Worktree-Diff gegen ihr gesichertes Patch prüfen.
7. **Release/Version-Bump nur die Hauptsitzung** (`release.sh`); Unter-Sitzungen melden „bereit für Release“; Briefe planen den Bump nicht ein. Release nur bei
   Änderung an `pool/`, `99_Spickzettel.md` oder den Kursdateien `0[1-8]_*.md` (E094 V7).
8. **Leitung schlank:** zerlegen, übernehmen, gemeinsame Dateien, ein `check.sh`, Commit/Push. Messungen, Proben, Live-Prüfungen,
   Recherchen gehen an Unter-Sitzungen.
9. Einrichtung einer Unter-Sitzung und Push-Fallback (`format-patch`): `regeln/git.md` Abschnitt 7.

Sitzungen sind keine Subagenten: Subagenten regelt [agenten.md](agenten.md) (vorher lesen). Jeder Brief an eine Folgesitzung trägt
„Parallel arbeiten = Standard“ und „Orchestrator“ mit.

<!-- A-GIT -->
## 6. Parallel arbeiten = Standard, Orchestrator
Wortlaut, Brief-Inhalt und Einzelheiten: `tools/plugin/fisi/skills/fisi-lernapp/SKILL.md`, Block „Parallel arbeiten“. Hier nur die Kernsätze:
- Leit- und Unter-Sitzungen starten lokal, Cloud nur auf ausdrücklichen Zuruf. (Beleg: B-git-19)
- Vor dem ersten Arbeitsschritt zerlegen und dem Nutzer EINEN Satz dazu schreiben; jeder abtrennbare Teil startet sofort. (Beleg: B-git-10, B-git-14)
- Nur der Orchestrator startet Sitzungen, übernimmt per `git cherry-pick -n` und archiviert fertige in derselben Antwort. Ein Unterchat startet nie eine: Notiz, Meldung an die Orchestrator-ID, Zug beenden.
  `BUILD_LOG.md`, `aufgaben.json`, `pool/*.json` schreibt nur die Leitung. (Beleg: B-git-11, B-git-13, B-git-20)
- Unter-Sitzung mit Brief lädt weder Skill noch `start.sh`; sie liest, was der Brief nennt, dazu `git status`, `git log --oneline -3`. Der Brief trägt die Regeln selbst. (Beleg: B-git-23)
- Unter-Sitzungen fahren keinen vollen `check.sh` und melden höchstens 2 Zeilen, Inhalt als Datei. (Beleg: B-git-22, B-git-25)
- Start einer Leitung: `list_sessions` mit dem Postfach abgleichen; Gestoppte wecken statt neu starten; vor dem Abschalten in `sicherung/…` sichern. (Beleg: B-git-24)

<!-- B-SKILL -->
## Parallel arbeiten = Standard und Orchestrator (Nutzer-Entscheide 01.12.2026)

Gilt ohne dass der Nutzer es sagt. **Die Regeln stehen in `regeln/git.md` Abschnitt 6 und 7. Die Leitung liest die Datei ganz, bevor sie die erste
Sitzung (Unter-Sitzung oder Folge-Leitung) startet, weckt, übernimmt oder archiviert** – nicht erst vor dem Commit. Sofort und ohne Nachlesen gilt:

- **Zerlegungssatz VOR der ersten Dateiänderung:** EIN Satz an den Nutzer – welche Teile jetzt als Worktree-Sitzung starten und welchen der
  Orchestrator selbst macht, oder warum nicht teilbar (Dateien nennen). Ohne diesen Satz kein Arbeitsschritt; nicht um Erlaubnis fragen, starten statt ankündigen.
- **Jeden abtrennbaren Teil SOFORT als eigene Sitzung starten.** Leitung schlank: Messungen, Proben, Live-Prüfungen, Recherchen gehen an Unter-Sitzungen.
- **Nur der Orchestrator** (die Sitzung, mit der der Nutzer spricht) startet Sitzungen; ein Unterchat nie, auch nicht an der Schwelle.
- **Archivieren im selben Zug**, sobald eine Unter-Sitzung übernommen oder gelesen ist.
- **Release/Version-Bump** nur die Hauptsitzung.

Sitzungen sind keine Subagenten: Subagenten regelt [agenten.md](agenten.md) (vorher lesen).

<!-- B-GIT -->
## 6. Parallel arbeiten = Standard, Orchestrator
- Gilt ohne dass der Nutzer es sagt. Ort: Leit- und Unter-Sitzungen starten lokal (`target: "local"`); Cloud nur auf ausdrücklichen Zuruf. Eine Cloud-Sitzung kann sich nicht auf den PC umhängen. (Beleg: B-git-19)
- Vor dem ersten Arbeitsschritt einer Etappe schreibt der Orchestrator dem Nutzer EINEN Satz: welche Teile als Worktree-Sitzung starten, welchen er selbst
  macht – oder warum nicht teilbar (Dateien nennen). Ohne diesen Satz kein Arbeitsschritt; nicht um Erlaubnis fragen, starten statt ankündigen. Hook-Zeile `[regeln]` (`limits.ts`, `REGELN`, Wächter 4e15). (Beleg: B-git-10, B-git-14)
- Jeder abtrennbare Teil (getrennte Dateien, z. B. Pool ↔ Kursdatei/Spickzettel ↔ Werkzeug/Doku) startet sofort als eigene Sitzung (`use_worktree: true`, vollständiger Brief). Die Leitung übernimmt per
  `git cherry-pick -n`, fährt EIN volles `check.sh`, EINEN Commit, EINEN Push. `BUILD_LOG.md`, `aufgaben.json`, `pool/*.json` schreibt nur die Leitung. (Beleg: B-git-10)
- Sitzungs-Werkzeuge: Code-Tab `start_session`/`SendMessage`/`archive_session`, MCP `claude-code-remote` `create_session`/`send_message`/`archive_session`
  (dort `prompt` = ganzer Brief, dazu `title`, `tags`); die Werkzeugliste entscheidet. (Beleg: B-git-20)
- Nur der Orchestrator (die Sitzung, mit der der Nutzer spricht) startet Sitzungen. Ein Unterchat ruft nie `start_session`/`create_session`/`hand_off_to_session`
  – auch nicht an der Schwelle: Übergabe-Notiz in den gemeinsamen Notizordner, Meldung per `SendMessage`/`send_message` an die Orchestrator-ID, Zug beenden. Unterchats schreiben einander nicht. (Beleg: B-git-11)
- Unter-Sitzung mit Brief lädt weder Skill noch `start.sh`; sie liest, was der Brief nennt, dazu `git status`, `git log --oneline -3`. Darum trägt jeder Brief
  Dateien, Ziel, „fertig“ = …, nur eigener Zweig und die Regeln selbst: Shell-Satz (eigenes Bash, nie die Training Shell – V7), Commit-Weg (kein eigener Commit
  bzw. nur `gitc.sh`, dann `git config` nach Abschnitt 7), gemeinsame Dateien tabu, Orchestrator-Regel + Orchestrator-ID (`local_…`), Schwelle 60 % (Notiz + Meldung), „keine Aussage ohne Messung“,
  kein voller `check.sh`, kein Bump, Meldungen ≤ 2 Zeilen, bei Subagenten `tools/plugin/fisi/skills/fisi-lernapp/agenten.md` – und jede weitere Regel, die der
  Teil braucht. Jeder Brief an eine Folgesitzung trägt dazu „Parallel arbeiten = Standard“ und „Orchestrator“. (Beleg: B-git-10, B-git-11, B-git-23)
- Unter-Sitzungen fahren keinen vollen `check.sh`: Einzelprüfung (`bash tools/suite.sh <name>`, `npx vitest run <pfade> --reporter=dot`, bei `neu/` tsc +
  `npx vite build` + `git add -A v2`); Stand als Zweig mit Dateiliste oder `git format-patch` unter `_to_delete/helfer/`. Ausnahme: der Auftrag IST die
  Messung von `check.sh`. (Beleg: B-git-22)
- Meldung einer Unter-Sitzung an die Leitung höchstens 2 Zeilen (Ergebnis mit Zahl, Dateipfad); Befunde/Tabellen/Diffs als Datei unter
  `_to_delete/helfer/<auftrag>/` oder im Notizordner – auch die Schlussmeldung. (Beleg: B-git-25)
- Archivieren im selben Zug: Zweig übernommen (`cherry-pick -n` ohne Konflikt), PR gemergt, Befund gelesen oder sauber übergeben → in derselben Antwort
  `archive_session` für genau diese Sitzung. „Auto-Archiv bei PR-Schluss“ ersetzt das nicht. Verweigert der Auto-Modus es, dem Nutzer sofort sagen,
  welche Sitzung offen blieb. (Beleg: B-git-11, B-git-13, B-git-20)
- Start einer Leitung: `list_sessions` lesen, offene Leitungen/Unterchats (Worktree-Diff gegen ihr Patch) mit dem Postfach abgleichen, bevor gearbeitet wird.
  Gestoppte Unter-Sitzung (`live: false`) mit offenem Rest: erst ihren Worktree-Diff gegen ihr gesichertes Patch prüfen, dann per `SendMessage` an ihre `local_…`-ID wecken (startet ihren Zug), nicht neu starten;
  Brief = nur der Rest + neue Orchestrator-ID. Vor dem Abschalten sichert die Leitung in `sicherung/<leitung>-<datum>` und meldet ins Postfach. (Beleg: B-git-24)
- Leitung schlank: zerlegen, übernehmen, gemeinsame Dateien, ein `check.sh`, Commit/Push. Messungen, Proben, Live-Prüfungen, Recherchen gehen an Unter-Sitzungen. (Beleg: B-git-20)

<!-- ENDE -->
