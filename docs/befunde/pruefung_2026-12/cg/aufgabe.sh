#!/usr/bin/env bash
# aufgabe.sh - Werkzeugtest CodeGraph: frische Kopie je Lauf und verborgener Test (AUFTRAG.md Abschnitt 12).
#   bash aufgabe.sh bau <nr> <mit|ohne> <kopie>   Kopie ausserhalb des Repos anlegen (ein Commit ohne Vorgeschichte, bei "mit" samt Index)
#   bash aufgabe.sh test <nr> <kopie>             verborgener Test, dann tsc und die betroffenen Tests; druckt je Zeile gruen oder rot
#   bash aufgabe.sh probe                         jede Aufgabe: vorher rot, mit der Musterloesung gruen
# Vorher aufbau.sh laufen lassen (CG_ZIEL = dessen Zielordner) und "npm ci" in neu/.
set -u
HIER="$(cd "$(dirname "$0")" && pwd)"; REPO="$(git -C "$HIER" rev-parse --show-toplevel)"
CG_ZIEL="${CG_ZIEL:-${TMPDIR:-/tmp}/cg_test}"
export CODEGRAPH_TELEMETRY=0 DO_NOT_TRACK=1
feld() { python3 -c 'import json,sys; a=[x for x in json.load(open(sys.argv[1]))["aufgaben"] if x["nr"]==int(sys.argv[2])][0]; v=a[sys.argv[3]]; print(" ".join(v) if isinstance(v,list) else v)' "$HIER/aufgaben.json" "$1" "$2"; }

bau() {
  local nr="$1" art="$2" ziel="$3"
  case "$ziel/" in "$REPO"/*) echo "ROT: Kopie liegt im Repo"; return 1 ;; esac
  [ -e "$ziel" ] && { echo "ROT: $ziel gibt es schon"; return 1; }
  cp -r "$CG_ZIEL/$art" "$ziel" && rm -rf "$ziel/.git" || return 1
  if [ -f "$HIER/aufgaben/$nr.start.patch" ]; then ( cd "$ziel" && patch -s -p1 < "$HIER/aufgaben/$nr.start.patch" ) || return 1; fi
  ln -s "$REPO/neu/node_modules" "$ziel/neu/node_modules"
  ( cd "$ziel" && git init -q && printf 'node_modules\n.codegraph\n' >> .git/info/exclude && git add -A &&
    git -c user.name=x -c user.email=x@localhost -c commit.gpgsign=false commit -q -m Stand ) || return 1
  if [ "$art" = mit ]; then ( cd "$ziel" && "$CG_ZIEL/werkzeug/node_modules/.bin/codegraph" sync -q ) || return 1; fi
  echo "bereit: $ziel"
}

test_() {
  local nr="$1" k="$2" ziel rc=0
  ziel="$(feld "$nr" testziel)"
  if [ "$nr" = 6 ]; then
    if node "$HIER/aufgaben/6.test.js" "$k" >/dev/null 2>&1; then echo "verborgen: gruen"; else echo "verborgen: rot"; rc=1; fi
  else
    cp "$HIER/aufgaben/$nr.test."ts* "$k/$ziel"
    if ( cd "$k/neu" && npx vitest run "${ziel#neu/}" >/dev/null 2>&1 ); then echo "verborgen: gruen"; else echo "verborgen: rot"; rc=1; fi
    rm -f "$k/$ziel"
  fi
  if ( cd "$k/neu" && npx tsc -b --noEmit >/dev/null 2>&1 ); then echo "tsc: gruen"; else echo "tsc: rot"; rc=1; fi
  # shellcheck disable=SC2046  # mehrere Pfade gewollt
  if ( cd "$k/neu" && npx vitest run $(feld "$nr" betroffen) >/dev/null 2>&1 ); then echo "betroffene Tests: gruen"; else echo "betroffene Tests: rot"; rc=1; fi
  return "$rc"
}

probe() {
  local nr t rc=0
  for nr in 1 2 3 4 5 6; do
    t="$(mktemp -d)/k"
    bau "$nr" ohne "$t" >/dev/null || { echo "Aufgabe $nr: Bau rot"; rc=1; continue; }
    echo "Aufgabe $nr vorher:  $(test_ "$nr" "$t" | tr '\n' ' ')"
    ( cd "$t" && patch -s -p1 < "$HIER/aufgaben/$nr.loesung.patch" ) || { echo "Loesung passt nicht"; rc=1; }
    echo "Aufgabe $nr nachher: $(test_ "$nr" "$t" | tr '\n' ' ')"
    rm -rf "$t"
  done
  return "$rc"
}

case "${1:-}" in bau) shift; bau "$@" ;; test) shift; test_ "$@" ;; probe) probe ;; *) sed -n 2,6p "$0"; exit 2 ;; esac
