# Bericht der großen Prüfung (Stand nach dem letzten Prüflauf X19, 24.12.2026)

Alle 478 Pakete der Prüfung sind fertig, keines klemmt. **Ampel: Gelb**, Empfehlung: live gehen. Der letzte volle Prüflauf (`check.sh`) ist grün mit 5039 Tests; Stand für den Livegang ist Commit 12599240 (`funde/X19.md`). Alles liegt nur auf dem Zweig `pruefung/2026-12`, nichts ist live. Zum Lesen und Entscheiden: `freigabe.html`, Ablauf: `livegang.md`. Danach folgt nur noch der Werkzeugtest (CG), er gehört nicht zur Freigabe.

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
| Neue Fragen und Fälle | 53 Fragen, 6 Fälle mit 30 Teilaufgaben | neu, einzeln freizugeben |
| Rechenwege (T01–T05) | 148 Rechenfragen | typischer Fehler in jeder Erklärung ergänzt |
| Schwierigkeit (SE1–SE4) | 1.619 blind geschätzt | 109 Stufen |
| Lehrtext (L01–L08, L99, QL1–QL7) | 8 Kursdateien und Spickzettel | siehe `funde/` |
| Zweitprüfung und dritte Prüfung (fertig) | 1.649 Urteile zu 1.321 Fragen und Teilaufgaben | 237 davon berichtigt, keine uneinig |
| Stichprobe (ST1–ST4) | 200 blind gelöst | 5 echte Mängel (2,5 %), keine falsche Lösung |

Eine Zeile je Änderung steht in `aenderungen.txt`, der Mangel je Frage in `funde/<Paket>.md`. Vier doppelte Fragen gelöscht (dein Entscheid).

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
- **Bewertung offener Antworten (80 Testfragen):** zu streng 25 statt 85 von 241. Falsche Aussagen mit den richtigen Fachwörtern kommen weiter oft durch (47 statt 53 von 169). Alles auf einer Seite: `bewertung_bericht.md`.
- **Prüfungssimulation:** In 18 Testprüfungen höchstens 2,1 Punkte Abstand zum Prüfer, wenn der Lerner ehrlich bestätigt; ohne Bestätigung fehlen bis zu 17,5 Punkte (BR7, BR8).
- **Geschlossene Fragetypen (BR3, BR4):** 28 Typen gemessen, 8 Fehler behoben, etwa „1.000 W“, das als 1 gelesen wurde.
- **Lehrtext:** falsche Subnetz-Regel, falsche Backup-Tabelle, Abnahme ohne Unterschrift, ISO 9001 als Pflicht, AP2-Stoff ohne Kennzeichnung; berichtigt.
- **Code-Audit des Kerns (CR2):** 15 Mängel behoben, etwa Tooltips, die Lösungen verrieten, „1.500 €/Monat“ als 1,5 und ein Lernstand, der überschrieben werden konnte.
- **Code-Audit der Oberfläche (CR3):** 33 Änderungen, etwa doppelt gezählte Karten beim Üben und überschriebene Prüfungsergebnisse.
- **Code klarer (CK1 bis CK3, WK1):** Gleiche Aufgaben stehen jetzt an einer Stelle, das Verhalten ist nachweislich gleich. „Nichts zu kürzen“ war oft das Ergebnis.
- **Tests (TA1, RG1):** 14 von 28 eingebauten Fehlern in der Oberfläche fielen vorher niemandem auf, dafür gibt es neue Tests. Acht Fehlerarten aus dem Audit sind feste Prüfregeln.
- **Kurstext (K7):** An 88 Stellen klebten Zeilen zusammen, sie stehen jetzt getrennt.
- **Ein Lernmonat gespielt (A2):** vier gedachte Lerner, vier Wochen, kein Absturz und kein Verlust; 2 Fehler behoben.
- **Aussehen und Bedienung (A3 bis A5, A8):** alle 28 Fragetypen am Handy und PC vermessen; 32 Verstöße gegen die Barrierefreiheit behoben, 31 Texte klarer gefasst.
- **Langsames Handy, schlechtes Netz (A7):** Fragen nach 9,3 statt 10,4 Sekunden, bei Netzausfällen zuverlässig offline bereit.
- **Andere Browser und Zufallstest (X13, ZT1):** Firefox und WebKit ohne Fehler, rund 116.000 zufällige Klicks ohne Absturz. Ein echtes iPhone ist nicht gemessen.
- **Fremder Blick (FB1):** Azubi und Ausbilder (beide KI) nannten 15 klare Stolperstellen, 14 sind behoben.
- **Konsole und Code-Aufgaben (Z317, KX7):** `sudo` vor einem Befehl zählt nicht mehr als Fehler; eine richtige Zeile an falscher Stelle gilt nicht mehr ungeprüft als richtig.
- **Rechenfragen (KZ1):** „8,33 Prozent“ oder „GP = 4 Tage“ gelten im Ergebnisfeld nicht mehr als falsch.
- **Dritte Prüfung (Z301 bis Z322):** Alle blind gelösten Lösungen stimmten, darunter 60 von 60 zufälligen geschlossenen Fragen. Berichtigt wurde vor allem die Bewertung: Richtige Antworten in eigenen Worten bekamen zu wenig Punkte.
- **Wie gut die Prüfer sind (Eichung Z300, Z320):** Beide Konten fanden im ersten Satz 14 von 20 versteckten Fehlern (nötig 16), nach geschärftem Auftrag im zweiten 12 von 14 (nötig 11). Einzelne Fehler können also noch im Pool stecken.
- **Bedienung ohne Maus (KE1):** Nach „Alle Module“ ging die Stelle verloren, und der Schließknopf wurde englisch vorgelesen; beides behoben.
- **Endprüfung (KE2):** Richtige Zeitangaben wie „Tag 4“ und „5 Tage“ galten als falsch, und „überall 0“ brachte im Netzplan Punkte. Beides behoben, dazu die meisten Bedienungsfunde. Rest: 200 % Schrift auf einigen Seiten (`fuer_c.md`).
- **Vierte Runde und Kontrolle (Z400 bis Z491, KZ3):** Vorschläge werden einzeln bestätigt, kleine Tippfehler kosten weniger Punkte. Knapp falsche Zahlen, falsche Schalter und vertauschte Bedingungen zählen nicht mehr. Die Falsch-Probe über alle geschlossenen und getippten Typen findet nur zwei bekannte Rundungsfälle; bei offenen Antworten bleiben Grenzen (`offen.md`).
- **Neu zum Lernen:** Tipp-Knopf, 80 Abkürzungen und 56 Fachbegriffe im Lexikon, Kurzseiten und Formelsammlung in der App.
- **Neu in der App:** Tagesplan, Suche, eigene Notizen, Fehler-Deck nach Thema, Kurzübung, drei Übungsprüfungen in der Simulation, bessere Handy-Ansicht (`funde/UE2.md`, `LP2.md`, `SN1.md`, `HA1.md`, `KS5.md`, `PA1.md`).

## Was du entscheiden musst
Alle Punkte mit Belegen stehen in `offen.md`. Die wichtigsten:
- 53 neue Fragen und sechs neue Fälle (FALL-10 bis FALL-15) freigeben?
- KI als Prüfer für offene Antworten: deutlich genauer, braucht aber Netz und Geld. Nichts gebaut. Empfehlung: erst mit 50 bis 100 echten Antworten messen.
- Offene Aufgaben in der Simulation bis zur Bestätigung mit vorläufigen Punkten zeigen? Empfehlung: ja.
- Soll eine Antwort nach geöffnetem Tipp weniger zählen? Heute zählt sie voll.
- Pseudocode-Fragen in die Prüfungssimulation aufnehmen?
- 51 ungenutzte Dateien löschen (WK2)?
- Beobachten: Die 20-Personen-Grenze für Datenschutzbeauftragte und die 72-Stunden-Meldefrist sollen sich ändern.
- Ob der Zweig am Ende live geht.

## Wie gut finden unsere Prüfungen Fehler? (EF1)
30 absichtliche Fehler in einer Kopie: 28 gefunden. Bei Fragen fand die Automatik nur 3 von 15, frische Prüfer 14 von 15. Fachfehler findet also nur, wer die Frage selbst löst. Beim Code fand die Automatik 11 von 15, mit den ergänzten Tests alle 15. Einzelheiten: `funde/EF1.md`.

## Nicht gemessen
- Ein echtes iPhone, ein echtes Vorleseprogramm, die echte Auslieferung bei Cloudflare samt Rückwegbefehl.
- Node 24 wie auf GitHub: Hier lief alles mit Node 22, GitHub prüft beim PR.
- Mutationstest: auf dem Zweig nicht gemessen, das macht erst der Nachtlauf nach dem Livegang.
