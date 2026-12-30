#!/usr/bin/env bash
# tools/pfad_tor.sh - DARF AM PC DIE KURZE PRUEFUNG REICHEN? (Nutzer-Entscheid 30.12.2026, BUILD_LOG 460)
#   bash tools/pfad_tor.sh            rc 0 nur Werkzeug/Einstellung/Doku geaendert · 1 voller Lauf noetig (nennt die Pfade) · 2 nicht messbar
#   bash tools/pfad_tor.sh --probe    Faelle mit bekannter Antwort in einem Wegwerf-Repo
# ANLASS: Der volle Lauf dauert am PC gedrosselt rund 12 Minuten, `check.sh teil pruefung` 2, und GitHub faehrt den vollen Lauf
#   ohnehin vor jedem Merge (Pflicht-Check „check.sh (voll)“) und noch einmal vor der Auslieferung.
# Positivliste: Was hier nicht steht, braucht den vollen Lauf. Verglichen wird mit origin/main, also samt eigenen Commits.
set -u

erlaubt() { # $1 = Pfad
  case "$1" in
    # Daten und Teile, die Tests der App lesen, und die Pruefung selbst
    tools/batches/*|tools/schema/*|tools/umbau_laeufe.sh|tools/spiegel.sh|tools/work_dateien.sh|tools/waechter/4f_umbau.sh|tools/pfad_tor.sh|tools/check_stempel.sh) return 1 ;;
    tools/*) ! git grep -qF -e "$1" -- neu tests ;;                 # in App oder Tests genannt -> voll
    .github/*|.claude/*|aufgaben.json|_to_delete/*) return 0 ;;
    0[0-8]_*.md|99_*.md) return 1 ;;                                # Kurs und Spickzettel sind Inhalt der App
    regeln/*.md|entscheide/*.md) return 0 ;;
    */*) return 1 ;;
    *.md) return 0 ;;
    *) return 1 ;;
  esac
}

pruefe() {
  local liste f fremd=""
  git rev-parse -q --verify origin/main >/dev/null || { echo "origin/main fehlt - voller Lauf"; return 2; }
  liste="$(git -c core.quotePath=false diff --name-only --no-renames origin/main -- && git -c core.quotePath=false ls-files --others --exclude-standard)" \
    || { echo "Aenderungen nicht lesbar - voller Lauf"; return 2; }
  while IFS= read -r f; do
    [ -z "$f" ] || erlaubt "$f" || fremd="$fremd    $f"$'\n'
  done <<< "$liste"
  [ -z "$fremd" ] && return 0
  echo "voller Lauf noetig (bash check.sh), geaendert ist mehr als Werkzeug, Einstellung oder Doku:"; printf '%s' "$fremd" | head -10
  return 1
}

probe() {
  local hier falsch=0 n=0 rot=0 soll pfad rc
  hier="$(cd "$(dirname "$0")" && pwd)/pfad_tor.sh"
  PROBE_ORT="$(mktemp -d)"; trap 'cd /; rm -rf "$PROBE_ORT"' EXIT
  cd "$PROBE_ORT" || return 2
  git init -q . && git config user.email t@t && git config user.name t && git config core.autocrlf false && git config commit.gpgsign false
  mkdir -p neu/src tests tools
  echo 'lies("../../tools/geteilt.js")' > neu/src/a.test.ts; echo x > tools/geteilt.js; echo x > tools/allein.js; echo x > neu/src/b.ts
  git add -A && git commit -qm basis && git update-ref refs/remotes/origin/main HEAD
  fall() { # $1 soll-rc, $2 Name; Zustand steht schon im Baum, danach zurueck auf die Basis
    bash "$hier" >/dev/null 2>&1; rc=$?; n=$((n+1)); [ "$1" = 0 ] || rot=$((rot+1))
    [ "$rc" = "$1" ] || { falsch=$((falsch+1)); echo "FALSCH $2: rc $rc statt $1"; }
    git reset -q --hard origin/main && git clean -fdq
  }
  while read -r soll pfad; do
    n=$((n+1)); [ "$soll" = 0 ] || rot=$((rot+1)); rc=0; erlaubt "$pfad" || rc=1      # nur die Liste, ohne git-Umbau: schnell
    [ "$rc" = "$soll" ] || { falsch=$((falsch+1)); echo "FALSCH $pfad: rc $rc statt $soll"; }
  done <<'F'
0 tools/allein.js
0 tools/waechter/4e99_neu.sh
0 .github/dependabot.yml
0 .claude/settings.json
0 aufgaben.json
0 BUILD_LOG.md
0 regeln/git.md
1 tools/geteilt.js
1 tools/batches/neu.json
1 tools/schema/frage.schema.json
1 tools/umbau_laeufe.sh
1 tools/check_stempel.sh
1 check.sh
1 sollwerte.env
1 package-lock.json
1 wrangler.jsonc
1 neu/src/b.ts
1 v2/app-sw.js
1 pool/pool_m03.json
1 03_IT-Systeme.md
1 99_Spickzettel.md
1 docs/plan.md
1 tests/test_neu.js
F
  fall 0 "nichts geaendert"
  echo neu > tools/ungetrackt.sh; echo neu >> tools/allein.js; fall 0 "Werkzeug geaendert und neu"
  echo neu > neu/ungetrackt.ts; fall 1 "neue App-Datei, nicht hinzugefuegt"
  echo neu >> neu/src/b.ts; git commit -qam eigen; echo neu >> tools/allein.js; fall 1 "App-Datei schon committet"
  git mv neu/src/b.ts tools/b.ts; fall 1 "App-Datei nach tools/ verschoben"
  git rm -q neu/src/b.ts; fall 1 "App-Datei geloescht"
  git update-ref -d refs/remotes/origin/main; bash "$hier" >/dev/null 2>&1; rc=$?; n=$((n+1)); rot=$((rot+1))
  [ "$rc" = 2 ] || { falsch=$((falsch+1)); echo "FALSCH ohne origin/main: rc $rc statt 2"; }
  echo "[pfad_tor] $((n-falsch)) von $n Faellen, $rot muessen sperren"
  [ "$falsch" = 0 ]
}

if [ "${1:-}" = "--probe" ]; then probe; else cd "$(git rev-parse --show-toplevel)" && pruefe; fi
