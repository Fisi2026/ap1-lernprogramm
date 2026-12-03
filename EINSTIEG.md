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

**APP_VERSION 2.14.15 · app-sw ap1-app-2.14.15 · Pool 1451 Fragen + 9 Fälle · 7 von 7 Suiten GRÜN**
**LIVE beim Lerner: v2.14.15 · committet auf main: v2.14.15 · PUSH DURCH**

## 3. Naechster Griff (letzter BUILD_LOG-Eintrag)

**Damit offen:** Vorgemerkt aus der Sichtprüfung 03.12. (nur auf Nutzer-Zuruf): App-Version in den Einstellungen anzeigen (klein, Patch) · Desktop: „B3 WiSo“ bricht allein in die 2. Filterzeile um (kosmetisch) · Kurstext in der App – Verweis „Siehe Modul 0X, Abschnitt X.Y“ anklickbar machen (groß: Opus-Plan + Nutzer-Entscheid) · Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · N43 M1 Messlücke schließen: `tools/qualitaet_ratsche.py` misst lizard mit `-l typescript` – 0 von 77 .tsx erfasst, `bearbeite` (server/api.ts) fehlt; Ratsche auf oxlint `complexity` 15 + `max-lines-per-function` 80 umstellen, Ist-Wert einfrieren, Probe (~1–2 h, angenommen) · N44 App-Code auf 10: 8 Funktionen über CCN 15 (u. a. `bearbeite` 49, `Karteikarte` 28, Hotspot 22) zerlegen, 18 über 80 Zeilen zerlegen oder begründen, Mutation `gekonnt.ts` 77,6 % / `glossartip.ts` 78,6 % heben; danach Release (vorher fragen) (~1–2 Tage, angenommen) · N50 Fragenqualität: Q1 Entscheid je Regel (R1 längste=richtig nur mc/szenario2 bewacht – dropdown/mehrfach/bild nicht; R2 absolute Begriffe 176, R3 „keine/alle der genannten“ 1 = M02-018, R4 Wortwiederholung 232; `tools/item_flaws.js`, Vorschlag `tools/item_flaws_befund.md` §5) · Q2 Problemfragen aus dem Lernstand (Fehlversuche je Frage, Leech-Muster) nicht gebaut · N46 Abschluss: Neuprüfung OWASP Top 10:2025 + ASVS 5.0 + WCAG 2.2 (axe zuletzt 09.10., nicht in CI), Scorecard-Punkte (Code-Review 0, Maintained 0, CII 0), Ziel-Kennzahlen N43, Opus-Gegenprüfung, dann Release · Plugin fisi 1.3.23 in web.de installieren (gmail/Desktop installiert 03.12., sha1 268d708f/6a73024f = SOLL, BUILD_LOG 363; installiert.txt: web.de 1.3.19) – Prüfsummen messen, `tools/plugin/installiert.txt` nachziehen · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer)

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
