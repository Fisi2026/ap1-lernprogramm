# BR9 – Bericht zur Bewertung und voller Prüflauf (23.12.2026)

Ergebnis für den Nutzer: `bewertung_bericht.md`. Voller `check.sh`: **ALLES GRÜN**, `v2/` neu gebaut.

## Bericht
- Beide Testsätze und alle Verfahren ohne Netz am heutigen Stand neu gemessen: zu streng 25 von 241 (10 %), falsche Aussage anerkannt 47 von 169 (28 %), Wortsalat 18 von 80 (23 %).
- Das Satzmodell wurde nicht neu gemessen (Zahl aus BR5), die Prüfungen 1 bis 3 nicht nach den Korrekturen aus BR8.
- Gegenprüfung (Sonnet): alle Zahlen stimmen, neun Formulierungen waren zu günstig oder unvollständig und sind berichtigt.

## Prüflauf: vorher 6 Punkte rot
| Rot | Ursache | Behoben |
|---|---|---|
| 14 Schnappschüsse | neue Tipps, Knopf „Tipp zeigen“ | Unterschied gelesen, nur dieser Knopf, erneuert |
| Rohe Elemente | Dateiauswahl mit RO1 umgezogen | Ausnahme auf die neue Datei gesetzt |
| Umwandlungen mit `as` | eine neue in `simmerker.ts` | entfernt |
| Qualitätsgrenzen | 4 Funktionen zu verzweigt, 7 neu über 50 Zeilen, `Simulation` über 80 | aufgeteilt, alle Grenzen wieder eingehalten |
| Importkreis | Fehler-Deck zeigt Karteikarten, deren Verweis lud über `faulschirme.ts` zurück | `KursAbschnitte` in `huelle/faul.ts` |
| Typen und oxlint | zwei Tests nach BR8 | berichtigt |

Keine Grenze angehoben. Zwei Tests zu `faulschirme.ts` kennen den neuen Ort, die Zusicherung ist gleich.

**Gleiches Verhalten, gemessen mit Zufallswerten (alter gegen neuen Code, danach gelöscht):** 13.800 Rechenwege aus 92 Fragen, 100.000 Suchtexte, 20.000 Tagespläne (7.733 mit Simulation), 3.000 gespeicherte Prüfungen
(nur 40 davon gültig, dort also dünn). Kein Unterschied. Gegenprüfung (Sonnet) las den Umbau: keine Verhaltensänderung.

Nicht gemessen: Ansicht im Browser nach dem Umbau, die Schnappschüsse der Schirme sind aber unverändert.
