# Regeln für alle Zugprobe-Sitzungen (von der Leitung, Auftrag des Nutzers vom 10.12.2026)

Du bist eine Unter-Sitzung mit Brief der Leitung: Skill `fisi:fisi-lernapp` und `tools/start.sh --neuer-chat` NICHT laden.
Lies diese Datei, `PLAN_ZUGPROBE.md` (liegt daneben), dann `git status` und `git log --oneline -3`.

- Shell: nur dein eigenes Bash/PowerShell im eigenen Worktree, NIE die Training Shell. Für Tests/Bau zuerst `bash tools/einrichten.sh`.
  In `neu/` prüft `tsc -p .` nichts – `npx tsc --noEmit -p tsconfig.test.json`.
- NUR PRÜFEN: nichts im Repo ändern, kein Commit, kein Push, kein voller `check.sh`, kein Version-Bump.
  `pool/*.json`, `BUILD_LOG.md`, `aufgaben.json` schreibt nur die Leitung. Hilfsskripte ins Scratchpad oder in diesen Ordner.
- Pool lesen: `node tools/pool_laden.js --json fragen` · `node tools/pool_query.js` (ohne Argument = Befehle; 6–8 Fragen je Aufruf).
  Vor Pool-Urteilen `regeln/pool.md` und `regeln/messen.md` ganz lesen – dort stehen frühere Nutzer-Entscheide, die man nicht neu meldet.
  Frühere Befunde: `docs/befunde/QUALITAET_*.md`.
- Keine Aussage ohne Messung (Befehl oder Datei nennen); Ungemessenes heißt „angenommen“. Nie behaupten, etwas geprüft zu haben,
  das nicht geprüft wurde: im Bericht steht, wie viele von wie vielen gelesen wurden.
- Inhaltliche Funde (Schwere 1 und 2, die eine Lösung oder Bedeutung betreffen) vor dem Bericht vom Agenten `pruefer` bestätigen
  lassen (vorher `tools/plugin/fisi/skills/fisi-lernapp/agenten.md` lesen); nicht bestätigte getrennt auflisten.
- Ergebnis: Datei `befund_P<n>.md` in diesem Ordner, Tabelle
  `| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |`
  Schwere 1 falsch · 2 irreführend/verrät die Lösung · 3 Kosmetik. Klasse `tippfehler` | `loesung` | `verweis` | `frage-nutzer`.
  Oben eine Zusammenfassung (≤ 15 Zeilen): geprüfte Menge, Zahl je Schwere, Muster, Vorschläge für automatische Prüfregeln.
  Nach jedem Block von etwa 50 Fragen zwischenspeichern.
- Nur die Leitung startet Sitzungen. Du rufst NIE `start_session` oder `hand_off_to_session` und schreibst anderen Unter-Sitzungen nicht.
  Bei 50 % Kontext: Stand + Rest in `befund_P<n>.md`, kurze Meldung per `SendMessage` an `local_9c05f873-43c4-40b0-ac4b-900631243b48`, Zug beenden.
- Am Ende: Zusammenfassung als letzte Nachricht (Dateiname zuerst).
