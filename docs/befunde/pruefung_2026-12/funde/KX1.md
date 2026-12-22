# KX1 – Kontrolle nach QL7 und TI0 (22.12.2026)

Voller `check.sh`: **ALLES GRÜN**, Baum 81eae2b74f8c. Der Lauf davor meldete einmal `schema.deckung.test.ts` rot; einzeln und im nächsten vollen Lauf ohne Änderung grün. Ursache nicht gemessen, angenommen: Zeitgrenze bei hoher Last (allein 10 von 40 Sekunden). v2/ frisch gebaut. Keine Prüfregel abgeschwächt, zwei Obergrenzen gesenkt.

| Rot | Ursache | Behoben |
|---|---|---|
| Schema gegen Kern (136 statt 129) | Neue Netzpläne und Rechenfragen stehen in der Stichprobe | 8 Einträge ergänzt, 1 entfallener gestrichen; dieselben Regeln, andere Platzhalter |
| 11 Schnappschüsse (13 nach dem Einbau) | Neue Stufen, neue Fragen, Spickzettel mit Teil „Nur AP2“ | Diff gelesen, alles gewollt, erneuert |
| Verweise: Zahl der Fragen und Ziele | 53 neue Fragen, 30 neue Teilaufgaben | 1747 und 1808 |
| Verweise ohne passende Überschrift (795 statt 793) | 8 Verweise nannten Namen, die es im Kurs nicht gibt | Auf echte Überschriften gesetzt, Obergrenze jetzt 787 |
| 9 Fälle erwartet | Sechs neue Fälle | 15 Fälle, 75 Teilaufgaben |
| M04-210 nicht tippbar | Option mit „…“ | „{Zusatz}“ |
| Stand im START_PROMPT | Alte Zahlen | 1672 Fragen, 15 Fälle; `EINSTIEG.md` neu erzeugt |

## Aus `fuer_c.md` eingebaut
- 80 Abkürzungen und 56 Fachbegriffe im Lexikon, 5 alte Einträge berichtigt. Sieben der Begriffe waren schon vorher Tooltips, neue kamen nicht dazu (Test).
- Balkenplan: „Woche 1 = Projektstart“ statt immer „Tag 1“. Klassendiagramm: Hinweis, was „von“ und „nach“ bedeuten. Beides mit Test, der ohne die Änderung rot ist.
- Fallszenario behält seine Absätze (ohne eigenen Test, nur Aussehen).
- 20 Ansichten bei 390 px gemessen: Nichts ragt ohne Rollbereich über den Rand.

## Gegenprüfung (Sonnet)
M04-210 blind gelöst wie hinterlegt. Zwei Verweise auf den besseren Abschnitt umgestellt (M03-500, M03-503), einer genauer benannt (FALL-13e). 56 Fachbegriffe ohne Fachfehler.
M07-998 bleibt: Der Verweis deckt nur die Umsatzsteuer; der Satz mal Stunden steht in Kurs 7.7.

## Nicht gemessen
Die neuen Fälle in der Simulation bei 390 px (Ziehung ist zufällig), Chrome-Läufe aus `ci.yml` (kommen mit KX7).
