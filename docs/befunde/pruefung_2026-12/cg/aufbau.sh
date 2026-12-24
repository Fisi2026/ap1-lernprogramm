#!/usr/bin/env bash
# aufbau.sh - Werkzeugtest CodeGraph (AUFTRAG.md Abschnitt 12): zwei gleiche Kopien des Zweigs ausserhalb des Repos.
#   bash docs/befunde/pruefung_2026-12/cg/aufbau.sh [zielordner]
# Ergebnis: <ziel>/mit (mit Index), <ziel>/ohne, <ziel>/werkzeug (npm-Paket). Nie "codegraph install": das schreibt in Einstellungen.
# Die Kopien stehen auf einem Commit VOR dem Ordner cg/, damit kein Lauf die Loesungen sieht.
set -eu
COMMIT=c727d7dda810ca5856cce9803662c164943c5c96
FASSUNG=1.6.7
REPO="$(git rev-parse --show-toplevel)"
ZIEL="${1:-${TMPDIR:-/tmp}/cg_test}"
case "$ZIEL/" in "$REPO"/*) echo "ROT: Ziel liegt im Repo"; exit 1 ;; esac
git -C "$REPO" cat-file -e "$COMMIT^{commit}" 2>/dev/null || git -C "$REPO" fetch -q --unshallow origin pruefung/2026-12
export CODEGRAPH_TELEMETRY=0 DO_NOT_TRACK=1
mkdir -p "$ZIEL"
for art in mit ohne; do
  [ -d "$ZIEL/$art" ] && { echo "$art steht schon"; continue; }
  git clone -q --no-hardlinks --no-checkout "$REPO" "$ZIEL/$art"
  git -C "$ZIEL/$art" checkout -q --detach "$COMMIT"
  git -C "$ZIEL/$art" remote remove origin
done
[ -x "$ZIEL/werkzeug/node_modules/.bin/codegraph" ] || npm install --silent --no-audit --no-fund --prefix "$ZIEL/werkzeug" "@colbymchenry/codegraph@$FASSUNG"
cd "$ZIEL/mit"
[ -d .codegraph ] || "$ZIEL/werkzeug/node_modules/.bin/codegraph" init --local-only
"$ZIEL/werkzeug/node_modules/.bin/codegraph" status
