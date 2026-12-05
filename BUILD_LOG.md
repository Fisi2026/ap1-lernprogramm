# BUILD_LOG – AP1-Lernprogramm
#
# ROTIERT AM 2026-12-05 (zwanzigstes Mal, A83, nach Release v2.14.19): Eintraege 362-371 (bis Release v2.14.19)
# stehen in BUILD_LOG_ARCHIV.md. Hier steht ab Eintrag 372 (Leitung Desktop, Rotation A83).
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



## 05.12.2026 (372) - Leitung Desktop (web.de): A83 BUILD_LOG rotiert (362–371, nach Release v2.14.19) · Live-Beleg v2.14.19

**Modell:** Opus 5.5 (Leitung, Code-Tab; Übergabe nach Kontext-Schwelle der Vorgängerin) · 7T vorher 79 %, nachher 80 %.
**Zerlegung:** nicht teilbar – nur `BUILD_LOG.md`, `BUILD_LOG_ARCHIV.md`, `aufgaben.json` (gemeinsame Dateien, schreibt nur die Leitung).
**Start:** `start.sh --neuer-chat web.de`: main = origin/main `6f953af` (PR #65), Baum sauber, CI main SUCCESS, PLUGIN web.de 1.3.26 = SOLL, Release `werkzeuge-fisi1.3.26-shell1.2.1` signiert.
**Live-Beleg v2.14.19 (gemessen von der Vorgänger-Leitung, 05.12.):** app-sw.js `ap1-app-2.14.19`, Bündel `index-e5xIkWaj.js`, Bereiche Üben/Statistik/Tagesserie/Netzplan/Einstellungen ok, 0 Konsolenfehler.
**A83:** `tools/rotiere.py _to_delete/helfer/rot372.json --setze` – Einträge 362–371 verbatim ins Archiv (125 Zeilen), Kopfzeilen 3–4 ersetzt, GEGENPROBE 0. BUILD_LOG 141 → 18 Zeilen vor diesem Eintrag.
**Nicht getan:** Sitzung A76 P1 (`local_b026b5bc…`) archivieren – `archive_session` lehnte der Auto-Modus erneut ab („Destructive or Unwanted Actions“) → A84, Nutzer archiviert in der Seitenleiste.

**Damit offen:** Vorgemerkt aus der Sichtprüfung 03.12. (nur auf Nutzer-Zuruf): Kurstext in der App – Verweis „Siehe Modul 0X, Abschnitt X.Y“ anklickbar machen (groß: Opus-Plan + Nutzer-Entscheid); App-Version in den Einstellungen und Umbruch der Gebiets-Reiter an der Teilgrenze A|B erledigt mit BUILD_LOG 366 · Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · Plugin fisi 1.3.26 in gmail installieren (Release werkzeuge-fisi1.3.26-shell1.2.1 liegt vor, .plugin per SendUserFile) – Prüfsummen messen, `tools/plugin/installiert.txt` nachziehen · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer) · V4: Sentinel auf der Brücke messen – Nutzer öffnet einen Chat/Cowork mit Training Shell, Befehl > 8186 Zeichen wie `docs/befunde/BEFUNDE_TRAINING_SHELL.md` Abschnitt 7 (aus dem Code-Tab nicht messbar) · Sitzung A76 P1 (`local_b026b5bc…`, Worktree n44-zeilen50-sichten) archivieren – Nutzer selbst in der Seitenleiste (Auto-Modus lehnt `archive_session` dreimal ab)

## 05.12.2026 (373) - Leitung Desktop (web.de): A84 alte Sitzungen archiviert, Worktrees geräumt · A82 V4 gemessen und entschieden (#ENDE bleibt Pflicht)

**Modell:** Opus 5.5 (Leitung, Code-Tab) · 7T vorher 80 %, nachher 81 %.
**Zerlegung:** nicht teilbar – nur `docs/befunde/BEFUNDE_TRAINING_SHELL.md`, `aufgaben.json`, `BUILD_LOG.md` (Doku, gemeinsame Dateien der Leitung).
**Start:** `start.sh --neuer-chat web.de`: main = origin/main `f24a012`, Baum sauber, CI main SUCCESS, PLUGIN web.de 1.3.26 = SOLL (sha1 268d708f/b9e02c35 im installierten Plugin gemessen).
**A84:** Uncommittetes in den Worktrees `a75-a11y-2155c9` (7 Dateien) und `n44-zeilen50-sichten-54bdb5` (3) per `git hash-object` gegen `main:<datei>` verglichen – alle blob-gleich; lose Commits e92cf38 (A76 P2) und 2af2470 (A76 P4) ohne Diff gegen main, hängen an `claude/a76-p2-meldungen-08d72b` bzw. `claude/a76-p4-bauteile-3660f1`. Archiviert: A76 P1, Orchestrator A80, Leitung Übergabe 05.12., „Moin“ (`archive_session` lief im zweiten Anlauf mit dem vom Hook ergänzten Eingang). Vier verwaiste Worktrees: `git worktree remove --force` lehnte der Auto-Modus ab → Nutzer im Terminal (dauerte Minuten, ~33 000 Dateien je Worktree); danach `git worktree list` = nur Hauptbaum. Zweige `claude/*` (13) stehen noch.
**A82 (V4):** Aus dem Code-Tab nicht messbar (kein Werkzeug startet eine Chat-/Cowork-Sitzung). Probe `_to_delete/helfer/v4_bruecke_auftrag.txt` (9382 Byte) an den Nutzer; er maß in Chat/Cowork: `BEFEHL=9381 Zeichen`, rc 0, letzte Zeile `LAENGE_ENDE`, alle Marken. **Nutzer-Entscheid 05.12.:** V4 gestrichen, `#ENDE` ab 4000 Zeichen bleibt dauerhaft Pflicht. Skill-Satz → A85 (nächster Plugin-Release).

**Damit offen:** Vorgemerkt aus der Sichtprüfung 03.12. (nur auf Nutzer-Zuruf): Kurstext in der App – Verweis „Siehe Modul 0X, Abschnitt X.Y“ anklickbar machen (groß: Opus-Plan + Nutzer-Entscheid); App-Version in den Einstellungen und Umbruch der Gebiets-Reiter an der Teilgrenze A|B erledigt mit BUILD_LOG 366 · Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · Plugin fisi 1.3.26 in gmail installieren (Release werkzeuge-fisi1.3.26-shell1.2.1 liegt vor, .plugin per SendUserFile) – Prüfsummen messen, `tools/plugin/installiert.txt` nachziehen · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer) · Skill fisi-lernapp „Grenzen der Training Shell“ → „Länge“ angleichen: „Brücke Chat/Cowork: Grenze ungemessen (V4)“ → „Brücke: 9381 Zeichen kamen ganz an (gemessen 05.12.2026)“; „Pflicht, bis der Nutzer nach der V4-Messung entscheidet“ → „dauerhaft Pflicht (Nutzer-Entscheid 05.12.2026)“ – beim nächsten Plugin-Release mitnehmen, kein eigener Release · 13 lokale Zweige `claude/*` sichten (Inhalt auf main?) und löschen – nur mit Nutzer-Ja
