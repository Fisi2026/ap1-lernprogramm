# E098 – Gerätekennung nach 1 Tag löschen
**Status:** angenommen (25.12.2026, Nutzer, Freigabeseite der großen Prüfung Nr. 14) · **Quelle:** `docs/befunde/pruefung_2026-12/offen.md` (SI1), `docs/befunde/folge_2026-12/AUFTRAG.md` Abschnitt 1

## Kontext
Die zufällige Gerätekennung dient nur der Mengenbremse, und die zählt eine Stunde zurück (`neu/src/server/api.ts`, `nimmAn`).
Sie blieb aber so lange stehen wie die Zeile: bis zu 365 Tage neben einer Meldung, 90 Tage neben einem Fehlerbericht.

## Entscheid
Das tägliche Aufräumen leert die Gerätekennung in `meldungen` und `fehler`, sobald die Zeile älter als 1 Tag ist.
Ergänzt die Fristen vom 26.09. und 04.12.2026 (90 Tage Fehlerberichte, 365 Tage Meldungen); die bleiben, wie sie sind.

## Folgen
- Text, Grund, Zeitpunkt und Status der Meldungen ändern sich nicht. Der erste Lauf leert auch die Kennungen alter Zeilen.
- Weil nur einmal am Tag aufgeräumt wird, steht eine Kennung höchstens knapp 2 Tage; über D1 Time Travel bis zu 30 Tage länger.
- Wert: `AUFBEWAHRUNG.geraetTage`; Datenschutzhinweis und `DEPLOY.md` nachgezogen; Tests `api.test.ts`, `datenschutz.jsdom.test.tsx`.
