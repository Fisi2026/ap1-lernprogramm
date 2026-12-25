# PA1 – Übungsprüfungen in der Prüfungssimulation (23.12.2026)

**Ergebnis:** Auf dem Startbild der Simulation stehen die drei Übungsprüfungen (41, 41 und 39 Fragen) mit je einem Startknopf.

| Punkt | Verhalten |
|---|---|
| Zeit | immer 90 Minuten, auch wenn in den Einstellungen etwas anderes steht |
| Ergebnis, Note, Verlauf, Fehler-Deck | wie bei jeder Simulation |
| Tipps | keine |
| Teilaufgaben eines Falls | im Satz neu gezählt, damit nach b) nicht d) kommt |
| Fragenzahl und Gedächtnis der zufälligen Prüfungen | bleiben unverändert |

## Technik
- `kern/uebungssatz.ts` liest `pool/sets/uebung_*.json` beim Bau. Die Sätze sind Verweise, keine Kopien.
- Fehlt auch nur eine Frage, erscheint der Satz nicht: Eine gekürzte Prüfung hätte eine falsche Note. Ein Test am echten Pool hält alle drei vollständig.
- Der Teil „angefangene Prüfung“ steht jetzt in einer eigenen Funktion, weil die Längengrenze sonst gerissen wäre. Verhalten gleich.

## Prüfung
- 20 neue Tests, `neu/` gemessen 4292 bestanden und 2 übersprungen. Typprüfung, oxlint, Architektur und Qualitätsgrenzen sauber.
- 10 eingebaute Fehler: 9 sofort erkannt, der zehnte (falsche Startzeit) nach Ergänzung eines Tests.
- Startbild und erste Frage bei 390 und 1280 px angesehen, nichts ragt heraus.
- Gegenprüfung (Sonnet): kein Fehler im Code, 1 schwacher Test, behoben.
- Nicht gelaufen: der volle `check.sh`; `v2/` ist nicht neu gebaut. Beides macht KX2.
