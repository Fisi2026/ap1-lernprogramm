# shellcheck shell=bash disable=SC2168
#   (SC2168: gesourct INNERHALB von waechter() in check.sh - `local` gilt dort; wie 4e2b3)
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e19) WICHTIGKEIT JE FRAGE (neu 30.11.2026, A27, E084)
  # ANLASS: Das Pool-Feld `wichtigkeit` {ap1, ap2, grund} (Ebel 0-3) steuert Ziehung und Bereitschaft je Pruefungsteil
  #    (neu/src/kern/wichtigkeit.ts). Das Schema prueft nur die Form; die Querregeln (nicht 0/0, passt zu pruefungsteil,
  #    grund Pflicht) prueft tools/wichtigkeit.py. Erst --probe (Faelle mit bekannter Antwort), dann der Bestand.
  local WI_PROBE WI_OUT
  WI_PROBE="$(python3 tools/wichtigkeit.py --probe 2>&1 | tail -1)"
  WI_OUT="$(python3 tools/wichtigkeit.py --pruefe 2>&1 | head -1)"
  case "$WI_PROBE" in
    "PROBE OK"*) ;;
    *) melde "Wichtigkeit: Werkzeug-Probe rot ($WI_PROBE) - python3 tools/wichtigkeit.py --probe"; WI_OUT="PROBE" ;;
  esac
  case "${WI_OUT:-STUMM}" in
    OK*)     ok "Wichtigkeit je Frage (${WI_OUT#OK }; $WI_PROBE)" ;;
    BEFUND*) melde "Wichtigkeit: ${WI_OUT#BEFUND } - python3 tools/wichtigkeit.py --pruefe" ;;
    PROBE)   ;;
    *)       melde "Wichtigkeit: Werkzeug stumm ('${WI_OUT}') - python3 tools/wichtigkeit.py --pruefe" ;;
  esac
