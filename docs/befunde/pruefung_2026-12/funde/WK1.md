# WK1 – `tools/` ohne Archiv kürzen und klären

Ergebnis: 6 Griffe, in den Programmen unter dem Strich 60 Zeilen weniger. Kein Verhalten geändert, kein Test angefasst.

## Gemacht
| Griff | Beleg für gleiches Verhalten |
|---|---|
| Start des lokalen Prüfservers: dreimal kopiert, jetzt `sichtpruefung/dienst_start.js` | `rauch.js` vorher und nachher grün, `n48p4.js --probe` 9/9 und zwei Fragen gleich, `axe.js` nachher grün (78 Ansichten, 0 Verstöße), vorher nur `--probe` |
| Seite öffnen und Lernstand laden: viermal kopiert, jetzt `sichtpruefung/seite.js` | Ausgabe von `p4`, `p5`, `p6`, `rechner` vorher und nachher gleich (mit Chrome statt Edge) |
| Zerlegen der Pool-Datei, Lesen des Pools und Fehlerklasse in `wichtigkeit.py`, `wissenspunkte_pruefen.py`, `frage_loeschen.py`: je eine Stelle; ungenutzte Funktion `gutschrift` weg | acht Aufrufe vorher und nachher gleich, Proben 21/21 |
| `e3_gegenprobe.py`: `if True` und Bedingung ohne Wirkung weg | vier Aufrufarten gleich |
| `katalog/abdeckung.py` nutzt eigene und vorhandene Funktionen statt Kopien | Prüfsumme über 1.687 Einträge gleich; der volle Lauf braucht die privaten Katalogdaten, nicht gemessen |
| Kommentare in `validate_pool.js`, `validate_batch.js`, `build_schema.js` nannten die alte `logik.js` | heutige Stelle nachgesehen |

Beim Rauchtest schwanken die Textlängen einzelner Bereiche auch zwischen zwei Läufen der alten Fassung; das Urteil bleibt gleich.

`check.sh teil pruefung` grün, alle Qualitätsgrenzen gehalten (`tools/qualitaet_ratsche.py`).

Ein Subagent, der das Ziel nicht kannte, sah beide Fassungen in vertauschter Reihenfolge und nannte in allen fünf Gruppen die neue klarer.
Einziger Unterschied im Lauf, den er fand: `rechner.js` bricht jetzt auch ab, wenn der Name des Lernstands in `stand.ts` nicht zu finden ist.

## Bewusst geblieben
- `pool_query.js` (1.081 Zeilen) und `wache.py` (1.219): lang, aber je Befehl ein eigener Teil mit Begründung. Teilen spart nichts.
- Gleiche Namen mit anderer Aufgabe: `listen`, `werte`, `drin`, `abschnitte`, `worte`, `pool`. Eine gemeinsame Fassung bräuchte Schalter je Aufrufer.
- `typen.js`: kürzt Meldungen bei 140 statt 120 Zeichen, darum nicht auf `seite.js` umgestellt.
- `mulberry32` in drei Dateien: Zwei davon stehen in WK2 (löschen oder eigene Frage).
- Riegel, Hooks, `gitc.sh`, `check.sh`, Plugin und Wächter: nach Auftrag nicht angefasst.
