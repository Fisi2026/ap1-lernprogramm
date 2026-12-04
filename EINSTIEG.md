# EINSTIEG - der kurze Weg in einen Chat

⛔ **ERZEUGT VON `tools/einstieg.py` - NICHT VON HAND AENDERN.** Jede Zeile stammt aus
`START_PROMPT.md` oder `BUILD_LOG.md`; `check.sh` 4f-einstieg meldet, sobald sie driften.
⚠️ **Diese Datei reicht fuer WERKZEUG- und NEUBAU-Arbeit.** Wer Pool, Frage, Verweis oder
Lehrtext anfasst, liest `START_PROMPT.md`, `regeln/pool.md` und `regeln/messen.md` GANZ (Tabelle unten).

## 1. Anfangen - EIN Aufruf

```
bash tools/start.sh --neuer-chat <gmail|web.de>
```
Er misst Umgebung, Baum, Push-Stand, CI-URTEIL, den Plugin-Stand je Konto und zeigt den
naechsten Griff. Verbrauch: die `[limits]`-Zeilen des Plugin-Hooks (seit 12.10. massgeblich,
`tools/wache.py` nur noch Notfall, wenn keine Zeile kommt - E077).

## 2. Stand (aus START_PROMPT.md gezogen)

**APP_VERSION 2.14.17 · app-sw ap1-app-2.14.17 · Pool 1451 Fragen + 9 Fälle · 7 von 7 Suiten GRÜN**
**LIVE beim Lerner: v2.14.17 · committet auf main: v2.14.17 · PUSH DURCH**

## 3. Naechster Griff (letzter BUILD_LOG-Eintrag)

**Damit offen:** Vorgemerkt aus der Sichtprüfung 03.12. (nur auf Nutzer-Zuruf): Kurstext in der App – Verweis „Siehe Modul 0X, Abschnitt X.Y“ anklickbar machen (groß: Opus-Plan + Nutzer-Entscheid); App-Version in den Einstellungen und Umbruch der Gebiets-Reiter an der Teilgrenze A|B erledigt mit BUILD_LOG 366 · Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · Plugin fisi 1.3.25 (Nutzer-Regeln 04.12.: cherry-pick + archive im selben Zug, neue Leitung selbst starten; BUILD_LOG 368) in gmail UND web.de installieren (nach Merge `bash tools/werkzeug_release.sh` + `--pruefe`, .plugin per SendUserFile) – Prüfsummen messen, `tools/plugin/installiert.txt` nachziehen · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer) · N44 Rest: 17 Funktionen über 50 Zeilen zerlegen laut docs/befunde/BEFUNDE_N44_ZEILEN50.md (19 bleiben begründet), Ratsche ox_zeilen_ueber_50 36 → 19 · N46 nach dem Merge von BUILD_LOG 368: Ruleset „main“ um Pflicht-Check CodeQL „Analyse (javascript-typescript)“ ergänzen (N46-14, `gh api`) · live messen: charset an `/` und `/app-sw.js` (N46-10, sonst zurücknehmen), `/.well-known/security.txt` 200 text/plain, `http://…/api/meldungen` 403, HSTS an `/api/*` · Kommunikation Leitung ↔ Unter-Sitzungen günstiger (Nutzer 04.12.): gemessen Kommunikation 17 % (Leitung) / 6 % (Unter-Sitzung), Hauptposten Shell-Arbeit der Leitung bei ~200k Kontext (55 %); Kontextanzeige App 400k vs. Hook 1000k klären – Hebel nach Nutzer-Entscheid

## 4. Die harten Grenzen der Bruecke

* Jeder Aufruf **60 s** - alles Laengere per `nohup` im Hintergrund, auf die `.fertig`-Marke warten.
* Jeder Aufruf **~8190 Zeichen** - STILL gekuerzt, Rueckgabewert 0. Ueber 4000 Zeichen
  schliesst der Befehl mit einer eigenen Zeile `#ENDE`; ueber ~6000 in Stuecken schreiben,
  danach `wc -c` lesen.
* Tests, Bau, git und Push laufen ueber die **Training Shell**, nicht ueber `device_bash`.

## 5. Arbeitsregeln (Kurztitel - Volltext in START_PROMPT.md Abschnitt 5)

  1. **RÜCKFRAGE-PFLICHT (AskUserQuestion):** Bei jeder Design-/Umfangs-/Formulierungs-Entscheidung
  2. **PUSH MACHT DER CHAT SELBST** (Nutzer-Entscheid 17.09.2026): erst wenn `check.sh` GRÜN ist,
  3. **Pool NUR in `pool/*.json`; gelesen wird er NUR über `tools/pool_laden.js`** (E40 – `fragen.js`/
  4. **Verifikation ist NIE Agentensache** – Suiten selbst fahren, jeden Diff lesen, Zahlen selbst
  6. **PRÜFLAUF: DER WEG WIRD JE SITZUNG GEMESSEN, NICHT GEGLAUBT** (Nutzer-Entscheid 07.09.).
  7. **`bash ci2.sh` läuft über die Training Shell** (`gh` gibt es nur auf Windows). Rückgabewert

## 6. WANN DIE VOLLFASSUNG PFLICHT IST

  PFLICHT: Pool-Datei, Frage, Verweis, Lehrtext oder Spickzettel anfassen → `regeln/pool.md` + `regeln/messen.md`
  PFLICHT: einen Wächter, eine Prüfung, eine Gegenprobe oder ein Messwerkzeug bauen/ändern → `regeln/messen.md`
  PFLICHT: eine Kennzahl, Quote oder Mengenaussage melden → `regeln/messen.md`
  PFLICHT: ein Python-Skript, das Projektdateien schreibt → `regeln/bruecke.md`
  PFLICHT: mehr als einen Einzeiler über die Brücke schicken, Rechner- oder Kontowechsel → `regeln/bruecke.md`
  PFLICHT: committen, pushen, Release, Aussage über den Stand beim Lerner → `regeln/git.md`
  PFLICHT: eine Steuer- oder Protokolldatei suchen → `regeln/dateien.md`
  PFLICHT: einen Nutzer-Entscheid festhalten (ab E072 je eine Datei) → `entscheide/README.md`
  PFLICHT: ein Mess- oder Hilfsskript schreiben wollen → `WERKZEUGE.md` (es gibt es meist schon)
  PFLICHT: am Neubau `neu/` arbeiten → `SCHIENE_NEU.md` und `docs/plaene/PLAN_NEUBAU.md`
  PFLICHT: Agenten einsetzen → Skill `fisi:agenten-orchestrierung`; Ausgaben kürzen, Tooling-Fallstricke → `TASKLIST.md`
  PFLICHT: eine Inhaltsrunde (Katalog-Luecken) planen oder fahren → `docs/plaene/PLAN_INHALT.md`
