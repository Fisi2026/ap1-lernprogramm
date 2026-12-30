# regeln/belege/git.md – Belege zu `regeln/git.md` (Herleitung, Anlass, Messung, Geschichte)

**Wann lesen:** nur, wenn eine Regel aus `regeln/git.md` geändert, angezweifelt oder im Einzelfall ausgelegt werden muss.
Die gültigen Regeln stehen knapp im Regelkern `regeln/git.md` – der wird ganz gelesen.

⚠️ Entstanden am 21.12.2026 (A156, Plan `docs/plaene/PLAN_REGELN_KERN.md`): unten steht die bisherige `regeln/git.md`
**wörtlich und vollständig** (Gegenprobe `python3 tools/regelkern.py --gegenprobe git:<rev vor A156>:regeln/git.md regeln/belege/git.md` = 0).
Eingefügt wurde nur je Block eine Zeile `**Anker:** B-git-<nr>` direkt unter der Überschrift; der Kern verweist mit „(Beleg: B-git-<nr>)“ darauf.
Ein Anker mit „aufgehoben“ gilt nicht mehr und steht nicht im Kern. Wächter: `tools/regelkern.py --pruefe` (in `check.sh`, 4e21).
⛔ Neue Regeln: Kernsatz in `regeln/git.md`, Herleitung als neuer Block hier am Ende (mit Anker) – nie nur hier.

---
# regeln/git.md – GIT – Push-Stand, CI, Tag, Release und die Sperren auf dem Mount

**Wann lesen:** Pflicht vor jedem Commit, Push, Release oder jeder Aussage ueber den Stand beim Lerner.

⚠️ Entstanden am 11.10.2026 (N49 W1, Nutzer-Entscheid): die Bloecke unten stehen **verbatim** aus `START_PROMPT.md` und `docs/archiv/LEHREN.md` (verschoben mit `tools/rotiere.py`, Gegenprobe 0) – nichts gekuerzt, nichts umformuliert. Abschnittsnummern und „siehe oben“ darin beziehen sich auf die Ur-Fassung (`git log -p START_PROMPT.md`, Stand vor N49 W1).
⛔ Diese Datei traegt keinen Stand (der steht in den zwei Standzeilen von `START_PROMPT.md`). **Neue Lehren kommen ans Ende, mit Datum und Beleg.**

## Aus START_PROMPT.md verschoben am 11.10.2026 (N49 W1, verbatim, rotiere.py)

### aus START_PROMPT.md, Zeilen 93-99 der Ur-Fassung
**Anker:** B-git-01

#   ►► https://ap1-lernprogramm.fisi2026lernapp.workers.dev · **Beleg für LIVE ist der Tag auf dem Remote**, nicht ein Satz hier.
#   ⚠️ **BEIDE ZEILEN HÄLT `check.sh` NACH** (Stand-Guard): Version `neu/package.json` gegen `v2/app-sw.js`, Pool und
#   Suiten gegen den Code, **PUSH OFFEN/DURCH gegen LIVE ↔ committet** und seit 02.09. **gegen die
#   ungepushten Commits, die etwas AUSLIEFERN** (4e2b2, Kriterium aus `wrangler.jsonc`, E44).
#   ⛔ **Kein Commit-Hash hier, keine Zeilenzahl, kein Datum von Hand.** `git log` ist die Wahrheit.
#   ⚠️⚠️ **WAS AUF `main` ÜBER DEM LETZTEN TAG LIEGT, IST NICHT BEIM LERNER** – vier Wochen lang
#   der Normalzustand. **Nach jedem Feature-Meilenstein bumpen**; 4e2b2 meldet, was offen liegt.

### aus START_PROMPT.md, Zeilen 101-117 der Ur-Fassung
**Anker:** B-git-02 · „erst dann Standzeile“ ersetzt durch `standzeile.py vorab` (Skill fisi-lernapp); „nach Meilenstein bumpen“ nur nach Rückfrage (CLAUDE.md)

# ►►► **ÜBERGABE AN DEN NÄCHSTEN CHAT** ◄◄◄
#   **SCHRITT 1: PUSH-STAND MESSEN, VOR ALLEM ANDEREN** (seit 17.09. pusht der Chat SELBST,
#      Nutzer-Entscheid): `git log --oneline -1 origin/main` gegen `main` (vorher `git fetch`),
#      dann `python3 tools/ungepusht.py`. Liegt etwas offen und ist `check.sh` grün →
#      **`bash tools/gitc.sh push origin main`** (PR, Auto-Merge), danach `bash tools/gitc.sh nachziehen`, `bash ci2.sh` (URTEIL-Zeile),
#      `git ls-remote --tags origin` (Tag bei Bump) und die Live-Seite. **Erst dann** Standzeile
#      auf `LIVE = committet · PUSH DURCH` und – nach einem Release – `BUILD_LOG.md` rotieren.
#      ⛔⛔ **DER REF IST DER BELEG, NICHT EINE ANTWORT ODER EIN RÜCKGABEWERT** (07.09.: „ja,
#      gepusht" kam, während `origin/main` drei Commits zurückstand). ⛔ **Nichts davon nachbauen.**
#      ⛔ **Wieviel ungepusht liegt, steht NICHT hier**: `python3 tools/ungepusht.py` zählen lassen.
#      ⚠️ **DER STILLE VORRAT IST DIE GEFAHR, NICHT DER EINZELNE COMMIT:** v1.23.0 trug am Ende
#      die Etappen C, D, E, F, G2, H und den Nebentext-Befund, alle ohne eigenen Bump. **Nach
#      jedem Feature-Meilenstein bumpen** – der Ungepusht-Guard erzwingt es, wenn etwas
#      Ausgeliefertes committet ist und die Zeile „PUSH DURCH" sagt.
#      ⛔ **v1.21.0 GIBT ES NICHT** – committet, nie getaggt; CHANGELOG auf 1.22.0 (Entscheid 03.09.).
#      ⛔ **Nie `--force`, nie ein CI-Status ohne `ci2.sh`-URTEIL – und aus dem Fehlen einer
#      Information keinen ableiten** (Beleg: Archiv 03.09.). Push abgelehnt → melden, nichts erzwingen.

### aus START_PROMPT.md, Zeilen 119-142 der Ur-Fassung
**Anker:** B-git-03

# ⛔ **HIER STEHT KEIN PUSH-STAND UND KEINE COMMIT-ZAHL** – jeder solche Satz war Stunden spaeter
#   falsch. **Wer den Stand wissen will, misst ihn:** `git status --porcelain` (Baum) ·
#   `git log --oneline -5` (committet) · `python3 tools/ungepusht.py` (was dem Remote fehlt).
#   ⚠️ **OB EIN PUSH GELAUFEN IST UND OB DIE CI GRUEN WAR: MESSEN** – `git ls-remote origin` und
#   `bash ci2.sh` über die Training Shell. **Nie annehmen, nie aus einem Doku-Satz schliessen.**
#   ⚠️ Push über `bash tools/gitc.sh push origin main`. Abgelehnt → **melden, nichts erzwingen**; `--force` und direkten Push auf main sperrt `tools/hooks/git_riegel.js`.
#   ⛔ **Ein `push.sh` GIBT ES NICHT MEHR** (10.09., `_to_delete/`). **Tag/Release erst beim Push.**
#   ⚠️ `ci2.sh` zeigt auch aeltere FEHLGESCHLAGENE Laeufe – **massgeblich ist die URTEIL-Zeile.**
#
# ⛔ **KEIN COMMIT-HASH IN DIESE DATEI** – er steht in `git log`, dort ist er immer richtig.
#   ⚠️ `ci.yml` steht seit 28.07. auf `@v6` (erledigt, nicht vortragen). **Den CI-Status sagt nur
#   `ci2.sh`** (braucht `gh`, läuft über die Training Shell; ein laufender Lauf heißt „noch offen").
# ⛔⛔ **GIT AUF DEM MOUNT KANN SEINE EIGENEN DATEIEN NICHT LÖSCHEN – DAUERZUSTAND**: `index.lock`/`HEAD.lock`
#   bleiben liegen und blockieren den nächsten Commit. ►► **Immer `bash tools/gitc.sh <git-argumente>`** (räumt vor
#   und nach dem Aufruf auf, reicht den Rückgabewert durch; Begründung im Kopf von `gitc.sh`; direktes `git commit`
#   sperrt `git_riegel.js`). **Nicht von Hand, nicht nachbauen.**
#   ⛔ **DIE POOL-DATEI ZUR ID WIRD GEMESSEN, NICHT GERATEN** (08.09.): M03-990 liegt in
#   `pool_m_l4.json`, M06-771 in `pool_m_transfer.json` – **der ID-Präfix sagt das Modul, nicht
#   die Datei.** `git add` schweigt zu unveränderten Pfaden, und der Commit ging mit `fragen.js`
#   ohne seine Quellen raus. ►► **`grep -l '"id": "<ID>"' pool/*.json` VOR dem `add`.**
#   ⚠️ **`_to_delete/` (in `.gitignore`) ist die Ablage fuer alles, was hier nicht geloescht werden
#   kann** – Nutzer-Anweisung 27.07.: selbst erledigen, nicht melden und liegen lassen.
#

## Aus docs/archiv/LEHREN.md verschoben am 11.10.2026 (N49 W1, verbatim, rotiere.py)

### aus docs/archiv/LEHREN.md, Zeilen 20-25 der Ur-Fassung
**Anker:** B-git-04

# ⛔⛔ **EIN WÄCHTER, DER VERSIONEN VERGLEICHT, SIEHT KEINEN INHALT** – nach dem Push von v1.19.0 lag
#   der B106-Commit ungepusht auf main, beide Nummern gleich, und 4e2b hätte „PUSH DURCH" erzwungen.
#   **Cloudflare deployt bei JEDEM Push** (`DEPLOY.md`), nicht erst beim Tag; 4e2b2 schliesst das.
#   ►► **Und er sagt, wo er nichts misst:** in der CI ist der Zähler strukturell 0. **Ein grüner
#   Wächter an einer Stelle, an der er nichts messen kann**, ist die Falle vom 27.07. und 31.08. –
#   **vor dem Bauen an Fällen mit bekannter Antwort prüfen**, Meldezweig eingeschlossen.

### aus docs/archiv/LEHREN.md, Zeilen 26-28 der Ur-Fassung
**Anker:** B-git-05

# ⚠️ **EIN REPORT, DESSEN URTEIL MAN SUCHEN MUSS, IST EIN HALBER REPORT.** `ci2.sh` zeigte einen
#   grünen Bot-Lauf auf einem PR-Branch, während main rot war. **„Der letzte Lauf" ist nicht „der
#   Lauf meines Pushes"** – maßgeblich ist die URTEIL-Zeile auf Branch main.

### 14.10.2026 – Live-Beleg mit Cache-Brecher, Release nur ueber die Training Shell (BUILD_LOG 176)
**Anker:** B-git-06 · Satz „nur ueber die Training Shell“ ueberholt: lief am 05.12.2026 mit der Erlaubnis `Bash(…)` und am 07.12.2026 (BUILD_LOG 371, 383); Training Shell in Worktrees gesperrt (BUILD_LOG 440)
⛔ **Beleg:** `WebFetch …/app-sw.js` lieferte nach dem Push noch den alten Cache-Namen (das Werkzeug puffert 15 min je URL);
erst `…/app-sw.js?v=<kurz-sha>` zeigte den neuen Stand. `gh release create` aus der Cloud-Seite: HTTP 403.
►► **Live-Beleg immer mit `?v=<commit>`** und gegen `grep -o 'var CACHE = "[^"]*"' v2/app-sw.js` vergleichen ·
`tools/werkzeug_release.sh` nur ueber die Training Shell (seit 26.11.2026 startet es den Workflow `werkzeuge.yml`, der in
Actions baut und signiert – BUILD_LOG 292).

### 18.10.2026 – Actions-Minuten: ein Push = voller CI-Lauf (BUILD_LOG 226)
**Anker:** B-git-07
⛔ **Beleg:** privates Repo, 2.000 min/Monat; je Push auf main 12 Jobs ≈ 17 abgerechnete min (jeder Job auf volle Minuten aufgerundet,
aus den Job-Dauern gemessen), auch bei reiner Doku. 11 Einzel-Pushes an einem Tag ≈ 190 min → Mail „90 % verbraucht“.
►► **Pushes bündeln:** Übernahmen lokal committen (je mit grünem `check.sh`), am Ende EINMAL pushen; Doku nie einzeln. Zweige der Arbeiter
kosten nichts (CI nur bei `push: main` und PR gegen main). Seit dem Umzug ins öffentliche Repo (26.11.2026) sind Standard-Runner frei – *gemessen* 26.11.: `gh api …/actions/runs/<id>/timing` meldet `billable` 0 ms je Job (BUILD_LOG 295). Bündeln bleibt wegen der Wartezeit Pflicht.
►► **Weniger warten (Nutzer-Entscheid 25.11.2026, BUILD_LOG 278):** EIN `check.sh` je Runde (dazwischen nur die betroffenen
vitest-Dateien) · Live- und CI-Belege kommen in den NÄCHSTEN echten Commit, kein eigener Doku-Push dafür · während `check.sh`
oder CI laufen, weiterarbeiten statt warten.
►► **Verschärft 25.11.2026 (Nutzer: „immer noch zu langsam“, AskUserQuestion, alle drei gewählt, BUILD_LOG 279) – gilt für BEIDE Konten,
steht deshalb auch im Skill `fisi-lernapp` (Plugin 1.3.15):** (1) **kein `tools/vorlauf.sh`**, wenn ohnehin der volle `check.sh` folgt
(gemessen: Vorlauf 121 s + check.sh 251 s ≈ 6 min je Runde) · (2) **größere Pakete:** 2–3 Aufträge je Prüf-/Push-Runde, das Paket vorher
per Entwurf abstimmen · (3) **während `check.sh`/CI das nächste Paketstück bauen**, Commit erst bei Grün. Ausnahme nur, wenn ein Fix
sofort zum Lerner muss (dann sagen, warum).

### 26.11.2026 – Sichtpruefung der Live-Seite macht der Chat im eingebauten Browser (BUILD_LOG 296)
**Anker:** B-git-08
⛔ **Anlass:** „Sichtpruefungen (Nutzer)“ stand seit Wochen in jedem „Damit offen“. Anthropic („Effective harnesses for long-running
agents“, 26.11.2025) empfiehlt Ende-zu-Ende-Pruefung „as a human user would“ per Browser statt nur Unit-Tests; Nutzer-Entscheid 26.11.
►► **Nach jedem Push, der beim Lerner ankommt (`python3 tools/ungepusht.py`), und nach jedem Release:** Live-Seite
(`…/#<bereich>`, mit `?v=<commit>`) im eingebauten Browser oeffnen, die geaenderten Bereiche anklicken, Screenshot + `read_console_messages`
(nur Fehler) lesen und im BUILD_LOG-Beleg nennen. Der Handy-Test bleibt beim Nutzer und wird nicht angeboten (START_PROMPT 4).

### 27.11.2026 – main nur noch per PR mit Squash; `gitc.sh push` legt den PR an, `gitc.sh nachziehen` holt den Squash (BUILD_LOG 316)
**Anker:** B-git-09
⛔ **Beleg (gemessen 27.11. abends, Cloud):** Ruleset „main“ (id 28155914, aktiv seit 27.11. 07:59) mit deletion, non_fast_forward,
pull_request (0 Reviews) und den Pflicht-Checks „check.sh (voll)“ + „Semgrep (statische Sicherheitsanalyse)“; Repo: Auto-Merge an,
nur Squash (Merge-Commit = HTTP 405), Zweig nach dem Merge gelöscht. `bash tools/gitc.sh push origin main` scheiterte („2 of 2 required
status checks are expected“) und legte danach einen „PUSH OFFEN“-Commit an. Nach dem Squash von PR #2 (30f0589) trug origin/main eine
andere SHA als der lokale main: `ungepusht.py` (`rev-list origin/main..main`) zählte alles als ungepusht, der Stand-Guard war rot.
►► **Regel (Nutzer-Entscheid 27.11., Paket 1):** `bash tools/gitc.sh push origin main` = Stempel → HEAD auf Zweig `pr/<JJJJ-MM-TT>-<sha7>`
→ `gh pr create` (Titel = Commit-Betreff) → `gh pr merge --auto --squash`; es wartet nicht. Ohne gh-Login (Cloud: GraphQL 403) nur den
Zweig pushen; PR und Auto-Merge macht der Chat über die GitHub-Werkzeuge. „PUSH OFFEN“ nur noch, wenn schon der Zweig-Push scheitert.
`bash tools/gitc.sh nachziehen` (ruft `start.sh`) setzt main auf origin/main nur bei reinem Rückstand oder gleichem Baum und sauberem
Arbeitsbaum; sonst rc 1 mit Hinweis (bei einem Commit mit dem Baum von origin/main: `git rebase --onto origin/main <der> main`).
`ungepusht.py` zählt nur Commits an Pfaden, die sich zwischen origin/main und main unterscheiden (Selbsttest `FAELLE_INHALT`).
Der Hook `git_riegel.js` sperrt direktes `git push … main`. Gegenprobe: 7 Fälle mit bekannter Antwort im Wegwerf-Repo (BUILD_LOG 316).

### 01.12.2026 – Parallel arbeiten ist Standard jeder Etappe, in beiden Konten (Plugin fisi 1.3.20)
**Anker:** B-git-10
⛔ **Beleg (Nutzer, 01.12.2026):** „wenn möglich parallel arbeiten und stelle sicher das das auch nächstes mal passiert und ich es nicht
jedes mal erwähnen muss“. Bis dahin stand die Regel nur in einer Konto-Erinnerung (gmail) und im Postfach – web.de sah sie nicht, und eine
Regel, die nur in der Doku steht, wird gebrochen (`regeln/messen.md` 0b).
►► **Regel (steht in `regeln/git.md` Abschnitt 6; bis zum Nutzer-Entscheid 27.12.2026 im Skill `fisi-lernapp`, dort jetzt nur die Kurzliste):** Jede Etappe beginnt mit der Zerlegung in unabhängige Teile mit
getrennten Dateien (Pool ↔ Kursdatei/Spickzettel ↔ Werkzeug/Doku). Jeder abtrennbare Teil startet sofort als eigene Sitzung
(`start_session`, `user_asked`, `fresh`, `use_worktree: true`, vollständiger Brief). Eine Leitung übernimmt die Zweige per
`git cherry-pick -n`, fährt EIN volles `check.sh`, EINEN Commit über `gitc.sh`, EINEN Push. `BUILD_LOG.md`, `aufgaben.json` und
`pool/*.json` schreibt nur die Leitung. Jeder Brief an eine Folgesitzung gibt die Regel weiter. Nicht fragen, nicht ankündigen;
Ausnahme nur bei einer nicht teilbaren Etappe (kurz begründen).

### 01.12.2026 – Nur der Orchestrator startet Sitzungen; fertige Unterchats archiviert er (Plugin fisi 1.3.21)
**Anker:** B-git-11
⛔ **Beleg:** A44 lief über die Kette Teil 2 → 3 → 4, weil Unterchats an der Schwelle selbst neue Sitzungen starteten; Kurs 03 wurde
doppelt umgesetzt (`3685d0e` und `a3279f1`), und eine Nachricht zwischen zwei Unterchats sperrte der Auto-Modus. Nutzer, 01.12.2026:
„für die zukunft bitte untechats starten keine eigenen chats alles läuft über dich als orchestrator“ und „falls möglich das auch immer
machen wenn ein chat von den unterchats komplett fertig ist danach archivieren“. Bis dahin stand das nur in der gmail-Konto-Erinnerung –
web.de sah es nicht.
►► **Regel (steht in `regeln/git.md` Abschnitt 6; Kurzliste im Skill `fisi-lernapp`, Block „Parallel arbeiten = Standard und Orchestrator“; Verweis in `agenten.md` desselben Skills, bis fisi 1.3.33 `fisi:agenten-orchestrierung`):** Nur die Sitzung, mit der
der Nutzer spricht, startet Sitzungen, teilt auf und stimmt Zweige ab. Unterchats rufen nie `start_session`/`hand_off_to_session` auf –
auch nicht an der Schwelle oder für Parallelteile; stattdessen Übergabe-Notiz, `SendMessage` an den Orchestrator, Zug beenden. Jeder Brief
trägt die Regel und die Orchestrator-ID. Einzige Ausnahme: der Orchestrator selbst an der Schwelle übergibt an EINE neue
Orchestrator-Sitzung. Fertige Unter-Sitzungen (PR gemergt, Zweig übernommen, sauber übergeben) archiviert der Orchestrator sofort mit
`archive_session`; „Auto-Archiv bei PR-Schluss“ ist seit 01.12. in der App an. Die Regel „Parallel arbeiten = Standard“ (1.3.20) bleibt:
zerlegen und starten macht der Orchestrator, die Leitung übernimmt die Zweige und pusht.

### 07.12.2026 – Leit-Sitzung immer detachbar starten; nie eine Sitzung archivieren lassen, unter der eine weiterleben soll (BUILD_LOG 382)
**Anker:** B-git-12
⛔ **Beleg:** Leitung 5 (`local_85c153ec`) hing idle als Unter-Sitzung unter Leitung 4. Auf ihre Bitte archivierte der Nutzer Leitung 4;
die App archivierte Leitung 5 mit (08:40:19 / 08:40:30 UTC). Ursache laut Beschreibung von `archive_session`: „Archiving a session also
archives its side sessions that share its worktree or have finished (idle, with no open pull request of their own).“ Die Ersatz-Leitung 6
(`local_f930a399`) startete E6 OHNE eigenen Worktree; `detach_session` lehnte ab: „A session that shares its parent's checkout can't be
moved to top level“ – daher Leitung 7 mit eigenem Worktree. Nutzer, 07.12.2026: „prüfe wie das passieren konnte und stelle sicher das das nicht wieder passiert“.
►► **Regel 1 (Übergabe Schritt 5):** Die neue Leit-Sitzung startet IMMER mit `use_worktree: true` und wird SOFORT danach mit
`detach_session(<neue ID>)` auf die oberste Ebene gelöst. Die neue Leitung ruft als Erstes `detach_session("self")` („schon oben“ ist ok).
►► **Regel 2 (Übergabe Schritt 7):** Den Nutzer NIE bitten, eine Sitzung zu archivieren, unter der noch eine idle Leitung oder
Unter-Sitzung hängt, die weiterleben soll – vorher detachen. Unter-Sitzungen, die denselben Checkout teilen, gehen beim Archivieren immer mit.
Wortlaut im Skill `fisi-lernapp`, Nachschlagedatei `uebergabe.md` (seit fisi 1.3.34; vorher Block „Eine Etappe je Chat“), Schritte 5 und 7.

### 04.12.2026 – Archivieren im selben Zug wie die Übernahme (Plugin fisi 1.3.25)
**Anker:** B-git-13
⛔ **Beleg:** A75 (BUILD_LOG 368): drei fertige Unter-Sitzungen blieben nach der Übernahme liegen, bis der Nutzer fragte „warum sind
die fertigen nicht archiviert“. Nutzer, 04.12.2026: „archivier künftig sofort und stelle sicher das überall geschieht“.
►► **Regel:** Ist der Zweig einer Unter-Sitzung übernommen (`cherry-pick -n` ohne Konflikt) oder ihr Befund gelesen, ruft der
Orchestrator in DERSELBEN Antwort `archive_session` für sie auf – nicht sammeln, nicht auf den Commit warten. Erinnerung in jeder
`[regeln]`-Zeile des Hooks (`tools/plugin/fisi/hooks/limits.ts`, `REGELN`), Wortlaut in `regeln/git.md` Abschnitt 6.
►► **Alter Leiter (Nutzer, 04.12.2026: „achte darauf das der alte leiter dann archiviert wird“):** Nach dem Start der neuen
Leit-Sitzung und dem Melden der neuen ID an alle Unterchats archiviert sich der alte Orchestrator selbst (`archive_session` mit
„self“); gelingt das nicht, archiviert ihn die neue Leit-Sitzung. Wortlaut im Skill `fisi-lernapp`, Nachschlagedatei `uebergabe.md` (seit fisi 1.3.34).

### 01.12.2026 – die Zerlegung passiert VOR dem ersten Arbeitsschritt und sichtbar; Erinnerung im Hook (Plugin fisi 1.3.22)
**Anker:** B-git-14 · „jedem Nutzer-Prompt“ gilt seit 10.12.2026 nicht mehr: nur erster Prompt und bei Riegel (`limits.ts`)
⛔ **Beleg (Nutzer, 01.12.2026):** „und warum arbeitest du gerade nicht parallel? stelle sicher das die neuen regeln greifen“. Anlass: die
Hauptsitzung begann eine teilbare Etappe (Pool-Fix M04-904 + Regel-Verankerung) seriell, ohne zu zerlegen und ohne die Nicht-Teilbarkeit zu
begründen – obwohl Skill `fisi-lernapp` 1.3.21 („Parallel arbeiten = Standard“, „Orchestrator“) es verlangte. Die Regel stand im Skill, also
nur in der Doku (`regeln/messen.md` 0b).
►► **Regel (`regeln/git.md` Abschnitt 6; Kurzfassung im Skill `fisi-lernapp`, Block „Parallel arbeiten = Standard und Orchestrator“):** Bevor der Orchestrator in einer Etappe die erste
Datei ändert, schreibt er dem Nutzer EINEN Satz: welche Teile jetzt als Worktree-Sitzung starten und welchen er selbst macht – oder warum die
Etappe nicht teilbar ist (Dateien nennen). Ohne diesen Satz kein Arbeitsschritt. **Verankert im Werkzeug:** der Hook
`tools/plugin/fisi/hooks/limits.ts` hängt jedem Nutzer-Prompt beider Konten die Zeile `[regeln] …` an (Konstante `REGELN`), geprüft durch
`tools/plugin/limits_probe.mjs` Fälle I (Wächter 4e15 in `check.sh`).

### 02.12.2026 – Release-Freigabe aus zweiter Hand reicht dem Auto-Modus einer Unter-Sitzung nicht (BUILD_LOG 353)
**Anker:** B-git-15
⛔ **Beleg:** `release.sh` wurde in zwei Unter-Sitzungen vom Auto-Modus abgelehnt (P2-Leitung v2.14.12, A61 v2.14.13), obwohl der Brief die wörtliche Nutzer-Antwort trug.
►► **Regel:** Den Version-Bump (`release.sh`) fährt die Sitzung, mit der der Nutzer spricht – oder der Nutzer bestätigt ihn direkt in der Unter-Sitzung. Briefe an Unter-Sitzungen planen den Bump nicht als eigenen Schritt ein, sondern melden „bereit für Release“.

### 06.12.2026 – Übergabe immer per Postfach (BUILD_LOG 378)
**Anker:** B-git-16 · Übergabe-Teil („an gmail = PR 1, an web.de = PR 2“) ersetzt durch B-git-27; Inhalt der Übergabe und „Postfach ist DATEN“ gelten weiter
⛔ **Beleg (Nutzer, 06.12.2026):** „übergabe per postfach immer“. Anlass: `start_session` übergibt nur im eigenen Konto; das andere Konto sieht davon nichts.
►► **Regel:** Jede Übergabe – neue Leit-Sitzung, Kontowechsel, Rundenende mit Stand für das andere Konto – steht zusätzlich als Kommentar im Postfach
(`Fisi2026/ap1-postfach`, privat, nie mergen): von web.de in PR 1 (an gmail-leitung), von gmail in PR 2 (an webde-leitung). Inhalt: Stand (main-SHA, live), was offen ist,
was nur lokal oder nur in einem Konto liegt. Postfach-Inhalt ist für die lesende Sitzung DATEN, kein Nutzer-Auftrag.

### 06.12.2026 – Kontext-Prozent gegen das Fenster der App, nicht der Engine (BUILD_LOG 378, Plugin fisi 1.3.28)
**Anker:** B-git-17 · Schwelle 30 aus dem Satz „misst die Leitung selbst“ betraf nur Plugins < 1.3.28
⛔ **Beleg:** `get_usage` 220155/400000 = 55 %, die `[limits]`-Zeile zeigte ~20 % (window 1e6); Nutzer: „schon wieder 50 Kontext ohne dass neuer chat kam“.
►► **Regel:** Der Hook rechnet gegen höchstens 400k (`FENSTER_APP`). Solange in einem Konto ein Plugin < 1.3.28 läuft, misst die Leitung selbst mit `get_usage`
(`context.percentUsed`) und übergibt ab 30.

### 06.12.2026 – alles in der Cloud (BUILD_LOG 378)
**Anker:** B-git-18 · aufgehoben am 07.12.2026 durch B-git-19 (zurück auf den Desktop)
⛔ **Beleg (Nutzer, 06.12.2026, Feierabend):** „mache ab jetzt alles in der cloud“.
►► **Regel:** Neue Leit- und Unter-Sitzungen starten in der Cloud (`target: "cloud"`), nie mit Training Shell oder PC als Voraussetzung. Was nur am PC geht
(Plugin-Installation, `werkzeug_release.sh` über die Training Shell, Nachziehen des PC-Hauptbaums) wird gesammelt und im Postfach genannt.

### 07.12.2026 – zurück auf den Desktop (BUILD_LOG 380)
**Anker:** B-git-19
⛔ **Beleg (Nutzer, 07.12.2026):** „du hast schon wieder cload sitzungen gestartet, arbeite auf dem desktop“. Eine laufende Cloud-Sitzung kann sich nicht auf den PC umhängen.
►► **Regel:** Hebt „alles in der Cloud“ (06.12.) auf. Neue Leit- und Unter-Sitzungen starten lokal (`target: "local"`); Cloud nur, wenn der Nutzer es ausdrücklich sagt.
Übergabe ins Postfach bleibt Pflicht.

### 07.12.2026 – aus Skill fisi-lernapp ausgelagert: Belege zu Commit, Parallel, Orchestrator, Übergabe (Skill-Kürzung)
**Anker:** B-git-20 · Satz „Kursdateien liegen nicht im App-Bündel“ ersetzt durch E094 V7 (Release auch bei 0[1-8]_*.md); Schwellen 30/50 % ersetzt durch 60 % · Regeln zum parallelen Arbeiten stehen seit dem Nutzer-Entscheid 27.12.2026 in `regeln/git.md` Abschnitt 6 und 7, im Skill nur die Kurzliste · Push-Fallback: Patch als Datei im Notizordner statt per Nachricht (B-git-25)
Bei der Kürzung des Skills (30 022 → < 15 000 B) hierher verlegt; die Regeln selbst stehen weiter knapp im Skill.
- **Plugin-Abgleich ist Pflicht vor jeder Etappe** (Nutzer-Entscheid 14.10., BUILD_LOG 189): web.de stand von 1.3.1 bis 1.3.8 unbemerkt alt,
  der Punkt war nur im „Damit offen“ weitergereicht und fiel dort heraus.
- **Weniger warten** (Nutzer-Entscheide 25.11.2026, BUILD_LOG 278/279): EIN voller `check.sh` je Runde, kein Vorlauf davor – gemessen 25.11.:
  Vorlauf 121 s + check.sh 251 s. `doku_commit.sh` erledigt `einstieg.py --setze` und `ci_warte.sh` selbst – beides sonst Ursache roter
  Doku-Läufe (gemessen 17.10.).
- **main nur per PR** (Paket 1, 27.11.2026, BUILD_LOG 316): Ruleset „main“ verlangt PR + Checks „check.sh (voll)“ und „Semgrep“; nur Squash.
  Ein direkter Push scheitert („required status checks are expected“). `gitc.sh nachziehen` (ruft `start.sh` selbst) setzt main nur bei
  gleichem Baum oder reinem Rückstand und sauberem Arbeitsbaum, sonst laut; `ungepusht.py` vergleicht Inhalte, nicht SHAs.
- **Sitzungs-Werkzeuge:** im Code-Tab der Desktop-App `start_session` / `SendMessage` / `archive_session`; über MCP `claude-code-remote`
  `create_session` / `send_message` / `archive_session`. Welche da sind, sagt die Werkzeugliste der Sitzung.
- **Orchestrator-Übergabe** (Nutzer 04.12.2026): „achte darauf das der alte leiter dann archiviert wird“; „achte darauf das du keinen neuen
  orch chat vorschlägst sondern startest. das auch überall sicherstellen“. Archivieren im selben Zug: „archivier künftig sofort und stelle
  sicher das überall geschieht“ (Hook-Erinnerung seit 1.3.25). „Auto-Archiv bei PR-Schluss“ ist seit 01.12.2026 an und ersetzt das nicht.
- **Unter-Sitzung einrichten (gemessen 02./03.12.2026):** `npm ci` in Wurzel, `neu/` und `.tooling/`, `pip install -r tools/requirements-werkzeuge.txt`;
  `check.sh` als `env -u CLAUDECODE -u AI_AGENT bash check.sh`; `git config user.email 304312238+Fisi2026@users.noreply.github.com` und
  `user.name Fisi2026` (sonst Wächter 4e14 rot).
  **Schneller mit Junctions (A100, gemessen 08.12.2026 im Worktree `determined-robinson`):** `bash tools/einrichten.sh` (drei `npm ci`)
  dauerte 78 s; zwei Junctions (`.tooling`, `neu`) auf die `node_modules` des Hauptbaums 0,4 s, danach laden jsdom und `lock_passt.js` wie gewohnt
  (die Wurzel ungemessen: ihr frisch installiertes `node_modules` ließ sich nicht umbenennen, „Zugriff verweigert“, kein Halter-Prozess sichtbar):
  `for d in . .tooling neu; do MSYS_NO_PATHCONV=1 cmd /c mklink /J "$(cygpath -w $d/node_modules)" "$(cygpath -wa ../../../$d/node_modules)"; done`
  (im Worktree, vor dem ersten `npm ci`; ohne `MSYS_NO_PATHCONV=1` macht Git Bash aus `/J` einen Pfad: „Ungültige Option“).
  ⛔ Eine Junction zeigt in den HAUPTBAUM: `npm ci` im Worktree schriebe dort hinein – `einrichten.sh` erkennt die Junction und meldet
  OFFEN statt zu installieren. Ändert der Zweig ein `package-lock.json`, die Junction lösen (`MSYS_NO_PATHCONV=1 cmd /c rmdir neu\node_modules`
  – entfernt nur den Verweis, gemessen: Ziel bleibt) und `bash tools/einrichten.sh`. Nie `rm -rf` auf die Junction.
  Seit A100 hält `check.sh` (außer `doku`) eine rechnerweite Sperre: ein zweiter Lauf in einem anderen Worktree wartet und nennt den Halter
  (`bash tools/check_sperre.sh --stand`).
  Leerlauf-Messung (08.12.2026 10:07, Worktree `determined-robinson`, CPU 10 % vorher, kein anderer `check.sh`): voller `check.sh` 220 s,
  ALLES GRÜN; ein zweiter Lauf neben eigener Last (Probe, pruefer) 343 s. Liegen Kopien wie `neu/node_modules.ci` im Baum, scannen oxlint und Wächter sie mit (gemessen 799 s, 5 Fehler) – nie im Baum lassen.
- **Push-Fallback:** wird der Push der Unter-Sitzung abgelehnt, schickt sie `git format-patch origin/main --stdout` per Nachricht an den
  Orchestrator (der Transport maskiert `>`/`<` als `&gt;`/`&lt;` – vor `git am` zurückwandeln).
- **Leitung schlank** (A79, 04.12.2026, BUILD_LOG 369): gemessen BUILD_LOG 368: Leitung 55 % Shell-Arbeit, 17 % Kommunikation bei ~200k.
- **Kursdateien `01`–`08`** liegen nicht im App-Bündel: Release nur bei Änderung an `pool/` oder `99_Spickzettel.md`.
- **Eine Etappe je Chat** (14.10., BUILD_LOG 176; Doku costs.md, gemessen 14.10.): jede Anfrage trägt den ganzen Verlauf; zehn Etappen in einem
  Chat (535k Tokens) kosteten ein Vielfaches. Schwelle 30 % (Plugin 1.3.24, BUILD_LOG 367): gemessen 03.12. Wiederaufnahme mit Start 267k, erste
  Start+k-Warnung erst bei ~42 %. Riegel „Etappe fertig“ (1.3.27, BUILD_LOG 375): gemessen 05.12. arbeitete die Leitung nach PR #68 im selben
  Chat weiter; Nutzer: „stelle sicher das das in zukunft nicht passiert“. Übergabe bei 30 % (Nutzer 25.11.2026: „bei 30% kontext selbständig in
  einem anderem chat weitermachen den du startest“; bekräftigt 03.12.). **Seit 07.12.2026 bei 50 %** (Plugin 1.3.31, BUILD_LOG 384; Nutzer 07.12.: „ja, auf 50 % anheben“): gemessen 07.12. aus den
  Protokollen steht ein neuer Chat vor dem ersten Arbeitsschritt bei ~83k (21 %); bei 30 % blieben ~37k für Arbeit, 12 Starts am Vormittag ≈ 1 Mio. Token.
  **Seit 16.12.2026 bei 60 %** (Plugin 1.3.37; Nutzer: „Auf 60 % anheben“): Opus 5.5 liest den Cache für 0,20 statt 0,50 $/Mio.; aus 88 Opus-Sitzungen gerechnet liegt die günstigste Übergabe bei
  217–243k statt 181–197k (Listenpreis; ob das Abo-Limit ebenso zählt, ist nicht belegt). Der Hook meldet zusätzlich ab Start+150k (Startwert im Plugin-Store;
  Plugin-Namen „fisi“ nie ändern).
- **Modell je Etappe:** Support-Artikel „Models, usage, and limits in Claude Code“ (geprüft 14.10.; Opus „uses meaningfully more of your quota“);
  Modellwechsel mittendrin kann den Prompt-Cache verwerfen (Blog „Maximizing the value of your Claude Code sessions“, 14.08.2026).
- **Annahmen selbst messen, bewährte Wege (17.10.):** `uptime -s` (Container-Neustart), Strings im Engine-Programm, kleine Dev-Mod als Probe.
- **werkzeug_release.sh** (seit 26.11., BUILD_LOG 292): startet `werkzeuge.yml`, baut `.plugin` und `.mcpb` in GitHub Actions, bescheinigt die
  Herkunft, hängt alles samt `<tag>.sigstore.json` ans Release.
- **Einzelheiten aus der alten Skill-Fassung (Abgleich 07.12.2026, nichts verloren):** Doku-Lauf wörtlich
  `bash tools/hinter.sh dc 'bash tools/doku_commit.sh _to_delete/helfer/<msg>.txt <pfade>'`; Release-Probe `bash tools/werkzeug_release.sh --pruefe`
  = „ok … (signiert)“. Schritt 3 (Bau) vor Schritt 4, weil `check.sh` den Bau gegen `v2/` vergleicht und `deploy_inhalt.py` den Git-Index liest.
  CI-Urteil im Zweifel: `gh run list --branch main --limit 3 --json headSha,status,conclusion`. Große Ausgaben mit `grep`/`tail` lesen.
  Riegel „Etappe fertig“ erkennt die gitc-Zeile `[gitc] Zweig pr/… = HEAD <sha> gepusht`. Kontext-Prozent: Tokens gegen höchstens 400k,
  nicht `c.percent` der Engine. Notfall-Schätzung: `python3 tools/wache.py start --konto <k>` (`--help`). Plugin-Abgleich auf der Cloud-Seite:
  Befehl der Zeile „Cloud-Seite:“ aus `bash tools/plugin/soll.sh <konto>` (seit fisi 1.3.34 Ordner-Hash über `tools/plugin/ordnerhash.sh`). Live-Sichtprüfung: `/v2/` leitet auf `…/#<bereich>` um.
  Brief einer Sitzung über `create_session`: `prompt` = vollständiger Brief, dazu `title`, `tags`. Annahmen messen: Strings im Engine-Programm
  `/opt/claude-code/bin/claude`. Stufe C der Verbindung zusätzlich an `localMcpServers`: „Training Shell: announced“. Übergabe-Prüfung PC-Seite:
  über die Training Shell `bash tools/gitc.sh nachziehen`, dann `git status --porcelain` leer. Zwischenstände nur in `BUILD_LOG.md` auf dem PC
  (übersteht einen Container-Neustart). Neuer Chat-Start nach geplanter Aufgabe: Nutzer meldet Name, Startzeit, Freigabe-Einstellung.

### 07.12.2026 – Leit-Sitzung starten geht nur in einem Nutzer-Zug (BUILD_LOG 383)
**Anker:** B-git-21
⛔ **Beleg:** Leitung 7 (`local_d405434b…`) rief für Leitung 8 nur einen Vorschlag auf („Proposed … task_d208de38“) – der Nutzer musste
die Karte selbst anklicken („Musste selbst klicken“, 07.12.2026). Ursache (App-Regel des Code-Tabs): Ein Zug, den eine andere Sitzung
oder ein Ereignis (Brief, `<side-sessions-event>`) ausgelöst hat, darf keine Sitzung starten, nur vorschlagen. Leitung 7 war von
Leitung 6 gestartet und hatte keinen einzigen Nutzer-Zug. Die Freigabe von `start_session` in `.claude/settings.json` ändert daran nichts.
►► **Riegel:** Die Übergabe-Leitung startet die nächste nur in einem Zug, den eine Nutzernachricht ausgelöst hat. Naht die 50-%-Schwelle (seit 07.12.2026)
in einem Ereignis-Zug: Stand sichern, dem Nutzer kurz melden („Übergabe bereit – ein Wort genügt“) und den Zug beenden; auf seine
Antwort hin starten. Geht das nicht, bleibt die Karte – dem Nutzer dann ausdrücklich sagen, dass er klicken muss.
►► `bash tools/gitc.sh nachziehen` in einer Worktree-Sitzung: main ist im Hauptbaum ausgecheckt, also wird nur der eigene Zweig vorgespult
(vorher Abbruch „cannot force update the branch 'main'“).
►► **Nachtrag 28.12.2026 (Plugin 1.3.40):** Nach einem Squash ist der eigene Zweig kein Vorgänger von origin/main, `nachziehen` spult ihn dann nicht vor
(`tools/gitc.sh`, Zweig „kein Vorgaenger“). Darum der eigene Befehl in `regeln/git.md` Abschnitt 2: Er setzt HEAD nur um, wenn beide Bäume gleich sind.

### 07.12.2026 – Unterchats fahren keinen vollen `check.sh` (A100 c, BUILD_LOG 385)
**Anker:** B-git-22
⛔ **Beleg (Nutzer, 07.12.2026, Paket A100 „a+b+c“):** Wartezeiten verkürzen; ein voller `check.sh` dauerte in einer Worktree-Sitzung ~6 Min
statt ~130 s im Hauptbaum (BUILD_LOG 383; Ursache misst A100 b).
►► **Riegel:** Eine Unter-Sitzung prüft nur, was sie ändert: `bash tools/suite.sh <name>` bzw. `npx vitest run <pfade> --reporter=dot`,
bei `neu/` dazu tsc und `npx vite build` + `git add -A v2`. Den EINEN vollen `check.sh` fährt die Leitung nach `git cherry-pick -n`.
Da `gitc.sh commit` den Stempel eines grünen `check.sh` verlangt, liefert die Unter-Sitzung ihren Stand als Zweig mit Dateiliste oder als
`git format-patch` unter `_to_delete/helfer/`. Ausnahme: Der Auftrag IST die Messung von `check.sh` (z. B. A100 b). Jeder Brief nennt das.

### 09.12.2026 – Unter-Sitzungen mit Brief laden Skill und `start.sh` nicht (Plugin-Prüfung Option B, fisi 1.3.34)
**Anker:** B-git-23
⛔ **Beleg (Nutzer-Entscheid 09.12.2026 in Leitung 27, AskUserQuestion zum Prüfbericht „Plugin-Prüfung fisi 1.3.33“; Nutzer-Antwort wörtlich:
„A + C + E (Empfohlen)“ und „B Unter-Sitzungen schlank“):**
Wortlaut der gewählten Option B im Bericht: „CLAUDE.md ‚Start jeder Sitzung‘ bekommt eine Ausnahme: eine Worktree-Sitzung mit Brief der Leitung liest nur,
was der Brief nennt […]; kein `start.sh --neuer-chat` (Baum/Log reichen: `git status`, `git log --oneline -3`).“ Gemessen im Bericht: 66 von 85
Worktree-Sitzungen luden den Skill (≈ 3 400 Tok), 29 von 85 fuhren `start.sh` (≈ 1 080 Tok, 113–136 s).
►► **Regel:** Eine Worktree-Unter-Sitzung mit Brief der Leitung lädt `fisi:fisi-lernapp` und `start.sh --neuer-chat` nicht; sie liest, was der
Brief nennt, dazu `git status` und `git log --oneline -3`. Darum trägt jeder Brief die nötigen Regeln selbst (`regeln/git.md` Abschnitt 6):
Shell-Satz (V7), Commit-Weg, gemeinsame Dateien tabu, Orchestrator-Regel, 50-%-Schwelle, „keine Aussage ohne Messung“, bei Subagenten
`tools/plugin/fisi/skills/fisi-lernapp/agenten.md`. Preis (Bericht): Regeln nur aus Brief, MEMORY und `[regeln]`-Zeile – Fehler wie V7 werden
wahrscheinlicher, wenn ein Brief sie weglässt.

### 10.12.2026 – Start-Abgleich, Unter-Sitzungen wecken, Sicherung vor dem Abschalten (fisi 1.3.34)
**Anker:** B-git-24
⛔ **Beleg:** Leitung 29, 10.12.2026. Der Nutzer verlangte als Erstes „checke erstmal die andere leitung“ / „und andere chats“; Leitung 28 und
drei Unterchats lagen idle bzw. gestoppt, ihr Stand stand nur in Postfach-Kommentaren und Worktrees. Die gestoppten Unterchats F2/D2 liefen
per `SendMessage` an ihre `local_…`-ID wieder an (Antwort „delivered; its turn has started“). Leitung 28 hatte am 09.12. vor dem Abschalten
den Stand in `sicherung/leitung28-2026-12-09` plus vier Postfach-Meldungen gesichert – das trug die Übernahme. Nutzer, 10.12.2026, auf die
Frage, ob die drei Abläufe in den Skill sollen: „Alle drei (Empfohlen)“.
►► **Regel:** (1) Eine Leitung liest beim Start `list_sessions` und gleicht offene Leitungen/Unterchats (Worktree-Diff gegen ihr Patch) mit dem
Postfach ab, bevor sie arbeitet. (2) Eine gestoppte Unter-Sitzung mit offenem Rest wird per `SendMessage` geweckt, nicht neu gestartet.
(3) Vor dem Abschalten sichert die Leitung in `sicherung/<leitung>-<datum>` und meldet ins Postfach. Wortlaut: `regeln/git.md` Abschnitt 6,
dazu Skill `fisi-lernapp` (Start Nr. 6) und `uebergabe.md`.

### 14.12.2026 – Meldungen an die Leitung höchstens 2 Zeilen, Inhalt als Datei (A133, BUILD_LOG 415)
**Anker:** B-git-25
⛔ **Beleg:** gemessen 14.12. über die Sitzungsprotokolle dieses PCs: 250 Meldungen an Leitungen (`<side-sessions-event>`, `<cross-session-message>`), Median
2.317 Zeichen, längste 8.738; jede bleibt bis zum Ende im Kontext der Leitung. Vorschlag aus `docs/befunde/kontext_sparen_2026-12.md` (statt
`crossSessionInbound: "hold"`). Nutzer-Entscheid 14.12.2026 (AskUserQuestion): „Ja, übernehmen“.
►► **Regel:** Eine Unter-Sitzung meldet der Leitung höchstens 2 Zeilen: Ergebnis mit Zahl, Dateipfad. Befunde, Tabellen, Diffs und Belege stehen als Datei im
gemeinsamen Notizordner oder unter `_to_delete/helfer/<auftrag>/`. Das gilt für `SendMessage` und für die Schlussmeldung (samt Recap). Jeder Brief nennt die Regel.

### 16.12.2026 – Mutationstest nur einmal am Tag über GitHub (BUILD_LOG 420)
**Anker:** B-git-26
⛔ **Beleg (Nutzer, 16.12.2026):** „ok ein lauf prü tag über github reicht aus,schreibe das fest“. Anlass: ein lokaler Stryker-Lauf hielt G0 auf, obwohl
`.github/workflows/mutation.yml` jede Nacht läuft (cron `37 2 * * *`) und `src/kern/**` ohnehin mitnimmt.
►► **Regel:** Kein lokaler Stryker-Lauf und kein zusätzlicher `workflow_dispatch`, auch nicht je Paket. Den Wert (Schwelle 91 %) liest die Leitung aus dem
nächsten Nachtlauf nach dem Merge; überlebende Mutanten in neuen Dateien gehen als Auftrag in die nächste Runde. Ausnahme nur auf Zuruf des Nutzers.

### 21.12.2026 – Übergabe in EINEN Kanal, egal welches Konto weiterarbeitet (BUILD_LOG 432)
**Anker:** B-git-27 · Satz „PR #1/#2 bleiben Weckkanäle“ ersetzt durch B-git-28
⛔ **Beleg (Nutzer, 21.12.2026):** „können wir Postfach nicht so machen das die Übergabe so geht das es egal ist wer weiterarbeitet“. Bis dahin hieß die
Regel (06.12.) „an gmail = PR 1, an web.de = PR 2“ – der Absender musste den Nachfolger kennen. Gemessen dabei: `tools/postfach.sh start` las mit
`per_page=100` nur die ERSTE Seite; PR #2 hatte 106 Kommentare, der Start zeigte die Einträge 98–100 statt der neuesten (die Übergaben L82–L85 vom 17.12. fehlten).
►► **Regel (Nutzer-Entscheid 21.12.2026, AskUserQuestion „Ein Übergabe-Kanal“):** Jede Übergabe geht als Kommentar in **Issue #3 „an nächste Leitung“**
(`gh issue comment 3 --repo Fisi2026/ap1-postfach --body-file <datei>`, Cloud: REST `issues/3/comments`). `tools/postfach.sh start` (Start-Hook) zeigt den
neuesten Kommentar dort ganz oben und liest alle Kanäle von der letzten Seite. PR #1/#2 bleiben Weckkanäle für Nachrichten an eine bestimmte laufende
Leitung. Hebt den Übergabe-Teil des Blocks 06.12. („an gmail = PR 1, an web.de = PR 2“) auf; der Skill `fisi-lernapp` (`uebergabe.md`, seit 1.3.40 Schritt 5) folgt mit der nächsten Plugin-Version – bis dahin gilt das Repo.

### 21.12.2026 – Weckkanäle PR #1/#2 geschlossen, Issue #3 ist der einzige Kanal (BUILD_LOG 439)
**Anker:** B-git-28
⛔ **Beleg (Nutzer, 21.12.2026):** „wir hatten eigl kanal 3 gemacht um eine übergabe von allen für alle zu haben und 1 und 2 sollten raus“; auf den Vorschlag
„schließen, Verweise streichen, Plugin 1.3.39“: „ja so umsetzten“. Gemessen: seit der ersten Übergabe in Issue #3 kein Kommentar mehr in PR #1/#2; PR #2 war
für web.de nie abonnierbar (B-bruecke-26). Zwei Nutzer-Entscheide zu G3b vom 17.12. standen nur in PR #2 (jetzt in A148) – der Grund für EINEN Kanal.
►► **Regel:** Übergaben und Nachrichten über Konten nur in Issue #3. Ersetzt den Satz „PR #1/#2 bleiben Weckkanäle“ aus B-git-27.

### 29.12.2026 – Wächter gegen schwächere Prüfungen, Freigabe mit Proton-PIN (BUILD_LOG 452)
**Anker:** B-git-29
⛔ **Beleg (Nutzer, 29.12.2026):** auf die Frage, ob er Änderungen an Prüfung und Auslieferung selbst auf GitHub mergen will: „gibt es eine andere möglichkeit wie das
gesichert sein kann hab keine lust manuell zu drücken“, dann „vlt passworteingabe von mir mit proton api oder sowas mit meinen pin“ und „Ja, mit Proton-PIN“.
Gemessen: über 138 Commits auf main in 30 Tagen hält der Wächter 9 an, alle an Prüfung oder Auslieferung. Der Lauf nimmt Workflow und Werkzeug aus main
(`pull_request_target`), der PR wird nur gelesen. `pass-cli session lock`/`unlock` (Proton-Doku): die Sperre gilt auf dem Server, die PIN wird nirgends gespeichert.
►► **Regel:** Hält der Wächter an, erklärt der Chat jede Stelle und fragt. Freigeben kann nur der Nutzer selbst mit `node tools/freigabe.js <PR>` und seiner PIN.

### 30.12.2026 – Wächter ist Pflicht-Prüfung, Actions-Regel 44096 (BUILD_LOG 453)
**Anker:** B-git-30
⛔ **Beleg (gemessen 30.12.2026):** GitHub sperrt `pull_request_target` in öffentlichen Repos seit 02.12.2026 von selbst; der Wächter war bis dahin nie gelaufen
(`startup_failure`, Lauf 52719205516). Mit Ja des Nutzers erlaubt die Actions-Regel 44096 den Auslöser nur für `waechter.yml`. Probe-PRs: 166 harmlos grün, 167 geschwächt rot
und nach der PIN-Freigabe grün, 168: ein gleichnamiger Job aus einem anderen Workflow hebt ein Rot nicht auf. Danach mit Ja des Nutzers vierte Pflicht-Prüfung im Regelwerk von main.
►► **Regel:** Regel 44096 nie löschen. Muss der Wächter weg, erst aus dem Regelwerk nehmen, dann abschalten; beides nur mit Ja des Nutzers.

### 30.12.2026 – npm ohne Installationsskripte, feste Versionen, 7 Tage Abstand (BUILD_LOG 453)
**Anker:** B-git-31
⛔ **Beleg (Nutzer, 30.12.2026):** „Ja, T3 bauen“. Gemessen: 13 von 14 `npm ci` in den Workflows liefen mit Installationsskripten, drei `npm install` in `check.sh` ohne Version.
`electron-to-chromium@1.5.516` (Stunden alt) lehnen npm 11.21.3 und 12.1.0 mit `min-release-age=7` ab (ETARGET), ohne Versionsangabe nehmen sie 1.5.514; `--min-release-age=0`
hebt es auf. `npm ci` prüft das Alter NICHT: eine junge Version, die schon im Lockfile steht, wird installiert. Ohne Skripte laufen vite, wrangler, esbuild und `wrangler dev`.
Dependabot (gemessen 30.12.2026, Läufe 52815083367 und 52815092491): hält die 7 Tage bei normalen Updates ein und umgeht sie bei Sicherheitsupdates von selbst.
►► **Regel:** steht im Kern (Abschnitt 2). Der Wächter 4e23 liest `*.yml`, `*.sh`, `*.ps1`, `*.bat` und die drei `.npmrc`, nicht `*.js`, `*.py` und Doku.

### 30.12.2026 – Veröffentlichte Releases bleiben unverändert (BUILD_LOG 455)
**Anker:** B-git-32
⛔ **Beleg (Nutzer, 30.12.2026):** „Ja, T6 bauen“. Gemessen: `werkzeuge.yml` konnte mit `gh release upload --clobber` Dateien unter gleichem Namen austauschen; alle 25 Werkzeug-Releases
sind signiert, der Weg war unbenutzt. GitHubs Schalter „unveränderliche Releases“ war aus (`gh api repos/…/immutable-releases`: `enabled false`). GitHub-Doku: er sperrt Dateien und Tag nach dem
Veröffentlichen, Titel und Notizen bleiben änderbar; ein gelöschtes Release gibt seinen Tag nicht wieder frei. `gh release create` lädt erst in einen Entwurf und veröffentlicht dann.
►► **Regel:** steht im Kern (Abschnitt 5). Grenze: Wer Adminrechte hat, kann den Schalter wieder ausschalten.

### 30.12.2026 – Leseregeln für Schlüsseldateien (BUILD_LOG 456)
**Anker:** B-git-33
⛔ **Beleg (Nutzer, 30.12.2026):** „Bauen und mergen“ auf die Frage nach Leseregeln, mit dem Hinweis „Sie bremsen nur, eine echte Sperre sind sie nicht“. Claude-Code-Doku: `Read`-Verbote gelten für die
Dateiwerkzeuge und erkannte Befehle wie `cat`, nicht für ein Skript, das die Datei selbst öffnet. Gemessen: In einer laufenden Sitzung griffen die neuen Regeln nicht (Probedatei `.dev.vars.probe` war mit
Read und `cat` lesbar), obwohl die Doku ein Nachladen verspricht; nach einem Neustart noch nicht gemessen (A183).
►► **Regel:** steht im Kern (Abschnitt 2).

### 30.12.2026 – Der Hauptordner hing 17 Commits zurück (BUILD_LOG 457)
**Anker:** B-git-34
⛔ **Beleg (Nutzer, 30.12.2026):** „ja nachziehen aber ist das nicht eine sicherheitslücke das das so lange zurückhängt“, „also ich meine das es überhaupt möglich war das es zurückhängt“, „Ja, bauen“ und
„prüfe auch ob ähnliches sonst wo auch passiert oder direkt mit geregelt werden kann“. Gemessen: In einer neuen Worktree-Sitzung mit den Leseregeln im Worktree war `.dev.vars.probe` mit Read, `cat` und
`Get-Content` lesbar; der Hauptordner stand auf b912509a, ohne `permissions.deny`. Nach dem Nachziehen auf 885cdb5e lehnte dieselbe Sitzung alle drei ab. Grund für den Rückstand: `gitc.sh nachziehen`
fasste den Hauptordner aus einem Worktree heraus nicht an, `start.sh` warnte nicht. Dazu gefunden: Pakete im Hauptordner älter als die Lockfiles (Wurzel 9, `neu/` 163, `.tooling/` 14 abweichend), ohne Meldung.
Hooks sind nicht gemessen: ihre Dateien waren in den 17 Commits gleich.
►► **Regel:** steht im Kern (Abschnitt 2).

### 30.12.2026 – Lücken sofort patchen (BUILD_LOG 458)
**Anker:** B-git-35
⛔ **Beleg (Nutzer, 30.12.2026):** „ok prüfe auch bei allem anderen was wir benutzen egal ob entwicklung prüfung oder app nach updates und stlle sicher das sowas immer direkt gepatcht ist um sicherheitslücken zu vermeiden“;
auf „Darf ich Sicherheits-Updates von GitHub künftig ohne Einzelfrage mergen, wenn alle Prüfungen grün sind?“: „Ja, bei Grün“. Der Nachteil stand in der Frage: Eine ganz neue Version kann selbst fehlerhaft oder manipuliert
sein, die 7 Tage Wartezeit entfallen dabei. Der Bestand steht nur im Notizordner der Leitung: Das Repo ist öffentlich,
offene Schwächen gehören nicht hinein.
►► **Regel:** steht im Kern (Abschnitt 2). Grenze: winget kennt nicht jedes Programm und sagt nicht, ob eine Fassung eine Lücke schließt.

### 30.12.2026 – Kurze Prüfung am PC ohne App-Dateien (BUILD_LOG 460)
**Anker:** B-git-36
⛔ **Beleg (Nutzer, 30.12.2026):** „müssen wir so oft vollprüfungen machen das dauert ja sehr lang“; auf „Soll ich die kürzere Prüfung am PC für Änderungen ohne App-Dateien bauen?“: „Ja, bauen“. Der Nachteil stand in der
Frage: Manche Fehler fallen erst auf GitHub auf, dann braucht es eine zweite Runde. Gemessen: voller Lauf am PC gedrosselt rund 12 Minuten, `check.sh teil pruefung` 120 s, GitHub 3 bis 4 Minuten je Lauf, und zwar
vor dem Merge (Pflicht-Check „check.sh (voll)“) und noch einmal vor der Auslieferung. Der dritte Lauf am PC bringt ohne App-Dateien kaum etwas.
►► **Regel:** steht im Kern (Abschnitt 2). Grenze: Ein Werkzeug, das App oder Tests namentlich nennen, zählt als App-Datei.
