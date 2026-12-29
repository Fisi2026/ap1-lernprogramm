# shellcheck shell=bash
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e22) WAECHTER GEGEN GESCHWAECHTE PRUEFUNGEN (neu 29.12.2026, T1b, Nutzer-Entscheid „Ja, mit Proton-PIN“)
  # ANLASS: jeder PR mit gruener CI landet von selbst auf main - auch einer, der die Pruefung selbst abschwaecht.
  #    Das Urteil faellt der Workflow waechter.yml aus dem Stand von main. Hier: --probe, und der Workflow ruft das Werkzeug
  #    wirklich auf, laeuft auf pull_request_target und checkt den PR nicht aus.
  SW_OUT="$(node tools/schwaechung.js --probe 2>&1)"; SW_RC=$?
  SW_YML=.github/workflows/waechter.yml
  if [ "$SW_RC" -ne 0 ]; then
    melde "Schwaechungs-Waechter: $(printf '%s' "$SW_OUT" | tr '\n' ' ' | cut -c1-400) - node tools/schwaechung.js --probe"
  elif ! grep -q 'node tools/schwaechung.js --ci' "$SW_YML" 2>/dev/null || ! grep -q '^  pull_request_target:' "$SW_YML"; then
    melde "Schwaechungs-Waechter: $SW_YML ruft tools/schwaechung.js --ci nicht auf pull_request_target auf"
  elif grep -qE '^ +(ref|repository):' "$SW_YML"; then
    melde "Schwaechungs-Waechter: $SW_YML checkt einen anderen Stand als main aus (ref/repository) - PR-Code darf dort nie liegen"
  elif [ ! -s tools/freigabe_schluessel.pem ]; then
    melde "Schwaechungs-Waechter: tools/freigabe_schluessel.pem fehlt - der Nutzer richtet ihn ein: node tools/freigabe.js --einrichten"
  else
    ok "Schwaechungs-Waechter ($(printf '%s' "$SW_OUT" | tail -1))"
  fi
