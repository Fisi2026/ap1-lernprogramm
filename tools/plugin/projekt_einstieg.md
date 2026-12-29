# FISI-2026-Lern-App – Einstieg für einen neuen Chat

**Dieses Dokument ist nur ein Wegweiser. Stand und Regeln stehen im Repo, nicht hier.**
Quelle: `tools/plugin/projekt_einstieg.md` im Repo – in JEDEM Konto als Projekt-Dokument „Training" hinterlegen
(neu gefasst 17.09., ergänzt 26.09. „Neuer Rechner", 27.09. Plugin, Lehrbuch-Repo, Verknüpfen; 28.09. Lehrbuch ohne PDFs).

## So fängt ein Chat an

1. **In der Claude-Desktop-App auf dem PC starten.** Fehlen die Rechner-Werkzeuge, aber
   `device_request_folder_access` ist da: diesen mit `%USERPROFILE%\Claude\Projects\Training` aufrufen –
   das hat am 27.09. den Chat verknüpft, als „Link to this computer" nicht angeboten wurde.
2. **Skill `fisi:fisi-lernapp` benutzen** (Plugin „fisi", je Konto installiert). Er beschreibt den Start:
   `bash tools/start.sh --neuer-chat <gmail|web.de>`, Shells, Arbeitsweg über die Cloud-Seite, Prüfen/Pushen.
3. **Skill-Liste ansehen:** `fisi:fisi-lernapp` muss da sein, Skills anderer Herkunft sind normal (token-wache entfiel mit fisi 1.3.2, E077; agenten-orchestrierung ist seit 1.3.34 dessen Datei `agenten.md`). **`fisi-lernapp`, `token-wache`, `agenten-orchestrierung` ohne `fisi:`** = alte
   Konto-Skills (löschen); fehlt `fisi:fisi-lernapp` = Plugin fehlt. `start.sh` zeigt im Abschnitt PLUGIN die SOLL-Fassung
   und warnt, wenn das Konto älter ist.
4. Ohne Skill: Ordner verbinden und **`START_PROMPT.md` lesen und exakt danach arbeiten.**

## Neuer Rechner (einmal, macht der Nutzer in PowerShell)

```powershell
winget install -e --id Git.Git ; winget install -e --id GitHub.cli
# PowerShell schliessen und neu oeffnen, dann:
gh auth login -h github.com -p https -w
gh repo clone Fisi2026/ap1-lernprogramm "$env:USERPROFILE\Claude\Projects\Training"
cd "$env:USERPROFILE\Claude\Projects\Training"
powershell -ExecutionPolicy Bypass -File tools\einrichten.ps1
```

**Fertige Dateien ohne Klon:** github.com/Fisi2026/ap1-lernprogramm → **Releases** → neuestes
„Werkzeuge: Plugin fisi …, Training Shell …" (`fisi-<v>.plugin`, `training-shell-<v>.mcpb`, dieses Dokument).

`einrichten.ps1` installiert Python, Node, jq, fährt `tools/einrichten.sh` (Git-Identität, Node-Pakete,
**Lehrbuch: klont das private Repo `Fisi2026/ap1-buch` nach `..\Buch`**) und zeigt am Ende
`tools\training-shell\training-shell.mcpb` im Explorer. **Diese Datei MANUELL in der Desktop-App
installieren** (Doppelklick öffnet nur einen Chat) und **die App neu starten**.
Danach im Chat: `bash tools/einrichten.sh --pruefen` – sagt, was noch OFFEN ist.
**Lerner-Meldungen lesen** (Cloudflare D1 `ap1-meldungen`, BUILD_LOG 122): einmal in Git Bash im Ordner `neu`
`npx wrangler login` (Browser-Anmeldung beim Cloudflare-Konto). Pruefen: `npx wrangler whoami`.
Das Lehrbuch liegt seit 28.09. im Repo `Fisi2026/ap1-buch` – **ohne die drei Westermann-PDFs**
(je über 100 MB, GitHub-Grenze; sie stehen in `..\Buch\.gitignore`). **Diese PDFs von Hand nach
`..\Buch` kopieren** (USB-Stick o. ä.); `einrichten.sh --pruefen` meldet, wenn sie fehlen.

## Neues Konto (oder Plugin-Update)

Das **Plugin „fisi"** hängt am **Konto**, nicht am Rechner. Der Chat baut es aus dem Repo und legt
es als Release ab (`bash tools/werkzeug_release.sh`, siehe oben „Fertige Dateien") und schickt die Datei; der Nutzer installiert sie **in beiden Konten**
und löscht alte Konto-Skills gleichen Namens. Danach trägt der Chat die Fassung in
`tools/plugin/installiert.txt` ein. Ablauf: `tools/skill_nachtraege.md`.
Ebenfalls je Konto: **dieses Projekt-Dokument** (Quelle oben) und der Connector „Cloudflare Developer Platform".

## Sitzungen

Sitzungen starten lokal auf dem PC; Cloud nur auf ausdrücklichen Zuruf des Nutzers (`regeln/git.md` Abschnitt 6, der Weg dafür: `regeln/bruecke.md`).

## Wo was steht (alles im Repo)

| Datei | Inhalt |
|---|---|
| `START_PROMPT.md` | Stand, Übergabe, Arbeitsregeln, PFLICHT-Tabelle |
| `EINSTIEG.md` | Kurzfassung (erzeugt) – genügt für Werkzeug- und Neubau-Arbeit |
| `regeln/*.md` | die teuren Lehren nach Thema (pool, messen, git, bruecke, dateien) – welche Pflicht ist, sagt `START_PROMPT.md` Abschnitt 6 |
| `docs/plaene/PLAN_NEUBAU.md` | Neubau `neu/` (Etappen, Reihenfolge) |
| `entscheide/README.md` | Index aller Entscheide, je eine Datei `entscheide/E0xx-*.md` |
| `DEPLOY.md` | Auslieferung, Cloudflare-Worker, D1 `ap1-meldungen` |
| `BUILD_LOG.md` | was zuletzt geschah („Damit offen: …" im letzten Eintrag) |

⛔ **Nur ein Chat je Arbeitsbaum.** Commit-, Push- und Versionsstand stehen absichtlich nirgends hier –
`git log --oneline -5`, `git status --porcelain` und `python3 tools/ungepusht.py` sind die Wahrheit.
