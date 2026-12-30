#!/usr/bin/env bash
# tools/release_fest.sh [--probe] - VEROEFFENTLICHTE RELEASES WERDEN NIE GEAENDERT (T6, 30.12.2026, BUILD_LOG 455).
#   bash tools/release_fest.sh           sucht in *.yml, *.yaml, *.sh, *.ps1, *.bat Befehle, die ein Release aendern oder loeschen
#   bash tools/release_fest.sh --probe   Faelle mit bekannter Antwort, dazu tools/werkzeug_release.sh mit nachgestelltem gh
#   rc 0 sauber · 1 Befunde · 2 nichts geprueft
# ANLASS: Plugin und Training Shell werden vom Release auf mehreren PCs installiert. `gh release upload --clobber` tauschte
#   Dateien unter gleichem Namen aus. Mit GitHubs Schalter „unveraenderliche Releases" scheitert dieser Weg ohnehin.
# WO ER NICHTS MISST: Kommentare, Doku, Befehle aus Variablen, *.js und *.py, und was jemand von Hand auf GitHub tut.
set -u
cd "$(dirname "$0")/.." || exit 2
ICH=tools/release_fest.sh

# Liest stdin, schreibt „Zeile: Befund". Fortsetzungszeilen (\ am Ende) zaehlen zur ersten.
suche() {
  awk '
    { sub(/\r$/, ""); z = $0
      if (z ~ /^[ \t]*(#|::|[Rr][Ee][Mm][ \t])/) z = ""
      sub(/[ \t]#[ \t].*$/, "", z)
      if (offen) text = text " " z; else { text = z; nr = NR }
      offen = (text ~ /\\$/); if (offen) { sub(/\\$/, "", text); next }
      melde() }
    END { if (offen) melde() }
    function melde() {
      if (text ~ /gh(\.exe)?[ \t]+release[ \t]+(upload|delete|delete-asset)([ \t]|$)/) print nr ": aendert oder loescht ein Release"
      else if (text ~ /gh(\.exe)?[ \t]+api[ \t].*releases/ && text ~ /(-X|--method)[ \t=]*"?(PATCH|PUT|DELETE|POST)/) print nr ": aendert ein Release ueber die API"
    }'
}

hauptlauf() {
  local n=0 befunde="" f b MIT_GH
  # Ein grep ueber alle statt einer je Datei; Zeilen, die mit \ enden, zaehlen mit (der Rest steht dann darunter).
  MIT_GH=$'\n'$(git grep --untracked -lE 'gh(\.exe)?[[:space:]]+(release|api|\\)' -- '*.yml' '*.yaml' '*.sh' '*.ps1' '*.bat')$'\n'
  while IFS= read -r f; do
    [ -f "$f" ] && [ "$f" != "$ICH" ] || continue
    n=$((n + 1))
    case "$MIT_GH" in *$'\n'"$f"$'\n'*) ;; *) continue ;; esac
    b=$(suche < "$f" | sed "s|^|  - $f:|"); [ -z "$b" ] || befunde="$befunde$b"$'\n'
  done < <(git ls-files --cached --others --exclude-standard -- '*.yml' '*.yaml' '*.sh' '*.ps1' '*.bat')
  [ "$n" -ge 20 ] || { echo "FEHLER nur $n Skripte gefunden - nichts geprueft"; return 2; }
  if [ -n "$befunde" ]; then printf 'Release wird nachtraeglich geaendert:\n%s' "$befunde"; return 1; fi
  echo "$n Skripte, kein Befehl aendert ein veroeffentlichtes Release"
}

FALSCH=0; ALLE=0; ROT=0
text_fall() {   # <soll: rot|frei> <text>
  local ist=frei; [ -z "$(printf '%s\n' "$2" | suche)" ] || ist=rot
  ALLE=$((ALLE + 1)); [ "$1" = frei ] || ROT=$((ROT + 1))
  [ "$ist" = "$1" ] || { FALSCH=$((FALSCH + 1)); echo "FALSCH $2: erwartet $1, ist $ist"; }
}

# Nachgestelltes gh: ANTWORT = fehlt | stumm | „<isDraft> <Zahl der Signaturen>"; ein Workflow-Start wird sichtbar gemeldet.
gh() {
  case "$1 $2" in
    "release view")
      case "$ANTWORT" in
        fehlt) echo "release not found" >&2; return 1 ;;
        stumm) echo "error connecting to api.github.com" >&2; return 1 ;;
      esac
      printf '%s\nText\nFINGERABDRUCK: %s\n' "$ANTWORT" "$ABDRUCK" ;;
    "workflow run") echo "WORKFLOW-START" >&2 ;;
    *) echo "unerwarteter gh-Aufruf: $*" >&2; return 9 ;;
  esac
}
# Kein Netz, sauberer Baum: nur die Lage des Releases zaehlt.
git() { case "$1" in fetch | status | log) ;; *) command git "$@" ;; esac; }
# Der Fingerabdruck selbst ist hier nicht der Pruefling: fester Wert statt rund 60 Prozesse je Lauf.
bash() { case "$1" in tools/plugin/ordnerhash.sh) echo 12345678 ;; *) command bash "$@" ;; esac; }

lauf_fall() {   # <nr> <Modus oder -> <Antwort> <Abdruck> <soll rc> <Text, der vorkommen muss> <soll: start|kein>
  local aus rc start=kein modus=()
  [ "$2" = - ] || modus=("$2")
  aus=$(ANTWORT=$3 ABDRUCK=$4 GITHUB_OUTPUT='' bash tools/werkzeug_release.sh "${modus[@]}" 2>&1); rc=$?
  case "$aus" in *WORKFLOW-START*) start=start ;; esac
  if [ "$rc" = "$5" ] && [ "$start" = "$7" ] && case "$aus" in *"$6"*) true ;; *) false ;; esac; then echo gut
  else echo "FALSCH werkzeug_release.sh $2 bei „$3\": erwartet rc $5, „$6\", $7; ist rc $rc, $start: $(printf '%s' "$aus" | tr '\n' ' ' | cut -c1-200)"; fi > "$TMP/$1"
}

probe() {
  text_fall rot  'gh release upload v1 --clobber x'
  text_fall rot  'gh release upload v1 x'
  text_fall rot  'if x; then gh release delete v1 -y; fi'
  text_fall rot  'gh release delete-asset v1 datei'
  text_fall rot  $'gh release \\\n  upload v1 datei'
  text_fall rot  'gh api -X DELETE repos/a/b/releases/assets/1'
  text_fall rot  'gh api repos/a/b/releases/1 --method PATCH -f body=x'
  text_fall frei 'gh release create v1 --notes-file n.md a b'
  text_fall frei 'gh release view v1 --json assets'
  text_fall frei 'gh api repos/a/b/releases'
  text_fall frei '# gh release upload v1 datei'
  text_fall frei 'echo x # gh release delete v1'

  TMP=$(mktemp -d) || return 2
  trap 'rm -rf "$TMP"' EXIT
  export -f gh git bash
  local fp i
  fp=$(ANTWORT="false 1" ABDRUCK=x bash tools/werkzeug_release.sh --pruefe 2>&1 | sed -n "s/.*Repo: '\([^']*\)'.*/\1/p")
  [ -n "$fp" ] || { echo "FEHLER Fingerabdruck nicht lesbar - nichts geprueft"; return 2; }
  # Unabhaengig voneinander, darum gleichzeitig.
  lauf_fall 1  --zustand fehlt     "$fp" 0 "FEHLT" kein &
  lauf_fall 2  --zustand "false 1" "$fp" 0 "ok " kein &
  lauf_fall 3  --zustand "false 0" "$fp" 1 "UNSIGNIERT" kein &
  lauf_fall 4  --zustand "true 1"  "$fp" 1 "ENTWURF" kein &
  lauf_fall 5  --zustand "false 1" anders 1 "VERALTET" kein &
  lauf_fall 6  --zustand stumm     "$fp" 2 "STUMM" kein &
  lauf_fall 7  --pruefe  fehlt     "$fp" 1 "FEHLT" kein &
  lauf_fall 8  --pruefe  "false 1" "$fp" 0 "ok " kein &
  lauf_fall 9  -         fehlt     "$fp" 0 "gestartet" start &
  lauf_fall 10 -         "false 0" "$fp" 1 "UNSIGNIERT" kein &
  lauf_fall 11 -         "true 0"  "$fp" 1 "ENTWURF" kein &
  lauf_fall 12 -         stumm     "$fp" 2 "STUMM" kein &
  wait
  for i in 1 2 3 4 5 6 7 8 9 10 11 12; do
    ALLE=$((ALLE + 1)); case "$i" in 3 | 4 | 5 | 6 | 10 | 11 | 12) ROT=$((ROT + 1)) ;; esac
    [ "$(cat "$TMP/$i" 2>/dev/null)" = gut ] || { FALSCH=$((FALSCH + 1)); cat "$TMP/$i" 2>/dev/null || echo "FALSCH Lauf $i ohne Ergebnis"; }
  done
  echo "[release_fest] $((ALLE - FALSCH)) von $ALLE Faellen, $ROT muessen rot sein"
  [ "$FALSCH" -eq 0 ]
}

if [ "${1:-}" = --probe ]; then probe; else hauptlauf; fi
