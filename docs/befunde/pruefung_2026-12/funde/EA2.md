# EA2 Endprüfung: Sicherheit, Server, Werkzeuge (24.12.2026)

Zwei frische Prüfer (Opus) ohne Einblick in die Berichte dieser Prüfung, Stand 79dd9128. Ein weiterer (Sonnet) prüfte die Korrekturen gegen.

## Ergebnis
Keine von außen ausnutzbare Lücke. 4 Funde in der App (1 mittel, 3 gering, alle auch in main), sie stehen in `fuer_c.md` für KE2. Bei den Werkzeugen 1 Fund hoch, 2 mittel, 4 gering: behoben bis auf die unten genannten Reste.

## Sicherheit und Server
- 735 vorhandene Tests aus diesem Bereich grün. 1.561 eigene Anfragen gegen den Server auf dem eigenen Rechner: kein Zugriff ohne Schlüssel, zu große und kaputte Eingaben abgewiesen, SQL nur mit Platzhaltern.
- 1.121 Zeichnungen mit vergiftetem Lernstand und 16 Grenzfälle beim Import: kein Absturz, kein Schadtext ausgeführt.
- Alte Lernstände (Fassung 1 bis 4) laden ohne Verlust, voller Speicher und zwei Fenster sind abgefangen.
- `npm audit`: 0 bekannte Lücken in allen drei Paketlisten. Datenschutzhinweis passt zu dem, was gesendet und gespeichert wird.
- Zwei Hinweise ohne Handlungsbedarf vor dem Livegang stehen nur in der Sitzung.

## Werkzeuge
| Fund | Schwere | Stand |
|---|---|---|
| `verweis_setzen.py` änderte bei 31 von 32 Fragen in `pool_m_k3_d.json` den Verweis der Folgefrage (auch in main) | hoch | behoben, 32 von 32 richtig |
| `verweis_setzen.py` überlas falsche Schalter und schrieb | mittel | behoben |
| Doppelte Antworten und verschobene Lösung in Fällen ungeprüft | mittel | behoben in `validate_pool.js` |
| `tipp_regeln.js` erkannte „8,30 €“ und Kürzel wie „IP“ nicht | gering | behoben |
| `fragenwerkstatt.js`: Nicht-AP1-Stoff in Schrittfragen, Spalten und M08 | gering | behoben |
| `fragenwerkstatt.js`, `schluessel_setzen.py`: falsche Aufrufe liefen still durch | gering | behoben |

Widerlegt: „Teilaufgaben brauchen Stichpunkte und Merksatz“. Keine einzige Auswahl-Teilaufgabe im Bestand hat sie, es ist dort keine Regel.
Keine Prüfregel ist schwächer als in main; sechs sind strenger, der Rest gleich.

## Ob der Fehler schon Schaden angerichtet hat
Nein: Alle 32 Verweise in `pool_m_k3_d.json` passen zum Thema der jeweiligen Frage (von Hand gegen Thema und Fragetext gelesen).

## Grenzen
- `szenario2` hat keine Fehlererklärungen, eine verschobene Lösung fällt dort nicht mechanisch auf. Kürzel aus Buchstabe und Ziffer („L3“) erkennt die Tipp-Regel nicht.
- `verweis_setzen.py --setze` lehnt einen Text ab, der mit „--“ beginnt; mit `--batch` geht er.
- Nicht geprüft: Live-Seite, Safari und Firefox, Windows, `semgrep`-Lauf, `abdeckung.py` (private Daten fehlen). `js_gleich.js --probe` lief nicht, weil `@babel/core` fehlt.
- Voller `check.sh` nach diesen Änderungen nicht gefahren, das macht KE2.
