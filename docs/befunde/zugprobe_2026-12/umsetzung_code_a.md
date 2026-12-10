# Umsetzung Zugprobe, Teil Code A (Bewertung, Freitext, Generatoren), 10.12.2026

Sitzung zp-code-a (Worktree `wizardly-lehmann-ebb7a3`), Auftrag der Leitung 39; Nutzer-Entscheid 10.12.2026: alle
frage-nutzer-Funde „Umsetzen“. Geändert nur `neu/src/kern/bewertung.ts`, `freitext.ts`, `generatoren.ts` und Tests.
Alle Änderungen **erweitern** „richtig“ – außer M04-914 (Anzahl wird Pflicht, wenn die Lösung eine trägt).
Tests: `neu/src/kern/bewertung.zugprobe.test.ts` (26 Fälle, je Fund an der echten Pool-Frage, wo es eine gibt).

| Fund (Bericht) | Codestelle | Test (`bewertung.zugprobe.test.ts`, describe › it) |
|---|---|---|
| M03-315, M03-224, M03-722, M08-302: „35000“ für 35.000 falsch (P3) | `bewertung.ts` `gradeLuecke` → `zahlTrifft`, `zahlMitEinheit`, `ZAHL_TEXT` (Vergleich nach Wert, nur saubere deutsche Zahlen) | „P3: Zahl ohne Tausenderpunkt“ (4 it; „35“ ≠ „35.000“ bleibt, „1,500“ ≠ 1500, IP/Version keine Zahl) |
| M07-536 s2, M07-543 s2: „0,05 %“ als 0,0005 gelesen (P3) | `gradeRechenassistent`: Schritt mit `einheit: "%"` liest „x %“ ohne ÷100 | „P3: Prozentsatz mit %-Zeichen“ (3 it; A130 V8 für Schritte ohne „%“ bleibt) |
| M01-514 (jede trace-Zelle „–“) (P3) | `gradeLuecke` → `strichTrifft` („-“, „—“, „−“, „kein“, „keine“; leer bleibt falsch) | „P3: Strich-Zelle und Minus › M01-514“ |
| kalkulation/rechenassistent mit Minus, „+800“, M07-941 „7,50“ (P3) | `normVorzeichen` (neu, exportiert); `zahlZelleTrifft`; `gradeRechenassistent`; „%“ als Einheit in `EINHEITEN` | „P3: Strich-Zelle und Minus“ (kalkulation, M07-941, rechenassistent) |
| Konsole: ' und ", Pfad-„/“, kombinierte Schalter, chmod 0755, sshd.service, kill -15/-term (P3-Rest, M04-231/915/982–987/916) | `befehlSchluessel` | „P3-Rest: Konsole“ (3 it; `-name *.log` ohne Anführungszeichen bleibt falsch, pruefer P3-Rest) |
| nmcli device/connection = d/c (P3-Rest) | `befehlSchluessel` → `NMCLI_OBJEKT` | „P3-Rest: Konsole › nmcli“ |
| M04-914 „genau n Pakete“ (P3-Rest) | `befehlSchluessel(s, mitAnzahl)`, `konsoleZeile`: Anzahl Pflicht, wenn die Lösung eine trägt | „P3-Rest: Konsole › M04-914“; `a130b.faelle.test.ts` FT V5 angepasst (Lösung mit `-n 4`: ohne/andere Anzahl jetzt falsch) |
| Lückentext Zahl + Einheit (M04-058, M03-783, M06-092, M06-045, M06-551, M06-028) (P3-Rest) | `zahlTrifft`/`EINHEITEN` (W, VA, €/EUR/Euro, TB/Terabyte, GB, MB, KB, Bit(s), Byte(s), Host(s), Platte(n), %); Einheit muss zu einer Lösung mit demselben Wert passen | „P3-Rest: Lueckentext Zahl + Einheit“ (2 it; „6 GB“, „1.200 VA“, „2000 TB“ bleiben falsch) |
| M04-030, M05-113 „ISO 9001:2015“ (P3-Rest) | `gradeLuecke` → `normSuffix` (nur nach iso/din/en + Ziffer) | „P3-Rest: Norm-Jahr“ |
| M08-325-Klasse Verneinung (P3-Rest) | `freitext.ts` `gradeTeilpunkte`: je Alternative eines Pflichtbegriffs – trifft die Musterlösung sie nur verneint, wird sie ohne Verneinungsregel gelesen | „P3-Rest: Verneinung …“ (3 it; FT V1 bleibt, wo die Musterlösung bejaht) |
| GEN zahlensysteme Binär 8 Bit / Vierergruppen von rechts (P3-Rest2, Schwere 2) | `genZahlensysteme` | „P3-Rest2: Generatoren › Binaer“ (1000 Ziehungen) |
| GEN zahlensysteme Hex „h“ (P3-Rest2) | `genZahlensysteme` | „› Hex“ |
| GEN uebertragung/raid/datenmengen Zahl + Einheit (P3-Rest2) | `zahlAntwort` nach oben gezogen, neu `zahlAntworten`; `genUebertragung`, `genRaid`, `genDatenmengen` | „› uebertragung, raid, datenmengen“ (500 Ziehungen je Art) |

Angepasste Gleichheitstests (gegen das eingefrorene `referenz/logik.js`):
- `bewertung.gleichheit.test.ts`: zwei neue Exporte (`NEU_ZUGPROBE`); bekannte Abweichung nur „L falsch → neu richtig“ bei Antworten mit sauberer Zahl (gemessen: M02-535 „6,900“ = 6,90).
- `generatoren.gleichheit.test.ts`: `antwort` darf wachsen, jede alte Schreibweise bleibt; Frage, Weg, Einheit, Zufallsverbrauch unverändert.

NICHT in diesem Teil: Pool-Synonyme (Sitzung Pool C), M02-535/M04-538 Schritttexte (Pool), Stichwortsalat 151 freitext und
Alles-ankreuzen (Teilpunkte, nicht in meinen Dateien), M04-975 („mit 4 Anfragen“, Lösungsliste enthält `ping 8.8.8.8` – Pool).
Angenommen, nicht gemessen: Wirkung im Browser (kein Bau, laut Auftrag).
