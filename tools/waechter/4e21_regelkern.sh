# shellcheck shell=bash disable=SC2168
#   (SC2168: gesourct INNERHALB von waechter() in check.sh - `local` gilt dort; wie 4e19/4e20)
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e21) REGELKERN + BELEGE (neu 21.12.2026, A156, Plan docs/plaene/PLAN_REGELN_KERN.md)
  # ANLASS: Die Regeldateien werden in Regelkern (regeln/<thema>.md, ganz gelesen) und Belege (regeln/belege/<thema>.md,
  #    woertlich, nur bei Bedarf) geteilt. Nutzer 21.12.: „Regeln nicht verlieren“. Rot, wenn ein Beleg-Block weder
  #    einen Kernsatz hat noch „aufgehoben“ ist, ein Kern-Verweis ins Leere zeigt oder ein Block keinen Anker traegt.
  #    Erst --probe, dann der Bestand.
  local RK_PROBE RK_OUT
  RK_PROBE="$(python3 tools/regelkern.py --probe 2>&1 | tail -1)"
  RK_OUT="$(python3 tools/regelkern.py --pruefe 2>&1 | head -1)"
  case "$RK_PROBE" in
    "PROBE OK"*) ;;
    *) melde "Regelkern: Werkzeug-Probe rot ($RK_PROBE) - python3 tools/regelkern.py --probe"; RK_OUT="PROBE" ;;
  esac
  case "${RK_OUT:-STUMM}" in
    OK*)     ok "Regelkern + Belege (${RK_OUT#OK }; $RK_PROBE)" ;;
    BEFUND*) melde "Regelkern: ${RK_OUT#BEFUND } - python3 tools/regelkern.py --pruefe" ;;
    PROBE)   ;;
    *)       melde "Regelkern: Werkzeug stumm ('${RK_OUT}') - python3 tools/regelkern.py --pruefe" ;;
  esac
