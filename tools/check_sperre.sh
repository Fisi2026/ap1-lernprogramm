#!/usr/bin/env bash
# tools/check_sperre.sh - RECHNERWEITE Sperre fuer check.sh (A100, 08.12.2026).
#   Wird von check.sh GESOURCT:  . tools/check_sperre.sh; sperre_nehmen "<modus>"; ... sperre_frei
#   Einzeln:  bash tools/check_sperre.sh --stand   zeigt den Halter (rc 0 frei, 1 belegt)
#             bash tools/check_sperre.sh --probe   9 bekannte Faelle in einer Wegwerf-Sperre (rc 0 nur bei 9/9)
#
# WARUM: Mehrere Sitzungen laufen in eigenen Worktrees auf DIESEM PC (12 Kerne). Jeder volle check.sh faehrt
#   nproc+1 jsdom-Suiten parallel plus vitest im Hintergrund, teilt sich den Spiegel /tmp/ap1_tooling_<uid> und
#   raeumt vor den Suiten mit `pkill -f "node test_"` - zwei gleichzeitige Laeufe stoeren sich gegenseitig
#   (gemessen 08.12.: CPU-Last 100 % bei fuenf parallelen Worktree-Sitzungen; regeln/messen.md 14.10.: vitest
#   unter Fremdlast 332 statt ~90 s, ein Timeout). Der zweite Lauf WARTET deshalb und sagt, auf wen.
# ORT: /tmp/ap1_check_sperre_<uid> - ausserhalb aller Worktrees (Git Bash: /tmp = %TEMP% des Benutzers, fuer
#   alle Worktrees derselbe Ordner). mkdir ist atomar: wer es anlegt, haelt die Sperre.
# VERWAIST: Halter-Datei traegt MSYS-PID und Windows-PID. Lebt der Windows-Prozess nicht mehr (ps -W), ist ein
#   Halter ueber CHECK_SPERRE_MAX s alt (PID-Wiederverwendung) oder fehlt die Halter-Datei ueber 30 s lang
#   (Absturz zwischen mkdir und Schreiben), wird die Sperre uebernommen - mit Meldung.
# SCHALTER: CHECK_SPERRE=0 schaltet sie ab (CI setzt CI=true -> dort ohnehin aus: ein Runner, ein Lauf) ·
#   CHECK_SPERRE_DIR Ort · CHECK_SPERRE_WARTEN Hoechstwartezeit s (1800; gemessen 08.12.: ein voller Lauf 220 s bei 10 % CPU, einer mit Scan-Ballast 799 s) · CHECK_SPERRE_MAX Hoechstalter s (3600).
# GESCHACHTELT: ein check.sh, der aus einem sperrenden check.sh heraus startet, erbt CHECK_SPERRE_INHABER und
#   wartet nicht auf sich selbst.
# GRENZE: im block-Modus gilt die Sperre je Aufruf, nicht ueber start..ende (der Modus ist fuer die Sandbox, nicht fuer den PC).
SPERRE_DIR="${CHECK_SPERRE_DIR:-/tmp/ap1_check_sperre_$(id -u 2>/dev/null || echo 0)}"
SPERRE_GENOMMEN=0

_sperre_winpid(){ cat "/proc/$1/winpid" 2>/dev/null || echo "$1"; }
_sperre_lebt(){ # $1 = Windows-PID -> rc 0, wenn der Prozess laeuft
  [ -n "$1" ] || return 1
  if ps -W >/dev/null 2>&1; then ps -W 2>/dev/null | awk -v p="$1" 'NR>1 && $4==p && tolower($0) ~ /bash/ {f=1} END {exit !f}'   # Spalte 4 = WINPID (gemessen 08.12.); nur bash zaehlt (PID-Wiederverwendung)
  else kill -0 "$1" 2>/dev/null; fi
}
_sperre_alter(){ echo $(( $(date +%s) - $(stat -c %Y "$1" 2>/dev/null || date +%s) )); }
_sperre_feld(){ sed -n "s/^$1=//p" "$SPERRE_DIR/halter" 2>/dev/null | head -1; }

sperre_halter(){ # eine Zeile: wer haelt die Sperre
  [ -f "$SPERRE_DIR/halter" ] || { echo "(ohne Halter-Datei, $(_sperre_alter "$SPERRE_DIR") s alt)"; return; }
  echo "PID $(_sperre_feld pid)/win $(_sperre_feld winpid) · $(_sperre_feld modus) · $(_sperre_feld baum) · seit $(_sperre_feld seit) ($(_sperre_alter "$SPERRE_DIR/halter") s)"
}
_sperre_verwaist(){ # rc 0 = Sperre darf uebernommen werden; Grund auf stdout
  local w a
  w="$(_sperre_feld winpid)"
  if [ -z "$w" ]; then                    # Halter-Datei fehlt/leer: erst nach 30 s verwaist (Absturz zwischen mkdir und mv)
    a=$(_sperre_alter "$SPERRE_DIR"); [ "$a" -gt 30 ] && { echo "keine Halter-Datei seit $a s"; return 0; }; return 1
  fi
  _sperre_lebt "$w" || { echo "Halter-Prozess win $w lebt nicht mehr"; return 0; }
  a=$(_sperre_alter "$SPERRE_DIR/halter")
  [ "$a" -gt "${CHECK_SPERRE_MAX:-3600}" ] && { echo "Halter $a s alt (> ${CHECK_SPERRE_MAX:-3600} s)"; return 0; }
  return 1
}

sperre_nehmen(){ # $1 = Modus (nur Anzeige). rc 0 = gehalten (oder abgeschaltet), rc 3 = Wartezeit ueberschritten
  [ "${CHECK_SPERRE:-1}" = "0" ] || [ "${CI:-}" = "true" ] && return 0
  local ich; ich="$(_sperre_winpid $$)"
  if [ -n "${CHECK_SPERRE_INHABER:-}" ] && [ -f "$SPERRE_DIR/halter" ] && [ "$(_sperre_feld winpid)" = "$CHECK_SPERRE_INHABER" ]; then
    return 0                                                   # geschachtelt: der Elternlauf haelt sie
  fi
  local start; start=$(date +%s); local gemeldet=0 grund letzte=0
  while ! mkdir "$SPERRE_DIR" 2>/dev/null; do
    local w_vor; w_vor="$(_sperre_feld winpid)"     # VOR dem Befund lesen: _sperre_verwaist laeuft in einer Subshell
    if grund="$(_sperre_verwaist)"; then
      # ATOMAR uebernehmen (pruefer 08.12.): erst wegschieben, dann im Weggeschobenen nachsehen, ob es noch DIE tote
      #   Sperre ist. Sonst haette ein zweiter Wartender die frische Sperre des ersten geloescht -> zwei Laeufe.
      local tot="$SPERRE_DIR.tot.$$" w_tot
      if mv "$SPERRE_DIR" "$tot" 2>/dev/null; then
        w_tot="$(sed -n 's/^winpid=//p' "$tot/halter" 2>/dev/null | head -1)"
        if [ "$w_tot" = "$w_vor" ]; then
          echo "[sperre] verwaiste check.sh-Sperre uebernommen ($grund)"; rm -rf "$tot"; continue
        fi
        mv "$tot" "$SPERRE_DIR" 2>/dev/null || rm -rf "$tot"   # frische Sperre erwischt: zuruecklegen, normal weiter warten
      fi
    fi
    local warte=$(( $(date +%s) - start ))
    if [ "$gemeldet" = 0 ] || [ $(( warte - letzte )) -ge 60 ]; then
      echo "[sperre] WARTE auf laufenden check.sh ($warte s): $(sperre_halter)"; gemeldet=1; letzte=$warte
    fi
    if [ "$warte" -ge "${CHECK_SPERRE_WARTEN:-1800}" ]; then
      echo "[sperre] ABBRUCH nach $warte s - Sperre $SPERRE_DIR belegt: $(sperre_halter)"
      echo "         Laeuft dort wirklich nichts mehr: rm -rf $SPERRE_DIR"; return 3
    fi
    sleep "${CHECK_SPERRE_TAKT:-5}"
  done
  printf 'pid=%s\nwinpid=%s\nmodus=%s\nbaum=%s\nseit=%s\n' "$$" "$ich" "${1:-?}" "$PWD" "$(date '+%H:%M:%S')" > "$SPERRE_DIR/halter.$$"
  mv "$SPERRE_DIR/halter.$$" "$SPERRE_DIR/halter"             # atomar: nie eine halb geschriebene Halter-Datei
  SPERRE_GENOMMEN=1; export CHECK_SPERRE_INHABER="$ich"
  [ "$gemeldet" = 1 ] && echo "[sperre] frei nach $(( $(date +%s) - start )) s - weiter"
  return 0
}
sperre_frei(){ # gibt nur die EIGENE Sperre frei
  [ "$SPERRE_GENOMMEN" = 1 ] || return 0
  [ "$(_sperre_feld winpid)" = "$(_sperre_winpid $$)" ] && rm -rf "$SPERRE_DIR"
  SPERRE_GENOMMEN=0
}

# ---------------------------------------------------------------- Einzelaufruf ----
if [ "${BASH_SOURCE[0]}" = "$0" ]; then
  case "${1:-}" in
    --stand) if [ -d "$SPERRE_DIR" ]; then echo "belegt: $(sperre_halter)"; exit 1; else echo "frei ($SPERRE_DIR)"; exit 0; fi ;;
    --probe)
      SPERRE_DIR="$(mktemp -d)/sperre"; export CHECK_SPERRE_DIR="$SPERRE_DIR"; unset CHECK_SPERRE CHECK_SPERRE_INHABER CI
      ok=0; n=0; fall(){ n=$((n+1)); if [ "$1" = "$2" ]; then ok=$((ok+1)); echo "  ok   $3"; else echo "  FALSCH $3 (ist $1, soll $2)"; fi; }
      # 1 frei -> genommen, Halter-Datei mit eigener PID
      sperre_nehmen probe >/dev/null; fall "$SPERRE_GENOMMEN:$(_sperre_feld pid)" "1:$$" "1 frei -> genommen"
      # 2 freigeben -> Ordner weg
      sperre_frei; fall "$([ -d "$SPERRE_DIR" ] && echo da || echo weg)" weg "2 freigegeben -> Ordner weg"
      # 3 belegt von lebendem Prozess -> wartet und bricht nach Wartezeit mit rc 3 ab (muss ROT sein)
      bash -c 'sleep 30; :' & H=$!                               # Halter muss bash sein (_sperre_lebt zaehlt nur bash)
      mkdir "$SPERRE_DIR"; printf 'pid=%s\nwinpid=%s\nmodus=voll\nbaum=/x\nseit=00:00:00\n' "$H" "$(_sperre_winpid $H)" > "$SPERRE_DIR/halter"
      AUS="$(CHECK_SPERRE_WARTEN=2 CHECK_SPERRE_TAKT=1 bash "$0" --nimm 2>&1)"; RC=$?
      fall "$RC" 3 "3 belegt (lebt) -> rc 3"; fall "$(echo "$AUS" | grep -c 'WARTE auf laufenden check.sh')" 1 "4 Wartemeldung nennt den Halter einmal"
      # 5 Halter stirbt -> Sperre gilt als verwaist und wird uebernommen
      kill "$H" 2>/dev/null; wait "$H" 2>/dev/null
      AUS="$(CHECK_SPERRE_WARTEN=5 CHECK_SPERRE_TAKT=1 bash "$0" --nimm 2>&1)"; RC=$?
      fall "$RC:$(echo "$AUS" | grep -c 'verwaiste')" "0:1" "5 toter Halter -> uebernommen"
      # 6 geschachtelt: Kind mit geerbtem INHABER wartet nicht
      sperre_nehmen probe >/dev/null
      AUS="$(CHECK_SPERRE_WARTEN=2 CHECK_SPERRE_TAKT=1 bash "$0" --nimm 2>&1)"; RC=$?
      fall "$RC" 0 "6 geschachtelt (geerbter Inhaber) -> kein Warten"
      # 7 fremder Aufruf gibt nicht frei: frei ohne genommen laesst die Sperre stehen
      bash "$0" --frei-fremd; fall "$([ -d "$SPERRE_DIR" ] && echo da || echo weg)" da "7 fremde Freigabe -> Sperre bleibt"
      sperre_frei
      # 8 frische Sperre OHNE Halter-Datei (Absturzfenster) -> NICHT verwaist, wartet (rc 3)
      mkdir "$SPERRE_DIR"; AUS="$(CHECK_SPERRE_WARTEN=2 CHECK_SPERRE_TAKT=1 bash "$0" --nimm 2>&1)"; RC=$?
      fall "$RC" 3 "8 frisch ohne Halter-Datei -> wartet"; rm -rf "$SPERRE_DIR"
      # 9 Halter-PID lebt, ist aber kein bash (Windows hat die PID neu vergeben) -> uebernommen
      sleep 30 & H=$!
      mkdir "$SPERRE_DIR"; printf 'pid=%s\nwinpid=%s\nmodus=voll\nbaum=/x\nseit=00:00:00\n' "$H" "$(_sperre_winpid $H)" > "$SPERRE_DIR/halter"
      AUS="$(CHECK_SPERRE_WARTEN=5 CHECK_SPERRE_TAKT=1 bash "$0" --nimm 2>&1)"; RC=$?
      fall "$RC:$(echo "$AUS" | grep -c 'verwaiste')" "0:1" "9 PID lebt, aber kein bash -> uebernommen"
      kill "$H" 2>/dev/null; wait "$H" 2>/dev/null
      rm -rf "$(dirname "$SPERRE_DIR")"
      echo "PROBE $ok/$n"; [ "$ok" = "$n" ]; exit $? ;;
    --nimm) sperre_nehmen probe; RC=$?; [ "$RC" = 0 ] && [ "$SPERRE_GENOMMEN" = 1 ] && sperre_frei; exit $RC ;;   # nur fuer --probe
    --frei-fremd) SPERRE_GENOMMEN=1; sperre_frei; exit 0 ;;                                   # nur fuer --probe
    *) echo "Aufruf: bash tools/check_sperre.sh --stand|--probe  (sonst von check.sh gesourct)"; exit 2 ;;
  esac
fi
