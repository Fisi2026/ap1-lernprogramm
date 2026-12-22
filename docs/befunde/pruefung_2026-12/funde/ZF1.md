# ZF1 – 15 neue Rechenfragen mit wechselnden Zahlen (22.12.2026)

| ID | Inhalt | Stufe | Varianten |
|---|---|---|---|
| M01-508 | Gesamtpuffer und freier Puffer | 3 | 560 |
| M01-509 | Budget: Personentage, Material, Risikozuschlag | 3 | 14.553 |
| M02-500 | Nutzwertanalyse mit zwei Lösungen | 4 | 648 |
| M02-501 | Skonto ziehen und dafür Kredit aufnehmen | 4 | 156 |
| M02-502 | Vom Bezugspreis zum Bruttoverkaufspreis je Stück | 3 | 476 |
| M02-503 | Zwei Angebote über den Bezugspreis je Stück | 4 | 216 |
| M03-500 | Dauer einer Sicherung bei begrenzter Datenrate | 3 | 189 |
| M03-503 | Nötige Datenrate für ein Zeitfenster | 3 | 70 |
| M03-504 | Speicherbedarf eines Scan-Archivs | 3 | 450 |
| M03-505 | Speicherbedarf von Prüfkameras | 3 | 250 |
| M03-506 | Kauf gegen Cloud: Break-even-Punkt | 4 | 144 |
| M03-507 | USV: Watt, Reserve, Voltampere | 3 | 216 |
| M03-508 | PCs abschalten: Stromkosten und CO₂ | 3 | 29.106 |
| M07-500 | Festpreis: Gewinnrückgang durch Mehrstunden | 4 | 2.250 |
| M07-501 | Erreichte Verfügbarkeit gegen SLA | 3 | 231 |

- **Nachgerechnet:** alle 49.515 Varianten vollständig. Die App-Rechnung stimmt mit einer zweiten Rechnung überein, die nur den fertigen Fragetext liest.
  Kein Ergebnis ist null oder negativ, jede Rundung ist genannt, und der falsche Weg trifft nie das richtige Ergebnis.
- **Gegenprüfung (Sonnet):** 30 Ziehungen blind gelöst, alle Zahlen richtig. Zwei Formulierungen beanstandet (M03-504, M03-508), beide geändert, dazu ein Satz in M03-506.
- **Offen für Spur C:** Bei acht Schritten lehnt die App die richtige Zahl mit Einheit und Tausenderpunkt ab („1.000 W“); „1000 W“ und „1.000“ gelten.
  Das ist ein vorhandener Fehler in `zahlen.ts`, der auch 14 alte Schritte trifft (`ALTLAST.einheit`).
  Bis dahin ist `bewertung.pool.test.ts` rot, der Eintrag steht in `fuer_c.md`.
