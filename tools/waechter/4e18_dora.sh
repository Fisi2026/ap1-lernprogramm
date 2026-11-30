# shellcheck shell=bash
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e18) DORA-RECHNUNG (neu 30.11.2026, N42 B4, E082)
  # ANLASS: tools/dora.py laeuft im Workflow dora.yml nur einmal im Monat - ein Rechenfehler fiele erst dort auf.
  #    Hier: --probe (Faelle mit bekannter Antwort, ohne Netz) und der Workflow ruft das Werkzeug noch auf.
  DO_OUT="$(python3 tools/dora.py --probe 2>&1)"; DO_RC=$?
  if [ "$DO_RC" -ne 0 ]; then
    melde "DORA: $(printf '%s' "$DO_OUT" | tr '\n' ' ' | cut -c1-400) - python3 tools/dora.py --probe"
  elif ! grep -q 'python3 tools/dora.py' .github/workflows/dora.yml 2>/dev/null; then
    melde "DORA: .github/workflows/dora.yml ruft tools/dora.py nicht auf"
  else
    ok "DORA ($(printf '%s' "$DO_OUT" | tail -1 | sed 's/^\[dora\] //'))"
  fi
