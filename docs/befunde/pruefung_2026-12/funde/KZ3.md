# KZ3: Kontrolle nach der vierten Runde (24.12.2026)

Voller `check.sh`: **ALLES GRÜN**, 4912 Tests (Untergrenze von 4825 nachgezogen), `v2/` neu gebaut, Kurstext in der App neu erzeugt (Kurs 02, 03, 04).
Zwei Läufe davor waren rot, auch weil `schema.deckung.test.ts` unter Nebenlast scheiterte; allein und im letzten vollen Lauf ist er grün.

| Messung | Ergebnis |
|---|---|
| `falsch_probe.js` | nichts Falsches zählt voll, außer den 2 bekannten Ausnahmen (M02-986, M03-921) |
| Testsatz 1 | zu streng 2 von 120, zu milde 17 von 94, vorher und nachher gleich |
| Testsatz 2 | zu streng 19 von 121, zu milde 21 von 75, vorher und nachher gleich |
| Alle Antworten aus `d3/`, alt gegen neu | 53 bekommen mehr Punkte, keine davon ist als falsch markiert; 12 bekommen weniger, davon 2 als richtig markiert: beide M04-992 mit nicht ganz gekürzter IPv6-Adresse, bewusst so |

## Behoben (aus `fuer_c.md`, 63 neue Tests in `kz3.test.ts`)
**Falsches zählte:**
- Rechenweg: 17,99 statt 18 und 1.529,11 statt 1.529,10 zählten voll. Ohne eigene Angabe gilt jetzt nur noch die Rundung (0,005).
- Konsole: `ping -c 4` bei Windows, `ls -L`, `grep -I`, `chmod -r` und `mv … bericht.txt/` zählen nicht mehr.
- Diagramm: Vertauschte oder umgedrehte Bedingungen an einer Entscheidung bekommen keinen Vorschlag mehr (M04-872, vorher 9 von 9 Punkten).
- „Punkte plus Gewichtung“ traf „Punkte × Gewichtung“ (M02-305), „Falschlieferung“ traf „falsche Ware“ (M07-215).
- M04-992: Die abgeschriebene MAC- und IPv6-Adresse zählt nicht mehr (neues Feld `genau`).

**Richtiges wurde abgelehnt:**
- Rechenweg: „Tag 18“, „Gesamtkosten 10.800 Euro“, „ca. 7,2 Monate“, „4.508 Eruo“ werden zum Bestätigen vorgeschlagen; „1.530,- €“, „14 T€“, „120 v. H.“ und „Prozent“ in der Rechenzeile werden gelesen.
- Konsole: `rm --force --recursive` und `systemctl --no-pager status sshd`. Pseudocode: `:=`, `&&`, `||`, `!`.
- „Lizenskosten“ zählt als Schreibfehler (M04-114). M06-045 und M06-092: „2 Platten“ zählt wieder.

**Rote Tests:** sechs Wortpaare in `verwechslung.ts`, M06-092, Kurstext. Ein Erwartungswert in `diagramm_paletten.test.ts` ist bewusst geändert (Vertauschung ohne Vorschlag).

## Gegenprüfung (Sonnet)
Fand sieben Punkte, alle behoben: verlorenes Minuszeichen („-€ 3.360“), fremde Währung vor der Zahl, „ein Drittel von“, `:=` in „else if“, lange Schalter mit eigenem Wert, `grep -R`, Genderstern als Malzeichen.
Ein zweiter Subagent prüfte die sechs geänderten Fragen: alles bestätigt, nur „2001:db8:0:0:0:0:0:a1“ als weitere Lösung von M04-992 widerlegt (nicht ganz gekürzt) und wieder gestrichen.

## Nicht behoben
Als Vorschlag für KE2 in `fuer_c.md`: Einheit in der Kalkulation, SQL-Alias, „1,56 kW“ statt W in der Rechenzeile, „8 h 45 min“, Schalter von `find`.
Nicht gemessen: Rauchtest, axe und Semgrep (macht KE2).
