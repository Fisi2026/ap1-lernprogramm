#!/usr/bin/env bash
# tools/plugin/soll.sh [konto] - was der Chat in SEINER Skill-Liste pruefen muss (27.09.2026, BUILD_LOG 72).
# Anlass: nach PC-Wechsel lief ein gmail-Chat mit den ALTEN Konto-Skills, das Plugin fehlte im Konto.
#   Die Shell sieht das Konto nicht - nur der Chat sieht seine Skill-Liste. Darum sagt start.sh hier,
#   WAS er pruefen muss, und vergleicht mit dem Vermerk je Konto in tools/plugin/installiert.txt.
# 09.12.2026 (fisi 1.3.34, Option A/C der Plugin-Pruefung): ein Skill-Ordner traegt Nachschlagedateien neben SKILL.md -
#   gehasht wird darum der GANZE Ordner (Hash ueber "sha1sum <dateien>" in C-Sortierung, relativ zum Ordner), sonst bliebe
#   eine alte Nachschlagedatei im Konto unbemerkt. Die Release-Pruefung (gh, gemessen 11-13 s Netz) und die PC-/Cloud-
#   Hinweise laufen nur noch bei Abweichung: Konto != Repo, kein Konto genannt, oder tools/plugin/fisi bzw.
#   projekt_einstieg.md seit dem letzten Versionssprung (letzter Commit an plugin.json) geaendert.
P=tools/plugin/fisi; I=tools/plugin/installiert.txt
V=$(python3 -c "import json;print(json.load(open('$P/.claude-plugin/plugin.json'))['version'])")
# 10.12.2026: Rechnung nur noch in tools/plugin/ordnerhash.sh (Git Bash und Linux rechneten verschieden, pruefer-Befund 1).
ordnerhash() { bash tools/plugin/ordnerhash.sh "$1"; }
S=$(for d in "$P"/skills/*/; do printf '%s=%s ' "$(basename "$d")" "$(ordnerhash "$d")"; done)
# E077 (12.10.2026): die Skill-Namen kommen aus dem Ordner, nicht aus einer Liste hier (token-wache ist entfallen).
L=$(for d in "$P"/skills/*/; do printf "'fisi:%s' " "$(basename "$d")"; done)
# E6 (07.12.2026): auch der Hook limits.ts (erzeugt die [limits]-Zeile; 6-mal geaendert, einmal falsch) wird gehasht;
# seit 10.12.2026 der ganze Ordner hooks/ (auch hooks.json, pruefer-Befund 3).
H=$(ordnerhash "$P/hooks")
echo "SOLL fisi $V  Ordner-sha1 ${S% } hooks=$H"
K="${1:-}"; AB=0
if [ -n "$K" ]; then
  IST=$(awk -v k="$K" '$1==k{v=$2" ("$3")"} END{print v}' "$I" 2>/dev/null)
  if [ -z "$IST" ]; then AB=1; echo "⚠️ Konto '$K': Plugin nie als installiert vermerkt -> packen.py, Datei schicken, Nutzer installiert + loescht alte Konto-Skills"
  elif [ "${IST%% *}" != "$V" ]; then AB=1; echo "⚠️ Konto '$K' hat $IST, Repo $V -> plugin-abgleich.md (Skill fisi-lernapp): Datei aus dem Release schicken, Nutzer installiert"
  else echo "Konto '$K': fisi $IST vermerkt"; fi
else AB=1; fi
BUMP=$(git log -1 --format=%H -- "$P/.claude-plugin/plugin.json" 2>/dev/null)
if [ -z "$BUMP" ] || ! git diff --quiet "$BUMP" -- "$P" tools/plugin/projekt_einstieg.md 2>/dev/null \
   || [ -n "$(git ls-files --others --exclude-standard -- "$P")" ]; then
  AB=1
  if [ -n "$BUMP" ] && ! git diff --quiet "$BUMP" -- "$P/.claude-plugin/plugin.json" 2>/dev/null; then
    echo "   Version im Baum ($V) noch nicht committet -> check.sh, Commit, Push, dann Release (skill-aendern.md)"
  else echo "   tools/plugin/fisi seit dem letzten Versionssprung geaendert -> Version erhoehen + Release (skill-aendern.md)"; fi
fi
echo "►► CHAT PRUEFT SELBST (Shell sieht das Konto nicht): Skill-Liste zeigt ${L% }, kein 'fisi-lernapp', 'token-wache', 'agenten-orchestrierung' ohne 'fisi:' davor (= alte Konto-Skills); andere Skills sind normal"
[ "$AB" = 0 ] && exit 0
bash tools/werkzeug_release.sh --pruefe 2>&1 | sed "s/^/   /"
echo "   PC: B=\"\$(cygpath '<Base directory von fisi:fisi-lernapp>')/../..\"; je Ordner o in skills/<d> und hooks: bash tools/plugin/ordnerhash.sh \"\$B/<o>\" == SOLL (nicht per Glob: rpm/ haelt mehrere fisi-Kopien)."
echo "   Cloud-Seite: dasselbe mit B=\$(ls -d /root/.claude/plugins/synced/*/fisi* | head -1). Nach Installation $I nachziehen."
