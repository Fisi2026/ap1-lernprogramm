# WK2 – Was kann in `tools/` weg? Löschliste für den Nutzer

Es wurde nichts gelöscht. Alles bleibt auch nach dem Löschen im Git-Verlauf erreichbar.

## Empfehlung: löschen (51 Dateien, 6.472 Zeilen, rund 419 KB)
| Was | Dateien | Zeilen | Warum |
|---|---|---|---|
| `tools/archiv/` | 26 | 5.513 | Einmal-Skripte vom Juli bis Oktober, kein Aufruf; mehrere laufen laut eigener README nicht mehr |
| `tools/migration/`: `a4_batch_…`, drei `e2_…`, `firmen_umlaute_nachtrag_…` | 5 | 272 | erledigte Aufträge, kein Leser |
| `tools/rotationen/` | 12 | 254 | erledigte Aufträge zum Verschieben alter Protokolle |
| `tools/batches/lueckentext_m02, m04, m05, m06` | 4 | 119 | Entwürfe, kein Leser; die `neu_*.json` daneben brauchen die Tests |
| `tools/p5_ziehen.js`, `tools/p5_ziehung_18-10.md`, `tools/r1_szenario2_befund.md`, `tools/s45_entwurf.md` | 4 | 319 | abgeschlossene Messungen und ein umgesetzter Entwurf |

`tools/archiv/README.md` sagt „NICHT LÖSCHEN“: Das Archiv sollte zeigen, wie Etappen entstanden sind. Darum braucht es dein Ja.

## Eigene Frage: frühere Entscheidung ändern?
`tools/schnappschuss.js` und `tools/dom_referenz.json` (3.175 Zeilen) prüfen nur die alte App, und niemand ruft sie auf. Entscheid E043 sagt aber „bleibt“.
`PLAN_REFERENZ_ABLOESEN.md` stuft sie als „weg“ ein, sobald du zustimmst.

## Später, zusammen mit der alten App (`referenz/`)
`tools/css_skala.py` arbeitet nur auf dem Aussehen der alten App.

## Bleibt, obwohl kein Programm es aufruft
- `tools/migration/e3_*.json` (8) und `firmen_umlaute_2026-08-25.json`: `e3_gegenprobe.py` und `firmen_umlaut_setzen.py` lesen sie als Vorgabe.
- `tools/klausur_k2/`, `tools/klausur_k3/`: haben die Klausur-Sets erzeugt, das K3-Set nutzt die App.
- `tools/umzug_v3_probe.sh`, `tools/lehrtext_pool.py`, `tools/katalog/katalog_parse.py` und die Handwerkzeuge in `tools/sichtpruefung/`: in Regeln,
  Plänen oder Anleitungen genannt, Nutzen nicht sicher widerlegt.

## Probe in einer Wegwerf-Kopie
Gelöscht waren dort die 51 Dateien, die neun aus `tools/migration/`, die bleiben sollen, und die zwei aus der eigenen Frage. Gefahren wurde
`check.sh teil pruefung` und `teil tests` mit und ohne diese Dateien, dazu `teil suiten` nur ohne sie.
- Prüfung: dieselben 3 Fehlermeldungen wie ohne Löschen. Tests: dieselbe Meldung mit 27 Fehlern. Suiten: grün.
- Diese Fehler stammen aus der laufenden Prüfung (Zahlen und erzeugte Dateien noch nicht nachgezogen) und gehören den Kontroll-Paketen.
- Nicht gemessen: `teil bau`.

Die Gegenprüfung fand zwei Punkte, beide sind eingearbeitet: Die neun Aufträge in `tools/migration/` haben noch Leser, und E043 verlangt das Behalten.

## Beim Löschen anpassen
`WERKZEUGE.md` Zeile 254, `tools/sichtpruefung/LIESMICH.md` (durchgestrichene Zeilen), `tools/qualitaet_ratsche.py` Zeilen 22, 25 und 129,
`tools/tsconfig.tools.json` Zeilen 2 und 17, `docs/plaene/PLAN_UMZUG_V3.md` Zeile 365; für die eigene Frage dazu `WERKZEUGE.md` Zeilen 142 bis 145 und E043.
