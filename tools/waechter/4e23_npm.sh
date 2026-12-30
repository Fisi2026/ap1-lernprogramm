# shellcheck shell=bash
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e23) NPM NUR OHNE INSTALLATIONSSKRIPTE UND MIT FESTER VERSION (neu 30.12.2026, T3, BUILD_LOG 453)
  # ANLASS: 13 von 14 `npm ci` in den Workflows liefen mit Installationsskripten, drei `npm install` in check.sh holten
  #    irgendeine Version. Hier: --probe, dann alle Skripte und Workflows sowie die .npmrc je Paketordner.
  NS_OUT="$(node tools/npm_sicher.js --probe 2>&1)"; NS_RC=$?
  if [ "$NS_RC" -ne 0 ]; then
    melde "npm-Waechter: $(printf '%s' "$NS_OUT" | tr '\n' ' ' | cut -c1-400) - node tools/npm_sicher.js --probe"
  elif ! NS_OUT="$(node tools/npm_sicher.js 2>&1)"; then
    melde "npm-Waechter: $(printf '%s' "$NS_OUT" | tr '\n' ' ' | cut -c1-600) - node tools/npm_sicher.js"
  else
    ok "npm-Waechter ($NS_OUT)"
  fi
