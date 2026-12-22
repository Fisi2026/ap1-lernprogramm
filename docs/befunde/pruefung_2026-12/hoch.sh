#!/usr/bin/env bash
# hoch.sh - Push auf den Sammelzweig, wenn mehrere Spuren gleichzeitig arbeiten. Vorher committen (gitc.sh).
# rc 0 gepusht · rc 3 die eigene Spur hat jetzt ein anderer Lauf -> eigene Arbeit verwerfen, beenden
# rc 4 echter Konflikt in den genannten Dateien -> beide Aenderungen zusammenfuehren, neu committen, nochmal · rc 1 Pruefung rot
D=docs/befunde/pruefung_2026-12; Z=pruefung/2026-12
[ -z "$(git status --porcelain --untracked-files=no)" ] || { echo "ROT: Arbeitsbaum nicht sauber, erst committen"; exit 1; }
for i in 1 2 3 4 5; do
  python3 $D/lauf.py meins || { echo "ANDERER LAUF hat diese Spur uebernommen"; exit 3; }
  bash $D/pruef_push.sh || exit 1
  git push origin HEAD:$Z && exit 0
  git fetch -q origin $Z || { sleep 5; continue; }
  if ! git rebase FETCH_HEAD >/dev/null 2>&1; then
    K=$(git diff --name-only --diff-filter=U); git rebase --abort
    if echo "$K" | grep -qE '/(sperre|stand)(_[bc])?\.(json|txt)$'; then echo "ANDERER LAUF hat diese Spur"; exit 3; fi
    echo "KONFLIKT in: $K"; exit 4
  fi
done
echo "ROT: fuenfmal abgelehnt"; exit 1
