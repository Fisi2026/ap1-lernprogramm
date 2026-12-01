# E087 – AP1-Wichtigkeit nur, wo der AP1-Katalog den Stoff selbst nennt; Löschung unter Wächter-Minimum → neu schreiben
**Status:** angenommen (30.11.2026, Nutzer, AskUserQuestion) · **Quelle:** BUILD_LOG 328

## Kontext
In der M08-Runde gab die angenommene Bewertung sechs Fragen zu Anfrage/Angebot (M08-362–367, `pruefungsteil` AP2, Gebiet B3)
AP1 = 1. `tools/wichtigkeit.py` lehnte das nach E085 Regel 3 ab (ap1 > 0 → AP1). Gemessen: Katalog Teil 1 nennt „Angebote …
einholen und bewerten … Konditionen vergleichen“ (OCR Z. 618–627, Abschnitt „Beurteilen marktgängiger IT-Systeme“) und
„Angebote unterbreiten“ (Z. 475). Zweitens hätte das Löschen der Dublette M08-344 `tests/test_matrix.js` (≥ 25 matrix-Fragen) rot gemacht.

## Entscheid
1. AP1 ≥ 1 bekommt eine Frage nur, wenn der AP1-Katalog genau ihren Stoff nennt – nicht über einen Nachbarbegriff (hier:
   „Angebote einholen und bewerten“ = Angebotsvergleich, nicht BGB-Bindung). Die Themen-Gebiete in `neu/src/kern/tabellen/gebiete.ts`
   (z. B. M08 → B3 seit 04.08.) gelten weiter; eine Umstellung auf AP1 wäre ein eigener Entscheid mit Kernänderung. 362–367: AP1 = 0.
   (Erster Anlauf AP1/A2 am 30.11. gebaut, vom vollen `check.sh` verworfen: validate_pool Gebiet ≠ Soll, Tagesserie-Tests.)
2. Würde eine Löschung einen Wächter-Mindestwert unterschreiten, wird die Frage neu geschrieben statt gelöscht (hier 344 als
   Rechtsformen-Matrix), nicht die Schwelle gesenkt. Bestands-Untergrenzen je Gebiet (`neu/src/daten/bestand.test.ts`) sinken dagegen
   mit genehmigten Löschungen mit (B3 103 → 91).

## Folgen
Gilt für Q3–Q8 (E086).
