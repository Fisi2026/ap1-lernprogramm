# BW1 – Zweiter Testsatz mit 40 anderen Fragen (22.12.2026)

`bewertung_testsatz2.json`: 40 der übrigen 107 offenen Fragen, geschichtet nach Modul, Typ und Bewertungsart, fest gezogen, je 7 Antworten, zusammen 280.
Schreiber (Sonnet) sahen nur die Fragen, Prüfer (Sonnet) die gemischten Antworten ohne Kennzeichen. Messen: `mess_bewertung.js --satz2` (Probe 6/6).

| Messwert, heutiger Stand | Satz 1 (Umschreibungen ergänzt) | Satz 2 (noch nicht ergänzt) |
|---|---|---|
| Prüfer voll, App unter der Hälfte (zu streng) | 5 von 120 (4 %) | **44 von 121 (36 %)** |
| Prüfer voll, App nicht voll | 57 von 120 (48 %) | 90 von 121 (74 %) |
| Falsche Aussage, App ab der Hälfte (zu milde) | 23 von 94 (24 %) | **30 von 75 (40 %)** |
| Wortsalat, App ab der Hälfte | 11 von 40 (28 %) | 7 von 40 (18 %) |
| Vorhandener Kernpunkt nicht erkannt | 38 von 390 (10 %) | 150 von 428 (35 %) |
| Fehlender Kernpunkt vorgeschlagen | 105 von 498 (21 %) | 124 von 490 (25 %) |

**Lesart**
- Der Gewinn aus B3 gilt nur für die 40 Fragen, deren Umschreibungen ergänzt wurden. Bei den übrigen 107 ist die App etwa so streng wie vorher (34 %).
  Die P-Pakete sind also nötig. Bis dahin ist die Bewertung dort nicht fair.
- 28 der 44 zu strengen Fälle sind Antworten in Alltagssprache (r2), 8 in Fachsprache, 6 Stichworte, 2 halb gedachte.
- Die Wortsalat-Sperre wirkt auch auf fremden Fragen (18 %).
- Zu milde bei falschen Aussagen ist das größte Problem ohne Lösung: Wortabgleich erkennt vertauschte oder verneinte Aussagen nicht. Das ist die Aufgabe von BR6.

**Folge für die P-Pakete:** Wer Umschreibungen für diese 40 Fragen ergänzt, darf `bewertung_testsatz2.json` nicht lesen, sonst misst der Satz nichts mehr.

**Grenzen:** Schreiber und Prüfer sind Sprachmodelle. Die beiden Sätze haben andere Fragen und andere Schreiber, kleine Unterschiede besagen nichts.

## Nebenbefunde der Prüfer (ungeprüft, für die P-Pakete)
| ID | Hinweis |
|---|---|
| M04-322 | Schritt 5 und p6: `arp -a` prüft keine Firewall; Ping zum Gateway fehlt |
| M03-612 | Hilfen gegen Zittern (Anschlagverzögerung, Filtertasten) fehlen in den Kernpunkten |
| M03-010 | Helligkeit und Kontrast fehlen in den Kernpunkten |
| M04-303 | Zeitpunkt und Reihenfolge fehlen als gültiger Unterschied; „nur Orientierung“ beim Lastenheft zu absolut |
| M01-774 | Schwarzer Bildschirm mit Prüfung von Kabel und Eingang fehlt als gültiges Paar |
| M01-114 | Gantt-Raute und „Dauer 0“ als Pflicht sind für „Erkläre“ streng |
| M04-735 | p1 und p5 verlangen Unterprinzipien, die Frage nennt nur drei Prinzipien |
| M05-109 | Musterlösung nennt Techniker und Treiber, das passt nicht zum Szenario |
| M08-604 | Schriftform und Grund (§ 22 Abs. 3 BBiG) fehlen, Fundstelle zur Abmahnung prüfen |
| M08-345 | Delegativer Stil passt ebenfalls und sollte zählen |
| M08-614 | „Gegenleistung“ einseitig dargestellt |
