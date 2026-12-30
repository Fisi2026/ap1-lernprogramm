# shellcheck shell=bash
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e27) DIE KURZE PRUEFUNG AM PC GILT NUR OHNE APP-DATEIEN (neu 30.12.2026, BUILD_LOG 460)
  # Prueft das Pfad-Tor und die Push-Sperre an bekannten Faellen, beide gleichzeitig in Wegwerf-Repos.
  bash tools/test_check_stempel.sh > "$WORK/_stempel.txt" 2>&1 & PT_PID=$!
  PT_OUT="$(bash tools/pfad_tor.sh --probe 2>&1)"; PT_RC=$?
  if ! wait "$PT_PID"; then
    melde "Push-Sperre: $(grep -v '^.ok.' "$WORK/_stempel.txt" | tr '\n' ' ' | cut -c1-600) - bash tools/test_check_stempel.sh"
  fi
  if [ "$PT_RC" -ne 0 ]; then
    melde "Pfad-Tor: $(printf '%s' "$PT_OUT" | tr '\n' ' ' | cut -c1-600) - bash tools/pfad_tor.sh --probe"
  elif [ "$(grep -c 'bash tools/pfad_tor.sh' check.sh)" -lt 2 ]; then
    melde "Pfad-Tor: check.sh fragt tools/pfad_tor.sh nicht mehr vor UND nach der kurzen Pruefung"
  else
    ok "Pfad-Tor und Push-Sperre ($PT_OUT)"
  fi
