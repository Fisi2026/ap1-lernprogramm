# Zugprobe 2026-12 – Code-Rest (S3, 11.12.2026)

Unter-Sitzung S3 (Worktree `fervent-mclean-1e6f90`). Geändert nur `neu/src/kern/bewertung.ts` und
`neu/src/kern/bewertung.zugprobe.test.ts`. Kein voller check.sh, kein Push (Leitung).

## 1. pruefer über Code B (Commit 331f057)

Agent `pruefer` (Opus) über den Diff der Code-B-Dateien (fragetypen Matrix/Einfach/Tests, eingabe.treiber.ts,
kern/simulation.ts, schirme/Simulation.tsx, Einstellungen.tsx, Karteikarte.tsx, index.css, stil.dunkel.test.ts).
Urteil: **kein Muss, kein Sollte.**
- (1) matrix, (2) mtf: Ursprungs-Index (Wert, Rand, Urteil) und Anzeige-Index (aria-label „Element/Aussage k“) sauber getrennt;
  Reihenfolge stabil je Einhängen bzw. Simulations-Provider; gespeicherte Antworten bleiben richtig zugeordnet.
  Angenommen (nicht gemessen): keine matrix-Frage mit zwei gleichen Elementtexten – sonst bricht `zeileMitText` im Treiber laut ab.
- (3) `vorschlagMinuten`: n = 0 → 1, 12 → 27, ein Aufrufer (`simablauf.ts:118`, nur bei `simDauerMin == 0`); Texte passen.
- (4) **Kann, nicht behoben:** `Simulation.tsx:421` Kennzahl „Ergebnis“ (Prozent) trägt bei offenen Aufgaben kein „(vorläufig)“,
  Punkte/Note/Bestanden schon (Zeilen 420, 424, 427). Werte stimmen, nur der Hinweis ist uneinheitlich; Tests legen 3 Vorkommen fest.
  Anzeige-Entscheid → Leitung/Nutzer.
- (5) `.dark { color-scheme: dark }` und Karteikarte-Klasse: kein Befund (Kontrastwerte 7,35/8,71 vom pruefer nicht nachgerechnet).

## 2. Code A „Sollte“: Zahl mit falscher Einheit

Ursache (gemessen): `zahlMitEinheit` kennt nur `EINHEITEN`; Lösungen wie „7,45 gib“, „4096 kib“, „800 mbit“, „12 sekunden“
ergaben `null`, also blieb nur die reine Zahl als Lösung, und `zahlTrifft` nahm dann jede bekannte Einheit („7,45 GB“).

Fix (`bewertung.ts`, `fremdeEinheiten` + `zahlTrifft`): Einheiten der Lösungen, die nicht in `EINHEITEN` stehen, zählen als
gefragte Einheit (sie geben keinen eigenen Weg zu „richtig“, sonst träfe „100“ die Lösung „100BaseT“).
- „7,45 GB“ für GiB, „4096 KB“ für KiB, „800 MB“ für Mbit, „64 GB“/„64 %“ für Sekunden → **falsch**.
- „7,45“ und „7,45 GiB“ → bleiben **richtig**.
- Lösung ganz ohne Einheit (Pool-Lücke „4“): weiter jede bekannte Einheit („4 Bits“, M04-058) – die gefragte Einheit ist dort
  nicht bekannt (`gradeLuecke` bekommt den Fragetext nicht). Offen, falls gewünscht: Einheit aus dem Lückentext ableiten.

Kann-Punkte aus Code A:
- (4) **behoben:** `istIp` – vier Gruppen, Gruppen 2–4 dreistellig 100–255, erste ≤ 255 → keine Zahl („192.168.100.128“ ≠
  „192168100128“, „255.255.255.255“). „1.000.000.000“ bleibt Zahl (Test).
- (5) **nicht behoben:** Ausnahmefilter in `bewertung.gleichheit.test.ts` (jede „L falsch → neu richtig“ mit Zahl) – kein Fehlverhalten,
  nur breiter Filter; Verengung braucht eine Liste erlaubter Fälle (nicht klein).

Tests (`bewertung.zugprobe.test.ts`, describe „Zugprobe-Rest: Zahl mit falscher Einheit“, 4 it; 500 bzw. 200 Ziehungen,
alle 5 datenmengen-Varianten belegt). Gegenprobe: gegen HEAD-`bewertung.ts` sind alle 4 rot, mit Fix 30/30 grün.
Gemessen: `npx tsc --noEmit -p tsconfig.test.json` ohne Fehler; vitest `src/kern/bewertung|a130|generator|freitext|kalkulation|eigenschaften`
13 Dateien 170/170; alle Tests mit `richtigeAntwort|gradeLuecke|bewerteZufall` 9 Dateien 160 bestanden, 2 übersprungen.
Gleichheit zu `referenz/logik.js`: die Änderung macht nur Code-A-Erweiterungen wieder enger (L war dort falsch) – Gleichheitstest grün.

## 3. Komma und Tausenderpunkt – Nutzer-Entscheid 11.12.2026 (umgesetzt)

Zuerst nur gemessen (Brief Punkt 3), dann laut Zusatzauftrag der Leitung umgesetzt (Nutzerwahl, beide „Empfohlen“; Beleg
Fund S2/S3 in `befund_rechnen_alle.md` aus `zp_rechnen.patch`).

**Messung vor der Änderung** (temporärer vitest an `gradeLuecke`, HEAD-Stand):

| Lösung | Eingabe | normAntwort | Urteil vorher | nachher |
|---|---|---|---|---|
| 1.024 | 1,024 | 1.024 / 1.024 | richtig | **falsch** (S2) |
| 1024 | 1,024 | 1024 / 1.024 | falsch | falsch |
| 1024 | 1.024 | 1024 / 1.024 | richtig | richtig |
| 1,024 | 1.024 | 1.024 / 1.024 | richtig | **falsch** (dieselbe Regel andersherum) |
| 577,5 | 577.5 | 577.5 / 577.5 | richtig | richtig |
| 577,50 | 577.5 | 577.50 / 577.5 | falsch | **richtig** (S3) |
| 1.500 | 1,500 | 1.500 / 1.500 | richtig | **falsch** (S2) |
| 1,5 | 1.500 | 1.5 / 1.500 | falsch | falsch |

**Umsetzung** (`neu/src/kern/bewertung.ts`):
1. „Komma ≠ Tausender“: `trennerKonflikt` im Textweg von `gradeLuecke` – Zahlen im Text werden nach deutscher Regel gelesen
   (Punkt mit Dreiergruppen und erster Gruppe 1–3 Ziffern ohne führende 0 = Tausender; sonst ein Trenner, Komma ODER Punkt,
   = dezimal). Ergibt das für Lösung und Eingabe verschiedene Zahlen, ist der Textvergleich kein Treffer. Mehrere Trenner ohne
   Tausenderform (IP, Version) und IP-artige Gruppen bleiben wie bisher. `normAntwort` (Zeile mit `.replace(/,/g, ".")`) bleibt
   unverändert, der Kommentar zum Entscheid 04.08. ist um den Entscheid 11.12. ergänzt.
2. „Zahlengleich zählt“: `zahlMitEinheit(s, punktDezimal)` – nur für die Eingabe in `zahlTrifft` gilt „577.5“ als 577,5, wenn es
   keine Tausendergruppe ist. Lösungen lesen weiter streng („1.10“ als Version ≠ „1.1“; Test).
   Nebenbei gefunden von tsc: `akzeptiert.map(zahlMitEinheit)` hätte den Index als zweiten Parameter gereicht – auf `(a) => zahlMitEinheit(a)` geändert.

**Betroffene Felder vorher/nachher** (`docs/befunde/zugprobe_2026-12/rechnen_alle_skripte/komma_mess.js`, Muster `bewertung_alle.js`;
braucht `auswahl.js` aus `zp_rechnen.patch`; getippte Felder lueckentext/dropdown-Freitextmodus/trace/kalkulation, Musterlösung):

| Klasse | Felder (Fragen) | Eingabe | vorher angenommen | nachher angenommen |
|---|---|---|---|---|
| S2 Lösung mit Tausenderpunkt, Rechenfragen | 52 (17) | Komma statt Punkt („480,000“ für 480.000) | 52 | **0** |
| | | ohne Punkt („480000“) | 52 | 52 |
| | | Musterlösung selbst | 52 | 52 |
| S2, ganzer Pool | 53 (18) | Komma statt Punkt | 53 | **0** |
| S3 Lösung mit Dezimalkomma, Rechenfragen | 40 (21) | Dezimalpunkt ohne Schlussnull („577.5“) | 38 | **40** |
| | | Komma mit Schlussnull („577,500“) | 40 | 40 |
| S3, ganzer Pool | 41 (22) | Dezimalpunkt | 39 | **41** |

Abweichung zur Zahl „83 Felder in 22 Fragen“ des Befunds: dort zählte jede Lösungszahl im Feld, hier nur Felder, deren
Musterlösung ganz eine Tausenderzahl ist (angenommen, nicht nachgezählt). Die 2 Felder S3 vorher = M03-119, M03-303 (Befund).

Tests: `bewertung.zugprobe.test.ts`, describe „Nutzer-Entscheid 11.12.2026: Komma und Tausenderpunkt“ (2 it, M03-722 an der
echten Frage). Gleichheitstest gegen `referenz/logik.js` (`bewertung.gleichheit.test.ts`) bleibt grün – seine Varianten enthalten
keinen Fall „Komma für Tausendergruppe“ (gemessen: grün ohne Änderung des Filters).
Gemessen nach allem: `npx tsc --noEmit -p tsconfig.test.json` ohne Fehler; vitest kern/bewertung|a130|generator|freitext|kalkulation|eigenschaften
plus alle Tests mit richtigeAntwort/gradeLuecke/bewerteZufall/gradeKalkulation: 15 Dateien, 244 bestanden, 2 übersprungen.

**pruefer über Teil 2 + 3** (Opus, Diff `bewertung.ts`): **kein Muss, kein Sollte.** Kann-Punkte, nicht behoben:
1. Gegenrichtung von C: Lösung „1,024“ / Eingabe „1.024“ jetzt falsch (vorher richtig) – folgerichtig zur Regel; im Pool keine
   Lösung der Form d,ddd (pruefer-Suche in `pool/`: 0 Treffer).
2. Mischform: Lösung „1.019,60 €“ (`pool/pool_faelle.json:618`), Eingabe „1.019.60 €“ jetzt falsch (vorher richtig über `normAntwort`) – sehr unwahrscheinlich getippt.
3. `istIp`: eine Zahl wie „1.200.150.100“ gälte als IP – im Pool nicht gefunden.
4. Schon vorher so (nicht durch diesen Diff): gbit2gibit (`generatoren.ts:419`) listet „1.863“ (englisch) – streng gelesen 1863, also gilt „1863“
   als richtig für 1,863. Abhilfe: nur „1,863“ als Zahl in die Liste, Text-Weg „1.863“ bleibt richtig (`generatoren.gleichheit.test.ts` beachten). Offen für die Leitung.
Gegenprobe: beide neuen Tests gegen HEAD-`bewertung.ts` rot, mit Fix grün (32/32).
