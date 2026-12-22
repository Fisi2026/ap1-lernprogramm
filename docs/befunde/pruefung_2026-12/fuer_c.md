# Für Spur C

Eine Zeile je Punkt: Paket, Datei, was fehlt. Kontroll-Pakete arbeiten die Liste ab und hängen unten „erledigt: …“ an; bestehende Zeilen nie ändern.
- simtypen.ts Zeile 21: Kommentar berichtigen, die 6 Struktogramm-/PAP-Fragen sind AP1 mit `ap1` 1, nur nicht in der Simulation (FQ-1, zweiter Entscheid).
- PR1: `puls.sh` Zeilen 8 und 10: `shellcheck` meldet SC2329 und SC2034, dadurch steigt die Ratsche `shellcheck` in `tools/qualitaet_ratsche.py` von 0 auf 2 (gemessen 22.12.2026). `# shellcheck disable=` ergänzen.
