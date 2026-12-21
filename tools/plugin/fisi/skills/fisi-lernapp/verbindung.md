# Verbindung und Shells ohne eigenes Bash (Nachschlagedatei zu fisi-lernapp)

Lesen, wenn der Chat kein eigenes Bash im Repo hat (Chat/Cowork), die Training Shell nutzt, `device_bash` hat oder auf der
Cloud-Seite läuft. Im Code-Tab auf dem PC entfällt die Verbindungsprüfung.

## Verbindung messen (Start, Schritt 1)

| Stufe | Erkennbar an | Wenn sie fehlt |
|---|---|---|
| A. Chat mit Rechner verknüpft | `get_device_info` antwortet (nur dieser Test zählt) | `device_request_folder_access(["~/Claude/Projects/Training"])`; sonst Chat in der Desktop-App führen bzw. „Link to this computer“ |
| B. Ordner verbunden | `connectedFolders` enthält den Ordner | `device_request_folder_access(["~/Claude/Projects/Training"])`, je Chat einmal |
| C. Training Shell da | `…Training_Shell__run` in der Werkzeugliste | „Training Shell veraltet“ in `regeln/bruecke.md` |

Keinen Rechner- oder Benutzernamen in einen Plugin-Skill schreiben (Wächter 4e12). Welche Werkzeuge es gibt, sagt nur die
Werkzeugliste (`ToolSearch`). Frischer Rechner, alter Ordner, Training Shell veraltet: `regeln/bruecke.md`, Belege B-bruecke-27.

## Shells

| Shell | Wofür |
|---|---|
| Training Shell (Git Bash, immer im HAUPTBAUM) | `check.sh`, Suiten, vitest, tsc, Bau, git, Push, `ci2.sh` |
| `device_bash` (Linux-VM) | nur Lesen, `grep`, LF-sicheres Schreiben – keine Tests, kein git, kein `rm` |
| Cloud-Seite | nur auf ausdrücklichen Zuruf (seit 07.12.2026); Weg „Cloud baut, PC misst“: `regeln/bruecke.md` |

- Training Shell: Aufruf ~60 s gedeckelt; lange Läufe `bash tools/hinter.sh <name> '<lauf>'`, abholen `bash tools/warte.sh <name> 45`
  (rc 124 = läuft noch). Befehle über 4000 Zeichen enden mit eigener Zeile `#ENDE`. Aufrufe bündeln, Ausgaben klein
  (`--reporter=dot`, große Ausgaben nach `_to_delete/helfer/`). Einzelheiten: `regeln/bruecke.md`, Belege B-bruecke-27.
- Eine Worktree-Sitzung nutzt nie die Training Shell (V7), sondern ihr eigenes Bash.
