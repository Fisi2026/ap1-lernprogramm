#!/usr/bin/env bash
# tools/hauptordner.sh [--zieh|--probe] - DER HAUPTORDNER BLEIBT NICHT STILL ZURUECK (30.12.2026, BUILD_LOG 457).
#   bash tools/hauptordner.sh           meldet, was im Hauptordner veraltet ist (Stand, Einstellungen, Pakete); aendert nichts
#   bash tools/hauptordner.sh --zieh    zieht ihn aus einem Worktree heraus auf origin/main nach (ruft gitc.sh nachziehen)
#   bash tools/hauptordner.sh --probe   Faelle mit bekannter Antwort in Wegwerf-Repos
#   rc 0 aktuell / nachgezogen / nichts zu tun · 1 veraltet oder nicht nachgezogen (Grund in der Ausgabe) · 2 nichts geprueft
# ANLASS: Die Claude-App nimmt `permissions.deny` aus dem HAUPTORDNER, auch in Worktree-Sitzungen (gemessen 30.12.2026:
#   Probedatei lesbar, Hauptordner nachgezogen, dieselbe Datei in derselben Sitzung gesperrt). Er lag 17 Commits zurueck.
# NACHGEZOGEN wird nur ohne Verlust: Zweig main, keine geaenderten verfolgten Dateien, kein check.sh dort am Laufen,
#   und main ist Vorgaenger von origin/main oder traegt denselben Baum (Squash).
# origin/main ist der zuletzt geholte Stand: vorher `git fetch` (gitc.sh nachziehen tut das).
set -u
cd "$(dirname "$0")/.." || exit 2

# Wenige Prozesse: am Windows-PC kostet jeder git-Start rund 0,1 s, darum fragt ein rev-parse mehreres auf einmal.
haupt() { read -r _ H < <(git worktree list --porcelain) && [ -n "$H" ]; }   # setzt H (erster Eintrag = Hauptordner)

laeuft_check() {   # <ordner> - faehrt dort gerade ein check.sh? (Sperre aus tools/check_sperre.sh, verwaiste zaehlt nicht)
  # shellcheck source=tools/check_sperre.sh
  . tools/check_sperre.sh
  [ -d "$SPERRE_DIR" ] && ! _sperre_verwaist >/dev/null && [ "$(_sperre_feld baum)" = "$(cd "$1" && pwd)" ]
}

vor() {   # <ordner> <ziel> - ohne Verlust auf <ziel>; rc 1 = eigene Commits oder git lehnt ab (z. B. fremde Datei im Weg)
  git -C "$1" merge -q --ff-only "$2" >/dev/null 2>&1 && return 0   # lehnt eigene Commits und fremde Dateien selbst ab
  gleich "$1" "$2" && git -C "$1" reset -q --keep "$2"               # Squash: andere SHA, gleicher Inhalt
}
gleich() {   # <ordner> <rev> - traegt HEAD dort denselben Baum wie <rev>?
  local x y; { read -r x; read -r y; } < <(git -C "$1" rev-parse "HEAD^{tree}" "$2^{tree}") && [ -n "$y" ] && [ "$x" = "$y" ]
}

zieh() {
  local H="" hier="" ich="" o="" ist zweig grund=""
  haupt || { echo "[hauptordner] ⛔ kein Hauptordner gefunden - nichts geprueft" >&2; return 2; }
  { read -r hier; read -r ich; read -r o; } < <(git rev-parse --show-toplevel HEAD origin/main 2>/dev/null)
  [[ "$o" =~ ^[0-9a-f]{40,}$ ]] || { echo "[hauptordner] ⛔ origin/main unbekannt - nichts geprueft" >&2; return 2; }
  [ "$H" != "$hier" ] || return 0                             # im Hauptordner selbst macht es gitc.sh nachziehen
  # Der eigene Worktree-Zweig: auch nach einem Squash (gleicher Baum). Eigene Arbeit bleibt stehen.
  if [ "$ich" != "$o" ]; then
    zweig="$(git branch --show-current)"
    if [ -n "$zweig" ] && vor "$hier" "$o"; then echo "[hauptordner] eigener Zweig $zweig -> ${o:0:7}"; fi
  fi
  { read -r ist; read -r zweig; } < <(git -C "$H" rev-parse HEAD --abbrev-ref HEAD)
  [ "$ist" != "$o" ] || return 0
  if [ "$zweig" != main ]; then grund="steht auf $zweig, nicht auf main"
  elif [ -n "$(git -C "$H" status --porcelain --untracked-files=no)" ]; then grund="ungespeicherte Aenderungen"
  elif laeuft_check "$H"; then grund="dort laeuft gerade check.sh"
  elif ! vor "$H" "$o"; then grund="eigene Commits oder eine fremde Datei im Weg"; fi
  if [ -n "$grund" ]; then echo "[hauptordner] ⛔ $H NICHT nachgezogen: $grund" >&2; return 1; fi
  echo "[hauptordner] $H -> ${o:0:7} nachgezogen"
}

pruefe() {
  local H="" d grund rc=0
  if ! haupt || ! git -C "$H" rev-parse -q --verify origin/main >/dev/null; then echo "⚠️ Hauptordner oder origin/main unbekannt - nicht geprueft"; return 2; fi
  if ! gleich "$H" origin/main && ! git -C "$H" merge-base --is-ancestor origin/main HEAD; then
    echo "⚠️ Hauptordner $(git -C "$H" rev-list --count HEAD..origin/main) Commit(s) zurueck: $H - bash tools/gitc.sh nachziehen (nennt den Grund, wenn es nicht geht)"; rc=1
  fi
  if ! git -C "$H" diff --quiet origin/main -- .claude/settings.json; then
    echo "⚠️ .claude/settings.json im Hauptordner weicht von origin/main ab - Leseregeln wirken nur in der Fassung von DORT"; rc=1
  fi
  for d in . neu .tooling; do
    [ -f "$H/$d/package-lock.json" ] || continue
    grund="$(node tools/lock_passt.js "$H/$d")" || { echo "⚠️ Pakete im Hauptordner ($d) passen nicht zum Lockfile: ${grund%%:*} - dort bash tools/einrichten.sh"; rc=1; }
  done
  [ "$rc" -ne 0 ] || echo "Hauptordner aktuell (Stand, Einstellungen, Pakete)"
  return "$rc"
}

# ---------------------------------------------------------------- Probe ----
# Wegwerf-Repos: Hauptordner H und Worktree W stehen auf A, origin/main auf B (aendert a.txt, neu: neu.txt).
vorlage() {   # einmal bauen, je Fall kopieren (origin relativ, damit die Kopie ihr eigenes o.git trifft)
  mkdir -p "$TMP/vorlage" && cd "$TMP/vorlage" || return 1
  git init -q --bare -b main o.git && git clone -q o.git H 2>/dev/null && git -C H remote set-url origin ../o.git
  mkdir -p H/tools H/.claude
  cp "$QUELLE"/{gitc,hauptordner,check_sperre}.sh "$QUELLE/lock_passt.js" H/tools/
  echo alt > H/a.txt; echo '{"deny":1}' > H/.claude/settings.json; echo _to_delete/ > H/.gitignore
  git -C H add -A && git -C H commit -qm A
  echo neu > H/a.txt; echo neu > H/neu.txt
  git -C H add -A && git -C H commit -qm B && git -C H push -q -u origin main
  B=$(git -C H rev-parse HEAD); A=$(git -C H rev-parse HEAD~1)
  git -C H reset -q --hard "$A" && cd "$QUELLE/.." || return 1
}
aufbau() {   # <ordner>
  cp -R "$TMP/vorlage" "$1" && cd "$1" && git -C H worktree add -q -b zweig "$PWD/W" 2>/dev/null
}
gleicher_baum() { git -C "$1" commit-tree "$B^{tree}" -p "$A" -m Squash; }   # andere SHA, Inhalt von B

fall() {   # <nr> <vorbereitung> <soll H: A|B|eigen> <soll W: A|B|eigen> <soll rc der Meldung danach> <Text in der Ausgabe>
  local aus rc h w halter=""
  aufbau "$TMP/$1" || { echo "Aufbau gescheitert"; return; }
  export CHECK_SPERRE_DIR="$PWD/sperre"
  case "$2" in
    geaendert) echo fremd > H/a.txt ;;
    zweig) git -C H checkout -q -b anderer ;;
    eigener) echo eigen > H/x.txt; git -C H add x.txt; git -C H commit -qm eigen ;;
    squash) git -C H reset -q --hard "$(gleicher_baum H)" ;;
    kollision) echo fremd > H/neu.txt ;;
    laeuft) bash -c 'sleep 60; :' & halter=$!; mkdir sperre
      printf 'pid=%s\nwinpid=%s\nmodus=voll\nbaum=%s\n' "$halter" "$(cat "/proc/$halter/winpid" 2>/dev/null || echo "$halter")" "$(cd H && pwd)" > sperre/halter ;;
    regeln) git -C H merge -q --ff-only origin/main; echo '{}' > H/.claude/settings.json ;;
    pakete) echo '{"packages":{}}' > H/package-lock.json ;;
    w_squash) git -C W reset -q --hard "$(gleicher_baum W)" ;;
    w_eigen) echo eigen > W/x.txt; git -C W add x.txt; git -C W commit -qm eigen ;;
  esac
  # Drei Faelle laufen ueber gitc.sh (Aufrufkette samt fetch), die uebrigen direkt: am PC kostet jeder Prozess rund 40 ms.
  case "$2" in rueckstand | eigener | w_squash) aus="$(bash W/tools/gitc.sh nachziehen 2>&1)" ;; *) aus="$(bash W/tools/hauptordner.sh --zieh 2>&1)" ;; esac
  aus="$aus $(bash W/tools/hauptordner.sh 2>&1)"; rc=$?
  [ -z "$halter" ] || kill "$halter" 2>/dev/null
  { read -r h; read -r w; } < <(git -C H rev-parse HEAD zweig)   # nach der Meldung: sie darf nichts aendern
  case "$h" in "$A") h=A ;; "$B") h=B ;; *) h=eigen ;; esac
  case "$w" in "$A") w=A ;; "$B") w=B ;; *) w=eigen ;; esac
  case "$2" in geaendert) [ "$(cat H/a.txt)" = fremd ] || h=VERLUST ;; kollision) [ "$(cat H/neu.txt)" = fremd ] || h=VERLUST ;; esac
  if [ "$h $w $rc" = "$3 $4 $5" ] && case "$aus" in *"$6"*) true ;; *) false ;; esac; then echo gut
  else echo "FALSCH $2: erwartet H=$3 W=$4 rc $5 „$6\"; ist H=$h W=$w rc $rc: $(printf '%s' "$aus" | tr '\n' ' ' | cut -c1-400)"; fi
}

probe() {
  local i=0 falsch=0 z
  QUELLE="$PWD/tools"; TMP=$(mktemp -d) || return 2
  trap 'rm -rf "$TMP"' EXIT
  export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1 GIT_AUTHOR_NAME=p GIT_AUTHOR_EMAIL=p@x GIT_COMMITTER_NAME=p GIT_COMMITTER_EMAIL=p@x
  vorlage || { echo "FEHLER Vorlage nicht gebaut - nichts geprueft"; return 2; }
  # <vorbereitung>|<H danach>|<W danach>|<rc der Meldung>|<Text>. Unabhaengig voneinander, darum gleichzeitig.
  while IFS='|' read -r v h w rc text; do
    i=$((i + 1)); (fall "$i" "$v" "$h" "$w" "$rc" "$text" > "$TMP/$i.txt" 2>&1) &
  done <<'FAELLE'
rueckstand|B|B|0|Hauptordner aktuell
geaendert|A|B|1|ungespeicherte
zweig|A|B|1|steht auf anderer
eigener|eigen|B|1|eigene Commits
squash|B|B|0|Hauptordner aktuell
kollision|A|B|1|1 Commit(s) zurueck
laeuft|A|B|1|check.sh
regeln|B|B|1|settings.json
pakete|B|B|1|Pakete
w_squash|B|B|0|Hauptordner aktuell
w_eigen|B|eigen|0|Hauptordner aktuell
FAELLE
  wait
  for ((z = 1; z <= i; z++)); do [ "$(cat "$TMP/$z.txt" 2>/dev/null)" = gut ] || { falsch=$((falsch + 1)); cat "$TMP/$z.txt"; }; done
  echo "[hauptordner] $((i - falsch)) von $i Faellen, 7 muessen rot sein"
  [ "$i" -gt 0 ] && [ "$falsch" -eq 0 ]
}

case "${1:-}" in
  --probe) probe ;;
  --zieh) zieh ;;
  "") pruefe ;;
  *) echo "Aufruf: bash tools/hauptordner.sh [--zieh|--probe]" >&2; exit 2 ;;
esac
