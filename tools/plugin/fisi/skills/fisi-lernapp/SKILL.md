---
name: "fisi-lernapp"
description: "Einstieg und Arbeitsablauf für die FISI-2026-Lern-App (AP1-Lernprogramm, Projektordner Training): prüft die Verbindung zum Rechner, startet die Messung mit tools/start.sh, legt fest, was gelesen wird, regelt Prüfen, Committen und Pushen, Übergabe und den Einsatz von Subagenten. Verwenden, sobald ein Chat am Training-Repo arbeitet – auch bei „weiter“, Lern-App, AP1-Lernprogramm, Neubau neu/, Pool, check.sh, Release, Push, Subagent oder Übergabe an einen neuen Chat."
---

# FISI-Lern-App – Einstieg und Ablauf

Quelle: `tools/plugin/fisi/skills/fisi-lernapp/` im Repo; ändern nur dort ([skill-aendern.md](skill-aendern.md)).
Kein Projektstand, keine Projektregeln – die stehen im Repo (`START_PROMPT.md`, `TASKLIST.md`). Widerspricht der Skill dem
Repo, gilt das Repo; Widerspruch dem Nutzer melden. Belege und Seltenes: `regeln/belege/bruecke.md`
(B-bruecke-27, Block „08.10.2026 – Belege aus den fisi-Skills“) und `regeln/belege/git.md` (B-git-20).

**Nachschlagedateien** (neben dieser Datei, Base directory des Skills) – lies die Datei, wenn der Fall eintritt:

| Datei | lesen, wenn |
|---|---|
| [verbindung.md](verbindung.md) | kein eigenes Bash im Repo (Chat/Cowork), Training Shell im Einsatz, `device_bash` oder Cloud-Seite |
| [plugin-abgleich.md](plugin-abgleich.md) | Block PLUGIN der Startausgabe meldet eine Abweichung (⚠️) oder die Skill-Liste passt nicht |
| [uebergabe.md](uebergabe.md) | „⛔ ÜBERGABE FÄLLIG“, „⛔ ETAPPE FERTIG“ oder Zuruf „Übergabe“/„neuer Chat“/„übergib“ – vor dem ersten Übergabeschritt |
| [agenten.md](agenten.md) | vor jedem Subagenten (Agent-Werkzeug) und wenn Recherche, Doku-Abgleich oder Massenarbeit delegiert werden könnte |
| [skill-aendern.md](skill-aendern.md) | eine Datei dieses Plugins wird geändert |

## Start

**Ausnahme Unter-Sitzung (Nutzer-Entscheid 09.12.2026, Wortlaut `regeln/git.md`):** Eine Worktree-Sitzung mit Brief der Leitung
lädt diesen Skill und `start.sh --neuer-chat` nicht; sie liest, was der Brief nennt, dazu `git status` und
`git log --oneline -3`. Alles andere hier gilt für die Leitung und für Sitzungen ohne Brief.
Eine Folge-Leitung ist keine Unter-Sitzung: Sie lädt den Skill und fährt `start.sh`, auch wenn sie in einem Worktree mit Brief startet.

```
- [ ] 0. Postfach: letzte Übergabe aus Issue #3 lesen – Befehl in der [postfach]-Zeile des ersten Prompts, VOR dem Nachziehen
         (nie die postfach.sh eines alten Klons; Issue #3 ist der einzige Kanal)
- [ ] 1. Verbindung: im Code-Tab auf dem PC entfällt sie; sonst verbindung.md
- [ ] 2. Konto vom Nutzer (gmail | web.de), falls nicht bekannt – beide arbeiten am selben Arbeitsbaum
- [ ] 3. bash tools/start.sh --neuer-chat <konto>  (misst Umgebung, Baum, Log, Remote, Ungepushtes, CI, Plugin; nennt den nächsten Griff)
- [ ] 4. Plugin-Abgleich aus der Startausgabe (Block PLUGIN) – Abweichung: plugin-abgleich.md abarbeiten, erst dann Etappe
- [ ] 5. Verbrauch: kommt eine [limits]-Zeile?
- [ ] 6. Leitung: list_sessions lesen – offene Leitungen/Unterchats (Stand, Worktree-Diff) mit dem Postfach abgleichen, BEVOR gearbeitet wird
- [ ] 7. Nur lesen, was der nächste Griff braucht
```

**4. Plugin-Abgleich – Pflicht vor jeder Etappe, nie nur ins „Damit offen“.** In der Skill-Liste steht `fisi:fisi-lernapp`,
aber kein `fisi-lernapp`, `token-wache` oder `agenten-orchestrierung` ohne Präfix `fisi:`: das sind alte Konto-Skills, die der Nutzer löscht. Skills anderer Herkunft sind normal.

**5. Verbrauch:** Der Hook hängt `[limits] Kontext … · 5h … · 7T …` an den ersten Prompt, danach (Prompt oder Werkzeugergebnis) nur bei
Anstieg um ≥ 5 Punkte (ab 80 %: ≥ 1) oder anstehendem Riegel; später keine Zeile = nichts Neues. Werte dem Nutzer NUR bei
`[limits] SCHWELLE …` zeigen – und tun, was sie sagt. Der erste Prompt trägt `[regeln] …` (weitere nur bei Riegel) und `[postfach] …` (Start Schritt 0): befolgen, nicht zeigen.
Eine eigene Grenze des Nutzers für die Sitzung gilt zusätzlich.
Schon am ersten Prompt keine `[limits]`-Zeile: Notfall `python3 tools/wache.py start --konto <k>` und `bash tools/plugin/soll.sh <konto>`.

**7. Was lesen:**

| Arbeit | Lesen |
|---|---|
| Werkzeug, Neubau | `EINSTIEG.md` |
| Pool, Frage, Verweis, Lehrtext, Spickzettel | `START_PROMPT.md` (Kern), `regeln/pool.md`, `regeln/messen.md` – ganz |
| Brücke, Rechnerwechsel, Skript schreibt Projektdateien | zusätzlich `regeln/bruecke.md` |
| Commit, Push, Release, Stand beim Lerner; vor dem Starten, Wecken, Übernehmen oder Archivieren einer Sitzung | zusätzlich `regeln/git.md` |
| Regel ändern, anzweifeln, im Einzelfall auslegen | `regeln/belege/<thema>.md` (git, messen, pool, bruecke) |
| zusätzlich bei `neu/` | `SCHIENE_NEU.md`, `docs/plaene/PLAN_NEUBAU.md`, letzter `BUILD_LOG.md`-Eintrag |

Einzelne Abschnitte: `python3 tools/abschnitt.py <datei> <marke>` (rc 2 = kein Treffer). `regeln/*.md` immer ganz;
welche, sagt `START_PROMPT.md` Abschnitt 6. Im Zweifel lesen.

## Welche Shell wofür

| Shell | Wofür |
|---|---|
| Training Shell (Git Bash, immer im HAUPTBAUM) | `check.sh`, Suiten, vitest, tsc, Bau, git, Push, `ci2.sh` – Grenzen (60-s-Deckel, `hinter.sh`, `#ENDE`): verbindung.md |
| eigenes Bash einer Worktree-Sitzung | alles im Worktree – nie die Training Shell (V7); jeder Brief an eine Worktree-Sitzung trägt diesen Satz |
| `device_bash`, Cloud-Seite | verbindung.md (Cloud nur auf ausdrücklichen Zuruf, seit 07.12.2026) |

- Sichtprüfung am Live-Stand im eingebauten Browser (`…/#<bereich>`).
- Vor jedem Commit `git log --oneline -3`: ein fremder Commit heißt, ein zweiter Chat arbeitet mit – nur eigene Pfade adden, Nutzer bitten, den anderen Chat zu schließen.

## Prüfen, committen, pushen

```
- [ ] 1. Nach jeder Änderung die Einzelprüfung: bash tools/suite.sh <name> bzw. vitest auf den Pfad (Zwischenstand neu/: bash check.sh neu)
- [ ] 2. Alle Dateien fertig – auch BUILD_LOG.md und Doku (KEIN tools/vorlauf.sh, wenn der volle check.sh folgt)
- [ ] 3. Bei neu/: cd neu && npx vite build, dann git add -A v2   (vor 4: check.sh vergleicht den Bau gegen v2/)
- [ ] 4. Im Hintergrund: bash check.sh   (nur Doku, siehe unten: bash check.sh doku)
- [ ] 5. Nur bei „ALLES GRÜN“: bash tools/gitc.sh commit -F _to_delete/helfer/<nachricht>.txt
- [ ] 6. bash tools/gitc.sh push origin main → Zweig pr/<JJJJ-MM-TT>-<sha7>, PR, Auto-Merge (Squash)
         (ohne gh-Login: nur der Zweig – PR + Auto-Merge über die GitHub-Werkzeuge)
- [ ] 7. Im Hintergrund: bash tools/ci_warte.sh → Urteil in _to_delete/helfer/ci.urteil (nennt seinen Commit – prüfen)
- [ ] 8. Beleg: git ls-remote origin refs/heads/pr/… = eigener Commit; nach dem Merge bash tools/gitc.sh nachziehen,
         im Worktree dazu HEAD auf origin/main setzen (regeln/git.md Abschnitt 2)
```

- Nur Doku, also `*.md` in der Wurzel (außer Kursdateien `0[1-8]_*.md`), in `regeln/` und `entscheide/`, oder `tools/plugin/` (`docs/` braucht den vollen Lauf): Schritte 4–6 samt Zweig-Beleg in EINEM Lauf – `bash tools/hinter.sh dc 'bash tools/doku_commit.sh
  _to_delete/helfer/<msg>.txt <pfade>'`, dann `bash tools/warte.sh dc 45` (rc 124 = noch einmal warten); Schritt 7 und das Nachziehen danach selbst.
- main nur per PR (Ruleset, nur Squash); direkter Push und Force-Push sperrt `git_riegel.js`. Nach dem Squash: `gitc.sh nachziehen`.
- Rot: beheben, Schritt 4 wiederholen; nie mit rotem Lauf committen. Committen nur über `gitc.sh`, nur eigene Pfade.
- Push macht der Chat selbst, nie `--force`. Version-Bump vorher erfragen.
- Standzeile schon VOR `check.sh` auf „LIVE = committet · PUSH DURCH“ (`python3 tools/standzeile.py vorab`). Was beim Lerner
  ankommt (`python3 tools/ungepusht.py`), SOFORT pushen. Scheitert schon der Push des PR-Zweigs, setzt `gitc.sh` per Folge-Commit „PUSH OFFEN“. Beleg ist der Ref, nicht eine Antwort.
- **Weniger warten:** 2–3 Aufträge je Runde bündeln, Paket vorher per AskUserQuestion abstimmen (Ausnahme: Fix muss sofort zum Lerner – sagen, warum); EIN voller `check.sh` je Runde, kein Vorlauf; während `check.sh`/CI
  weiterbauen; Belege kommen in den nächsten echten Commit, nie als eigener Doku-Push. Committet wird am Ende einer Etappe.

## Parallel arbeiten = Standard und Orchestrator (Nutzer-Entscheide 01.12.2026)

Gilt ohne dass der Nutzer es sagt. **Die Regeln stehen in `regeln/git.md` Abschnitt 6 und 7. Die Leitung liest die Datei ganz, bevor sie die erste
Sitzung (Unter-Sitzung oder Folge-Leitung) startet, weckt, übernimmt oder archiviert** – nicht erst vor dem Commit. Sofort und ohne Nachlesen gilt:

- **Zerlegungssatz VOR der ersten Dateiänderung:** EIN Satz an den Nutzer – welche Teile jetzt als Worktree-Sitzung starten und welchen der
  Orchestrator selbst macht, oder warum nicht teilbar (Dateien nennen). Ohne diesen Satz kein Arbeitsschritt; nicht um Erlaubnis fragen, starten statt ankündigen.
- **Jeden abtrennbaren Teil SOFORT als eigene Sitzung starten.** Leitung schlank: Messungen, Proben, Live-Prüfungen, Recherchen gehen an Unter-Sitzungen.
- **Nur der Orchestrator** (die Sitzung, mit der der Nutzer spricht) startet Sitzungen; ein Unterchat nie, auch nicht an der Schwelle.
- **Archivieren im selben Zug**, sobald eine Unter-Sitzung übernommen oder gelesen ist.
- **Release/Version-Bump** nur die Hauptsitzung, oder der Nutzer bestätigt direkt in der Unter-Sitzung (`regeln/git.md` Abschnitt 5).

Sitzungen sind keine Subagenten: Subagenten regelt [agenten.md](agenten.md) (vorher lesen).

## Eine Etappe je Chat – Übergabe bei 60 % oder ETAPPE FERTIG

Ein Chat = eine Etappe: Start, Arbeit, `check.sh`, Commit, Push, BUILD_LOG. Der Hook setzt vor jede `[limits]`-Zeile
„⛔ ÜBERGABE FÄLLIG“ ab 60 % Kontext (gegen höchstens 400k) und „⛔ ETAPPE FERTIG“ nach dem eigenen PR-Push. Dann – oder auf
Zuruf („Übergabe“, „neuer Chat“, „übergib“) – übergibt der **Orchestrator** selbst nach [uebergabe.md](uebergabe.md): die neue
Leit-Sitzung STARTEN, nie vorschlagen, nie fragen (nur in einem Nutzer-Zug; Einzelheiten und Checkliste dort). Ein Unterchat
übergibt nie selbst („Nur der Orchestrator“ oben). Modell je Etappe: uebergabe.md.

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
