# BUILD_LOG – AP1-Lernprogramm
#
# ROTIERT AM 2026-12-02 (siebzehntes Mal, A63, nach Release v2.14.13): Eintraege bis 352 (Release v2.14.12)
# stehen in BUILD_LOG_ARCHIV.md. Hier steht ab Eintrag 353 (A61, Release v2.14.13).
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



## 02.12.2026 (353) - A61: Pool-Punkte aus Paket 2 (Nutzer-Entscheide) · Release v2.14.13

**Zerlegung (vor dem 1. Schritt):** nicht teilbar – alles in `pool/*.json` (sechs Pool-Dateien, eine Leitung). Orchestrator session_01FADFq8NFmo17WLKHce5Xu7; Sonnet-Unterchat Bearbeiter und Leitung.
**Nutzer-Entscheide (02.12., AskUserQuestion im Orchestrator):** alle 6 Fehler korrigieren · alle 4 angleichen · M03-964, M03-772, M05-306, M06-960 unverändert · Patch v2.14.13. Der Release wurde vom Nutzer direkt in dieser Sitzung freigegeben („Freigabe“); davor lehnte der Auto-Modus `release.sh` ab (nicht umgangen, Orchestrator gemeldet).
**Was (alt → neu, Rohtext-Ersatz über `tools/opt_ersatz.py`):**
- M01-010: Distraktor 4/erklaerungLang/erklaerungKurz „im üblichen Fenster 15–30 min“ → Spezialwissen SSO ist der Grund, 15–30 min nur Richtwert.
- M01-735: Option 3 → „externe KI-Dienste nur nach Datenminimierung und mit Auftragsverarbeitungsvertrag“.
- M01-207: IEC-61508-Aussage im Distraktor gestrichen.
- M03-109: WLAN „50−200 Meter“ → „im Gebäude wenige Meter bis einige zehn Meter“.
- M03-310: „bessere Schirmung (S/FTP)“ → „höhere Frequenz (250 MHz), weniger Übersprechen“ (erklaerungLang + Paar Cat 6); „Cat 7: noch besser geschirmt“ → „durchgehend geschirmt“ (pruefer).
- M06-403: DSFA aus den organisatorischen TOM genommen, eigene Pflicht nach Art. 35 DSGVO; keine Option wertet sie als TOM.
- M07-302: erklaerungLang + letzter Satz Musterlösung: Servicevertrag mit SLA / Mietvertrag mit Servicevereinbarung, „Mischform … Dienstvertrag“ gestrichen; verwaiste Abkürzungsklammer entfernt (pruefer).
- FALL-01 Teilaufgabe e: verweis → „Modul 01, Abschnitt 1.1 – Projektphasen: Wasserfallmodell vs. Scrum“ (Hinweis pruefer: der Abschnitt behandelt nur Wasserfall/Scrum; ein besserer Abschnitt existiert im Kurs nicht).
- M07-106: „vereinbarte Kennzahlen (und ggf. Pönalen)“.
- M07-604: Gruppe 1 (Updates/Patches) in die Kür. **Abweichung:** die wörtliche Fassung (neue Pflichtgruppe SLA/Monitoring/Support/Notfall) war rot (test_freitext: Pflicht 1 und 2 teilen die Synonymgruppe „support“); stattdessen SLA und Notfall in die bestehende Gruppe 2. Grün.
- Nicht geändert: M03-964, M03-772, M05-306, M06-960.
**Gemessen:** `pool_laden.js --pruefe` POOL 1451 9 45 · `suite.sh didaktik freitext wirtschaft` 54/0 · 38/0 · 32/0 · `pool_query.js begriffe` SUMME 0 · `e3_gegenprobe.py --streng` vorher = nachher · `release.sh 2.14.13`: Bündel index-p8xPvxEj.js trägt 2.14.13 (3×), alt 0×. Gegenprüfung `pruefer`: 10 Punkte geprüft, 3 Mängel behoben; offen gelassen: „250 MHz“ (M03-310) und Art. 35 (M06-403) stehen nicht im Kurs 03/06 – so beauftragt, fachlich richtig.
**Lehre:** `regeln/git.md` 02.12. „Release-Freigabe aus zweiter Hand reicht dem Auto-Modus einer Unter-Sitzung nicht“ (Beleg: P2-Leitung v2.14.12, A61 v2.14.13); Skill-Nachtrag als A62 (Plugin 1.3.23).
**Live-Beleg v2.14.12 (vom Orchestrator gemessen 02.12., BUILD_LOG 352):** `app-sw.js?v=9796000` → `ap1-app-2.14.12-6c71121a`.
**Modell:** Sonnet 5.5 (Cloud, Unterchat A61) + `pruefer` (Opus).

**Damit offen:** PC: Zweige claude/eager-fermi-g4yas5, claude/optimistic-feynman-b8gtxx, pr/2026-11-30-6c8e006 löschen (stecken ganz in main; Cloud 403) – git push origin --delete … · Paket 3 (E092 F4): Kurs 08 (WiSo) anlegen – Opus-Plan zuerst (Gliederung aus WISO_SPICK_M08.md + 29 M08-Fragen ohne Lehrtext, Verweis-Wächter erweitern), hebt Entscheid 24.08. auf · Plugin fisi 1.3.22 ([regeln]-Zeile im Hook) ausrollen: nach dem Merge `bash tools/werkzeug_release.sh` (+ `--pruefe` signiert), `.plugin` an den Nutzer, in BEIDEN Konten installieren, Prüfsummen gegen die Startausgabe, `tools/plugin/installiert.txt` im nächsten echten Commit; prüfen, dass jeder Nutzer-Prompt die Zeile `[regeln]` trägt · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer) · Skill fisi-lernapp: Release-Regel aus regeln/git.md 02.12. nachtragen (Plugin 1.3.23)

## 02.12.2026 (354) - A63: BUILD_LOG rotiert (921 → 39 Zeilen) · Kurs 03 Cat-Frequenzen · Kurs 06 DSFA (Art. 35 DSGVO)

**Zerlegung (vor dem 1. Schritt):** Orchestrator startete parallel A63 (Sonnet) und A59-Plan (Opus, nur docs/plaene/PLAN_KURS08.md auf eigenem Zweig) – getrennte Dateien. Orchestrator session_01FADFq8NFmo17WLKHce5Xu7; Sonnet-Unterchat Bearbeiter und Leitung. Kein Release, kein Version-Bump, `99_Spickzettel.md` nicht angefasst.
**Rotation:** `tools/rotiere.py` (Spezifikation: Kopfzeilen 3–4 ersetzt, Einträge 265–352 = Zeilen 18–899 verbatim ins Archiv). `wc -l BUILD_LOG.md` 921 → 39 (Grenze 900, check.sh „BUILD_LOG-Laenge“); Gegenprobe 0; `BUILD_LOG_ARCHIV.md` 18532 → 19423 Zeilen, Abschnitt „ROTATION 2026-12-02 (siebzehntes Mal, A63, nach Release v2.14.13) - Eintraege 265-352“. Eintrag 353 bleibt im Log.
**Kurs 03 („Länge und Kategorie“):** Satz zu Cat 6 um die Frequenzen ergänzt: Cat 5e bis 100 MHz, Cat 6 bis 250 MHz, Cat 6a bis 500 MHz (passt zu Pool M03-310 „höhere Frequenz (250 MHz)“). Überschrift unverändert.
**Kurs 06 (Abschnitt TOM):** neuer Absatz „Datenschutz-Folgenabschätzung (DSFA)“ nach „Wirkungszeitpunkt“: eigene Pflicht nach Art. 35 DSGVO bei voraussichtlich hohem Risiko, vor der Verarbeitung, nicht Teil der TOM nach Art. 32 (passt zu Pool M06-403, v2.14.13). Keine Überschrift umbenannt.
**Gemessen:** `e3_gegenprobe.py --streng` vorher = nachher (diff identisch; „ohne jeden Stichwort-Treffer“ 5 → 5) · Gegenprüfung des Kurs-Diffs durch `pruefer` (Opus): Cat-Werte 100/250/500 MHz richtig (TIA-568, ISO/IEC 11801), kein Widerspruch zu M03-310 und M06-403; **1 Unschärfe behoben** – Beispiel „besondere Kategorien“ ohne „umfangreiche“ (Art. 35 Abs. 3 lit. b) → ergänzt · `check.sh` voll: CHECK_ERGEBNIS.
**Live-Beleg v2.14.13 (vom Orchestrator gemessen 02.12.):** `app-sw.js?v=8c381d4` → `ap1-app-2.14.13-91340dcd`.
**Wirkung beim Lerner:** Die Kursdateien 03/06 sind Lehrtext im Bündel; sie kommen mit dem nächsten Release zum Lerner (kein Bump hier, so beauftragt).
**Modell:** Sonnet 5.5 (Cloud, Unterchat A63) + `pruefer` (Opus).

**Damit offen:** PC: Zweige claude/eager-fermi-g4yas5, claude/optimistic-feynman-b8gtxx, pr/2026-11-30-6c8e006 löschen (stecken ganz in main; Cloud 403) – git push origin --delete … · Paket 3 (E092 F4): Kurs 08 (WiSo) anlegen – Opus-Plan zuerst (Gliederung aus WISO_SPICK_M08.md + 29 M08-Fragen ohne Lehrtext, Verweis-Wächter erweitern), hebt Entscheid 24.08. auf · Plugin fisi 1.3.22 ([regeln]-Zeile im Hook) ausrollen: nach dem Merge `bash tools/werkzeug_release.sh` (+ `--pruefe` signiert), `.plugin` an den Nutzer, in BEIDEN Konten installieren, Prüfsummen gegen die Startausgabe, `tools/plugin/installiert.txt` im nächsten echten Commit; prüfen, dass jeder Nutzer-Prompt die Zeile `[regeln]` trägt · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer) · Skill fisi-lernapp: Release-Regel aus regeln/git.md 02.12. nachtragen (Plugin 1.3.23)


## 02.12.2026 (355) - A59: Plan Kurs 08 + E093 gesichert (nur Doku)

**Zerlegung (vor dem 1. Schritt):** nicht teilbar: nur Doku-Sicherung (Plan übernehmen, E093, aufgaben.json, BUILD_LOG). Orchestrator session_01FADFq8NFmo17WLKHce5Xu7; Sonnet-Unterchat Leitung. Kein Release, kein Bau.
**Was:** `docs/plaene/PLAN_KURS08.md` per `git cherry-pick -n origin/claude/a59-plan-kurs08` (Commit dc4558d) übernommen; Abschnitt 10: E1–E4 als getroffen markiert (Verweis E093). Neu `entscheide/E093-kurs08-plan.md` + Zeile in `entscheide/README.md`. `aufgaben.json` A59: Titel/Beleg auf „Plan + E093 fertig; Bau nach Plan“, Status offen.
**Nutzer-Entscheide (02.12., AskUserQuestion im Orchestrator; in dessen Sitzungsprotokoll nachgelesen, `list_events`):** E1 „In Kurs 08 aufgehen, löschen (Empfohlen)“ · E2 „Nur Vertiefung + Querverweis (Empfohlen)“ · E3 „Volles Schema wie Kurs 07 (Empfohlen)“ · E4 „Zwei Commits, Patch beim 2. (Empfohlen)“.
**Belege:** Plan gegen den Baum gemessen (siehe Plan, Stand dc4558d); Prüfung: `check.sh doku` (Ergebnis siehe Commit/PR).
**Modell:** Sonnet 5.5 (Cloud, Unterchat).

**Damit offen:** PC: Zweige claude/eager-fermi-g4yas5, claude/optimistic-feynman-b8gtxx, pr/2026-11-30-6c8e006 löschen (stecken ganz in main; Cloud 403) – git push origin --delete … · Plan + E093 fertig; Bau nach docs/plaene/PLAN_KURS08.md (S1 Werkzeuge ‖ S2a/S2b/S2c Teile ‖ S3 Leitung, 2 Commits) · Plugin fisi 1.3.22 ([regeln]-Zeile im Hook) ausrollen: nach dem Merge `bash tools/werkzeug_release.sh` (+ `--pruefe` signiert), `.plugin` an den Nutzer, in BEIDEN Konten installieren, Prüfsummen gegen die Startausgabe, `tools/plugin/installiert.txt` im nächsten echten Commit; prüfen, dass jeder Nutzer-Prompt die Zeile `[regeln]` trägt · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer) · Skill fisi-lernapp: Release-Regel aus regeln/git.md 02.12. nachtragen (Plugin 1.3.23)
