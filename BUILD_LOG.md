# BUILD_LOG – AP1-Lernprogramm
#
# ROTIERT AM 2026-12-14 (dreiundzwanzigstes Mal, nach Release v2.14.31): Eintraege 386-415 (bis Release v2.14.31)
# stehen in BUILD_LOG_ARCHIV.md. Hier steht ab Eintrag 416 (Leitung 51, Release v2.14.32).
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



## 14.12.2026 (416) - Leitung 51 (web.de): Release v2.14.32 – Konsolenfragen nehmen keine vertauschten Buchstaben mehr an (A137)

**Modell:** Opus 5.5 (Leitung), pruefer Opus. **Zerlegung:** nicht teilbar – eine Funktion in `neu/src/kern/bewertung.ts` samt Tests.
- **Nutzer-Entscheide 14.12.:** A137 „Ja, beheben“ · Nebenfunde „Beide mit beheben“ · Release v2.14.32 freigegeben.
- **A137:** `/wort` ist nur noch bei einer festen Liste von Windows-Befehlen ein Schalter (gleich `-wort`) und bleibt ein ganzes Wort; sonst ist es ein Pfad und behält seinen Platz. `-wort` wird nur bei Linux-Befehlen (außer `find`, `kill`) und bei `netstat` in Kurzschalter zerlegt. Ein neuer Windows-Befehl im Pool gehört in `WINDOWS_BEFEHLE`.
- **Gemessen alt gegen neu** (`_to_delete/helfer/a137.mjs`, 670 Eingaben zu allen 24 Konsolenfragen): 39 Falschannahmen weg (21 vertauscht, 13 in Einzelbuchstaben, 2 Quelle/Ziel vertauscht „cp -r /daten_sicherung /daten“, 2 Pfad als Schalter, 1 „chkdsk c: /fr“), 0 richtige Schreibweisen verloren.
- **Nebenfunde behoben:** „cd /var/log//“ gilt; eine Anzahl (`-n 4`/`-c 4`) ist nur noch bei `ping` optional („grep -c 404 error …“ galt als „grep error …“).
- **Tests:** `bewertung.a137.test.ts` neu; zwei Schlüssel-Erwartungen in `bewertung.mutanten2.test.ts` angepasst („ipconfig -all“ statt „-a -l -l“). 75 Mutanten der betroffenen Zeilen einzeln eingesetzt: 72 getötet, 3 gleichwertig (`w.length > 1` zweimal, `$` in `ohneEndSchraegstrich`).
- **pruefer:** nichts Blockierendes. Bewusst gelassen: „kill -n 15 4321“ (bash-Form) gilt nicht mehr, galt vorher nur zufällig („kill -n 9“ ebenso); End-Schrägstrich zählt bei jedem Wort nicht (Altverhalten).
- **Neu gefunden, nicht behoben (A138):** ein fehlendes oder zusätzliches Leerzeichen vor `/` zählt nicht („cp -r /daten/daten_sicherung“ gilt als richtig).
- **Nachtrag Live-Belege v2.14.31** (Leitung 50, `?v=62938258`): CI main grün, Tag = 6293825, Cache `ap1-app-2.14.31-5d490904`, App-Version 2.14.31; M07-537 „4.800.00 Euro / 15 / 1.800.00 / 6.600.00“ richtig, Endwert „6.600.50“ falsch. Konsolenmeldung „An unknown error occurred when fetching the script.“: Service-Worker-Registrierung scheitert nur im eingebauten Browser; frisches Edge (playwright-core) registriert ohne Meldung – kein App-Fehler.
- BUILD_LOG rotiert (Einträge 386–415 ins Archiv).

**Damit offen:** Konsolen-Bewertung: Leerzeichen vor einem `/` zählt nicht – „cp -r /daten/daten_sicherung“ gilt als „cp -r /daten /daten_sicherung“, „cd /var /log“ als „cd /var/log“ (`normBefehl`; „192.168.1.5 / 24“ muss gültig bleiben, Gleichheitstest gegen referenz/logik.js) – Nutzer fragen, ob beheben · Mutationstest (Issue 109, Schwelle 91 %, zuletzt 89,64 %): Tests für bewertung, lernen, ziehen, pruefung, teilpunkte, freitext ergänzt (BUILD_LOG 415) – Lauf auf main (`gh workflow run Mutation --ref main`) abwarten; unter 91 weitere Tests (`generatoren.ts`, 69 offen), Schwelle nicht senken; Issue 109 nur mit Nutzer-OK schließen · Regel „Meldungen ≤ 2 Zeilen“ (A133) bei der nächsten Plugin-Version auch in die Brief-Liste des Skills fisi-lernapp aufnehmen (Version-Bump vorher erfragen) · Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · erste Sonnet-Etappe mit `/advisor opus` messen

## 14.12.2026 (417) - Leitung 52 (web.de): Release v2.14.33 – in Konsolenfragen zählen Leerzeichen um „/“ (A138)

**Modell:** Opus 5.5 (Leitung), pruefer Opus. **Zerlegung:** nicht teilbar – eine Funktion in `neu/src/kern/bewertung.ts` samt Tests.
- **Nutzer-Entscheide 14.12.:** A138 „Ja, ganz beheben“ · Release v2.14.33 freigegeben.
- **A138:** `konsoleZeile` verglich zuerst über `normBefehl`, das Leerzeichen um „/“ entfernt – „rm -rf / tmp/altdaten“ galt als „rm -rf /tmp/altdaten“. Jetzt entscheidet nur noch `befehlSchluessel`; `normBefehl` bleibt unverändert für den Gleichheitsbeweis gegen `referenz/logik.js`. Ein angeklebtes „/…“ wird nur getrennt, wo Windows es annimmt („ipconfig/all“, „cd/“, „chkdsk c:/f/r“); „192.168.1.5 / 24“ gilt weiter, nur hinter einer IPv4-Adresse.
- **Gemessen alt gegen neu** (`_to_delete/helfer/a138/end.mjs`, 546 Eingaben zu allen Konsolenfragen): 96 Falschannahmen weg, 0 richtige Schreibweisen verloren, 2 dazu („chkdsk.exe c:/f“, „chkdsk.exe c:/f /r“).
- **Am echten Windows gemessen:** „ipconfig / all“, „getmac / v“, „taskkill /f/pid …“, „taskkill /pid …/f“, „tasklist/nh/fo csv“ werden abgelehnt; „ipconfig/all“, „getmac/v“, „chkdsk Q:/f/r“ angenommen.
- **Tests:** `bewertung.a138.test.ts` neu; 41 Einzelmutanten der geänderten Zeilen: 39 getötet, 2 gleichwertig (`\.exe$` ohne `$`, `k === ""`).
- **pruefer:** nichts Blockierendes; sein Hinweis „chkdsk /f/r“ nachgemessen und übernommen. Bewusst gelassen (Altverhalten): End-Schrägstrich zählt bei jedem Wort nicht („ipconfig /all/“), Schalter und Wert werden nicht als Paar geprüft („taskkill /pid /f 4532“).
- **Nachtrag Live-Belege v2.14.32** (Leitung 51, `?v=b537e4e6`): CI und CodeQL auf main grün, Tag gesetzt, Cache `ap1-app-2.14.32-2bcc8169`, Bündel index-C_xNI2P9.js. M04-053: „ipconfig /lla“ falsch, „/all“, „-all“, „-release“ richtig; M04-984: „cp -r /daten_sicherung /daten“ falsch, „chmod 0750 backup.sh“ richtig. Konsole nur die bekannte Service-Worker-Meldung.
- **Mutationslauf 49244793992** (auf 6293825, ohne A137/A138) lief beim Schreiben noch.

**Damit offen:** Mutationstest (Issue 109, Schwelle 91 %, zuletzt 89,64 %): Tests für bewertung, lernen, ziehen, pruefung, teilpunkte, freitext ergänzt (BUILD_LOG 415) – Lauf auf main (`gh workflow run Mutation --ref main`) abwarten; unter 91 weitere Tests (`generatoren.ts`, 69 offen), Schwelle nicht senken; Issue 109 nur mit Nutzer-OK schließen · Regel „Meldungen ≤ 2 Zeilen“ (A133) bei der nächsten Plugin-Version auch in die Brief-Liste des Skills fisi-lernapp aufnehmen (Version-Bump vorher erfragen) · Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · erste Sonnet-Etappe mit `/advisor opus` messen

## 15.12.2026 (418) - Leitung 53 (web.de): Release v2.14.34 – Schrägstrich am Schalterende zählt (A139), Mutationstest über Schwelle (A135), fisi 1.3.36 (A136)

**Modell:** Opus 5.5 (Leitung), Sonnet 5.5 (Unter-Sitzung a139). **Zerlegung:** A139 (`neu/src/kern/bewertung.ts` + Test) als Worktree-Sitzung, A136 (`tools/plugin/fisi/`) in der Leitung – getrennte Dateien.
- **Nutzer-Entscheide 15.12. (AskUserQuestion):** Issue 109 schließen „Ja, schließen“ · A136 „Ja, 1.3.36 (Empfohlen)“ · End-Schrägstrich „Beheben“ (Option nannte den Release) · Schalter/Wert-Paar „So lassen (Empfohlen)“ · Nächstes „Ich nenne es selbst“.
- **A135 erledigt:** Mutationslauf 49244793992 (6293825) 91,92 %, Lauf 49353925088 (3eb9360) 91,95 % – Schwelle 91 (`[stryker_wert]` im Log). Issue 109 mit Kommentar geschlossen (`gh issue view 109` = CLOSED).
- **A139:** `ohneEndSchraegstrich` behält den Schrägstrich bei Wörtern, die mit „-“ beginnen, bei Windows-Befehlen auch bei „/“ – „ipconfig /all/“, „ls -l/“ falsch, „/var/log/“ weiter richtig. Gemessen (Unter-Sitzung, `_to_delete/helfer/a139/` im Worktree): 132/132 Musterlösungen richtig, 12/12 Einzelmutanten getötet, 235 Tests grün, tsc ohne Fehler. Test `bewertung.a139.test.ts`.
- **A136:** Brief-Liste im Skill fisi-lernapp nennt „Meldungen an die Leitung höchstens 2 Zeilen“ (A133); Plugin 1.3.36, `packen.py` sha1 31235ad70fb7.
- **Live-Belege v2.14.33** (Leitung 52, `?v=3eb9360a…`): Cache `ap1-app-2.14.33-6126a2c1`, Bündel index-BcwSz3gn.js. M04-986: „cat/etc/hosts“, „find /var /log …“, „rm -rf / tmp/altdaten“ falsch; „cat /etc/hosts“, „find /var/log/ -name '*.log'“ richtig. M04-979: „sfc/scannow“, „chkdsk c:/f/r“ richtig, „gpupdate / force“ falsch. Konsole nur die bekannte Service-Worker-Meldung.

**Damit offen:** Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · erste Sonnet-Etappe mit `/advisor opus` messen

## 15.12.2026 (419) - Leitung 60 (web.de): Adressen nicht als Zahl vergleichen, KiB/MiB/GiB/TiB (A140) · kein App-Bump

**Modell:** Opus 5.5 (Leitung), Unter-Sitzung U7 (Opus). **Zerlegung:** A140 als eigene Worktree-Sitzung U7 (`neu/src/kern/bewertung.ts` + Test), parallel U1 (#ihk, bleibt Patch) und Planprüfung; Leitung übernimmt per `cherry-pick -n`.
- **Fehler gemessen (U7, Wegwerf-Test gegen 9a68bcc):** in Kalkulationszellen und im Zahlen-Schritt des Rechenassistenten galt „100.0.0“ bzw. „10.000“ für „10.0.0.0“ und „192168100200“ für „192.168.100.200“ (`zahlAusText` liest Adressen als Zahl). Lückentext (M04-121) war NICHT betroffen.
- **Änderung:** `istAdressform` (vier Gruppen à 1–3 Ziffern, optional `/nn`; Gruppe > 255 oder Gruppen 2–4 dreistellig → weiter Zahl, „1.000.000.000“ und „1.234.567.8“ unverändert). Adressform → kein Zahlvergleich in `zahlMitEinheit`, `zahlZelleTrifft`, Rechenassistent. `EINHEITEN` um `kib/mib/gib/tib` (+ Langformen) als eigene Einheiten (KiB ≠ KB). `zahlen.ts` unverändert (Gleichheitstest gegen `referenz/logik.js`).
- **Gemessen alt gegen neu:** 563 Lösungslisten aus `pool/*.json`, 10.802 Proben: 0 Abweichungen bei Adressen; einzige Abweichung „Zahl + KiB/MiB/GiB/TiB“ falsch→richtig in 73 Fragen (gleiche Regel wie bisher GB/TB/€). **Nutzer-Entscheid 15.12.:** so lassen („Ja, wie GB/TB“).
- **Tests:** `bewertung.a140.test.ts` 20 neu; U7: vitest 2973 grün, tsc 0, Ratsche rc 0. Kein Pool-Eingriff → kein Release (E094 V7).
- **Plugin:** web.de hat fisi 1.3.36 (Ordner-sha1 e0422f77/86ad1975 = SOLL) → `tools/plugin/installiert.txt` nachgezogen.
- **#ihk (nicht in diesem Commit):** U1 fertig, `_uebergabe\U1_stand.patch` (58 Dateien, apply ok auf 9a68bcc mit `--exclude=tools/plugin/installiert.txt`); bleibt Patch bis zu den neuen Typen (Nutzer-Entscheid 5). Nutzer-Entscheide 8–11 (F1–F9 wie empfohlen; Vereinfachungen nur ohne Qualitätsverlust) in `_uebergabe\NUTZER_ENTSCHEIDE_15_12.md`.

**Damit offen:** Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · erste Sonnet-Etappe mit `/advisor opus` messen · neue IHK-Aufgabentypen papiertreu (#ihk + Pool): Plan nach Entscheiden 8–15 nachziehen (U8), dann G0; #ihk-Patch U1 (`_uebergabe/U1_stand.patch`) erst mit den neuen Typen live

## 16.12.2026 (420) - Leitungen 62–67 (gmail): Grundlage der neuen Fragetypen (G0, `felder` als Durchstich), Übergabe-Schwelle 60 % (fisi 1.3.37) · kein App-Bump

**Modell:** Opus 5.5 (Leitungen), pruefer Opus. **Zerlegung:** G0 nicht teilbar – alle Pakete brauchen Register, Schema-Lader und Schnittstelle zuerst; ab hier parallel (Plan Abschnitt 7).
- **Plan:** `docs/plaene/PLAN_IHK_TYPEN.md` (sieben Typen felder, rechenweg, netzplan, code, struktogramm, gantt, diagramm und die Punkteliste); Abschnitt 14 geht älteren Stellen vor.
- **G0:** Typ-Namen und -Daten (`kern/tabellen/neutypen.ts`, Sicht `kern/typdaten.ts`), Schnittstelle und Register `kern/neutypen/`, Schema in Teilen (`tools/schema/neutypen/`), `Bestaetigung.tsx`, Typhilfe, Rechner, Werkzeuge. `felder` läuft bis „Prüfen und Bestätigen sichtbar“ (`text`, `zahl`, `auswahl`); die sechs anderen sind Stubs, die die Validierung ablehnt. Gebucht wird erst mit G1; darum keine Pool-Frage neuer Typen vor G1 und G2.
- **pruefer (7 Funde, keiner hoch), nachgemessen und behoben:** „12 Stunden“/„12 h“ gelten im Std.-Feld; „100 Mb/s“ gilt nicht im MB/s-Feld, „5 mW“ nicht im MW-Feld; „Vorschläge übernehmen“ überschreibt keine eigene Entscheidung mehr; Lösungen unter 0,1 brauchen eine eigene `toleranz`; leere Option und „fest plus art“ meldet schon der Kern; `typ` ist in `abdeckung.py` Nebentext. **Bewusst gelassen:** unbekannte Schlüssel in einer Zelle fängt nur das Schema (`validate_schema` in `check.sh`); die Hook-Stufe Start+150k meldet bei Start 83k schon bei 58 %.
- **Gemessen:** volle vitest-Suite 2996 grün, kein Test rot; 6 Dateien liefen unter Last ins Zeitlimit des Start-Hooks und sind einzeln grün (25 Tests); `feldprobe` mit den drei `felder`-Fragen leer, Gegenprobe (Zellen verschluckt) 3 Meldungen; Ratschen nicht gestiegen (`knip_exporte` 1 → 0, `NEUTYP_REGISTER` nicht mehr exportiert); Mutationstest lokal abgebrochen, kein Ergebnis – der nächtliche Lauf (`mutation.yml`) nimmt `src/kern/neutypen` nach dem Merge mit. Sichtprüfung 375 px im eingebauten Browser (Frage vorübergehend im Pool): Seite 375 px breit ohne Überlauf, Tabelle rollt im eigenen Rahmen, 2 von 6 Punkten wie erwartet, Konsole leer.
- **Schwelle 60 % statt 50 % (Nutzer-Entscheid 16.12.: „Auf 60 % anheben“):** Opus 5.5 liest den Cache für 0,20 statt 0,50 $/Mio.; aus 88 Opus-Sitzungen gerechnet liegt die günstigste Übergabe bei 217–243k statt 181–197k. Nicht belegt: ob das Abo-Limit ebenso zählt. Bis zur Installation von fisi 1.3.37 meldet der alte Hook weiter bei 50 %.

**Damit offen:** Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · erste Sonnet-Etappe mit `/advisor opus` messen · neue IHK-Aufgabentypen papiertreu: G1, G2, T1–T4 parallel, dann G3, T5–T8b, R, N (Plan 7 und 8); #ihk-Patch U1 (`_uebergabe/U1_stand.patch`) erst live, wenn alle neuen Typen fertig sind (Entscheide 5 und 17) · Mutationswert von `src/kern/neutypen` im nächsten Nachtlauf lesen (Schwelle 91 %) · fisi 1.3.37 in beiden Konten installieren, danach `installiert.txt` nachziehen

## 16.12.2026 (421) - Leitungen 68–70 (gmail): Neue Fragetypen Stufe 1 zusammengeführt (G1, G2, T1–T4) · kein App-Bump

**Modell:** Opus 5.5 (Leitung und sechs Unter-Sitzungen), pruefer Opus. **Zerlegung:** Bau in sechs parallelen Worktree-Sitzungen; das Zusammenführen war nicht teilbar (`teilpunkte.ts`, `validierung.ts`, erzeugtes Schema, `v2/`).
- **Drin:** Buchungsregel im Üben (G1), Simulation mit Bestätigung und Teilpunkten für fünf alte Typen (G2), Punkteliste (T1), Feldertabelle vollständig (T2), Rechenweg mit Folgefehlern (T3), Netzplan zum Ausfüllen (T4). Noch keine Pool-Frage der neuen Typen, beim Lerner ändert sich nur die Simulation: matrix, beschriftung, baukasten, trace und reihenfolge geben Teilpunkte (reihenfolge je richtig platziertem Schritt – angenommen).
- **Nutzer-Entscheid 16.12. „Ja, nur Anzeige“:** eine Karte aus dem Verlauf zeigt die Bestätigung ohne Häkchen und Knopf (`nurAnzeige`), unfertig mit dem Hinweis „Die Bewertung wurde nicht abgeschlossen“.
- **An den Nahtstellen gefunden und behoben:** Üben und Simulation gaben bei „nennen Sie n“ verschiedene Punkte (jetzt ein Bewerter, `PUNKTELISTE`); toter Knopf „Bewertung abschließen“ bei leerer Antwort in der Simulation. **pruefer (3 Funde, keiner hoch), alle behoben:** doppelte Kennung M06-997 in zwei Batches; genau ½ zählte durch Rundung als unter ½; je ausgefüllter Nennung zählt höchstens ein Kernpunkt.
- **Ratsche:** `rechenweg.ts`, `Karteikarte.tsx`, `Feldzeilen.tsx` in kleinere Funktionen geteilt; Rechenweg alt gegen neu 12.000 Zufallseingaben, 0 Unterschiede. Zeitgrenze im Rechenweg-Test 500 → 5000 ms (allein rund 100 ms, im parallelen Lauf 662 ms).
- **Falle:** `npx tsc --noEmit` prüft in `neu/` nichts (tsconfig nur mit `references`); richtig ist `npx tsc -b --noEmit`. Die Pakete hatten falsch geprüft, `check.sh` fand acht Typfehler und ein rohes `<table>` – behoben. Stufe 2 (T5, T6, T8a) läuft seit 16.12. unter Leitung 71.
- **Plan nachgezogen:** 2.7, 4.2, 4.3, 4.4. **Nicht gemacht:** Sichtprüfung der neuen Typen live (stehen nicht im Pool); Mutationswert kommt mit dem Nachtlauf.

**Damit offen:** Handy zurückgestellt (Nutzer 03.12.: „handy ist erstmal raus“): untere Navigation statt Icon-Leiste (~15 % Breite bei 390 px), Gebiets-Filter am Handy zusammenklappbar (nimmt seit v2.14.15 ~halbe Höhe), Zeile „B1 IT-Systeme“ eingerückt – nicht anfangen ohne Zuruf · erste Sonnet-Etappe mit `/advisor opus` messen · neue IHK-Aufgabentypen papiertreu: Stufe 1 ist auf main (G0–G2, T1–T4); als Nächstes die 15 Batch-Fragen `tools/batches/neu_*.json` mit Nutzer-OK in den Pool (`ids` der Stichproben füllen, `SIM_ZUSATZ` ab 3 Fragen je Typ), dann G3, T5, T6, T7, T8a, R, später T8b, N (Plan 7 und 8); #ihk-Patch U1 (`_uebergabe/U1_stand.patch`) erst live, wenn alle neuen Typen fertig sind (Entscheide 5 und 17) · Mutationswert von `src/kern/neutypen` im nächsten Nachtlauf lesen (Schwelle 91 %) · fisi 1.3.37 im web.de-Konto installieren, danach `installiert.txt` nachziehen (gmail erledigt)
