# BUILD_LOG – AP1-Lernprogramm
#
# ROTIERT AM 2026-12-03 (achtzehntes Mal, A64, nach Release v2.14.14): Eintraege 353-357 (bis Release v2.14.14)
# stehen in BUILD_LOG_ARCHIV.md. Hier steht ab Eintrag 358 (A62, Plugin fisi 1.3.23).
# Diese Datei fuehrt alles, was SEITHER auf main liegt.
# Im Archiv wird NICHTS geloescht - es ist vollstaendig und nachlesbar.
#
# ⚠️⚠️ **DIE ROTATIONSREGEL WAR SECHS RELEASES LANG GERISSEN** (v1.8.0 bis v1.12.0), weil sie nur
# in diesem Dateikopf stand. Seit dem 28.07. meldet `check.sh` die Laenge ab 900 Zeilen - dieser
# Hinweis hat die Rotation am 24.08. ausgeloest. **Eine Regel, die nur in einem Dateikopf steht,
# wird nicht befolgt; eine, die ein Skript meldet, schon.**
# ►► **NACH DEM NAECHSTEN RELEASE WIEDER ROTIEREN**, nicht erst bei 900 Zeilen. Das Release selbst
# ist der Ausloeser. **Beide Rotationen des 07.09. kamen puenktlich** - die zweite bei 346 Zeilen.
# ⚠️ Seit 07.09. macht das `tools/rotiere.py`, mit eingebauter Gegenprobe. Nicht von Hand.



## 03.12.2026 (358) - A62 + A52 (Vorbereitung): Plugin fisi 1.3.23 – Release-/Unter-Sitzungs-Regeln im Skill, Werkzeugnamen angeglichen

**Zerlegung:** nicht teilbar (eine Skill-Datei + Version), Unter-Sitzung des Orchestrators session_01FADFqBMyF4aqHnJ7LrSAQr.
**Was:**
- `fisi-lernapp/SKILL.md` Block „Orchestrator“ Nr. 6–8 neu: (a) Version-Bump nur die Sitzung des Nutzers, Briefe melden „bereit für Release“, Kursdateien 01–08 nicht im App-Bündel (Release nur bei `pool/`/`99_Spickzettel.md`); (b) Unter-Sitzung einrichten (npm ci Wurzel/neu/.tooling, pip, `env -u CLAUDECODE -u AI_AGENT bash check.sh`, noreply-Autor sonst 4e14 rot); (c) Push-Fallback `git format-patch origin/main --stdout` per `send_message` (Transport maskiert >/< als &gt;/&lt;).
- Werkzeugnamen an `claude-code-remote` angeglichen: `start_session` → `create_session` (Parameter initiation/context/use_worktree gibt es dort nicht → Brief = `prompt`), `SendMessage` → `send_message`; `agenten-orchestrierung/SKILL.md` verweist darauf.
- `plugin.json` 1.3.22 → 1.3.23 (weitere Versionsstellen gemessen: keine; `installiert.txt` bleibt bis zur Nutzer-Installation).
**Belege:** `node tools/plugin/limits_probe.mjs` 24 Fälle ok · `soll.sh`: fisi 1.3.23, SKILL.md sha1 268d708f (agenten-orchestrierung) 6a73024f (fisi-lernapp) · `env -u CLAUDECODE -u AI_AGENT bash check.sh` voll grün (4e14/4e15 inklusive).
**A52 NICHT erledigt:** `werkzeug_release.sh --pruefe` → „FEHLT werkzeuge-fisi1.3.23-shell1.1.2“; Release braucht die Quellen auf main und `gh workflow run` (gh hier nicht angemeldet: „Failed to log in … (GH_TOKEN)“) – nicht umgangen. Nach dem Merge dieses PR: `bash tools/werkzeug_release.sh` auf einem angemeldeten Rechner, dann `--pruefe`, `.plugin` in BEIDEN Konten installieren, alte Konto-Skills löschen, `installiert.txt` nachziehen.
**Modell:** Sonnet 5.5 (Cloud, Unterchat).

**Damit offen:** PC: Zweige claude/eager-fermi-g4yas5, claude/optimistic-feynman-b8gtxx, pr/2026-11-30-6c8e006 löschen (stecken ganz in main; Cloud 403) – git push origin --delete … · Kurs 08 Commit 2 (nach Merge von Commit 1): 91 M08-Verweise aus docs/entwurf/kurs08/teil_*_verweise.json über verweis_setzen.py setzen + Pool-Punkte aus BUILD_LOG 356 (JAV 25, AVE, § 14 BBiG, DiRUG …), Patch-Release nur nach Nutzer-Freigabe · Plugin fisi 1.3.23 (enthält die [regeln]-Zeile seit 1.3.22 + Release-/Orchestrator-Regeln) ausrollen: nach dem Merge von BUILD_LOG 358 (gh-Login nötig) `bash tools/werkzeug_release.sh` (+ `--pruefe` signiert), `.plugin` an den Nutzer, in BEIDEN Konten installieren, Prüfsummen gegen die Startausgabe, `tools/plugin/installiert.txt` im nächsten echten Commit; prüfen, dass jeder Nutzer-Prompt die Zeile `[regeln]` trägt · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer)


## 03.12.2026 (359) - A64: Kurs 01 – Unterabschnitt „Aufgaben je Phase bei einer Softwareeinführung“ · BUILD_LOG rotiert (353–357) · kein Release

**Zerlegung:** nicht teilbar (eine Kursdatei + Rotation), Unterchat des Orchestrators session_01FADFqBMyF4aqHnJ7LrSAQr.
**Befund (BUILD_LOG 353, pruefer):** FALL-01 Teilaufgabe e (pool_faelle.json Z. 147, mtf Einführung der Werkstattsoftware) verwies auf 1.1 „Projektphasen: Wasserfallmodell vs. Scrum“; der Abschnitt führte keine Aufgaben je Phase. Die zweite Fundstelle (Z. 552, FALL Ausstattung, Teilaufgabe d) ist die Scrum-/Wasserfall-Frage selbst und war vom Abschnitt schon gedeckt – dort keine Änderung.
**Was:** `01_Projektmanagement_und_Arbeitsorganisation.md`, `#### Aufgaben je Phase bei einer Softwareeinführung` (14 Zeilen, Tabelle Phase | Aufgaben | Risiko, drei Merkzeilen: Sicherung der Altdaten VOR der Umstellung · Schulung auch bei ähnlicher Oberfläche · Meilenstein + Test je Phase), gegen Musterlösung und erklaerungLang geschrieben, ohne Anführungszeichen-Zitate. Verweistext unverändert, kein Pool-Eingriff → kein Release. BUILD_LOG mit `tools/rotiere.py` rotiert (Gegenprobe 0, 121 → 31 Zeilen, Einträge 353–357 im Archiv).
**Messung:** `e3_gegenprobe.py --alle` 1451 Verweise, 5 ohne Stichwort (Stand vorher 5, alle M03 OSI); `--streng` 4 ohne Treffer, keine FALL-01-Zeile.
**Prüfer:** Agent pruefer gegen beide Musterlösungen (FALL-01 e, Scrum-Teilaufgabe d) und Pool/Kurs: keine Befunde, keine Zitate in Anführungszeichen, keine Fachaussage über die Musterlösung hinaus.
**Prüfung:** check.sh `env -u CLAUDECODE -u AI_AGENT bash check.sh` voll grün (ALLES GRÜN, Stempel Baum 537371b6f124).
**Modell:** Sonnet 5.5 (Cloud, Unterchat Leitung).

**Damit offen:** PC: Zweige claude/eager-fermi-g4yas5, claude/optimistic-feynman-b8gtxx, pr/2026-11-30-6c8e006 löschen (stecken ganz in main; Cloud 403) – git push origin --delete … · Plugin fisi 1.3.23 (enthält die [regeln]-Zeile seit 1.3.22 + Release-/Orchestrator-Regeln) ausrollen: nach dem Merge von BUILD_LOG 358 (gh-Login nötig) `bash tools/werkzeug_release.sh` (+ `--pruefe` signiert), `.plugin` an den Nutzer, in BEIDEN Konten installieren, Prüfsummen gegen die Startausgabe, `tools/plugin/installiert.txt` im nächsten echten Commit; prüfen, dass jeder Nutzer-Prompt die Zeile `[regeln]` trägt · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer)


## 03.12.2026 (360) - A65: Kursabgleich Rest (KURS_ABGLEICH Abschnitt 3) – 8 Kurs-Ergänzungen, 1 Pool-Punkt, kein Release

**Zerlegung:** nicht teilbar (Lesen + sieben Kursdateien), Unterchat des Orchestrators session_01FADFqBMyF4aqHnJ7LrSAQr.
**Was:** M07-014/114/117/304/404/488/601/700/703/308/115/921/922/537/933/307/608, M06-620/621/622/972, M07-950 gegen ihre Verweisziele gelesen. Kurs ergänzt: 01 (Prioritätsmatrix), 03 (VLAN-Zweck/ACL), 04 (VPN-Authentifizierung), 06 (Firewall/Segmentierung; Freigabe vs. NTFS), 07 (7.1 Ausfallzeit-Rechnung, 7.4 Art-/Einzelhandlungsvollmacht, 7.6 Abnahme + Gefahrenübergang). Pool nicht angefasst.
**Messung:** `e3_gegenprobe.py --alle` 1451, 5 ohne Stichwort (vorher 5), `--intern` 0/0, `--streng` 140 → 139. Agent pruefer: 6 Feinfunde (u. a. Server-Ausfall statt Blitzschlag, Rechenkette, interne Firewall), alle nachgemessen und übernommen.
**Pool-Punkt (für gesammeltes Patch-Release):** M07-117 erklaerungLang „IT-Leiter“ → „IT-Abteilung“ (Bild). Spickzettel: keiner.
**Modell:** Sonnet 5.5 (Cloud, Unterchat Leitung).

**Damit offen:** PC: Zweige claude/eager-fermi-g4yas5, claude/optimistic-feynman-b8gtxx, pr/2026-11-30-6c8e006 löschen (stecken ganz in main; Cloud 403) – git push origin --delete … · Plugin fisi 1.3.23 (enthält die [regeln]-Zeile seit 1.3.22 + Release-/Orchestrator-Regeln) ausrollen: nach dem Merge von BUILD_LOG 358 (gh-Login nötig) `bash tools/werkzeug_release.sh` (+ `--pruefe` signiert), `.plugin` an den Nutzer, in BEIDEN Konten installieren, Prüfsummen gegen die Startausgabe, `tools/plugin/installiert.txt` im nächsten echten Commit; prüfen, dass jeder Nutzer-Prompt die Zeile `[regeln]` trägt · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer)


## 03.12.2026 (361) - A66: kleine UI-Fixes (Sichtprüfung v2.14.14) – bereit für Release 2.14.15

**Zerlegung:** nicht teilbar (fünf kleine Stellen), Unterchat des Orchestrators session_01FADFqBMyF4aqHnJ7LrSAQr, Zweig claude/a66-ui-fixes.
**Messung (Befund 1):** Kopf zählt `kennzahlen().faellig` (JETZT fällig), Fußleiste Üben `Object.keys(stand.fehlerDeck).length` (GESAMT im Deck) – beide richtig, nur gleich benannt. Kopf heißt jetzt „Fehler-Deck fällig N“; Fußleiste unverändert; keine Logikänderung.
**Fixes:** (2) `Ueben.tsx` Fachreiter: `truncate` → Umbruch (`whitespace-normal`, `flex-wrap` auch am Desktop, `basis-[9.5rem]`), Namen voll lesbar, scrollWidth = Fensterbreite bei 1280 und 390. (3) `tagesserie.ts` neu `schwaechstesGebietMitDaten`; `startseite.ts`: ohne ein Gebiet mit ≥5 Antworten (bisher wählte der Rückfall das am wenigsten geübte Gebiet und die Kachel nannte es „schwächstes“) heißt die Kachel „Tagesserie: 5 Fragen zum Start“; die Serienauswahl selbst unverändert. (4) `Startseite.tsx`: Überschrift „Was möchtest du tun?“ entfernt, bleibt als Kopf-Untertitel. (5) Pool M07-117 erklaerungLang über `tools/opt_ersatz.py` (806 → 805 Zeichen, 1 Datei).
**Tests:** neu/angepasst: kern/startseite.test.ts, schirme/startseite.jsdom.test.tsx, schirme/ueben.jsdom.test.tsx, huelle/kopf_schiene.faelle.jsdom.test.tsx, Schnappschuss bereich-start.txt. `vitest run src/kern/startseite.test.ts src/schirme src/huelle` 653 grün.
**Sichtprüfung:** Playwright gegen lokalen Bau (vor/nachher, 1280 und 390 px): Reiter „Beschaffung/Arbeitsplatz/Einweisung/IT-Systeme/Netzwerke“ vorher „Bescha…“ usw., nachher voll; Start 390 px ohne Doppeltext, Kopf „Fehler-Deck fällig 0“.
**Prüfer:** Agent pruefer (ohne Bash, Stand der Dateien) fand 2 Lücken, beide behoben: (a) Tagesserie-Schirm (`Tagesserie.tsx`) und Kopf-Untertitel (`App.tsx`) behaupteten weiter „schwächstes Lernfeld/größte Schwäche“ → neutral formuliert; (b) die wörtliche Ersetzung in M07-117 ließ dem Satz das Verb fehlen → „die IT-Abteilung gliedert sich in Admin-, Support- und Netzwerk-Team“ (823 Zeichen). Offen/nicht geändert: derselbe Text sagt später „über den IT-Leiter“ (Bild kennt keinen IT-Leiter).
**Modell:** Sonnet 5.5 (Cloud, Unterchat Leitung).

**Damit offen:** PC: Zweige claude/eager-fermi-g4yas5, claude/optimistic-feynman-b8gtxx, pr/2026-11-30-6c8e006 löschen (stecken ganz in main; Cloud 403) – git push origin --delete … · Plugin fisi 1.3.23 (enthält die [regeln]-Zeile seit 1.3.22 + Release-/Orchestrator-Regeln) ausrollen: nach dem Merge von BUILD_LOG 358 (gh-Login nötig) `bash tools/werkzeug_release.sh` (+ `--pruefe` signiert), `.plugin` an den Nutzer, in BEIDEN Konten installieren, Prüfsummen gegen die Startausgabe, `tools/plugin/installiert.txt` im nächsten echten Commit; prüfen, dass jeder Nutzer-Prompt die Zeile `[regeln]` trägt · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer)
