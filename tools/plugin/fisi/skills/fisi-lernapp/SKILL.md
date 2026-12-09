---
name: "fisi-lernapp"
description: "Einstieg und Arbeitsablauf für die FISI-2026-Lern-App (AP1-Lernprogramm, Projektordner Training): prüft die Verbindung zum Rechner, startet die Messung mit tools/start.sh, legt fest, was gelesen wird, und regelt Prüfen, Committen und Pushen über die Training Shell. Verwenden, sobald ein Chat am Training-Repo arbeitet – auch bei „weiter“, Lern-App, AP1-Lernprogramm, Neubau neu/, Pool, check.sh, Release, Push oder Übergabe an einen neuen Chat."
---

# FISI-Lern-App – Einstieg und Ablauf

Quelle: `tools/plugin/fisi/skills/fisi-lernapp/SKILL.md` im Repo; ändern nur dort (Abschnitt „Skill ändern“).
Kein Projektstand, keine Projektregeln – die stehen im Repo (`START_PROMPT.md`, `TASKLIST.md`). Widerspricht der Skill dem
Repo, gilt das Repo; Widerspruch dem Nutzer melden. Belege und Seltenes: `regeln/bruecke.md` (Blöcke „08.10.2026 – Belege aus
den fisi-Skills“, „07.12.2026 – aus Skill fisi-lernapp ausgelagert“) und `regeln/git.md` (Block „07.12.2026 – aus Skill …“).

## Start

```
- [ ] 1. Verbindung messen (Tabelle unten)
- [ ] 2. Konto vom Nutzer (gmail | web.de), falls nicht bekannt – beide arbeiten am selben Arbeitsbaum
- [ ] 3. bash tools/start.sh --neuer-chat <konto>  (misst Umgebung, Baum, Log, Remote, Ungepushtes, CI, Plugin; nennt den nächsten Griff)
- [ ] 4. Plugin-Abgleich aus der Startausgabe (Block PLUGIN) – Abweichung: erst beheben, dann Etappe
- [ ] 5. Verbrauch: kommt eine [limits]-Zeile?
- [ ] 6. Nur lesen, was der nächste Griff braucht
```

**1. Verbindung** (nur nötig ohne eigenes Bash im Repo, z. B. Chat/Cowork; im Code-Tab auf dem PC entfällt sie):

| Stufe | Erkennbar an | Wenn sie fehlt |
|---|---|---|
| A. Chat mit Rechner verknüpft | `get_device_info` antwortet (nur dieser Test zählt) | `device_request_folder_access(["~/Claude/Projects/Training"])`; sonst Chat in der Desktop-App führen bzw. „Link to this computer“ |
| B. Ordner verbunden | `connectedFolders` enthält den Ordner | `device_request_folder_access(["~/Claude/Projects/Training"])`, je Chat einmal |
| C. Training Shell da | `…Training_Shell__run` in der Werkzeugliste | „Training Shell veraltet“ in `regeln/bruecke.md` |

Keinen Rechner- oder Benutzernamen in einen Plugin-Skill schreiben (Wächter 4e12). Welche Werkzeuge es gibt, sagt nur die
Werkzeugliste (`ToolSearch`). Frischer Rechner, alter Ordner, Training Shell veraltet: `regeln/bruecke.md` Block „07.12.2026“.

**4. Plugin-Abgleich – Pflicht vor jeder Etappe, nie nur ins „Damit offen“:**
```
- [ ] PLUGIN meldet „Konto '<k>' hat X, Repo Y“: .plugin aus dem Release holen (gh release download <tag> -p '*.plugin' -D _to_delete/helfer/plugin<Y>), per SendUserFile schicken (Chat/Cowork ohne eigenes Bash: vorher device_stage_files)
- [ ] Nutzer installiert; auf Bestätigung warten – keine Etappe vorher
- [ ] sha1sum der installierten SKILL.md und hooks/limits.ts == SOLL der Startausgabe (bash tools/plugin/soll.sh <konto>, Zeile „PC:“)
- [ ] tools/plugin/installiert.txt nachziehen, mit dem nächsten Commit pushen
```
Die Skill-Liste enthält nur `fisi:`-Skills; gleichnamige ohne Präfix sind alte Konto-Skills, die der Nutzer löscht.

**5. Verbrauch:** Der Hook hängt jeder Nachricht `[limits] Kontext … · 5h … · 7T …` an. Werte dem Nutzer NUR bei
`[limits] SCHWELLE …` zeigen – und tun, was sie sagt. Jeder Nutzer-Prompt trägt `[regeln] …`: befolgen, nicht zeigen.
Eine eigene Grenze des Nutzers für die Sitzung gilt zusätzlich.
Keine `[limits]`-Zeile: Notfall `python3 tools/wache.py start --konto <k>` und `bash tools/plugin/soll.sh <konto>`.

**6. Was lesen:**

| Arbeit | Lesen |
|---|---|
| Werkzeug, Neubau | `EINSTIEG.md` |
| Pool, Frage, Verweis, Lehrtext, Spickzettel | `START_PROMPT.md` (Kern), `regeln/pool.md`, `regeln/messen.md` – ganz |
| Brücke, Rechnerwechsel, Skript schreibt Projektdateien | zusätzlich `regeln/bruecke.md` |
| Commit, Push, Release, Stand beim Lerner | zusätzlich `regeln/git.md` |
| zusätzlich bei `neu/` | `SCHIENE_NEU.md`, `docs/plaene/PLAN_NEUBAU.md`, letzter `BUILD_LOG.md`-Eintrag |

Einzelne Abschnitte: `python3 tools/abschnitt.py <datei> <marke>` (rc 2 = kein Treffer). `regeln/*.md` immer ganz;
welche, sagt `START_PROMPT.md` Abschnitt 6. Im Zweifel lesen.

## Welche Shell wofür

| Shell | Wofür |
|---|---|
| Training Shell (Git Bash, immer im HAUPTBAUM) | `check.sh`, Suiten, vitest, tsc, Bau, git, Push, `ci2.sh` |
| eigenes Bash einer Worktree-Sitzung | alles im Worktree – nie die Training Shell (V7); jeder Brief an eine Worktree-Sitzung trägt diesen Satz |
| `device_bash` (Linux-VM) | nur Lesen, `grep`, LF-sicheres Schreiben – keine Tests, kein git, kein `rm` |
| Cloud-Seite | nur auf ausdrücklichen Zuruf (seit 07.12.2026); Weg „Cloud baut, PC misst“: `regeln/bruecke.md` |

- Training Shell: Aufruf ~60 s gedeckelt; lange Läufe `bash tools/hinter.sh <name> '<lauf>'`, abholen `bash tools/warte.sh <name> 45`
  (rc 124 = läuft noch). Befehle über 4000 Zeichen enden mit eigener Zeile `#ENDE`. Aufrufe bündeln, Ausgaben klein
  (`--reporter=dot`, große Ausgaben nach `_to_delete/helfer/`). Einzelheiten: `regeln/bruecke.md` Block „07.12.2026“.
- Sichtprüfung am Live-Stand im eingebauten Browser (`…/#<bereich>`).
- Vor jedem Commit `git log --oneline -3`: ein fremder Commit heißt, ein zweiter Chat arbeitet mit – nur eigene Pfade adden, Nutzer bitten, den anderen Chat zu schließen.

## Prüfen, committen, pushen

```
- [ ] 1. Nach jeder Änderung die Einzelprüfung: bash tools/suite.sh <name> bzw. vitest auf den Pfad (Zwischenstand neu/: bash check.sh neu)
- [ ] 2. Alle Dateien fertig – auch BUILD_LOG.md und Doku (KEIN tools/vorlauf.sh, wenn der volle check.sh folgt)
- [ ] 3. Bei neu/: cd neu && npx vite build, dann git add -A v2   (vor 4: check.sh vergleicht den Bau gegen v2/)
- [ ] 4. Im Hintergrund: bash check.sh   (nur *.md außer `0[1-8]_*.md`, oder tools/plugin/: bash check.sh doku)
- [ ] 5. Nur bei „ALLES GRÜN“: bash tools/gitc.sh commit -F _to_delete/helfer/<nachricht>.txt
- [ ] 6. bash tools/gitc.sh push origin main → Zweig pr/<JJJJ-MM-TT>-<sha7>, PR, Auto-Merge (Squash)
         (ohne gh-Login: nur der Zweig – PR + Auto-Merge über die GitHub-Werkzeuge)
- [ ] 7. Im Hintergrund: bash tools/ci_warte.sh → Urteil in _to_delete/helfer/ci.urteil (nennt seinen Commit – prüfen)
- [ ] 8. Beleg: git ls-remote origin refs/heads/pr/… = eigener Commit; nach dem Merge bash tools/gitc.sh nachziehen
```

- Nur `*.md` (außer Kursdateien `0[1-8]_*.md`) / `tools/plugin/`: Schritte 2–8 in EINEM Lauf – `bash tools/hinter.sh dc 'bash tools/doku_commit.sh
  _to_delete/helfer/<msg>.txt <pfade>'`, dann `bash tools/warte.sh dc 45`.
- main nur per PR (Ruleset, nur Squash); direkter Push und Force-Push sperrt `git_riegel.js`. Nach dem Squash: `gitc.sh nachziehen`.
- Rot: beheben, Schritt 4 wiederholen; nie mit rotem Lauf committen. Committen nur über `gitc.sh`, nur eigene Pfade.
- Push macht der Chat selbst, nie `--force`. Version-Bump vorher erfragen.
- Standzeile schon VOR `check.sh` auf „LIVE = committet · PUSH DURCH“ (`python3 tools/standzeile.py vorab`). Was beim Lerner
  ankommt (`python3 tools/ungepusht.py`), SOFORT pushen. Scheitert schon der Push des PR-Zweigs, setzt `gitc.sh` per Folge-Commit „PUSH OFFEN“. Beleg ist der Ref, nicht eine Antwort.
- **Weniger warten:** 2–3 Aufträge je Runde bündeln, Paket vorher per AskUserQuestion abstimmen (Ausnahme: Fix muss sofort zum Lerner – sagen, warum); EIN voller `check.sh` je Runde, kein Vorlauf; während `check.sh`/CI
  weiterbauen; Belege kommen in den nächsten echten Commit, nie als eigener Doku-Push. Committet wird am Ende einer Etappe.

## Parallel arbeiten = Standard und Orchestrator (Nutzer-Entscheide 01.12.2026, Wortlaut `regeln/git.md`)

Gilt ohne dass der Nutzer es sagt. Sitzungs-Werkzeuge: Code-Tab `start_session` / `SendMessage` / `archive_session`;
MCP `claude-code-remote` `create_session` / `send_message` / `archive_session` – die Werkzeugliste entscheidet.

0. **Zerlegungssatz VOR dem ersten Arbeitsschritt:** bevor der Orchestrator in einer Etappe die erste Datei ändert, schreibt er
   dem Nutzer EINEN Satz – welche Teile jetzt parallel als Worktree-Sitzung starten und welchen er selbst macht, oder warum die
   Etappe nicht teilbar ist (Dateien nennen). Ohne diesen Satz kein Arbeitsschritt; nicht um Erlaubnis fragen.
1. Zerlegen in unabhängige Teile mit getrennten Dateien (z. B. Pool ↔ Kursdatei/Spickzettel ↔ Werkzeug/Doku).
2. Jeden abtrennbaren Teil SOFORT als eigene Sitzung starten (`target: "local"`, Cloud nur auf Zuruf); Brief: Dateien, Ziel,
   „fertig“ = …, nur eigener Zweig, diese Regeln + Orchestrator-ID (`local_…`).
3. Eine Leitung übernimmt die Zweige per `git cherry-pick -n`, fährt EIN volles `check.sh`, EINEN Commit, EINEN Push.
4. Gemeinsame Dateien (`BUILD_LOG.md`, `aufgaben.json`, `pool/*.json`) schreibt nur die Leitung.
5. **Nur der Orchestrator** (die Sitzung, mit der der Nutzer spricht) startet Sitzungen. Ein Unterchat ruft NIE `start_session`/
   `create_session` oder `hand_off_to_session` – auch nicht an der Schwelle. Stattdessen: Übergabe-Notiz in den gemeinsamen
   Notizordner, Meldung per `SendMessage`/`send_message` an die Orchestrator-ID, Zug beenden. Unterchats schreiben einander nicht.
6. **Archivieren im selben Zug:** ist eine Unter-Sitzung fertig (Zweig per `cherry-pick -n` übernommen, PR gemergt, Befund gelesen
   oder sauber übergeben) → in derselben Antwort `archive_session` für genau diese Sitzung; „Auto-Archiv bei PR-Schluss“ ersetzt das nicht.
   Verweigert der Auto-Modus es, dem Nutzer sofort sagen, welche Sitzung offen blieb.
7. **Release/Version-Bump nur die Hauptsitzung** (`release.sh`); Unter-Sitzungen melden „bereit für Release“; Briefe planen den Bump nicht ein. Release nur bei
   Änderung an `pool/`, `99_Spickzettel.md` oder den Kursdateien `0[1-8]_*.md` (E094 V7).
8. **Leitung schlank:** zerlegen, übernehmen, gemeinsame Dateien, ein `check.sh`, Commit/Push. Messungen, Proben, Live-Prüfungen,
   Recherchen gehen an Unter-Sitzungen.
9. Einrichtung einer Unter-Sitzung und Push-Fallback (`format-patch`): `regeln/git.md` Block „07.12.2026 – aus Skill fisi-lernapp ausgelagert“.

Sitzungen sind keine Subagenten: Subagenten regelt `fisi:agenten-orchestrierung`. Jeder Brief an eine Folgesitzung trägt
„Parallel arbeiten = Standard“ und „Orchestrator“ mit.

## Eine Etappe je Chat – Übergabe bei 50 % oder ETAPPE FERTIG

Ein Chat = eine Etappe: Start, Arbeit, `check.sh`, Commit, Push, BUILD_LOG. Der Hook setzt vor jede `[limits]`-Zeile
„⛔ ÜBERGABE FÄLLIG“ ab 50 % Kontext (gegen höchstens 400k) und „⛔ ETAPPE FERTIG“ nach dem eigenen PR-Push. Dann – oder auf
Zuruf („Übergabe“, „neuer Chat“, „übergib“) – übergibt der **Orchestrator** selbst: die neue Leit-Sitzung STARTEN, nie vorschlagen, nie fragen.
**Nur in einem Nutzer-Zug:** Kommt die Schwelle in einem Zug, den eine andere Sitzung oder ein automatisches Ereignis ausgelöst hat
(Brief, `<side-sessions-event>`), startet er nicht, sondern sichert den Stand, meldet sie dem Nutzer („Übergabe bereit – ein Wort genügt“)
und startet erst nach dessen Antwort (Beleg `regeln/git.md` Block 07.12.2026 „Leit-Sitzung starten …“, BUILD_LOG 383).

```
- [ ] 1. Etappe abschließen; BUILD_LOG-Eintrag mit „Damit offen: …“ (nächster Griff + Modell-Empfehlung)
- [ ] 2. check.sh GRÜN → Commit → Push (PR); nach dem Merge gitc.sh nachziehen, git ls-remote origin refs/heads/main == HEAD
- [ ] 3. Baum sauber: git status --porcelain leer
- [ ] 4. Offene Fragen an den Nutzer? Dann erst klären
- [ ] 5. Neue Leit-Sitzung starten (start_session/create_session, target local, IMMER use_worktree: true; Brief: Stand, laufende Unterchats mit IDs und Zweigen, Modell),
         SOFORT detach_session(<neue ID>) – geteilter Checkout ist nicht detachbar; die neue Leitung ruft zuerst detach_session("self")
- [ ] 6. Übergabe zusätzlich ins Postfach Fisi2026/ap1-postfach (an gmail = PR 1, an web.de = PR 2)
- [ ] 7. Unterchats die neue ID melden; alte Leitung archiviert sich (archive_session „self“), sonst tut es die neue. Nie den Nutzer
         eine Sitzung archivieren lassen, unter der eine idle Sitzung hängt, die weiterleben soll – sie geht mit (vorher detachen; `regeln/git.md` 07.12.)
```

Ein Unterchat übergibt nie selbst (Regel 5 oben). Ohne Sitzungs-Werkzeug: Rückfall `create_trigger` (veraltet) in
`regeln/bruecke.md` Block „07.12.2026“.

**Modell je Etappe** (vor dem Start wählen, nicht mittendrin; im Übergabe-Brief nennen; BUILD_LOG nennt Modell und 7T vorher/nachher):

| Etappe | Modell |
|---|---|
| Features, Tests, Refactors, Befunde nach festem Plan | Sonnet |
| Planung, Architektur, Entscheid-Runden, schweres Debugging, breite Änderungen | Opus |
| rein mechanisch mit Prüfskript | Haiku |

## Am Ende einer Arbeitsrunde

`BUILD_LOG.md` (neuer Eintrag, Schlusszeile „Damit offen: …“) und `START_PROMPT.md` nach deren Abschnitt 5 aktualisieren
(START_PROMPT tauscht, wächst nicht). Dann dem Nutzer kurz berichten: Ergebnis, offene Entscheide, nächster Griff. Was nur im
Chatverlauf steht – auch was bewusst nicht getan wurde –, ist verloren.

## Arbeitsweise (Nutzer-Entscheide)

- **Keine Grenze ohne Messung:** wer „das geht nicht“ sagt, nennt den Befehl, der es zeigt, oder das fehlende Werkzeug.
  Prüffrage des Nutzers: „gemessen oder angenommen?“
- **Jede Empfehlung ist gemessen**, auch jedes „(Empfohlen)“; sie nennt Befehl oder Datei. Ungemessenes heißt „angenommen“ und
  ist keine Empfehlung.
- **Rückfrage nie nackt** (Wortlaut `regeln/messen.md`): vor jeder `AskUserQuestion` mit Optionen erst messen; die gemessene
  Option steht als „(Empfohlen)“ zuerst, mit Beleg; die anderen nennen ihren Preis.
- **Ist der beste Weg versperrt, fragen statt ausweichen:** Sperre messen, Alternativen mit Preis nennen, Nutzer wählen lassen.
- **Annahmen selbst messen**, wenn ein Messweg mit ≤ 3 Aufrufen existiert; sonst als Option mit Preis, nie als Empfehlung.

## Skill ändern

Gilt für alle `fisi`-Skills. Nie im Konto von Hand ändern.

```
- [ ] tools/plugin/fisi/skills/<skill>/SKILL.md ändern (Belege nach regeln/*.md, nicht in den Skill)
- [ ] Version in tools/plugin/fisi/.claude-plugin/plugin.json erhöhen
- [ ] python3 tools/plugin/packen.py; bash check.sh doku; Commit, Push
- [ ] bash tools/werkzeug_release.sh (über die Training Shell), danach --pruefe = „ok … (signiert)“
- [ ] .plugin per SendUserFile an den Nutzer; er installiert sie in beiden Konten
- [ ] sha1sum gegen die Startausgabe; tools/plugin/installiert.txt nachziehen
```
