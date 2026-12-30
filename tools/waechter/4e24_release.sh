# shellcheck shell=bash
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e24) VEROEFFENTLICHTE RELEASES WERDEN NIE GEAENDERT (neu 30.12.2026, T6, BUILD_LOG 455)
  # ANLASS: werkzeuge.yml konnte Dateien eines Releases unter gleichem Namen austauschen (`gh release upload --clobber`).
  #    Hier: --probe (auch das Urteil von werkzeug_release.sh mit nachgestelltem gh), dann alle Skripte und Workflows.
  RF_OUT="$(bash tools/release_fest.sh --probe 2>&1)"; RF_RC=$?
  if [ "$RF_RC" -ne 0 ]; then
    melde "Release-Waechter: $(printf '%s' "$RF_OUT" | tr '\n' ' ' | cut -c1-400) - bash tools/release_fest.sh --probe"
  elif ! RF_OUT="$(bash tools/release_fest.sh 2>&1)"; then
    melde "Release-Waechter: $(printf '%s' "$RF_OUT" | tr '\n' ' ' | cut -c1-600) - bash tools/release_fest.sh"
  else
    ok "Release-Waechter ($RF_OUT)"
  fi
