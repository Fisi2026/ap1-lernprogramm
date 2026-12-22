#!/usr/bin/env bash
# puls.sh - Lebenszeichen sofort hochladen, auch mitten in unfertiger Arbeit: fasst den eigenen Arbeitsbaum nicht an.
# rc 0 gepusht · rc 3 ein anderer Lauf hat die Spur -> eigene Arbeit verwerfen, beenden · rc 1 Fehler, nochmal versuchen
cd "$(git rev-parse --show-toplevel)" || exit 1
D=docs/befunde/pruefung_2026-12; Z=pruefung/2026-12
W="$(mktemp -d)/puls"; N="$(mktemp)"
printf 'Große Prüfung: Lebenszeichen\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' > "$N"
# shellcheck disable=SC2329  # aufgerufen ueber trap
weg() { git worktree remove --force "$W" >/dev/null 2>&1; rm -f "$N"; }
trap weg EXIT
for _ in 1 2 3 4 5; do
  git fetch -q origin "+$Z:refs/remotes/origin/$Z" || { sleep 5; continue; }
  git worktree remove --force "$W" >/dev/null 2>&1
  git worktree add -q --detach "$W" "origin/$Z" || exit 1
  ( cd "$W" || exit 1
    python3 $D/lauf.py meins; M=$?; [ $M -eq 0 ] || exit $M
    python3 $D/lauf.py puls && git add $D/sperre*.json && bash tools/gitc.sh commit -F "$N" >/dev/null || exit 1
    git push -q origin "HEAD:$Z" 2>/dev/null || exit 9 ); C=$?
  [ $C -eq 0 ] && { echo "Puls gepusht"; exit 0; }
  [ $C -eq 3 ] && { echo "ANDERER LAUF hat diese Spur uebernommen"; exit 3; }
  [ $C -eq 9 ] || { echo "ROT: Puls rc $C"; exit 1; }
done
echo "ROT: Puls fuenfmal abgelehnt"; exit 1
