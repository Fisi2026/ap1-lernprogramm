# Zwischenbericht der großen Prüfung (Stand nach K2, 22.12.2026)

53 von 170 Paketen fertig. Alles liegt nur auf dem Zweig `pruefung/2026-12`, nichts ist live. `check.sh` voll grün (`funde/K2.md`).

| Thema | Geprüft | Geändert |
|---|---|---|
| Fragen Modul 01 (F001–F012) | 169, alle | 56 |
| Fragen Modul 02 (F013–F021) | 128, alle | 27 |
| Fragen Modul 03 (F022–F048) | 391, alle | 74 |
| Bewertung offener Antworten (B1–B3) | 40 Testfragen | 40 Fragen, dazu Wortsalat-Sperre und neue Anzeige |

Eine Zeile je Änderung steht in `aenderungen.txt`, der Mangel je Frage in `funde/<Paket>.md`. Keine Frage gelöscht, keine neue geschrieben.

## Wichtigste Funde
- **Fachfehler:** M01-022, M01-051, M01-106, M01-109 und M01-115 (Lauf 1). M02-009: Empfehlungen des BSI galten als verbindlich. M02-206: falsche Aussage zur gesetzlichen Bindefrist.
- **Falsche Lösung in Modul 03:** M03-903 (USB4-Docks müssen 40 Gbit/s können, die Frage behauptete das Gegenteil), M03-203 (NTFS am Mac), M03-104 (zwei passende Netzteile).
- **Zwei vertretbare Lösungen:** M01-953, M01-998, M02-308, M02-951, M02-952, M02-990.
- **Lösung stand schon da:** M01-960, M02-309, M03-747, M03-961, M01-603 (Artikel oder Bildtext verriet sie).
- **Maßstab fehlte in der Frage:** M01-965 (5 % Abweichung standen nur in der Lösung).
- **Richtige Antworten abgelehnt:** M01-774, M01-955, M01-965, M02-207, M02-535, M03-743.
- **Rechnungen:** In den Paketen F009–F048 stimmten alle Ergebnisse bis auf eine Prozentangabe (M03-119).
- **Bewertung offener Antworten:** zu Unrecht abgelehnt 5 statt 41 von 120. Falsche Aussagen mit den richtigen Fachwörtern erkennt die App weiter nicht besser (23 von 94).

## Was du entscheiden musst
- Idee „KI bewertet Freitext“ besprechen, wenn alles durch ist; erst mit dem Testsatz messen, nichts gebaut (`offen.md`).
- Zwei fast gleiche Fragenpaare: M03-003/M03-025 und M03-716/M03-741. Je eine löschen? (`offen.md`)
- Blickwinkel am Bildschirm: 15–20° lassen oder auf die neue Regel (30–35°) umstellen? (`offen.md`)
- Ob der Zweig am Ende live geht.

## Noch ungeprüft
- 117 Pakete: Module 04 bis 08, Fälle, Lehrtext, Katalog, App, Regeln und Werkzeuge.
- Punktelisten der offenen Fragen (P-Pakete). Bekannt: M01-733 wertet zwei verschiedene Risiken teils nur einmal, M01-774 wertet nur ganze Paare.
- Die Zweitprüfung aller geänderten Fragen steht noch aus.
