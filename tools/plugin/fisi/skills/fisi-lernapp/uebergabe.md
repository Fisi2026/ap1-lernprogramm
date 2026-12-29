# Übergabe bei 60 % oder ETAPPE FERTIG (Nachschlagedatei zu fisi-lernapp)

Lesen, sobald „⛔ ÜBERGABE FÄLLIG“ oder „⛔ ETAPPE FERTIG“ vor einer `[limits]`-Zeile steht oder der Nutzer „Übergabe“,
„neuer Chat“ oder „übergib“ sagt – vor dem ersten Übergabeschritt.

Ein Chat = eine Etappe: Start, Arbeit, `check.sh`, Commit, Push, BUILD_LOG. Der Hook setzt vor jede `[limits]`-Zeile
„⛔ ÜBERGABE FÄLLIG“ ab 60 % Kontext (gegen höchstens 400k) und „⛔ ETAPPE FERTIG“ nach dem eigenen PR-Push. Dann – oder auf
Zuruf („Übergabe“, „neuer Chat“, „übergib“) – übergibt der **Orchestrator** selbst: die neue Leit-Sitzung STARTEN, nie vorschlagen, nie fragen.
**Nur in einem Nutzer-Zug:** Kommt die Schwelle in einem Zug, den eine andere Sitzung oder ein automatisches Ereignis ausgelöst hat
(Brief, `<side-sessions-event>`), startet er nicht, sondern sichert den Stand, meldet sie dem Nutzer („Übergabe bereit – ein Wort genügt“)
und startet erst nach dessen Antwort (Beleg `regeln/belege/git.md` B-git-21, BUILD_LOG 383).
Die Antwort muss eine eigene Nutzernachricht sein: auch direkt nach einer AskUserQuestion-Antwort wird `start_session` verweigert.
Dann bleibt die Karte („own_initiative“); sie verliert `source_branch` – die Basis per SendMessage nachreichen (BUILD_LOG 391).

```
- [ ] 1. Etappe abschließen; BUILD_LOG-Eintrag mit „Damit offen: …“ (nächster Griff + Modell-Empfehlung)
- [ ] 2. check.sh GRÜN → Commit → Push (PR); nach dem Merge gitc.sh nachziehen, im Worktree dazu
         HEAD auf origin/main setzen (`regeln/git.md` Abschnitt 2); dann git ls-remote origin refs/heads/main == HEAD
- [ ] 3. Baum sauber: git status --porcelain leer
- [ ] 4. Offene Fragen an den Nutzer? Dann erst klären
- [ ] 5. Übergabe ins Postfach, VOR dem Start der neuen Leitung (sie liest es zuerst): gh issue comment 3 --repo Fisi2026/ap1-postfach --body-file <datei> (Issue #3 „an nächste Leitung“,
         egal welches Konto weiterarbeitet; einziger Kanal)
- [ ] 6. Neue Leit-Sitzung starten (start_session/create_session, target local, IMMER use_worktree: true; Brief: Stand, laufende Unterchats mit IDs und Zweigen, Modell),
         SOFORT detach_session(<neue ID>) – geteilter Checkout ist nicht detachbar; die neue Leitung ruft zuerst detach_session("self")
- [ ] 7. Unterchats die neue ID melden; alte Leitung archiviert sich (archive_session „self“), sonst tut es die neue. Nie den Nutzer
         eine Sitzung archivieren lassen, unter der eine idle Sitzung hängt, die weiterleben soll – sie geht mit (vorher detachen; `regeln/git.md` Abschnitt 8)
```

Ein Unterchat übergibt nie selbst (`regeln/git.md` Abschnitt 6): Notiz in den gemeinsamen Notizordner, Meldung per `SendMessage`/`send_message` an die Leitung, Zug beenden. Ohne Sitzungs-Werkzeug: Rückfall `create_trigger` (veraltet) in
`regeln/belege/bruecke.md` B-bruecke-27.

**Modell je Etappe** (vor dem Start wählen, nicht mittendrin; im Übergabe-Brief nennen; BUILD_LOG nennt Modell und 7T vorher/nachher):

| Etappe | Modell |
|---|---|
| Features, Tests, Refactors, Befunde nach festem Plan | Sonnet |
| Planung, Architektur, Entscheid-Runden, schweres Debugging, breite Änderungen | Opus |
| rein mechanisch mit Prüfskript | Haiku |

**Sicherung vor dem Abschalten des PCs** (Nutzer kündigt es an oder die Etappe bricht ab): gestagten Stand und Patches der
Unterchats nach `_sicherung/` in einen Zweig `sicherung/<leitung>-<JJJJ-MM-TT>` (nie mergen), Postfach-Meldung mit Zweig, Commit,
Stand je Unterchat (fertig/offen) und nächstem Griff; jede spätere Korrektur als eigene Meldung. Die nächste Leitung löscht den Zweig nach dem Push.
