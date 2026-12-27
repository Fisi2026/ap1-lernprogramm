# E099 – Alte Schnappschuss-Dateien und Einmal-Skripte löschen
**Status:** angenommen (25.12.2026, Nutzer) · **Quelle:** Freigabeseite der großen Prüfung, Nr. 15; ersetzt E043

## Kontext
`tools/schnappschuss.js` und `tools/dom_referenz.json` prüften nur die Oberfläche der alten App und liefen seit September nicht mehr (E043).
Dazu lagen 51 Einmal-Dateien in `tools/`, die niemand aufruft (Liste und Probe: `docs/befunde/pruefung_2026-12/funde/WK2.md`).
Am 26.12.2026 mit `git grep` nachgemessen: kein Aufruf in Skripten, Tests oder CI, nur Erwähnungen in Texten.

## Entscheid
Beide Dateien und die 51 Einmal-Dateien werden gelöscht, darunter `tools/archiv/` und `tools/rotationen/`.
Das hebt auch den Satz „NICHT LÖSCHEN“ in der früheren `tools/archiv/README.md` auf.

## Folgen
- Alles bleibt im Git-Verlauf erreichbar, zuletzt im Stand v2.15.0.
- Die Struktur der neuen App prüft weiter `neu/src/huelle/schnappschuss.jsdom.test.tsx`.
- Ältere Protokolle, Entscheide und Belege nennen die gelöschten Pfade weiter; sie werden nicht umgeschrieben.
