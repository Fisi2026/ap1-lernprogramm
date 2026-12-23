# CK2 – Schirme klarer, erster Teil (23.12.2026)

Zwanzig Dateien aus `neu/src/schirme/` gelesen, fünf Umbauten, je ein Commit. Kein Verhalten und kein Aussehen geändert.

| Umbau | Vorher | Nachher |
|---|---|---|
| Karte „Ohne Frage im Bestand“ (`Markiert`, `Fehlerdeck`) | zweimal | `VerwaisteKennungen.tsx` |
| Karte der gewürfelten Rechenaufgabe (`Zufallskarte`, `RechenGenerator`) | Aufbau, Eingabe und Knöpfe zweimal | `Rechenkarte.tsx` |
| Aufgabenstellung von Gantt und Netzplan | zweimal | `Szenariokarte.tsx` |
| Listenzeilen auf „Markiert“ | Zeile zweimal, Titel dreimal | `Zeile`, `Fragentitel` in `Markiert.tsx` |
| Buchen beim Üben | `bucheFuer` reichte nur an `bucheMitPunkt` weiter; ein Kommentar stand an der falschen Funktion | direkter Aufruf, Kommentar versetzt |

## Nachweis
- Eigene Aufzeichnung: das vollständige HTML der sechs Schirme mit leerem, vollem und verwaistem Lernstand, vor und nach Eingaben, Prüfen, Aufgeben und „Neue Aufgabe“; nach jedem Umbau Zeichen für Zeichen gleich. Sie liegt nicht im Repo.
- 843 Tests zu Schirmen und Hülle nach jedem Umbau grün. In einer Testdatei änderte sich nur ein Name im Kommentar.
- Voller `check.sh`: ALLES GRÜN. Danach nur drei Kommentare; Typen, oxlint und dieselben 843 Tests grün. Bündel 553,08 kB (vorher 553,24). Funktionen über 50 Zeilen 17 statt 18, Grenze nachgezogen. Doppelter Code weiter 7 Stellen.
- Blindes Urteil (Sonnet, Fassungen vertauscht, Ziel unbekannt) zu den ersten vier Umbauten: jedes Mal klarer. Seine Rückfrage zu `istGefuellt` ist geklärt: Leerzeichen gelten weiter als leer.

## Bewusst gelassen
- Lösungsweg zum Aufklappen in Gantt und Netzplan: Einer steht offen, einer zu, und die Zeilen haben andere Abstände. Eine gemeinsame Fassung bräuchte für beides einen Schalter.
- `Simulation.tsx` (715 Zeilen) ist lang, aber schon in klare Teile gegliedert. Teilen allein macht sie nicht klarer.
- Tagesserie und `Rundenlauf` zeigen beide Karte und Fußzeile, die Tagesserie merkt sich aber den Lauf über einen Bereichswechsel. Zusammenlegen bräuchte Schalter.

## Offen (CK2b)
Noch nicht gelesen: die übrigen Dateien in `schirme/` (etwa Einstellungen, Statistik, Meldungsliste, Glossar, Spickzettel, Suche, Lernplan), dazu `huelle/`, `components/`, `daten/`.
