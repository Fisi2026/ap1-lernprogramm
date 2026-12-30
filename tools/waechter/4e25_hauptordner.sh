# shellcheck shell=bash
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e25) DER HAUPTORDNER BLEIBT NICHT STILL ZURUECK (neu 30.12.2026, BUILD_LOG 457)
  # ANLASS: Er lag 17 Commits zurueck, die Leseregeln (`permissions.deny`) galten dadurch in keiner Sitzung.
  #    Hier nur --probe; den echten Ordner prueft tools/start.sh (in der CI gibt es keinen).
  HO_OUT="$(bash tools/hauptordner.sh --probe 2>&1)"; HO_RC=$?
  if [ "$HO_RC" -ne 0 ]; then
    melde "Hauptordner-Waechter: $(printf '%s' "$HO_OUT" | tr '\n' ' ' | cut -c1-600) - bash tools/hauptordner.sh --probe"
  elif ! grep -q 'bash tools/hauptordner.sh --zieh' tools/gitc.sh || ! grep -q 'bash tools/hauptordner.sh 2>&1' tools/start.sh; then
    melde "Hauptordner-Waechter: gitc.sh oder start.sh ruft tools/hauptordner.sh nicht mehr auf"
  else
    ok "Hauptordner-Waechter ($HO_OUT)"
  fi
