# MU1b – Ist die Lösung ohne Wissen erratbar? (Teil 2)

**Ergebnis:** 103 Fragen geändert, keine Lösung geändert. 18 Mehrfachfragen haben jetzt zwei falsche Antworten statt einer.

| Muster | vorher | nachher | Zufall |
|---|---|---|---|
| Einfachauswahl: Alle außer einer begründen („weil“, „da“, „damit“ …), die eine ist richtig | 34 von 54 (63 %) | 7 von 27 (26 %) | rund 25 % |
| Zwei-Schritt: ebenso | 8 von 11 | 1 von 4 | rund 33 % |
| Einfachauswahl: ebenso mit Absolutwörtern („immer“, „nur“, „alle“ …) | 40 von 77 (52 %) | 14 von 52 (27 %) | rund 25 % |
| Zwei-Schritt: ebenso | 6 von 11 | 3 von 9 | rund 33 % |
| Mehrfachfragen: Option mit Klammer ist richtig | 71 von 84 (85 %) | 49 von 79 (62 %) | 58 % |
| Mehrfachfragen: Option mit Doppelpunkt ist richtig | 21 von 24 (88 %) | 21 von 29 (72 %) | 58 % |
| Mehrfachfragen mit nur einer falschen Antwort | 18 | 0 | – |

Die Einfachauswahl umfasst 618 Fragen (`mc` und `bild`), dazu 70 Schritte in `szenario2` und 151 Mehrfachfragen. Die Vorher-Werte sind neu gemessen und weichen wegen einer etwas anderen Wortliste leicht von MU1 ab.

## Bleibt so
- Eine Begründung oder ein Absolutwort in nur einer Option ist weiterhin meist ein Zeichen für falsch (3 von 75 bzw. 17 von 146 richtig). Bei Absolutwörtern steckt der Fehler oft gerade in „immer“ oder „nur“.
- Doppelpunkt in Mehrfachfragen: 72 %, aber nur 29 Optionen.
- Gedankenstrich in der Einfachauswahl: 17 von 26.

## Gegenprüfung (zwei Sonnet-Prüfer, 103 Fragen selbst gelöst)
Alle Lösungen bestätigt. Zwei Fehler, beide behoben: M03-849 (die neue Option war mit leerem ARP-Cache vertretbar) und M03-040 (Erklärung passte nicht mehr). Dazu Stilvorschläge, fast alle übernommen.
Danach noch einmal angefasst und von keinem zweiten Prüfer gesehen: M02-312, M03-040, M03-849, M03-904, M03-906, M04-044, M04-588, M04-733, M05-312, M06-054, M06-083, M06-208, M06-738, M06-744, M06-771, M07-707, M01-735. Die Zweitprüfung (Z-Pakete) deckt sie ab.

**Prüfregeln** in `tests/test_didaktik.js` gesenkt: Absolutwörter 15,5 auf 13,5, Begründungswörter 15,0 auf 10,5, „längste ist richtig“ bei Mehrfachfragen 88 auf 82.
