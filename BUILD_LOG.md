# BUILD_LOG – AP1-Lernprogramm
#
# ROTIERT AM 2026-12-07 (einundzwanzigstes Mal, nach Release v2.14.20): Eintraege 372-377 (bis Release v2.14.20)
# stehen in BUILD_LOG_ARCHIV.md. Hier steht ab Eintrag 378 (Leitung Cloud, Rotation 379).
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



## 06.12.2026 (378) - Leitung Desktop (web.de): A89 Kostenvoranschlag am Gesetz · v2.14.20 live belegt · Übergabe immer per Postfach

**Modell:** Sonnet 5.5 (Leitung, Code-Tab) · 7T vorher 86 %, nachher 86 %.
**Zerlegung:** nicht teilbar – Gesetzestext, Fundstellen, Korrektur und Sicherung bauen aufeinander auf.
**A89 (gemessen, gesetze-im-internet.de):** „Kostenvoranschlag: Angebot … rechtlich bindend“ (Kurs 02, Selbsttest) war falsch: § 649 BGB Kostenanschlag (Regelfall ohne Gewähr; Anzeigepflicht, Kündigung), § 632 Abs. 3 (im Zweifel nicht zu vergüten), § 145 (bindend ist der Antrag). Korrigiert. grep nach Kostenvoranschlag|Kostenanschlag über *.md/*.json: einzige Fundstelle. Wächter: Anker in `begriffe_belegt.json`, Gegenprobe 0 → 1 (Wegwerf-Klon, alter Stand) → 0. Kein Release: Kursdateien liegen nicht im App-Bündel.
**Beleg v2.14.20 (aus 377):** PR #72 = `d67c4c7`; CI, CodeQL, Deploy success; live `ap1-app-2.14.20-67e60385`; eingebauter Browser: erst alter Cache 2.14.19, nach „Neu laden“ M05-101 mit „Qualität“.
**Konten/Sicherung (gemessen):** keine Stashes, ein Zweig, ein Worktree; Remote nur main. `ap1-buch` war 1 Commit zurück, per ff auf `762b216`. `installiert.txt`: web.de 1.3.27, gmail 1.3.25 (A52 offen; im zweiten Plugin-Ordner dieses PCs liegt sogar 1.3.14 – welchem Konto er gehört, ist nicht gemessen).
**Nutzer-Entscheid 06.12.:** „übergabe per postfach immer“ → `CLAUDE.md`, `regeln/git.md`.
**Nutzer-Entscheid 06.12. (Feierabend):** „mache ab jetzt alles in der cloud“ → `CLAUDE.md`, `regeln/git.md`; nächste Leitung als Cloud-Sitzung.
**Kontext-Riegel (Nutzer: „schon wieder 50 Kontext ohne dass neuer chat kam“):** `get_usage` 220155/400000 = 55 %, der Hook rechnete gegen 1000k (~20 %), 30 % wären erst bei 300k gekommen. Plugin fisi 1.3.28: Fenster höchstens 400k; `limits_probe` 46 Fälle ok, am alten Hook rot. Folge: 30 % = 120k, ein Chat startet bei ~85k.
**Nicht getan:** A90 (Rotation) · signiertes Werkzeug-Release 1.3.28 (erst Rückfrage) · Installation 1.3.28 in beiden Konten (Nutzer).

**Damit offen:** Vorgemerkt aus der Sichtprüfung 03.12. (nur auf Nutzer-Zuruf): Kurstext in der App – Verweis „Siehe Modul 0X, Abschnitt X.Y“ anklickbar machen (groß: Opus-Plan + Nutzer-Entscheid); App-Version in den Einstellungen und Umbruch der Gebiets-Reiter an der Teilgrenze A|B erledigt mit BUILD_LOG 366 · Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · Plugin fisi 1.3.28 in gmail UND web.de installieren (.plugin per SendUserFile) – Prüfsummen messen, `tools/plugin/installiert.txt` nachziehen; bis dahin Kontext mit get_usage messen · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer) · Signiertes Werkzeug-Release 1.3.28 (`tools/werkzeug_release.sh`, vorher Nutzer fragen) · BUILD_LOG nach Release v2.14.20 rotieren (tools/rotiere.py)

## 07.12.2026 (379) - Leitung Cloud (web.de): BUILD_LOG rotiert (372–377, nach Release v2.14.20) · Freigaben für Sitzungsstart/-archiv in `.claude/settings.json` · alte Leit-Sitzungen archiviert

- **Rotation:** `tools/rotiere.py` mit `_to_delete/helfer/rot.json` – Einträge 372–377 verbatim nach `BUILD_LOG_ARCHIV.md`, Gegenprobe 0 fehlende Zeilen (94 → 31 Zeilen).
- **`.claude/settings.json`:** Freigaben `mcp__ccd_session__start_session` und `mcp__ccd_session_mgmt__archive_session` ergänzt – dieselbe Änderung, die der Nutzer am 07.12. auf dem PC von Hand gemacht hatte (dort uncommittet; Auto-Modus hatte den Start der Leit-Sitzung blockiert). PC: vor `git pull` die lokale Fassung verwerfen (`git checkout -- .claude/settings.json`), wenn sie gleich ist.
- **Sitzungen (Nutzer-Zuruf 07.12. „checke … ob alles übernommen ist“):** `list_sessions` – offen waren drei. „Plugin-Anfrage“ (vorige Leitung, PR #74 = main 5e11921) und „Leitung FISI-Lern-App nach BUILD_LOG 377“ (PR #73 gemergt) archiviert. „Leitung Cloud: Stand nach BUILD_LOG 378“ (05.12., nur Statusmeldung, nichts geändert) – `archive_session` vom Auto-Modus abgelehnt, archiviert der Nutzer von Hand. Plugin-Prüfsummen Cloud = SOLL (268d708f, b007129e).
- Modell: Opus. 7T 1 % vorher.

**Damit offen:** Sitzung „Leitung Cloud: Stand nach BUILD_LOG 378“ von Hand archivieren (Nutzer; Auto-Modus lehnte archive_session ab) · PC: lokal geänderte `.claude/settings.json` verwerfen (`git checkout -- .claude/settings.json`), dann `git pull` – Inhalt ist seit BUILD_LOG 379 auf main · Vorgemerkt aus der Sichtprüfung 03.12. (nur auf Nutzer-Zuruf): Kurstext in der App – Verweis „Siehe Modul 0X, Abschnitt X.Y“ anklickbar machen (groß: Opus-Plan + Nutzer-Entscheid); App-Version in den Einstellungen und Umbruch der Gebiets-Reiter an der Teilgrenze A|B erledigt mit BUILD_LOG 366 · Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · Plugin fisi 1.3.28 in gmail installieren (gmail 1.3.25; web.de 1.3.28 seit PR #74) – .plugin per SendUserFile, Prüfsummen messen, `tools/plugin/installiert.txt` nachziehen · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer)
