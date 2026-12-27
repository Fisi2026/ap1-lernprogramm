# BUILD_LOG – AP1-Lernprogramm
#
# ROTIERT AM 2026-12-27 (vierundzwanzigstes Mal, nach Release v2.16.0): Eintraege 416-443 (bis Release v2.15.0)
# stehen in BUILD_LOG_ARCHIV.md. Hier steht ab Eintrag 444 (Release v2.16.0).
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



## 27.12.2026 (444) - Leitung (web.de): Release v2.16.0 – Folgeplan nach der großen Prüfung geht live

**Modell:** Opus 5.6 (Leitung), pruefer Opus. **Zerlegung:** nicht teilbar – ein Zweig, ein Prüflauf, ein Release; nur der pruefer lief daneben.
- **Nutzer-Entscheid 27.12.:** „Ja, live stellen“ (Folgeplan als 2.16.0, in einem Schritt).
- **Stand:** genau `0a9d49d5` aus `folge/2026-12` (alle Pakete fertig, `git merge --squash` auf b89cfee7 ohne Konflikt, Index gleich dem Zweig), dazu Versionssprung, CHANGELOG, `aufgaben.json` und dieser Eintrag.
- **Inhalt:** 18 neue, 148 geänderte Fragen, keine weggefallen; Einzelheiten, Messungen und Grenzen in `docs/befunde/folge_2026-12/BERICHT.md`.
- **pruefer** über die letzten Code-Korrekturen (K3, `git diff 5099a7b3..0a9d49d5 -- neu/src` ohne Tests): kein Fund. Sein offener Punkt nachgemessen: `schalteSchreibregel` rufen nur Tests auf, der Merkspeicher in `punkteliste.ts` braucht den Schalter nicht im Schlüssel.
- **Aufgaben:** A149, A171, A174 erledigt; A170 bleibt offen, bis der Nachtlauf den Mutationswert auf main zeigt (zuletzt 93,50 % auf 4a40ee4a, Schwelle 91).
- **Rückweg:** Revert-PR auf main.

**Damit offen:** Entscheide nach v2.16.0 dem Nutzer vorlegen: `docs/befunde/folge_2026-12/BERICHT.md` Abschnitt 1 Nr. 2–5 (Punktelisten offener Fragen, M06-119, M03-620, Stufen) und die Punkte mit Empfehlung in `offen.md` desselben Ordners; Update-PRs 136, 137, 151, 155 schließen (Inhalt übernommen, vorher Nutzer-OK) · Skill `fisi-lernapp` richtigstellen (Audit P1–P3, `docs/befunde/BEFUNDE_PROMPT_AUDIT_2026-12-21.md`): Werkzeug-Release nicht mehr „nur über die Training Shell“ (dazu `regeln/git.md` Abschnitt Release; vorher messen, ob es im eigenen Bash läuft), Satz zur Skill-Liste, Satz „jeder Nachricht [limits]“ – mit der nächsten Plugin-Version, Bump vorher erfragen · Nachtlauf Mutation nach BUILD_LOG 440 lesen (erster Lauf kalt, Cache stryker-inc3-, je Teil ~119 Min. geplant): Gesamtwert ≥ 91 (rechnerisch 92,47 %), `freitext-synonyme.ts` 602 ignoriert; dann Issue „Mutationstest unter Schwelle“ nur mit Nutzer-OK schließen · SessionStart-Haken (Nutzer-Entscheid 21.12.: umsetzen): sobald gmail fisi 1.3.39 hat (A168), `postfach.sh start` durch `alt_klon_weiche.sh` ersetzen bzw. nur mit matcher `compact` behalten (doppelt zur Zeile `[postfach]`) · Skill `fisi-lernapp` kürzen: Abschnitt „Parallel arbeiten“ steht inhaltlich auch in `regeln/git.md` Abschnitt 6 – Doppeltes messen, Abgleich alt→neu Zeile für Zeile, pruefer, Nutzer-Entscheid · Plan referenz M4: Bericht `_to_delete/helfer/a152/mutation_50872619112_richtig.json` (nur Hauptordner dieses PCs) oder `mutation-json` eines Laufs NACH BUILD_LOG 440 – im Artefakt von 50872619112 sind die Testnummern vertauscht, je Mutant `killedBy` auswerten (Mutanten, die nur ein Gleichheitstest tötet), Ergebnis in `docs/plaene/PLAN_REFERENZ_ABLOESEN.md`; dann Stufe 2 (W/G/B, AskUserQuestion mit gemessener Empfehlung) · G3b (geht mit Paket N, `Desktop/Prüfungen AP1 digital/_uebergabe/G3b_stand.patch`): Nutzer-Entscheide 17.12.: pruefer-Fund 1 „Starten fragt nach“ (noch bauen), F2 „Ablehnen wie bisher“ (kein Code); danach G3 (auf `U1_stand.patch`, nie vorab pushen), N (Entwürfe `Desktop/Prüfungen AP1 digital/_uebergabe/R_rechenweg_<termin>.json`) · erste Sonnet-Etappe mit `/advisor opus` messen

## 27.12.2026 (445) - Leitung (web.de): M03-620 mit dritter Teilantwort, sechs Stufen gesenkt, Live-Belege v2.16.0 · BUILD_LOG rotiert

**Modell:** Opus 5.6 (Leitung). **Zerlegung:** nicht teilbar – sieben kleine Änderungen in `pool/`, gemeinsame Dateien der Leitung. Kein pruefer.
- **Nutzer-Entscheide 27.12.:** M03-620 „Ja, ergänzen“ · Stufen „Ja, alle sechs“ · Punktelisten offener Fragen und M06-119 erst messen, dann Vorschläge, nichts bauen.
- **M03-620:** neuer Kernpunkt für die Erläuterung (Bedarf in Lastspitzen über der Leistung des Netzteils). Der Begriff „weniger Leistung“ ist beim zweiten Punkt entfallen, weil „zu wenig Leistung“ ihn sonst mit auslöste. Probe: Fragetext 0 Punkte, Musterlösung voll. Grenze: Der Satz „Das Netzteil hat genug Leistung“ löst den neuen Punkt trotzdem aus, der Lerner bestätigt neben der Musterlösung.
- **Stufen:** M04-106, M06-543, M06-107 und FALL-03 Teil a von 3 auf 2; M03-843 und M08-613 von 4 auf 3.
- **Live-Belege v2.16.0:** PR 158, main 9c645a59, Tag v2.16.0, CI und Deploy grün, Cache `ap1-app-2.16.0-d3adba3e`; im Browser bei 1024 und 390 px geprüft.
- **CodeQL zu PR 158:** fünf Meldungen eingeordnet – vier in Messskripten unter `docs/befunde/` (nicht in der App), eine in `lernen.ts:175` (`replace("|", ":")` ersetzt mit Absicht nur das erste Zeichen).
- **Update-PRs** 136, 137, 151, 155 mit Nutzer-Ja geschlossen, Inhalt war übernommen.
- **A170:** der Nachtlauf vom 27.12. (Lauf 52087300301) zeigte 90,09 % und lief vor v2.16.0; der nächste auf dem neuen Stand entscheidet.

**Damit offen:** Entscheide nach v2.16.0: Punktelisten offener Fragen und M06-119 – Messung und Vorschlag vom 27.12. liegen dem Nutzer vor, erst nach seinem Entscheid bauen; M03-620 und sechs Stufen (BUILD_LOG 445) mit seinem OK live stellen; danach die Punkte mit Empfehlung in `docs/befunde/folge_2026-12/offen.md` vorlegen · Skill `fisi-lernapp` richtigstellen (Audit P1–P3, `docs/befunde/BEFUNDE_PROMPT_AUDIT_2026-12-21.md`): Werkzeug-Release nicht mehr „nur über die Training Shell“ (dazu `regeln/git.md` Abschnitt Release; vorher messen, ob es im eigenen Bash läuft), Satz zur Skill-Liste, Satz „jeder Nachricht [limits]“ – mit der nächsten Plugin-Version, Bump vorher erfragen · Nachtlauf Mutation nach BUILD_LOG 440 lesen (erster Lauf kalt, Cache stryker-inc3-, je Teil ~119 Min. geplant): Gesamtwert ≥ 91 (rechnerisch 92,47 %), `freitext-synonyme.ts` 602 ignoriert; dann Issue „Mutationstest unter Schwelle“ nur mit Nutzer-OK schließen · SessionStart-Haken (Nutzer-Entscheid 21.12.: umsetzen): sobald gmail fisi 1.3.39 hat (A168), `postfach.sh start` durch `alt_klon_weiche.sh` ersetzen bzw. nur mit matcher `compact` behalten (doppelt zur Zeile `[postfach]`) · Skill `fisi-lernapp` kürzen: Abschnitt „Parallel arbeiten“ steht inhaltlich auch in `regeln/git.md` Abschnitt 6 – Doppeltes messen, Abgleich alt→neu Zeile für Zeile, pruefer, Nutzer-Entscheid · Plan referenz M4: Bericht `_to_delete/helfer/a152/mutation_50872619112_richtig.json` (nur Hauptordner dieses PCs) oder `mutation-json` eines Laufs NACH BUILD_LOG 440 – im Artefakt von 50872619112 sind die Testnummern vertauscht, je Mutant `killedBy` auswerten (Mutanten, die nur ein Gleichheitstest tötet), Ergebnis in `docs/plaene/PLAN_REFERENZ_ABLOESEN.md`; dann Stufe 2 (W/G/B, AskUserQuestion mit gemessener Empfehlung) · G3b (geht mit Paket N, `Desktop/Prüfungen AP1 digital/_uebergabe/G3b_stand.patch`): Nutzer-Entscheide 17.12.: pruefer-Fund 1 „Starten fragt nach“ (noch bauen), F2 „Ablehnen wie bisher“ (kein Code); danach G3 (auf `U1_stand.patch`, nie vorab pushen), N (Entwürfe `Desktop/Prüfungen AP1 digital/_uebergabe/R_rechenweg_<termin>.json`) · erste Sonnet-Etappe mit `/advisor opus` messen
