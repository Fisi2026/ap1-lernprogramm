# KX2 – Kontrolle nach PA1 (23.12.2026)

Voller `check.sh`: **ALLES GRÜN**, Baum bd4992819f39, `v2/` neu gebaut. Danach nur noch die Untergrenze der Testzahl angehoben und Berichte geschrieben.

| Rot | Ursache | Behoben |
|---|---|---|
| Rohe Elemente (2) | `kern/kurzseiten.ts` schreibt `<details>` und `<summary>` als Text für den Kurs-Leser, gezeichnet wird dort nichts | zwei Ausnahmen mit Grund, wie bei `tabellen/kurs.ts` |
| Umwandlungen mit `as` (21 statt 20) | `kern/uebungssatz.ts` behauptete den Typ einer Teilaufgabe | Umwandlung entfernt, die vorhandene Prüfung `istSimKarte` grenzt ein |
| Auslieferung (34 Dateien) | nur Folge des frischen, noch nicht vorgemerkten Baus | mit dem Vormerken grün |

## Weiter erledigt
- Verneinungsregel (`freitext.ts`, X17): Ein Fehler beim Bewerten hätte die Regel für den Rest der Sitzung ausgeschaltet. Test vorher rot, jetzt grün.
- Untergrenze der Testzahl 2409 auf 4293 (gemessen). Zwei gesunkene Qualitätsgrenzen festgeschrieben (18 lange Funktionen, 2 unsichere Zugriffe).

## Nicht gemessen
Offline-Probe `tools/sichtpruefung/offline.js`: braucht den Browser Edge, hier nicht vorhanden. Kommt mit KX7.
