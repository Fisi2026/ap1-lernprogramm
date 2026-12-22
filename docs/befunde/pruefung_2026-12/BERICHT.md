# Zwischenbericht der großen Prüfung (Stand nach K1, 22.12.2026)

25 von 170 Paketen fertig. Alles liegt nur auf dem Zweig `pruefung/2026-12`, nichts ist live. `check.sh` voll grün (`funde/K1.md`).

| Thema | Geprüft | Geändert |
|---|---|---|
| Fragen Modul 01 (F001–F012) | 169, alle | 56 |
| Fragen Modul 02 (F013–F021) | 128, alle | 27 |
| Bewertung offener Antworten (B1–B3) | 40 Testfragen | 40 Fragen, dazu Wortsalat-Sperre und neue Anzeige |

Eine Zeile je Änderung steht in `aenderungen.txt`, der Mangel je Frage in `funde/<Paket>.md`. Keine Frage gelöscht, keine neue geschrieben.

## Wichtigste Funde
- **Fachfehler:** M01-022, M01-051, M01-106, M01-109 und M01-115 (Lauf 1). M02-009: Empfehlungen des BSI galten als verbindlich. M02-206: falsche Aussage zur gesetzlichen Bindefrist.
- **Zwei vertretbare Lösungen:** M01-953, M01-998, M02-308, M02-951, M02-952, M02-990.
- **Lösung stand schon da:** M01-960, M02-309.
- **Maßstab fehlte in der Frage:** M01-965 (5 % Abweichung standen nur in der Lösung).
- **Richtige Antworten abgelehnt:** M01-774, M01-955, M01-965, M02-207, M02-535.
- **Rechnungen:** In den Paketen F009–F021 stimmten alle Ergebnisse.
- **Bewertung offener Antworten:** zu Unrecht abgelehnt 5 statt 41 von 120. Falsche Aussagen mit den richtigen Fachwörtern erkennt die App weiter nicht besser (23 von 94).

## Was du entscheiden musst
- Idee „KI bewertet Freitext“ besprechen, wenn alles durch ist; erst mit dem Testsatz messen, nichts gebaut (`offen.md`).
- Ob der Zweig am Ende live geht.

## Noch ungeprüft
- 145 Pakete: Module 03 bis 08, Fälle, Lehrtext, Katalog, App, Regeln und Werkzeuge.
- Punktelisten der offenen Fragen (P-Pakete). Bekannt: M01-733 wertet zwei verschiedene Risiken teils nur einmal, M01-774 wertet nur ganze Paare.
- Die Zweitprüfung aller geänderten Fragen steht noch aus.
