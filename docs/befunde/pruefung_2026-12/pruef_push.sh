#!/usr/bin/env bash
# Vor jedem Push des Sammelzweigs: Geheimnisse, Veroeffentlichung, Pool-Aufbau. rc 0 = pushen erlaubt.
#   bash docs/befunde/pruefung_2026-12/pruef_push.sh
set -u
cd "$(dirname "$0")/../../.." || exit 1
python3 docs/befunde/pruefung_2026-12/lauf.py --probe || { echo "[FEHLER] Stand-Dateien oder aenderungen.txt fehlerhaft (lauf.py --probe)"; exit 1; }
FEHLER=0
ok() { echo "[ok] $*"; }
melde() { echo "[FEHLER] $*"; FEHLER=1; }
lauf() {
  # shellcheck disable=SC1090
  . "$1"
}
for w in tools/waechter/4e13_geheimnisse.sh tools/waechter/4e14_veroeffentlichung.sh; do
  if [ -f "$w" ]; then lauf "$w"; else melde "$w fehlt"; fi
done
if node -e 'const r=require("./tools/pool_laden.js").laden();const i=r.fragen.map(f=>f.id);if(new Set(i).size!==i.length||i.length<1400)process.exit(1);console.log("[ok] Pool ladbar, "+i.length+" Fragen, IDs eindeutig")'; then :; else melde "Pool nicht ladbar oder IDs doppelt"; fi
# Lauf 1 hat F007 mit roter Suite test_matrix gepusht (22.12.2026): Pool geaendert -> Suiten fahren.
if ! git diff --quiet "${BASIS:-origin/pruefung/2026-12}" -- pool; then
  AUS="$(bash tools/suite.sh didaktik matrix gantt freitext wirtschaft 2>&1)"; RC=$?
  if [ "$RC" -eq 0 ]; then ok "Suiten zum Pool gruen"; else printf '%s\n' "$AUS" | grep -E 'FEHLER|rc=[1-9]|⚠️' | head -20; melde "Suiten zum Pool rot (rc $RC)"; fi
fi
exit "$FEHLER"
