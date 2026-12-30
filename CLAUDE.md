# AP1-Lernprogramm (FISI 2026) – Einstieg für Claude

<!-- Neu 26.11.2026 (BUILD_LOG 296, Nutzer-Entscheid nach Abgleich mit den Anthropic-Leitfäden).
     Diese Datei lädt Claude Code in JEDER Sitzung (Desktop, Cloud, CLI). Sie trägt KEINEN Stand und keine
     Regeln im Wortlaut – nur Wegweiser. Ziel laut Doku (code.claude.com/docs/en/memory): unter 200 Zeilen.
     Stand: START_PROMPT.md Abschnitt 2 · nächster Griff: letzter BUILD_LOG.md-Eintrag „Damit offen“. -->

Lern-App für die AP1-Prüfung (Fachinformatiker Systemintegration). Die App ist der Neubau `neu/` (React + TS),
ausgeliefert als `v2/` über Cloudflare; der Fragenpool liegt in `pool/`.

## Start jeder Sitzung
1. Skill `fisi:fisi-lernapp` laden (auch bei „weiter“) – er regelt Verbindung, Konto und Ablauf.
   **Ausnahme (Nutzer-Entscheid 09.12.2026, `regeln/git.md`):** eine Worktree-Unter-Sitzung mit Brief der Leitung lädt den Skill
   und `start.sh --neuer-chat` (Schritt 2) nicht; sie liest, was der Brief nennt, dazu `git status` und `git log --oneline -3`.
2. `bash tools/start.sh --neuer-chat <gmail|web.de>` – misst Baum, Log, Remote, CI, Plugin; zeigt den nächsten Griff.
3. Nur lesen, was der nächste Griff braucht: Werkzeug/Neubau → `EINSTIEG.md`; sonst `START_PROMPT.md` (Kern).

## Was wann gelesen wird
Die Pflichttabelle steht in `START_PROMPT.md` Abschnitt 6. Die Themendateien `regeln/*.md` werden ganz gelesen. Die Herleitung zu `git`, `messen`, `pool`
und `bruecke` steht in `regeln/belege/<thema>.md` – nur lesen, wenn eine Regel geändert, angezweifelt oder im Einzelfall ausgelegt wird.
Beim Arbeiten an passenden Pfaden erinnern die pfadbezogenen Regeln in `.claude/rules/` daran.

## Riegel (deterministisch, nicht verhandelbar)
- Vor jedem Commit `bash check.sh` grün (nur Doku, also `*.md` in der Wurzel außer `0[1-8]_*.md`, in `regeln/` und `entscheide/`, oder `tools/plugin/`: `bash check.sh doku`; nur Werkzeug, Einstellung oder Doku ohne App-Dateien: `bash check.sh werkzeug`, das Pfad-Tor entscheidet; `docs/` braucht den vollen Lauf); committen nur über `bash tools/gitc.sh commit -F <datei>`.
- Push nur über `bash tools/gitc.sh push origin main` (prüft den Stempel, pusht einen PR-Zweig, legt den PR an, Auto-Merge Squash), nie `--force`.
  main nimmt nur PRs an (Ruleset); nach dem Merge `bash tools/gitc.sh nachziehen`. Der Hook `tools/hooks/git_riegel.js` sperrt
  direktes `git commit`, direkten Push auf main und jeden Force-Push.
- Einen Version-Bump (Release) vorher beim Nutzer erfragen.
- Mutationstest (Stryker) nie lokal und nie je Paket: der Nachtlauf auf GitHub reicht (Nutzer-Entscheid 16.12.2026, `regeln/git.md`); `tools/stryker_lauf.sh` sperrt sonst.
- Vor jedem Commit `git log --oneline -3` lesen – ein fremder Commit heißt: ein zweiter Chat arbeitet mit.

## Agenten
Feste Projekt-Agenten in `.claude/agents/` (Modell und Werkzeuge stehen dort): `recherche` (Haiku), `pruefer` (Opus),
`entwurf` (Sonnet, nur Kopien), `Explore` (Haiku). Regeln: `tools/plugin/fisi/skills/fisi-lernapp/agenten.md` (einzige Stelle; Nachschlagedatei des Skills `fisi:fisi-lernapp`); Belege `TASKLIST.md` Abschnitt 0.

## Arbeitsweise
- Keine Aussage und keine Empfehlung ohne Messung (Befehl oder Datei nennen); Ungemessenes heißt „angenommen“.
- Entscheidungen mit mehreren sinnvollen Wegen: erst fragen (AskUserQuestion), nie still ausweichen.
- Der Arbeitsbaum ist die Wahrheit, nicht die Doku.
- Lese-Schritte, die nicht voneinander abhängen (Read, Grep, `git log`, `wc`), in EINEM Schritt abschicken – jeder einzelne Schritt liest den ganzen Kontext neu.
- Nach einer Änderung an der Live-Seite selbst im eingebauten Browser prüfen (`regeln/git.md`, 26.11.2026).
- Am Ende einer Runde: `BUILD_LOG.md`-Eintrag mit Schlusszeile „Damit offen: …“.
- Jede Übergabe geht als Kommentar in **Issue #3 „an nächste Leitung“** von `Fisi2026/ap1-postfach`, egal welches Konto weiterarbeitet
  (`gh issue comment 3 --repo Fisi2026/ap1-postfach --body-file <datei>`; Nutzer-Entscheid 21.12.2026, `regeln/git.md`). Das ist der einzige Kanal;
  der Start zeigt die letzte Übergabe ganz oben.
- Leit- und Unter-Sitzungen laufen auf dem Desktop (`target: "local"`), Cloud-Sitzungen nur auf ausdrücklichen Zuruf (Nutzer-Entscheid 07.12.2026,
  `regeln/git.md`). Eine Cloud-Sitzung kann sich nicht auf den PC umhängen – neu starten.
