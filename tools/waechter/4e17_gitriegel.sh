# shellcheck shell=bash
# Teil von check.sh - wird dort ueber `waechter` GESOURCT, nie allein aufgerufen.
  # 4e17) GIT-RIEGEL ALS HOOK (neu 26.11.2026, BUILD_LOG 296, Nutzer-Entscheid „Riegel als Hook“)
  # ANLASS: „committen nur ueber gitc.sh“ und „nie --force“ standen nur als Text; laut Claude-Code-Doku ist
  #    Text „a request, not a guarantee“. Der Hook tools/hooks/git_riegel.js sperrt beides (rc 2).
  #    Hier: --probe (18 Faelle, 7 muessen sperren, darunter Heredoc-Texte) UND der Hook steht in .claude/settings.json.
  GR_OUT="$(node tools/hooks/git_riegel.js --probe 2>&1)"; GR_RC=$?
  if [ "$GR_RC" -ne 0 ]; then
    melde "Git-Riegel: $(printf '%s' "$GR_OUT" | tr '\n' ' ' | cut -c1-400) - node tools/hooks/git_riegel.js --probe"
  elif ! grep -q 'tools/hooks/git_riegel.js' .claude/settings.json 2>/dev/null; then
    melde "Git-Riegel: Hook fehlt in .claude/settings.json (PreToolUse, matcher Bash|PowerShell|mcp__Training_Shell__run)"
  elif ! SR_OUT="$(python3 -c "
import json
ist = json.load(open('.claude/settings.json', encoding='utf-8'))['permissions'].get('deny', [])
soll = ['Read(//**/.dev.vars*)', 'Read(~/.ap1-mail/*.dat)', 'Read(~/AppData/Roaming/protonmail/**)', 'Read(~/AppData/Local/protonmail/**)',
        'Read(~/AppData/Roaming/xdg.config/.wrangler/config/**)', 'Read(~/.wrangler/config/**)']
fehlt = [s for s in soll if s not in ist]
print(', '.join(fehlt)); raise SystemExit(1 if fehlt else 0)" 2>&1)"; then   # T5 (30.12.2026): Schluesseldateien nicht lesen
    melde "Leseregeln fuer Schluesseldateien fehlen in .claude/settings.json (permissions.deny): $(printf '%s' "$SR_OUT" | tail -1 | cut -c1-300)"
  else
    ok "Git-Riegel ($(printf '%s' "$GR_OUT" | tail -1 | sed 's/^\[git_riegel\] //'))"
  fi
