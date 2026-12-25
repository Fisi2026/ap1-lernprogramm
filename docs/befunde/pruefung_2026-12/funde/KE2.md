# KE2: Funde der Endprüfung eingearbeitet (24.12.2026)

Voller `check.sh` mit `CI=true`: **ALLES GRÜN**, 5039 Tests, Stand ef154a85, `v2/` neu gebaut. Danach nur Lebenszeichen und dieser Bericht.

| Messung | Ergebnis |
|---|---|
| `rauch.js`, `axe.js` (Chrome) | grün, 78 Ansichten, 0 Verstöße |
| Semgrep | 80 Regeln, 0 Funde |
| Testabdeckung | Anweisungen 98,62 %, Zweige 95,03 % |
| `falsch_probe.js` | nichts Falsches zählt voll, außer den 2 bekannten Ausnahmen |
| Testsätze 1 und 2 | Zeilen zu milde, Wortsalat und Kernpunkte: alt und neu gleich |
| Alle 5.107 Antworten aus `d3/`, alt gegen neu | 3 richtige bekommen mehr, 2 falsche weniger, 1 holprige weniger (M06-997, „Diff-Backup“; danach in die Wortliste aufgenommen, d3 nicht erneut gemessen) |
| Nachgespielt bei 390 × 844, 320 × 568, 320 × 256, 1280 × 800 | sechs Ansichten ohne Überbreite, kein Seitenfehler; M01-503 mit „Tage“ richtig, keine Falsch-Marke |

## Behoben
- **Beide Abbruchgründe aus EP1** (Zeit mit Einheit): Gantt- und Netzplan-Fragen, beide Trainings, M01-487 und M01-503. Andere Einheiten bleiben falsch.
- **Falsches zählte:** überall „0“ im Netzplan, M06-997 ohne Sicherungsart, `ping -c 4` in Windows-Aufgaben.
- **Richtiges wurde abgelehnt:** „600 W / 0,92 = 652,17 W“, „Port 53“, Anführungszeichen um einfache Argumente, Einheit in der Kalkulation.
- **Bedienung:** alle Funde aus EA4, EP1 und EP2 außer den unten genannten. Auf langsamem Gerät gehen Eingaben in den Trainings nicht mehr verloren (vorher 13 von 24, jetzt 0 von 24).
- **Update:** Eine geänderte Startseite löst jetzt ein Update aus, und eine alte Startseite bricht die Installation ab.
- **Werkzeuge:** `dora.py` und `wache_sabotage.py` melden Fehler mit dem richtigen Rückgabewert.

## Gegenprüfung (zwei Sonnet-Prüfer, ohne Vorwissen)
Sechs Mängel in den neuen Korrekturen, alle behoben:
- „22800 Jahre“ zählte in einer Euro-Zeile (jedes Wort der Zeile galt als Einheit).
- Die Sperre gegen „überall 0“ war mit einem einzigen anderen Wert zu umgehen.
- Eine unbekannte Schreibweise der Sicherungsart galt als sicher falsch statt offen.
- Richtige Felder „5 Tage“ trugen die Marke „falsch“.
- Die Rückfrage in Üben kam beim Weitertippen wieder und nahm den Fokus.
- Der Hinweis auf eine abgelaufene Prüfung blieb nach der nächsten stehen.

Die Korrekturen dieser sechs Mängel und die Aufteilung langer Funktionen haben Tests, aber keine zweite Gegenprüfung.

## Nicht umgesetzt
- EP1-11 (Zufallsaufgaben ohne Prüfungsgebiet): Entscheid des Nutzers, steht in `offen.md`.
- Rest zu EA4-2 (200 % Schrift auf vier Bereichen und bei Auswahlantworten), Rest zu EA4-16, `null` in einer Importdatei, Notbremse ab 16 Zeilen im Rechenweg, seltene Schreibweisen aus KZ3: Liste in `fuer_c.md`.
