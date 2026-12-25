# MU1 – Ist die Lösung ohne Wissen erratbar? (Teil 1)

**Ergebnis:** 87 Fragen geändert (110 Einträge), keine Lösung geändert. Klammer und Doppelpunkt verraten in Einfachauswahl und Zwei-Schritt-Fragen die Lösung nicht mehr. Der Rest steht in MU1b.

**Gemessen** über den ganzen Pool samt Fällen: 618 Fragen mit Einfachauswahl (`mc` und `bild`), 70 Schritte in `szenario2`, 366 Dropdown-Lücken, 151 Mehrfachfragen. Zufall wäre 25 % bei vier und 33 % bei drei Optionen.

| Muster | vorher | nachher |
|---|---|---|
| Einfachauswahl: Nur eine Option hat eine Klammer, und sie ist richtig | 66 von 79 (84 %) | 15 von 45 (33 %) |
| Einfachauswahl: ebenso mit Doppelpunkt | 33 von 41 (80 %) | 4 von 12 (33 %) |
| Zwei-Schritt: Klammer | 9 von 12 | 0 von 3 |
| Zwei-Schritt: Doppelpunkt | 7 von 7 | kommt nicht mehr vor |
| Einfachauswahl: Alle außer einer begründen mit „weil“, „da“, „denn“, „damit“, die eine ist richtig | 35 von 44 (80 %) | 29 von 48 (60 %), offen in MU1b |

## Geprüft, kein Handlungsbedarf
- **Position:** Die Lösung steht im Pool meist vorn, die App mischt aber überall (`useMischer` in `neu/src/fragetypen/`).
- **Länge:** Der Rang der richtigen Antwort liegt je Modul im Fenster 10 bis 40 %. „Richtige ist die längste“ stieg durch das Paket von 24,5 auf 27,0 %, Zufall wäre 25 %.
- **Dropdown:** Kein Merkmal der Wortwahl sticht heraus.

## Noch offen (MU1b)
- Begründungswörter in falschen Antworten: Einfachauswahl 60 %, Zwei-Schritt 9 von 12.
- Absolutwörter („immer“, „nur“, „alle“ …): Fehlen sie nur in einer Option, ist diese in 26 von 49 Fällen richtig.
- Mehrfachfragen: Eine Option mit Klammer ist in 71 von 84 Fällen richtig, mit Doppelpunkt in 24 von 28.
- Gedankenstrich in der Einfachauswahl: 65 %, aber nur 26 Fälle.
- Mehrfachfragen, bei denen nur eine Option falsch ist: 18, Liste in der Messung unten.

## Gegenprüfung (Sonnet, zwei Runden)
Runde 1: 94 Einträge, 6 Mängel. Runde 2: 39 Einträge, 3 Mängel. Alle behoben, dazu mehrere Vorschläge zum Stil. Nach Runde 2 sind noch sechs Stellen angefasst worden, die kein zweiter Prüfer gesehen hat: M06-556, M02-926, M01-787, FALL-07a, M04-924, M06-773.
**Zwischendurch zu weit gegangen:** Nach der ersten Fassung war die einzige Klammer nie mehr richtig, das wäre ein neues Muster. `test_didaktik` hat das gemeldet, 16 Änderungen sind darum zurückgenommen.

**Prüfregel:** `KLAMMER_MAX` in `tests/test_didaktik.js` von 85 auf 40 gesenkt. Die Untergrenze 15 bleibt.

**Nur eine Option falsch:** M02-203, M03-615, M06-200, M06-744, M08-332, M01-735, M07-750, M04-926, M03-904, M03-906, M02-954, M02-956, M03-772, M03-775, M06-771, M06-774, M02-771, FALL-06c.
