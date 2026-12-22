# Für Spur C

Eine Zeile je Punkt: Paket, Datei, was fehlt. Kontroll-Pakete arbeiten die Liste ab und hängen unten „erledigt: …“ an; bestehende Zeilen nie ändern.
- simtypen.ts Zeile 21: Kommentar berichtigen, die 6 Struktogramm-/PAP-Fragen sind AP1 mit `ap1` 1, nur nicht in der Simulation (FQ-1, zweiter Entscheid).
- PR1: `puls.sh` Zeilen 8 und 10: `shellcheck` meldet SC2329 und SC2034, dadurch steigt die Ratsche `shellcheck` in `tools/qualitaet_ratsche.py` von 0 auf 2 (gemessen 22.12.2026). `# shellcheck disable=` ergänzen.
- SE1–SE4: `neu/src/huelle/schnappschuss.jsdom.test.tsx`: 6 Schnappschüsse zeigen die alte Stufe (M01-003, M04-052, M03-622, M01-987, Bereiche „ueben“ und „unterricht“). Nach dem Lesen des Diffs erneuern, die Stufen sind gewollt geändert.
