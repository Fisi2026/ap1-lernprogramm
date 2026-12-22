# Zwischenbericht der großen Prüfung (Stand nach D1, 22.12.2026)

125 von 170 Paketen fertig. Alles liegt nur auf dem Zweig `pruefung/2026-12`, nichts ist live. `check.sh` zuletzt nach C3 voll grün, `v2/` neu gebaut (`funde/K6.md`); danach nur M04-585 geändert.

| Thema | Geprüft | Geändert |
|---|---|---|
| Fragen Modul 01 (F001–F012) | 169, alle | 56 |
| Fragen Modul 02 (F013–F021) | 128, alle | 27 |
| Fragen Modul 03 (F022–F048) | 391, alle | 74 |
| Fragen Modul 04 (F049–F069) | 313, alle | 60 |
| Fragen Modul 05 (F070–F074) | 66, alle | 6 |
| Fragen Modul 06 (F075–F091) | 251, alle | 39 |
| Fragen Modul 07 (F092–F105) | 208, alle | 42 |
| Fragen Modul 08 (F106–F112) | 97, alle | 50 |
| Große Fälle (C1–C3) | 45 Teilaufgaben, alle | 23 |
| Bewertung offener Antworten (B1–B3) | 40 Testfragen | 40 Fragen, dazu Wortsalat-Sperre und neue Anzeige |

Eine Zeile je Änderung steht in `aenderungen.txt`, der Mangel je Frage in `funde/<Paket>.md`. Keine Frage gelöscht, keine neue geschrieben.

## Wichtigste Funde
- **Fachfehler:** M01-022, M01-051, M01-106, M01-109 und M01-115 (Lauf 1). M02-009: Empfehlungen des BSI galten als verbindlich. M02-206: falsche Aussage zur gesetzlichen Bindefrist.
- **Falsche Lösung in Modul 03:** M03-903 (USB4-Docks müssen 40 Gbit/s können, die Frage behauptete das Gegenteil), M03-203 (NTFS am Mac), M03-104 (zwei passende Netzteile).
- **Fachfehler in Modul 04:** M04-044 (ohne Kabel zeigt Windows „Medium getrennt“, keine 169.254-Adresse), M04-119 (falsche Zeichen für Start und Ende im Aktivitätsdiagramm), M04-005 (Lease wird vor Ablauf erneuert), M04-009 (GPL: Quellcode für die Empfänger, nicht für alle).
- **Fachfehler in Modul 06:** M06-011 (Gebäudezutritt ist nicht Zugang), M06-109 (Inhalt des Auftragsverarbeitungsvertrags), M06-111 (SHA-256 genügt für Passwörter nicht), M06-202 (veraltete Zahl), M06-209 (Datenschutzbeauftragte überwachen, sie verantworten nicht), M06-623 (IDS am falschen Switch).
- **Fachfehler in Modul 07:** M07-005 (bei Mängeln darf der Kunde einen Teil einbehalten), M07-023 und M07-024 (Mahnung und Rüge), M07-310 (Gutschrift widersprach der eigenen Staffel), M07-402 und M07-405 (Grenzen der Handlungsvollmacht), M07-413 (Aufsichtsrat erst ab mehr als 500 Arbeitnehmern).
- **Fachfehler in Modul 08:** M08-311 (Kommanditisten müssen seit 2024 außergewöhnlichen Geschäften zustimmen, das Widerspruchsrecht ist überholt), M08-108 (Zeitpunkt der AP1), M08-112 (Satz zum Tarifvorrang war umgekehrt), M08-332 (Firmenbeständigkeit), M08-604 (feste Zahl von Abmahnungen).
- **Große Fälle:** Alle 45 Lösungen stimmen. FALL-07a war nicht eindeutig (Wartung kann Werkvertrag sein). In fünf Fällen war genau eine von fünf Optionen falsch, dort steht jetzt eine zweite falsche.
- **Falsche Antwort stimmte:** M04-019, M04-205. **Lücken vertauschbar:** M04-121.
- **Zwei vertretbare Lösungen:** M01-953, M01-998, M02-308, M02-951, M02-952, M02-990, M06-102, M06-104, M06-310, M08-203, M08-334, M08-607.
- **Lösung stand schon da:** M01-960, M02-309, M03-747, M03-961, M01-603, M06-010, M06-018, M06-306, M07-301, M07-302, M07-309, M07-770, M07-931, M07-960, M08-114, M08-202 (Artikel, Bildtext oder Zahl im Text verriet sie).
- **Maßstab fehlte in der Frage:** M01-965 (5 % Abweichung standen nur in der Lösung).
- **Richtige Antworten abgelehnt:** M01-774, M01-955, M01-965, M02-207, M02-535, M03-743, M06-017, M06-998, M07-760 (352 von 585 richtig gerundeten Eingaben).
- **Rechnungen:** In den Paketen F009–F048 stimmten alle Ergebnisse bis auf eine Prozentangabe (M03-119).
- **Bewertung offener Antworten:** zu Unrecht abgelehnt 5 statt 41 von 120. Falsche Aussagen mit den richtigen Fachwörtern erkennt die App weiter nicht besser (23 von 94).

## Was du entscheiden musst
- Idee „KI bewertet Freitext“ besprechen, wenn alles durch ist; erst mit dem Testsatz messen, nichts gebaut (`offen.md`).
- Zwei fast gleiche Fragenpaare: M03-003/M03-025 und M03-716/M03-741. Je eine löschen? (`offen.md`)
- Blickwinkel am Bildschirm: 15–20° lassen oder auf die neue Regel (30–35°) umstellen? (`offen.md`)
- OEM-Lizenz: Prüfungen erwarten „nicht übertragbar“, der BGH erlaubt den Weiterverkauf. Hinweis ergänzen? (`offen.md`)
- Fast gleicher Schreibtischtest: M04-901/M04-940. Einen löschen? (`offen.md`)
- Vier weitere fast gleiche Paare: M03-703/M03-971, M03-471/M03-973, M04-007/M04-313, M03-854/M03-933. Je eine löschen? (`offen.md`)
- Fast gleiche Nachkalkulation: M07-921/M07-922. Eine löschen? (`offen.md`)
- Beobachten: Die 20-Personen-Grenze für Datenschutzbeauftragte und die 72-Stunden-Meldefrist sollen sich ändern. Beides gilt am 22.12.2026 noch. (`offen.md`)
- Ob der Zweig am Ende live geht.

## Noch ungeprüft
- 45 Pakete: Lehrtext, Katalog, App, Regeln und Werkzeuge.
- Punktelisten der offenen Fragen (P-Pakete). Bekannt: M01-733 wertet zwei verschiedene Risiken teils nur einmal, M01-774 wertet nur ganze Paare.
- Die Zweitprüfung aller geänderten Fragen steht noch aus.
