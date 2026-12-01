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

**APP_VERSION 2.14.3 · app-sw ap1-app-2.14.3 · Pool 1451 Fragen + 9 Fälle · 7 von 7 Suiten GRÜN**
**LIVE beim Lerner: v2.14.3 · committet auf main: v2.14.3 · PUSH DURCH**

## 3. Naechster Griff (letzter BUILD_LOG-Eintrag)

**Damit offen:** Q5 Qualitaetsrunde M07 (179 Fragen) nach E083/E084/E087 wie M01/M02/M05/M08 – Teil 1, 2a, 2b1 (001–304, 102 Fragen: 75 B, 27 Ä) stehen in `docs/befunde/QUALITAET_M07.md`; Teil 2b2 (Index 102–178 = M07-305 … M07-960, 77 Fragen, in 2 Sitzungen à ~40; Ausgabe `node _to_delete/helfer/m07dump.js 102 122 > datei`, dann Read; Bildfragen ueber Browser rendern, cairosvg fehlt – Weg in „Stand Teil 2b1“) lesen und in dieselbe Tabelle, Fehlerklassen 1–10 aus „Stand Teil 1/2a/2b1“ poolweit nachscannen (beide Schreibweisen), Loeschliste/Aenderungen per AskUserQuestion vorlegen (inkl. Lesart „> 100 % = Verlust“ fuer Kurs 7.7 Z. 1044/1052 und M07-010), dann umsetzen (danach M06, M04, M03 – dort auch M03-743 „FK03“ und M03-314 „kontrollrechnung“); Nebenbefund aus Q4: FALL-04-t3/t4/t5 verweisen auf falsche Abschnitte (1.3 „Risikomanagement“, 1.2 „Vorgehensmodelle“, 1.2 „SMART-Ziele“) – richtigstellen · Dependabot-PR #11 (jscpd 4.3.0 -> 5.4.3, Major) ist rot in `check.sh teil pruefung` – Ursache messen (Ratschen-Selbsttest jscpd), beheben oder schliessen; PR #10 (wrangler 4.168.0) ist gruen – uebernehmen · anderer PC (frueestens in einer Woche): lokalen A20-Commit verwerfen, nicht pushen (A20 ist per PR #9 auf main) · nächstes Klausur-Set = nächste Schulklausur: Datum + Themen vom Nutzer abwarten (Fotos/Abschrift nach `../Buch/klausur_k4/`), dann wie K3 (kandidaten.py, set_bauen.py) · erste Sonnet-Etappe mit `/advisor opus` messen · Schritt 14 auf den anderen zwei PCs (27.11. kein PC verbunden – nicht pruefbar) · PC: 3 Westermann-PDFs nach `../Buch` kopieren (Nutzer)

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
