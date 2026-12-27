# Werkzeug zur Messung offener Antworten (O1, O2)
Ändert nie etwas am Pool. `OA` = Arbeitsordner außerhalb des Repos mit den Unterordnern `w/` und `v/`; dorthin auch diesen Ordner nicht kopieren, sondern den Subagenten den Pfad der Skripte nennen. Für O2 überall `HAELFTE=2` setzen (63 Fragen, M04-735 bis M08-614; der vierte Block hat 15).

| Schritt | Befehl oder Auftrag | Ergebnis in `$OA` |
|---|---|---|
| 1 | `node bau.js` | `w/frage_1..4.json` |
| 2 | 4 Subagenten (sonnet) nach `schreiber.md` | `w/antw_1..4.json` |
| 3 | `node pruefbau.js`, 4 Subagenten (opus) nach `pruefer.md` | `w/urteil_1..4.json` |
| 4 | `node misch.js` | `w/antworten.json`, `w/liste.json`, Zahlen heute |
| 5 | `w/vor_1..4.json` anlegen (je Frage id, frage, punkteliste oder schluesselbegriffe, musterloesung, hinweis aus `liste.json`), 4 Subagenten (opus) nach `vorschlaeger.md` | `v/vorschlag_1..4.json` |
| 6 | `w/angriff_1..4.json` anlegen (je Frage id, felder, neueBegriffe: Kernpunkt-Text und Begriffe), 4 Subagenten (opus) nach `angreifer.md` | `w/neu_r_*.json`, `w/neu_f_*.json` |
| 7 | `node kuerzen.js`, `node tor.js $OA/v/gekuerzt.json`, `node decke.js` | `v/gekuerzt.json`, Zahlen danach |
| 8 | `node -r ./hook.js ../../pruefung_2026-12/mess_bewertung.js` (auch `--satz2`) | beide Testsätze mit Vorschlag |

`messe.js` braucht als erste Angabe die Antwortdatei. O1 dauerte so rund 45 Minuten und rund 28 Prozentpunkte des 5-Stunden-Limits. Schritt 5 und 6 lohnen wenig (siehe `funde/O1.md` Abschnitt 4), gehören aber zum Auftrag.
