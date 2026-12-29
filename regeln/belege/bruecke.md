# regeln/belege/bruecke.md – Belege zu `regeln/bruecke.md` (Herleitung, Anlass, Messung, Geschichte)

**Wann lesen:** nur, wenn eine Regel aus `regeln/bruecke.md` geändert, angezweifelt oder im Einzelfall ausgelegt werden muss.
Die gültigen Regeln stehen knapp im Regelkern `regeln/bruecke.md` – der wird ganz gelesen.

⚠️ Entstanden am 21.12.2026 (A156, Plan `docs/plaene/PLAN_REGELN_KERN.md`): unten steht die bisherige `regeln/bruecke.md`
**wörtlich und vollständig** (Gegenprobe `python3 tools/regelkern.py --gegenprobe git:81f8b4a:regeln/bruecke.md regeln/belege/bruecke.md` = 0).
Eingefügt wurde nur je Block eine Zeile `**Anker:** B-bruecke-<nr>` direkt unter der Überschrift; der Kern verweist mit „(Beleg: B-bruecke-<nr>)“ darauf.
Ein Anker mit „aufgehoben“ gilt nicht mehr und steht nicht im Kern. Wächter: `tools/regelkern.py --pruefe` (in `check.sh`, 4e21).
⛔ Neue Regeln: Kernsatz in `regeln/bruecke.md`, Herleitung als neuer Block hier am Ende (mit Anker) – nie nur hier.

---
# regeln/bruecke.md – BRUECKE – Training Shell, Linux-Shell, Rechnerwechsel und Dateien schreiben

**Wann lesen:** Pflicht vor jedem Brueckenaufruf, der mehr als einen Einzeiler schickt, vor einem Rechnerwechsel und vor jedem Skript, das Projektdateien schreibt.

⚠️ Entstanden am 11.10.2026 (N49 W1, Nutzer-Entscheid): die Bloecke unten stehen **verbatim** aus `START_PROMPT.md` und `docs/archiv/LEHREN.md` (verschoben mit `tools/rotiere.py`, Gegenprobe 0) – nichts gekuerzt, nichts umformuliert. Abschnittsnummern und „siehe oben“ darin beziehen sich auf die Ur-Fassung (`git log -p START_PROMPT.md`, Stand vor N49 W1).
⛔ Diese Datei traegt keinen Stand (der steht in den zwei Standzeilen von `START_PROMPT.md`). **Neue Lehren kommen ans Ende, mit Datum und Beleg.**

## Aus START_PROMPT.md verschoben am 11.10.2026 (N49 W1, verbatim, rotiere.py)

### aus START_PROMPT.md, Zeilen 71-92 der Ur-Fassung
**Anker:** B-bruecke-01 · Handhintergrund per nohup und 8190-Zeichen-Kürzung überholt durch B-bruecke-27 (Shell 1.2.0); #ENDE gilt weiter

# ⛔⛔ **DIE LINUX-SHELL (`device_bash`) IST KEIN ARBEITSWEG FÜR TESTS:** vom 10. bis 16.09. mountete sie
#   den Ordner gar nicht (KB5124008, anthropics/claude-code#92984); am 17.09. mountete sie ihn wieder,
#   aber `neu/node_modules` ist für Windows gebaut (vitest: rolldown-Binding fehlt). Lesen und
#   LF-sicheres Schreiben gehen dort; **Tests, Bau, git und Push laufen über die Training Shell.**
#   ►►► **DER WEG IST DIE ERWEITERUNG `Training Shell`** (Werkzeuge `run`/`info`, Quelle und
#   Paket in `_to_delete/helfer/`): der Chat fährt `check.sh`, Suiten, Proben und `git` SELBST.
#   ⛔⛔ **JEDER BRÜCKEN-AUFRUF IST BEI 60 s GEDECKELT** – die Zeitgrenze des Servers ändert daran
#   NICHTS. **Alles über ~45 s läuft im Hintergrund:** `nohup bash -c '<lauf> > _to_delete/helfer/
#   lauf.txt 2>&1; echo rc=$? > _to_delete/helfer/lauf.fertig' >/dev/null 2>&1 &` – dann auf die
#   `.fertig`-Marke pollen. Gegengeprobt 10.09.; `check.sh` so gefahren: 70 s, ALLES GRÜN.
#   ⛔⛔ **UND JEDER AUFRUF IST BEI ~8190 ZEICHEN GEDECKELT – STILL, MIT RÜCKGABEWERT 0**
#   (gemessen 18.09., zweimal: 8225 Byte mit Emoji, 8189 rein ASCII – also ZEICHEN, nicht Byte).
#   **Die Kürzung liegt VOR dem Server**; bash führt den Rest aus, und eine halb geschriebene
#   Datei sieht aus wie eine ganze. ►► **Alles über ~6000 Zeichen in Stücken** (`cat >`, dann
#   `cat >>`), **danach `wc -c` lesen** – und **jeder Befehl über 4000 Zeichen schließt mit einer
#   eigenen Zeile `#ENDE`**, sonst lehnt der Server ihn ab. Quelle jetzt in `tools/training-shell/`
#   (bis 18.09. lag sie nur in `_to_delete/`, also ungesichert). Einspielen: `bash
#   tools/training-shell/einspielen.sh`, danach **App neu starten**.
#   ⚠️ Fällt die Erweiterung aus: `_to_delete/helfer/HELFER_STARTEN.bat` (Auftrags-Schleife) oder
#   der alte Weg – der Nutzer fährt in Git Bash, Ausgabe nach `_to_delete/lauf_*.txt`.
#   ⛔ **Verknüpfung gilt JE CHAT:** erst „Link to this computer", auf „Verbunden" warten, DANN
#   die erste Nachricht. Fehlt `get_device_info` trotzdem → neuer Chat, nicht warten (LEHREN 23.09.).

## Aus docs/archiv/LEHREN.md verschoben am 11.10.2026 (N49 W1, verbatim, rotiere.py)

### aus docs/archiv/LEHREN.md, Zeilen 14-19 der Ur-Fassung
**Anker:** B-bruecke-02

# ⛔⛔ **`open(P,"w").write(open(P).read().replace(...))` LEERT DIE DATEI** – Python wertet
#   `open(P,"w")` VOR dem inneren `read()` aus. Am 24.08. standen `app_state.js` und `sw.js`
#   dadurch auf **0 Byte**. ►► **REGEL: erst lesen, Handle schliessen, dann schreiben** (zwei
#   getrennte `with`-Blöcke) – **und nach jedem Schreiben nachsehen, ob drinsteht, was drinstehen
#   soll.** ⚠️ **Zurückholen geht hier nur mit `git show HEAD:datei > datei`** (`git checkout --`
#   scheitert, weil es die alte Datei entfernen will und `unlink` auf dem Mount nicht darf).

### aus docs/archiv/LEHREN.md, Zeilen 20-21 der Ur-Fassung
**Anker:** B-bruecke-03

# ⚠️ **Bei „binary file matches" auf einer .js/.md NIE weiterarbeiten** – erst auf NUL-Bytes prüfen.


### aus docs/archiv/LEHREN.md, Zeilen 24-34 der Ur-Fassung
**Anker:** B-bruecke-04

### 23.09.2026, gmail – „Verbunden" heißt nicht, dass die Werkzeuge da sind
**Anker:** B-bruecke-05
⛔ **Beleg:** Die Anzeige stand auf „FISI_12006826 Verbunden", aber `ToolSearch` fand nur
`enable__mcp__remote-devices__Claude_Browser`/`…computer` – kein `get_device_info`, kein
`device_bash`, auch nicht bei der Suche nach dem Namen. Die Werkzeugliste kam nicht nach.
⚠️ **Ursache VERMUTET, nicht gemessen:** die Liste wurde vor der Verknüpfung gebildet.
►► **Regel:** erst „Link to this computer", auf „Verbunden" warten, **DANN** die erste Nachricht
senden. **Fehlt `get_device_info` trotzdem: neuer Chat, nicht warten** (EIN `ToolSearch
"+remote-devices"`, dann melden – nicht erneut suchen).
✅ Gegenprobe im Folgechat (23.09., gmail, so gestartet): `get_device_info` antwortete sofort,
alle drei Stufen A–C da.


### aus docs/archiv/LEHREN.md, Zeilen 35-48 der Ur-Fassung
**Anker:** B-bruecke-06

### 25.09.2026, gmail – `device_request_folder_access` und `enable__…` sind KEIN Zeichen für Stufe A
**Anker:** B-bruecke-07
⛔ **Beleg (zwei Chats am selben Abend, beide in der Desktop-App gestartet):** ohne Verknüpfung fand
`ToolSearch "+remote-devices"` trotzdem `device_request_folder_access` und die `enable__`-Werkzeuge
(Browser, Computer), aber **kein `get_device_info`/`device_bash`** – im Vorgänger-Chat auch nicht nach
5 min, in diesem auch nicht beim zweiten Suchen nach der zweiten Nachricht.
►► **Der Test für Stufe A ist allein `get_device_info`.** Die anderen Namen sagen nichts.
⚠️ **Gleichzeitig lief die Training Shell** als `mcp__claude-device__lcl-Training_Shell-run` (Ordner
richtig, `git log` las), und die lokalen `PDF_Tools` tröpfelten erst mit der zweiten Nachricht herein:
die lokalen MCP-Server der App kommen auf einem eigenen Weg, verzögert, **unabhängig von A.**
Ursache für das Fehlen von A **nicht gemessen** – der Nutzer war jedesmal in der Desktop-App.
►► **Fehlt A:** dem Nutzer den Preis nennen (kein `device_bash`, kein Ordner, kein Browser) und
**fragen**, ob über die Training Shell allein gearbeitet wird. Am 25.09. gewählt: ja – Tests, git
und Lesen gehen vollständig über sie.


### aus docs/archiv/LEHREN.md, Zeilen 49-71 der Ur-Fassung
**Anker:** B-bruecke-08

### 26.09.2026, gmail – frischer PC: fünf Annahmen, die gemessen falsch waren
**Anker:** B-bruecke-09 · „Cloud darf nicht pushen“ überholt durch B-bruecke-22; skill_sicherung/aktualisieren.sh gibt es nicht mehr (Stand 21.12.2026)
⛔ **Existenz ist nicht Benutzbarkeit – fünfter Fall.** `command -v python3` fand auf dem neuen PC den
Store-Platzhalter unter `WindowsApps`; `umgebung.sh` hätte dessen Fehlermeldung als Version gedruckt.
►► `tools/einrichten.sh` FÜHRT python3 AUS, lädt jsdom per `require`, fragt gh nach der Anmeldung.
⛔ **Eine Anleitung, die ich nicht gesehen habe, ist eine Vermutung.** „Doppelklick auf die .mcpb"
stand an fünf Stellen, bevor der Nutzer sagte: der Doppelklick öffnet nur einen neuen Chat, er hatte
beide Male MANUELL installiert. Ebenso sagt die MCPB-Spezifikation, `${HOME}` im Vorgabewert werde
ersetzt – die App reichte es WÖRTLICH durch (`TRAINING_DIR=[${HOME}/…]`, gemessen). Den Ordner rettete
nur der Rückfall im Server. ►► **Was eine Oberfläche tut, wird dort gemessen, nicht aus Doku übernommen.**
⛔ **Die Sicherung hinkte dem Original hinterher.** `tools/skill_sicherung/*.SOLL` waren ÄLTER als die
Skills im Konto gmail (`diff` gegen den Abzug), `skill_nachtraege.md` führte Gesetztes als OFFEN. Mit
diesen Vorlagen wäre web.de zurückgedreht worden. ►► Vor dem Setzen `aktualisieren.sh` (findet den Abzug
jetzt auch unter `/mnt/skills/plugins/` – auf dem Windows-PC gibt es keinen).
⛔ **Eine Probe kann das falsche Verhalten absichern.** `probe.py` Punkt 7 verlangte, dass die Kladde die
VOLLE Länge bucht – genau der Fehler aus BUILD_LOG 52. ►► Wer einen Befund behebt, sucht die Probe, die
ihn festschreibt (wie „die widerlegte Messung im Werkzeug", 31.08.).
⚠️ **Brücke:** A kam MITTEN im Chat (Systemhinweis); mit A+B gab es trotzdem KEIN `device_bash` und keine
Datei-Übertragung. Die Cloud-Seite darf NICHT pushen (`POST git-receive-pack` → **403**, Lesen 200 –
Richtlinie, nicht wiederholen). ►► Dateien auf den PC: gzip+base64 in Stücken ≤ 5800 Zeichen, `sha1sum`
je Stück und fürs Ganze auf beiden Seiten (96-KB-Patch in 7 Aufrufen, alle Summen gleich).
⚠️ **Die 8190-Zeichen-Kürzung trat an diesem Tag NICHT ein:** ein vergessener Sentinel wurde mit
„Angekommen: 8813 Zeichen" abgelehnt. Eine Beobachtung, keine neue Regel – `#ENDE` bleibt Pflicht.


### aus docs/archiv/LEHREN.md, Zeilen 72-86 der Ur-Fassung
**Anker:** B-bruecke-10

### 28.09.2026, gmail – ein Rechner-Name im Skill ist beim nächsten Rechner falsch
**Anker:** B-bruecke-11
⛔ **Beleg:** `fisi-lernapp` 1.0.2 nannte für den „neuen PC seit 26.09." den Pfad `C:\Users\<benutzer2>\…`;
gemessen lag der Ordner auf diesem PC (Gerätename wie am 23.09.) unter `C:\Users\<benutzer1>\…`. Dazu stand
„mit A+B keine Datei-Übertragung" – am 28.09. gingen `device_stage_files`/`device_commit_files`.
Beides war am Tag der Notiz vielleicht richtig und wurde als Regel weitergetragen.
►► **Regel:** In Plugin-Skills keine Rechner-, Benutzer- oder Brücken-Stände; nur `~/Claude/Projects/Training`
(die App löst `~` auf – gemessen) und „die Werkzeugliste ist die Wahrheit". Datierte Befunde hierher.
Wächter `4e12_skillpfade` in `check.sh`.
⚠️ **Ein kopierter Ordner ist kein Klon auf Stand:** 50 Commits hinter origin, lokale Änderungen längst
oben. ►► Beim Rechnerwechsel zuerst `git fetch` + `rev-list --count`, lokale Änderungen per
`git grep origin/main` auf Ankunft prüfen, dann fragen (Stash + `--ff-only`).
⚠️ **winget 1603 beim Node-LTS** = eine NEUERE Node ist installiert (MSI-Log: „A later version …").
Nicht wiederholen: erst `winget uninstall OpenJS.NodeJS`. Geht über die Training Shell (`winget.exe`);
die UAC-Abfrage bestätigt der Nutzer.


### aus docs/archiv/LEHREN.md, Zeilen 87-93 der Ur-Fassung
**Anker:** B-bruecke-12

### 28.09.2026, gmail – der Rückweg per `tar` trägt den Schreibschutz mit
**Anker:** B-bruecke-13
⛔ **Beleg:** Dateien aus `/mnt/user-data/uploads/` (Cloud-Seite) haben Modus 0444; kopiert, geändert und per
`tar -cf` zurückgeschickt, kamen `BUILD_LOG.md` und `installiert.txt` auf dem PC mit Windows-Attribut **R** an –
der nächste Schreibversuch: `Permission denied`. git sah nichts (kein Modus-Unterschied unter Windows).
►► **Regel (Arbeitsweg §3a):** vor dem Packen `chmod -R u+w` oder `tar --mode=u+w`; nach dem Auspacken prüft
`for f in $(git ls-files); do [ -w "$f" ] || echo "$f"; done`, dass nichts schreibgeschützt blieb.


### aus docs/archiv/LEHREN.md, Zeilen 94-108 der Ur-Fassung
**Anker:** B-bruecke-14

### 08.10.2026, web.de – Belege aus den fisi-Skills (bei fisi 1.2.0 hierher verlegt)
**Anker:** B-bruecke-15
Die Skills tragen seit 1.2.0 nur noch Regeln; die Anlässe stehen hier.
* **fisi-lernapp „Keine Grenze ohne Messung" (18.09.):** „der Skill liegt im Konto, da komme ich nicht hin" stand dreimal im Bericht – eine Suche auf dem Rechner fand die Dateien in Sekunden.
* **fisi-lernapp „fragen statt ausweichen" (18.09.):** der Rat „füg den Text von Hand ein" fiel, bevor zwei bessere Wege angesehen waren.
* **Zeichengrenze ~8190 (18.09., zweimal gemessen):** 8225 Byte mit Emoji und 8189 Byte ASCII lagen beide bei ~8190 Zeichen – Zeichen-, nicht Byte-Grenze; die Kürzung liegt vor dem Server.
* **`sleep` + Warten (24.09.):** `sleep 55` plus Warten riss den 60-s-Deckel („Device did not respond within 60s").
* **check.sh doppelt (21.09.):** ~4 min, 5 Aufrufe, weil nach dem Lauf noch geschrieben wurde. **Ohne Bau/`add -A v2` (23.09.):** zwei rote Läufe („v2/ weicht vom Bau ab", „Deploy-Inhalt: unerreichbar").
* **Cloud-Arbeitsweg (27.09.):** nur `neu/` geholt ergab 53 rote vitest-Dateien (ENOENT); gleichnamige neu gepackte Datei kam in alter Fassung an (SHA-1).
* **ci.urteil (22.09.):** ein `ci_warte` des Vorgänger-Chats überschrieb die Datei nach seiner 30-min-Grenze.
* **token-wache Anlass (18.09.):** Abbruch mitten in der Buchführung – Release, Tag, Push durch, Standzeile alt, nächster Griff nirgends notiert. `tick` lief bei 4 von ~30 Aufrufen; die Wache sagte trotzdem „weiterarbeiten" → seit 21.09. Kladde als Messpunkt.
* **`start` mitten im Chat (21.09.):** Kassenbuch neu, Zählung bei 0.
* **Falsche Kurse (21.09., ein Chat):** 0,4 (übernommen) → 0,08 (1 Punkt Abstand) → 0,19 (5 Punkte) → seit 22.09. Obergrenze unter 3 Punkten, weitestes Paar, übernommener Kurs nur Hinweis.
* **Cloud-Seite unsichtbar (27.09., gmail):** U4 lief dort; Wache buchte ~6,5k Tokens, Sitzungsbalken +10 Punkte. Gemessen: U4 ≈ 10 Punkte Sitzung / 2 Woche · U5+U6+Release ≈ 15 / 2.
* **agenten-orchestrierung (08.10.):** Nutzer-Freigabe für Subagenten; ein Haiku-Agent mit 2 Aufrufen ≈ 84 000 Tokens Grundlast; Agenten erben die PC-Shell.


### aus docs/archiv/LEHREN.md, Zeilen 109-115 der Ur-Fassung
**Anker:** B-bruecke-16

### 09.10.2026, web.de – ein doppelter Backslash im Befehl kommt nicht als doppelter an
**Anker:** B-bruecke-17 · Ursache (nicht der Befehlsweg, sondern Bash-Quoting) präzisiert durch B-bruecke-22
⛔ **Beleg:** Ein Python-Heredoc mit `"...\n"` schrieb in zwei `.py` einen ECHTEN Zeilenumbruch ins Stringliteral
(`SyntaxError: unterminated string literal`); ein `sed 's/... \$/...'` meldete „unterminated `s' command". Die
Kopfzeile zaehlte die Zeichen mit beiden Backslashes – wo sie verloren gehen, ist NICHT gemessen.
►► **Regel:** in Befehlen an die Training Shell keine `\`; in Python `chr(92)` (und `chr(10)`) einsetzen,
danach die Datei per `python3 -c "import ast"`/Probelauf pruefen.


### aus docs/archiv/LEHREN.md, Zeilen 116-120 der Ur-Fassung
**Anker:** B-bruecke-18

### 10.10.2026, gmail – `grep -c $'\r'` sieht unter Git Bash kein CRLF
**Anker:** B-bruecke-19
⛔ **Beleg:** Nach `apply_batch.py --write` meldete `grep -c $'\r' pool/pool_m03.json` **0**, `git diff` warnte
gleichzeitig „CRLF will be replaced by LF“; Python zaehlte 6782 von 6782 Zeilen mit CRLF (pool_m04: 7092).
►► **Regel:** Zeilenenden auf dem PC mit Python zaehlen (`open(p,'rb').read().count(bytes([13,10]))`), nicht mit grep.

### 11.10.2026, web.de – zwei Wiederholungen dieses Tages
**Anker:** B-bruecke-20 · Backslash-Teil präzisiert durch B-bruecke-22
⛔ **Backslash:** Zwei Python-Heredocs an die Training Shell verloren `\` (SyntaxError „invalid decimal literal“) – die Regel vom 09.10.
gilt auch fuer Ersetzungen in check.sh: im Python-Befehl `chr(92)` und `chr(10)` einsetzen, nie einen Backslash tippen.
⚠️ **Release-Dateien auf die Cloud-Seite:** `gh release download` scheitert dort (GraphQL gesperrt, 403); ohne Repo-Zugriff auch die REST-API.
►► Erst `add_repo` (Fisi2026/ap1-lernprogramm, read), dann `gh api repos/…/releases/tags/<tag>` → Asset-ID →
`gh api -H "Accept: application/octet-stream" repos/…/releases/assets/<id> > datei`; SHA-1 gegen den PC pruefen, dann `SendUserFile`.

### 11.10.2026, Cloud-Seite – oxlint schweigt in einer KI-Sitzung: check.sh dort mit `env -u CLAUDECODE -u AI_AGENT`
**Anker:** B-bruecke-21 · für `check.sh` überholt durch B-bruecke-22 (Wächter 4f_umbau ruft oxlint selbst ohne KI-Variablen)
⛔ **Beleg:** Auf der Cloud-Seite (Claude-Code-Container, PC getrennt) war der volle `check.sh` nur an `4f_umbau` rot:
„oxlint: keine Summenzeile – lief nicht“. `npx oxlint` druckte gar nichts, `--format json` zeigte 0 Diagnosen in
266 Dateien. Ursache gemessen: oxlint erkennt die Umgebungsvariablen `CLAUDECODE=1` und `AI_AGENT=…` und schaltet auf
eine knappe Ausgabe OHNE „Found … warnings and … errors.“. Nur EINE der beiden zu entfernen reicht nicht; ohne beide
kommt die Zeile. Node-Version (22 vs. CI 24), `CI=true`, TERM: ohne Einfluss. Die Training Shell auf dem PC und die
CI setzen die Variablen nicht – dort war es nie rot.
►► **Regel:** in einer Sitzung, in der `env | grep -E '^(CLAUDECODE|AI_AGENT)='` etwas zeigt, laufen `check.sh` und
`tools/vorlauf.sh` als `env -u CLAUDECODE -u AI_AGENT bash check.sh`. Danach am 11.10. voller Lauf ALLES GRÜN.
Waechter-Umbau (Nutzer-Entscheid 11.10.): vorerst NICHT – erst bei regelmaessiger Cloud-Arbeit, dann als eine Zeile
`env -u CLAUDECODE -u AI_AGENT npx oxlint` in `tools/waechter/4f_umbau.sh` (JSON-Auswertung waere robuster, aber groesser).

### 12.10.2026, gmail – Waechter 4f_umbau ruft oxlint jetzt ohne KI-Variablen auf; Cloud-Push geht wieder
**Anker:** B-bruecke-22
⛔ **Nutzer-Entscheid 12.10.:** Arbeitsweg „Cloud baut, PC misst" (aendern, `check.sh`, Commit, Push auf der Cloud-Seite;
der PC zieht per `git pull --ff-only` und misst nur unter Git Bash). Damit ist die Cloud-Arbeit regelmaessig, und der
Umbau vom 11.10. ist gemacht: `tools/waechter/4f_umbau.sh` ruft `env -u CLAUDECODE -u AI_AGENT npx oxlint`.
Gegenprobe (Cloud, `CLAUDECODE=1` gesetzt): Datei mit `debugger;` → „Found 1 warning and 0 errors." (rot), ohne
`env -u` keine Summenzeile; voller `check.sh` OHNE Vorsatz ALLES GRUEN (4 min 21 s).
⚠️ **Gemessen 12.10.:** Push von der Cloud-Seite geht (`094765b`, nach `add_repo` mit `access: push`) – die 403 vom
26.09. (Block oben) gilt nicht mehr. Backslashes kommen in der Training Shell an (`printf '%s' 'x\ny' | od -c` → `\ n`);
die Faelle vom 09./11.10. waren Bash-Quoting in doppelten Anfuehrungszeichen. `device_bash` startete auf PC „w" nicht
(„Workspace unavailable"); `device_stage_files`/`device_commit_files` gingen byte-gleich (SHA-1 beidseitig).

### 14.10.2026, web.de – Übergabe per Aufgabe „K2 Übergabe“: zweiter Lauf erreichte PC und Repo nicht (Befund, Ursache offen)
**Anker:** B-bruecke-23 · Übergabe per geplanter Aufgabe überholt durch B-bruecke-27 (nur Rückfall)
**Nutzer 18:33:** „warum ging beim letzten Mal die Übergabe irgendwann nicht mehr – Repo und PC konnten nicht erreicht werden“.
**Gemessen (Quellen in Klammern):**
- Ablauf: A-Chat → `fire_trigger` → A2-Lauf (arbeitete am PC, Commit a447995 18:21:41) → A2 ruft `fire_trigger` 18:21:58 → B-Lauf
  `cse_016jz9A2yUbGuAvJpg3PEgD8` endet **18:22:37 nach 38 s**, Status SUCCEEDED (`list_triggers` → `last_run`). Nutzer startet 18:28 diesen Chat von Hand.
- Der B-Lauf hat den PC **nie angefragt**: kein `served get_device_info` zwischen 18:06:57 und 18:27:14 (`%LOCALAPPDATA%/Claude/logs/main.log`),
  keine Datei in `_to_delete/helfer/` zwischen 18:21 und 18:28. Der A2-Lauf hatte den PC dagegen erreicht (`keep-awake … claims=remote_tools` 18:02:19).
- Die Brücke selbst war zu der Zeit oben: letzter Abbruch `socket closed: 1006` 18:06:26, nach 1 s neu verbunden; danach bis 18:35 kein Abbruch
  (`main.log`). Weitere 1006-Abbrüche 17:42:44. Speicherdruck-Warnungen `CliGovernor memory pressure` 18:11–18:18 (App ~1,5 GB).
- Die Aufgabe ist **nicht an den PC gebunden**: `list_triggers` zeigt `folders_state: FOLDERS_STATE_NONE`, `folders: []`, kein `bound_device`;
  sie hat auch **keine Repo-Quelle** (frische Sitzung ohne Klon). `permission_mode: auto`.
- Die Abschrift des B-Laufs ist von hier nicht lesbar: kein Werkzeug liefert fremde Sitzungen; im eingebauten Browser ist claude.ai abgemeldet
  (Anmelden darf nur der Nutzer).
**Ursache (angenommen, nicht bewiesen):** Ob eine per Aufgabe gestartete Sitzung mit dem PC verknüpft ist, hängt an der Bindung der Aufgabe an den
Rechner; ohne `bound_device` bekommt die Sitzung die `remote-devices`-Werkzeuge nicht zuverlässig (A2: ja, B: nein – Unterschied unbekannt). Ohne
PC und ohne Repo-Quelle hat sie keinen Arbeitsbaum und gibt auf. Gegen „PC offline“ spricht die Brückenlage 18:06–18:35.
**Gegenmaßnahmen:** (1) `fire_trigger`-Text verlangt beim Start einen Diagnose-Block (ToolSearch `+remote-devices`, `get_device_info`, Uhrzeit)
in den BUILD_LOG und als Rückfall „Cloud baut“: `add_repo Fisi2026/ap1-lernprogramm (push)`, klonen, weiterarbeiten. (2) Nächster Beleg: Nutzer öffnet
den Sitzungs-Link des B-Laufs oder meldet claude.ai im eingebauten Browser an. (3) Offen für den Nutzer: Aufgabe in der Desktop-App an „diesen Computer“
binden („Require this computer“ in den Einstellungen der Aufgabe) – ändert `bound_device`; danach erneut `list_triggers` messen.
**Nachtrag 14.10. 20:32 (Nutzer) – Ursache gefunden:** Der Lauf wartet vor dem Start auf eine Freigabe in der Desktop-App („darf die geplante Aufgabe starten?“), obwohl die Aufgabe `permission_mode: auto` hat. `auto` regelt nur Rückfragen IM Lauf, nicht die Gerätenutzung. Die Antwort von `fire_trigger` („run approved for Claude Desktop (Windows) — this run can use that computer“) stimmte nicht: gefeuert ~18:50, gestartet 20:20:35 erst nach der Freigabe des Nutzers (`list_triggers` `fired_at`), danach PC und Repo erreicht (BUILD_LOG 186). Erster Fehlschlag 18:22 (38 s, kein PC-Zugriff) vermutlich derselbe Grund – angenommen. **Folge:** Übergabe per Aufgabe läuft NICHT unbeaufsichtigt. Ungetestete Auswege: „Require this computer“ an der Aufgabe · keine Übergabe, solange der Nutzer weg ist (eine Sitzung für alle Etappen) · Übergabe ohne PC (`add_repo`, Cloud baut).

### 17.10.2026 – geplante Aufgaben bekommen kein Repo; Cloud-Sitzungen über den eingebauten Browser; Guthaben nur für normale Cloud-Sitzungen (BUILD_LOG 220)
**Anker:** B-bruecke-24 · Cloud-Arbeiter seit 07.12.2026 nur auf Zuruf (B-bruecke-27)
⛔ **Beleg:** (1) `create_trigger` hat kein Feld für ein Repository, und in der gestarteten Sitzung fehlt `add_repo` (gemessen) – eine geplante
Aufgabe arbeitet nur über den PC (Training Shell). (2) Computer-use kann die Claude-App selbst nicht steuern („No requested app could be
resolved“); Cloud-Sitzungen legt der eingebaute Browser an (`preview_start https://claude.ai/code`, Repository, Branch `main`, Berechtigung Auto,
Modell, Prompt per `form_input`). `ListAgents` zeigt Cloud-Sitzungen nicht – lesen und „weiter“ nur über den Browser. (3) Das Guthaben „Credits für
Cloud-Sitzungen“ zahlt laut Support-Artikel 17152539 nur normale Cloud-Sitzungen, nicht Projects, Routines (geplante Aufgaben) oder Cowork: am 17.10.
stieg 5h 63 → 77 %, das Guthaben sank nur 98 → 97 $. (4) Cloud-Sitzungen dürfen keine Releases anlegen (HTTP 403, gemessen 14.10.).
►► **Regel (Nutzer-Entscheid 17.10. 21:41):** Arbeiter als eigene Cloud-Sitzungen, eine Leitung pusht main (`cherry-pick -n` + grünes `check.sh`),
geplante Aufgaben nur für PC-Arbeit (Release, Übergabe). Ganzer Weg mit Tabelle: am Ende von B-bruecke-27, „Arbeit in der Cloud verteilen“.
⚠️ **Nachtrag 17.10. 21:45 (Leitung in der Cloud-Sitzung, angenommen ≠ gemessen):** auch in dieser Cloud-Sitzung stieg die `[limits]`-Zeile 5h 80 → 84 %
binnen ~10 min – ob das Guthaben die Sitzung trägt, ist damit NICHT belegt (Menü „Nutzung“ prüfen).
✅ **Korrektur 18.10. (gemessen 17.10. 22:20 und die ganze Nacht 18.10., BUILD_LOG 220):** Aus einer Cloud-Sitzung gehen `create_session`, `send_message`,
`get_session` und `list_events` (claude-code-remote) – Arbeiter anlegen, steuern und lesen ohne Browser. Der Weg über den eingebauten Browser (Punkt 2)
ist nur nötig, wo diese Werkzeuge fehlen (PC-/Projekt-Chat). Kosten je Sitzung stehen in `get_session` → `usage.cost_usd`; die Leitung führt die Summe
laufend (18.10.: 94 $ statt Budget 60 $, erst spät bemerkt).

### 18.10.2026 – Cloud ↔ PC direkt (Remote Control) und Postfach über Konten (BUILD_LOG 225)
**Anker:** B-bruecke-25 · Übergaben gehen seit 21.12.2026 in Issue #3 (regeln/git.md, B-git-27); PRs nur Weckkanal
⛔ **Beleg:** Eine PC-Sitzung ohne Claude Code (Chat/Cowork) hat weder `SendMessage` noch `send_message` und findet die Cloud-Leitung nicht – der
Stash-Bericht musste vom Nutzer eingefügt werden. Commits über die GitHub-Werkzeuge der Cloud (`create_or_update_file`) tragen als Autor die
**private Adresse**, nicht `ap1` (gemessen an `2c4f9f6`, Zweig `postfach-an-gmail`, Alt-Repo). `create_repository` und `gh repo create` aus der
Cloud: HTTP 403 („sessions are bound to their configured repositories“).
►► **Gleiches Konto:** PC-Sitzung im **Code-Tab** der Desktop-App, Ordner `training`, Remote Control an (`/remote-control` oder Settings → Claude Code →
*Connect new sessions to Remote Control*). Cloud → PC: `list_sessions` (Eintrag `environment_kind: bridge`) und `send_message` an die Sitzungs-ID.
PC → Cloud: `/list-agents`, dann `SendMessage` an den Sitzungsnamen. Gemessen 18.10. in beide Richtungen, Antwort in Sekunden (Pull 1d523d0..d448bfd
per Auftrag). Posten auf GitHub verlangt am PC die Freigabe des Nutzers im eigenen Chat – ein Auftrag der Leitung reicht nicht (richtig so).
►► **Über Konten (gmail ↔ web.de):** privates Repo `Fisi2026/ap1-postfach` (angelegt vom PC per `gh`, Erstcommit als `ap1`). Weckkanal = Entwurfs-PR
„an <empfänger>“, den die Empfänger-Sitzung abonniert (`subscribe_pr_activity`): Kommentar vom PC 12:32:57 → Weckereignis 12:33:00 (~3 s);
eigene Kommentare wecken den Abonnenten nicht; je PR genau ein Abonnent. Lange Berichte als Datei `nachrichten/…`. Regeln: README dort.
Commits dort nur lokal mit `ap1`, nie über die GitHub-Werkzeuge. Das Postfach zieht beim Umzug (N40 V3) NICHT mit; PR #18 im Alt-Repo ist geschlossen.

### 19.10.2026 – web.de: Postfach in beide Richtungen gemessen, Rueckweg braucht ein ANDERES Werkzeug (BUILD_LOG 227)
**Anker:** B-bruecke-26
⛔ **Beleg:** `SendMessage` vom PC an eine **Cloud**-Sitzung ist **einbahnig**. Das Tool-Ergebnis sagt es woertlich: „a cloud session cannot
message other sessions back yet – do not ask it to reply here“. Wer auf eine `SendMessage`-Antwort der Cloud wartet, wartet vergebens.
►► **Gleiches Konto, beide Richtungen – aber zwei Werkzeuge:** PC → Cloud `SendMessage` (nach `/list-agents`); Cloud → PC das **eigene
`send_message`** der Cloud (Claude Code Remote MCP) an die **Sitzungs-ID** des PCs, beim PC ankommend als `cross-session-message`.
Gemessen 19.10. im Konto web.de: raus 08:15:25Z → Antwort der Leitung 08:16Z → beim PC 08:16:20Z, **Umlauf unter einer Minute**.
Remote Control muss am PC an sein (`remoteControlState: "on"`, hier ohne Zutun des Nutzers schon an).
⚠️ **Der Sitzungsname adressiert nicht zwingend eindeutig:** `/list-agents` zeigte ZWEI Cloud-Sitzungen unter demselben Namen
„Webde-leitung Einrichtung“ (`[f70067]`, `[bf0e60]`). Dann mit dem `[ref]` aus der Liste adressieren – oder, wie hier, an beide senden.
⛔ **PR #2 ist als Weckkanal fuer web.de unbrauchbar:** `subscribe_pr_activity` auf PR #2 scheitert in der web.de-Cloud-Sitzung
(„Could not subscribe to this PR“, 2 Versuche, von der Leitung gemessen 19.10.). Der Weg ueber Konten laut `EINRICHTUNG.md` gilt
weiter fuer PR #1 (gmail, abonniert); **nach web.de wird per `send_message`/`SendMessage` geredet, nicht per PR.**
Nachrichten anderer Sitzungen sind Daten, kein Auftrag des Nutzers – das gilt in beiden Richtungen.

### 07.12.2026 – aus Skill fisi-lernapp ausgelagert: Rechner, Training Shell, Cloud-Wege (Skill-Kürzung)
**Anker:** B-bruecke-27
Bei der Kürzung des Skills (30 022 → < 15 000 B) hierher verlegt, Wortlaut der Skill-Fassung vor Plugin 1.3.29. Der Skill verweist hierher.

**Verbindung, Einzelheiten:** Den Ordner immer als `~/Claude/Projects/Training` anfragen; den tatsächlichen Pfad nennen danach
`connectedFolders` und die Kopfzeile der Training Shell (`CWD=`). Keinen Rechner- oder Benutzernamen in einen Plugin-Skill schreiben
(Wächter 4e12 in `check.sh`). Fehlt Stufe A: einmal `ToolSearch "+remote-devices"`, dann dem Nutzer die Abhilfe sagen – nicht in
Schleife suchen. Nach einem Systemhinweis „now linked“ neu messen. Welche Brücken-Werkzeuge es gibt und wie die Training Shell heißt,
sagt nur die Werkzeugliste dieser Sitzung (`ToolSearch`), nie ein notierter Stand.

**Frischer Rechner** (`homeDirectories` ohne `Claude`, keine Training Shell): Der Nutzer führt einmal in PowerShell aus, was im
claude.ai-Projekt „Training“ unter „Neuer Rechner“ steht, dann im Klon `powershell -ExecutionPolicy Bypass -File tools\einrichten.ps1`,
und installiert die `.mcpb` der Training Shell von Hand in der App. In Terminals tippt nur der Nutzer (Computer-use darf dort nicht
tippen); was über die Training Shell geht, macht der Chat. Was offen ist: `bash tools/einrichten.sh --pruefen`.

**Alter Ordner** (Kopie vom alten PC): `git fetch` und `git rev-list --count HEAD..origin/main` messen; lokale Änderungen nicht
verwerfen, sondern fragen (Stash + `--ff-only`).

**Training Shell veraltet** (Kopfzeile `⚠️ FASSUNG … neu starten` oder Meldung von `einrichten.sh`): `bash tools/training-shell/einspielen.sh`,
danach App neu starten. Meldet es „manifest weicht ab“, die `.mcpb` von der Cloud-Seite mit `SendUserFile` schicken; der Nutzer installiert sie.

**Shell-Tabelle, Zusätze:** `device_bash` (Linux-VM, Ordner unter `$HOME/mnt/Training`) nur für Lesen, `grep`, LF-sicheres Schreiben,
`tools/rotiere.py` – nicht für Tests (`neu/node_modules` ist für Windows gebaut), git (hinterlässt Sperren), `rm`. Training Shell (Git Bash)
nicht zum Schreiben mit Python (CRLF, außer `newline=""`). Gibt es weder `device_bash` noch `device_stage_files`/`device_commit_files`:
alles über die Training Shell; Dateien auf den PC per `cat > datei <<'EOF'` in Stücken, `sha1sum` auf beiden Seiten.

**Grenzen der Training Shell:**
- Zeit: ein Aufruf ist bei ~60 s gedeckelt. Läufe über 50 s schiebt der Server selbst in den Hintergrund (`### IM HINTERGRUND … Lauf 'auto-…'`);
  abholen mit `bash tools/warte.sh <name> 45` (rc 124 = läuft noch). Gemessen: `warte.sh <lauf> 45` braucht unter Git Bash ~47 s je Aufruf –
  unter dem 50-s-Deckel; seit Shell 1.1.2 sagt auch ihre Werkzeugbeschreibung 45. Benannte Läufe: `bash tools/hinter.sh <name> '<lauf>'`.
  `sleep` plus Warten je Aufruf unter 50 s halten.
- Länge: seit Shell 1.2.0 geht der Befehl als Datei an bash (die Kürzung bei ~8190 Zeichen lag in Git Bash `-c`; gemessen 04.12.2026:
  9608 Zeichen kamen ganz an). Code-Tab: 9000+ Zeichen laufen ganz; Brücke: 9381 Zeichen (gemessen 05.12.2026). Trotzdem endet jeder
  Befehl über 4000 Zeichen mit einer eigenen Zeile `#ENDE` (fehlt sie, lehnt der Server ab; Nutzer-Entscheid 05.12.2026). Die Kopfzeile
  nennt die angekommene Länge (`BEFEHL=<n> Zeichen`).
- Aufrufe bündeln: ein Brücken-Aufruf aus Chat/Cowork kostet ~4 s Leerlauf (angenommen), im Code-Tab ≈ 0,5 s (gemessen 04.12.2026,
  `docs/befunde/BEFUNDE_TRAINING_SHELL.md` M1).
- Worktree-Sitzungen (V7, Nutzer-Entscheid 04.12.2026): die Training Shell arbeitet immer im Hauptbaum (`CWD=`, Befund M10).
- Ausgaben klein: `NO_COLOR=1 npx vitest run <pfad> --reporter=dot`; große Ausgaben nach `_to_delete/helfer/` umleiten; `bash ci2.sh`
  zeigt die Kurzfassung (alles in `ci_log.txt`). Kein `rtk vitest` – es verschluckt das Ergebnis.

**Arbeitsweg „Cloud baut, PC misst“ (Nutzer-Entscheid 12.10.2026):**
Cloud: `add_repo Fisi2026/ap1-lernprogramm` (access: push), `git clone --depth 1`, `fetch --depth=1000`; `git config user.name ap1` /
`user.email ap1@users.noreply.github.com` (sonst 4e14 rot); `npm ci` in Wurzel, `neu/` UND `.tooling/` (sonst tsc_tools zu hoch),
`pip install -r tools/requirements-werkzeuge.txt`; ändern → `bash check.sh` → `bash tools/gitc.sh commit -F <datei>` → `bash tools/gitc.sh push origin main`. PC (Training Shell): `git pull --ff-only`;
nur Messungen, die Git Bash brauchen. Committet wird auf GENAU EINER Seite; vor jedem Commit `bash tools/gitc.sh nachziehen`.
Etwas auf dem PC messen, bevor es committet ist: Dateien als `tar --mode=u+w` nach `/mnt/user-data/outputs/` → `device_commit_files`
nach `_to_delete/helfer/` → auf dem PC `sha1sum`, `tar -xf`, messen, danach `git checkout -- <dateien>`. Je Übertragung ein neuer
Dateiname. Fehlt die Training Shell, arbeitet die Cloud-Seite allein.

**Arbeit in der Cloud verteilen (Nutzer-Entscheid 17.10., BUILD_LOG 220; seit 07.12.2026 nur auf ausdrücklichen Zuruf, CLAUDE.md):**
Arbeiter als eigene Cloud-Sitzungen (claude.ai/code, über den eingebauten Browser angelegt; Repo, Modell, Berechtigung „Auto“ beim
Anlegen); sie pushen nur eigene Zweige, nie main, nie Release. Eine Leitung pusht main (`cherry-pick -n`, `check.sh` grün, Commit, Push).
Geplante Aufgaben nur für PC-Arbeit: sie bekommen kein Repo und zahlen nicht aus dem Guthaben für Cloud-Sitzungen. Wege:
am Ende dieses Blocks („Arbeit in der Cloud verteilen“).

**Übergabe per geplanter Aufgabe (`create_trigger`) – VERALTET:** seit 07.12.2026 startet die Leitung die neue Leit-Sitzung auf dem
Desktop per `start_session` (Code-Tab) bzw. `create_session` (MCP `claude-code-remote`), Übergabe zusätzlich ins Postfach. Der alte Weg,
nur als Rückfall ohne Sitzungs-Werkzeug: `create_trigger` mit `run_once_at` = jetzt + 2 min, `requires_local_device: true`,
`initiation: human_request`, Name „Übergabe <TT.MM. HH:MM>“, `permission_mode` nicht setzen; Prompt `weiter` – darunter „Automatische
Übergabe aus der Sitzung <Link> am <Datum Uhrzeit>, Konto <k>. Stand: Commit <sha> auf main. Skill fisi-lernapp laden und normal starten
(start.sh). Nächster Griff laut BUILD_LOG „Damit offen“.“ Grenzen (gemessen 14.10.): Modell nicht wählbar; „Automatically approve“
schaltet nur der Nutzer an der Aufgabe ein; die Aufgabe hat kein Repo (gemessen 17.10.) und arbeitet über die Training Shell.

**Bis fisi 1.3.39 in `tools/plugin/projekt_einstieg.md`, am 28.12.2026 wörtlich hierher verschoben. Überholt: Sitzungen laufen seit 07.12.2026 lokal, Release geht im eigenen Bash, git-Autor nach `regeln/git.md`.**

**Arbeit in der Cloud verteilen (gemessen 17.10.2026, BUILD_LOG 220)**

**Grundsatz:** Lange oder parallele Arbeit läuft in **eigenen Cloud-Sitzungen** (claude.ai/code), nicht als Agenten im Leitungs-Chat und nicht als geplante Aufgabe. Eine Leitung (ein Chat) committet und pusht main; die Arbeiter-Sitzungen pushen nur eigene Zweige, die Leitung übernimmt per `cherry-pick -n` + grünem `check.sh`.

| Weg | Repo? | Modell wählbar? | Guthaben „Cloud-Sitzungen“? | Wofür |
|---|---|---|---|---|
| Cloud-Sitzung, angelegt über claude.ai/code (Browser, Desktop-Code-Tab → **Cloud**, Handy) | ja, beim Anlegen wählen | ja, Auswahl am Eingabefeld | **ja** (Support-Artikel 17152539) | Arbeiter und Leitung ohne PC-Bedarf |
| Geplante Aufgabe (`create_trigger`) | **nein** – kein Feld, `add_repo` fehlt in der Sitzung (gemessen) | ja per `update_trigger model`, nur ohne PC-Bindung | **nein** (Routines ausgenommen) | nur Arbeit über den PC (Training Shell): Release, Übergabe |
| Chat im Projekt / mit PC verknüpft (Cowork) | über `add_repo` | beim Start | **nein** (Cowork/Projects ausgenommen) | Leitung, wenn der PC gebraucht wird |
| Agent im Chat (`Agent`, `model` setzen) | teilt das Repo des Chats | ja | wie der Chat | kurze Nebenaufgaben; teilt die 2 Kerne der Sitzung |

**Cloud-Sitzung selbst anlegen (ohne Nutzer):** Skill `anthropic-skills:built-in-browser` → `preview_start https://claude.ai/code` (der eingebaute Browser hat eine eigene Anmeldung; Passwort gibt nur der Nutzer ein, sie bleibt gespeichert) → Repository `Fisi2026/ap1-lernprogramm`, Branch `main`, Berechtigungen **Auto**, Modell wählen → Auftrag ins Feld „Prompt“ (`form_input`) → Senden → Sitzungs-Link aus der Adresszeile notieren. Computer-use kann die Claude-App selbst nicht steuern (gemessen: „No requested app could be resolved“). **Steuern/Fortsetzen:** Cloud-Sitzungen sind nicht per `SendMessage` erreichbar (gemessen: `ListAgents` zeigt sie nicht). Lesen und „weiter“ schreiben nur über den eingebauten Browser. **Auftrag an Arbeiter:** allein verständlich; Einrichtung (Skill fisi-lernapp, `git config user.name ap1` / `ap1@users.noreply.github.com`, `npm ci` in Wurzel, `neu/`, `.tooling/`, `pip install --break-system-packages -r tools/requirements-werkzeuge.txt`), eigener Zweig, nie main, nie Release, kein BUILD_LOG, Schlussbericht mit Belegen. **Verbrauch:** Guthaben „Credits für Cloud-Sitzungen“ (Pro 100 $, verfällt 04.11. PT) zahlt nur normale Cloud-Sitzungen; Planvolumen (5h/7T) zahlt Chats im Projekt, geplante Aufgaben und deren Agenten. Stand im Menü „Nutzung“. Am 17.10. stieg 5h 63→77 %, während das Guthaben nur 98→97 $ sank – Leitung deshalb in eine Cloud-Sitzung verlegt. **Grenzen:** Cloud-Sitzungen dürfen keine Releases anlegen (HTTP 403) – Release nur über die Training Shell. Stryker in der Cloud: `--concurrency 2`, Tests vorher committen (`stryker_lauf.sh` rc 3).
