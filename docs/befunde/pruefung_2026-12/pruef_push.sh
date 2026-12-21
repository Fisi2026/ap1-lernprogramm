#!/usr/bin/env bash
# Vor jedem Push des Sammelzweigs: Geheimnisse, Veroeffentlichung, Pool-Aufbau. rc 0 = pushen erlaubt.
#   bash docs/befunde/pruefung_2026-12/pruef_push.sh
set -u
cd "$(dirname "$0")/../../.." || exit 1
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
exit "$FEHLER"
