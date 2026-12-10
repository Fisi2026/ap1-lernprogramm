# Messung SVG-Schriftgröße bei 1024 px (Leitung 39, 10.12.2026)

Live-Seite `https://ap1-lernprogramm.fisi2026lernapp.workers.dev/#frage=<ID>`, eingebauter Browser, Viewport 1024×768.
Grundmenge: alle 96 Pool-Fragen mit `<svg` (Skript über `pool/pool_*.json`). Gemessen je sichtbarem `svg text`:
`computed font-size × |getScreenCTM()|` (gerenderte Schriftgröße in px).
Gegenprobe: M01-481/M01-486 = 5,7 px wie in `befund_P4.md`.

Bildbreite bei 1024 px: ~415 px Spalte (M04-119: 416 px bei viewBox 800 → Faktor 0,52; M03-994: 373 px bei viewBox 300 → 1,24).
Statische Näherung für einen Wächter ohne Browser: `font-size × 415 / viewBox-Breite`.

**Ergebnis: 31 von 96 Fragen haben Text unter 9 px**, 15 davon unter 7 px.

| kleinste Schrift | Fragen |
|---|---|
| < 6 px | M04-119 (4,7), M01-113 (5,5), M01-485 (5,5), M01-481/482/484/486/487 (5,7), M04-485 (5,9) |
| 6–7 px | M03-851 (6,3), M07-009 (6,5), M07-117 (6,5), M03-118 (6,9), M04-486 (6,9), M07-411 (6,9) |
| 7–9 px | M01-002 (7,1), M05-009 (7,1), M06-019 (7,1), M02-117 (7,3), M07-410 (7,4), M03-483 (7,6), M01-512 (7,7), M03-313 (7,7), M08-335 (7,7), M06-120 (7,8), M07-488 (8,0), M03-056 (8,2), M04-591 (8,2), M01-054 (8,9), M01-511 (8,9), M04-016 (8,9) |

In befund_P4.md standen davon 7 (Stichprobe 250): M01-481, M01-486, M05-009, M02-117, M08-335, M04-591, M01-054 – die setzt Sitzung Pool D um.
Rohdaten: Ausgabe des Messskripts im Chat der Leitung 39 (alle 96 IDs mit Textanzahl, kleinster Größe, Anzahl < 9 px).
