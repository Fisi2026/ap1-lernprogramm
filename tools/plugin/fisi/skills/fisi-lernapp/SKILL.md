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

**4. Plugin-Abgleich – Pflicht vor jeder Etappe, nie nur ins „Damit offen“.** Die Skill-Liste enthält nur `fisi:`-Skills;
gleichnamige ohne Präfix sind alte Konto-Skills, die der Nutzer löscht.

**5. Verbrauch:** Der Hook hängt jeder Nachricht `[limits] Kontext … · 5h … · 7T …` an. Werte dem Nutzer NUR bei
`[limits] SCHWELLE …` zeigen – und tun, was sie sagt. Der erste Prompt trägt `[regeln] …` (weitere nur bei Riegel) und `[postfach] …` (Start Schritt 0): befolgen, nicht zeigen.
Eine eigene Grenze des Nutzers für die Sitzung gilt zusätzlich.
Keine `[limits]`-Zeile: Notfall `python3 tools/wache.py start --konto <k>` und `bash tools/plugin/soll.sh <konto>`.

**6. Was lesen:**

| Arbeit | Lesen |
|---|---|
| Werkzeug, Neubau | `EINSTIEG.md` |
| Pool, Frage, Verweis, Lehrtext, Spickzettel | `START_PROMPT.md` (Kern), `regeln/pool.md`, `regeln/messen.md` – ganz |
| Brücke, Rechnerwechsel, Skript schreibt Projektdateien | zusätzlich `regeln/bruecke.md` |
| Commit, Push, Release, Stand beim Lerner | zusätzlich `regeln/git.md` |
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
   „fertig“ = …, nur eigener Zweig, diese Regeln + Orchestrator-ID (`local_…`). **Der Brief trägt die nötigen Regeln selbst**
   (die Unter-Sitzung lädt diesen Skill nicht, Ausnahme oben): mindestens Shell-Satz (eigenes Bash, nie die Training Shell – V7),
   Commit-Weg (kein eigener Commit bzw. nur `gitc.sh`), gemeinsame Dateien tabu (Nr. 4), Orchestrator-Regel (Nr. 5),
   Schwelle 60 % (Notiz + Meldung), „keine Aussage ohne Messung“, kein voller `check.sh` (Einzelprüfung; Stand als Zweig oder
   `format-patch`, `regeln/git.md`), kein Version-Bump (Nr. 7), bei Commits im Worktree `git config user.email/name` (4e14), bei Subagenten der Pfad
   `tools/plugin/fisi/skills/fisi-lernapp/agenten.md`, Meldungen an die Leitung höchstens 2 Zeilen (Ergebnis mit Zahl, Dateipfad;
   Befunde als Datei unter `_to_delete/helfer/<auftrag>/`, A133) – und jede weitere Regel, die der Teil braucht.
3. Eine Leitung übernimmt die Zweige per `git cherry-pick -n`, fährt EIN volles `check.sh`, EINEN Commit, EINEN Push.
4. Gemeinsame Dateien (`BUILD_LOG.md`, `aufgaben.json`, `pool/*.json`) schreibt nur die Leitung.
5. **Nur der Orchestrator** (die Sitzung, mit der der Nutzer spricht) startet Sitzungen. Ein Unterchat ruft NIE `start_session`/
   `create_session` oder `hand_off_to_session` – auch nicht an der Schwelle. Stattdessen: Übergabe-Notiz in den gemeinsamen
   Notizordner, Meldung per `SendMessage`/`send_message` an die Orchestrator-ID, Zug beenden. Unterchats schreiben einander nicht.
6. **Archivieren im selben Zug:** ist eine Unter-Sitzung fertig (Zweig per `cherry-pick -n` übernommen, PR gemergt, Befund gelesen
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

## Eine Etappe je Chat – Übergabe bei 60 % oder ETAPPE FERTIG

Ein Chat = eine Etappe: Start, Arbeit, `check.sh`, Commit, Push, BUILD_LOG. Der Hook setzt vor jede `[limits]`-Zeile
„⛔ ÜBERGABE FÄLLIG“ ab 60 % Kontext (gegen höchstens 400k) und „⛔ ETAPPE FERTIG“ nach dem eigenen PR-Push. Dann – oder auf
Zuruf („Übergabe“, „neuer Chat“, „übergib“) – übergibt der **Orchestrator** selbst nach [uebergabe.md](uebergabe.md): die neue
Leit-Sitzung STARTEN, nie vorschlagen, nie fragen (nur in einem Nutzer-Zug; Einzelheiten und Checkliste dort). Ein Unterchat
übergibt nie selbst (Regel 5 oben). Modell je Etappe: uebergabe.md.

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
