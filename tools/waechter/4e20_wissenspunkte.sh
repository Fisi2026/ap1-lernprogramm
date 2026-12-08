# shellcheck shell=bash disable=SC2168
#   (SC2168: gesourct INNERHALB von waechter() in check.sh - `local` gilt dort; wie 4e19)
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e20) WISSENSPUNKT JE FRAGE (neu 07.12.2026, A106 E2, Pilot M05)
  # ANLASS: Das Pool-Feld `wissenspunkt` {id, naehe} soll im Fehler-Deck (E3) andere Fragen desselben Punkts ziehen.
  #    Geprueft nur in Modulen, die das Feld oder eine Liste pool/wissenspunkte/<Modul>.json tragen: jede Frage genau
  #    ein gueltiger Punkt, jede Kennung in der Liste, kein Punkt ohne Frage. Erst --probe, dann der Bestand.
  local WP_PROBE WP_OUT
  WP_PROBE="$(python3 tools/wissenspunkte_pruefen.py --probe 2>&1 | tail -1)"
  WP_OUT="$(python3 tools/wissenspunkte_pruefen.py --pruefe 2>&1 | head -1)"
  case "$WP_PROBE" in
    "PROBE OK"*) ;;
    *) melde "Wissenspunkte: Werkzeug-Probe rot ($WP_PROBE) - python3 tools/wissenspunkte_pruefen.py --probe"; WP_OUT="PROBE" ;;
  esac
  case "${WP_OUT:-STUMM}" in
    OK*)     ok "Wissenspunkte je Frage (${WP_OUT#OK }; $WP_PROBE)" ;;
    BEFUND*) melde "Wissenspunkte: ${WP_OUT#BEFUND } - python3 tools/wissenspunkte_pruefen.py --pruefe" ;;
    PROBE)   ;;
    *)       melde "Wissenspunkte: Werkzeug stumm ('${WP_OUT}') - python3 tools/wissenspunkte_pruefen.py --pruefe" ;;
  esac
