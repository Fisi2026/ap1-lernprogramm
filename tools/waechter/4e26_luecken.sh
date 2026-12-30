# shellcheck shell=bash
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e26) OFFENE LUECKEN FALLEN BEIM START AUF (neu 30.12.2026, BUILD_LOG 458)
  # Hier nur --probe ohne Netz: check.sh soll nicht rot werden, weil jemand eine neue Luecke meldet. Die echte Abfrage macht start.sh.
  if ! LU_OUT="$(node tools/luecken.js --probe 2>&1)"; then
    melde "Luecken-Pruefung: $(printf '%s' "$LU_OUT" | tr '\n' ' ' | cut -c1-600) - node tools/luecken.js --probe"
  elif ! grep -q 'node tools/luecken.js 2>&1' tools/start.sh; then
    melde "Luecken-Pruefung: start.sh ruft tools/luecken.js nicht mehr auf"
  else
    ok "Luecken-Pruefung ($LU_OUT)"
  fi
