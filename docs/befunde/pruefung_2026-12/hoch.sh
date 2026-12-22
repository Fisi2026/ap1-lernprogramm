#!/usr/bin/env bash
# hoch.sh - Push auf den Sammelzweig, wenn mehrere Spuren gleichzeitig arbeiten. Vorher committen (gitc.sh).
# rc 0 gepusht · rc 1 Pruefung rot oder nicht alles committet -> beheben, nochmal
# rc 3 die eigene Spur hat jetzt ein anderer Lauf -> eigene Arbeit verwerfen, beenden
# rc 4 echter Konflikt in den genannten Dateien -> beide Aenderungen zusammenfuehren, nochmal
# rc 5 andere Spur hat gleichzeitig Stand-Dateien geschrieben -> AUFTRAG.md Abschnitt 2
cd "$(git rev-parse --show-toplevel)" || exit 1
D=docs/befunde/pruefung_2026-12; Z=pruefung/2026-12
[ "$(git branch --show-current)" = "$Z" ] || { echo "ROT: nicht auf dem Zweig $Z"; exit 1; }
REST="$(git status --porcelain)"
[ -z "$REST" ] || { echo "ROT: nicht committet (committen oder, wenn ueberfluessig, loeschen):"; echo "$REST" | head -20; exit 1; }
SPUR="$(python3 $D/lauf.py spur 2>/dev/null)"
[ -n "$SPUR" ] || { echo "ROT: keine Spur bekannt (Merkdatei fehlt): Lauf sauber beenden, der naechste uebernimmt"; exit 1; }
case "$SPUR" in B) S=_b ;; C) S=_c ;; *) S= ;; esac
# Haben nur Lebenszeichen (puls.sh) die eigene Sperre geaendert, gilt die eigene Fassung.
eigene_sperre() {
  local n=0
  while [ "$(git diff --name-only --diff-filter=U)" = "$D/sperre$S.json" ] && [ $n -lt 20 ]; do
    grep -qF "$(git show "REBASE_HEAD:$D/sperre$S.json" | grep -o '"kennung": "[^"]*"')" <(git show "origin/$Z:$D/sperre$S.json") || return 1
    git checkout -q --theirs -- "$D/sperre$S.json" && git add "$D/sperre$S.json"
    GIT_EDITOR=true git rebase --continue >/dev/null 2>&1 && return 0
    n=$((n + 1))
  done
  return 1
}
for i in 1 2 3 4 5; do
  python3 $D/lauf.py meins; M=$?
  [ $M -eq 3 ] && { echo "ANDERER LAUF hat diese Spur uebernommen"; exit 3; }
  [ $M -eq 0 ] || { echo "ROT: lauf.py meins rc $M"; exit 1; }
  bash $D/pruef_push.sh || { [ $i -gt 1 ] && echo "ROT erst nach dem Zusammenfuehren: AUFTRAG.md Abschnitt 2"; exit 1; }
  git push origin HEAD:$Z && exit 0
  git fetch -q origin "+$Z:refs/remotes/origin/$Z" || { sleep 5; continue; }
  if ! git rebase "origin/$Z" >/dev/null 2>&1 && ! eigene_sperre; then
    K=$(git diff --name-only --diff-filter=U); git rebase --abort
    if echo "$K" | grep -qE "/(sperre$S\.json|stand$S\.txt)$"; then
      git show "origin/$Z:$D/sperre$S.json" > "${TMPDIR:-/tmp}/sperre_dort.json"
      if grep -qF "$(grep -o '"kennung": "[^"]*"' $D/sperre$S.json)" "${TMPDIR:-/tmp}/sperre_dort.json"; then echo "ANDERE SPUR hat Stand-Dateien geschrieben; Konflikt in: $K"; exit 5; fi
      echo "ANDERER LAUF hat diese Spur"; exit 3
    fi
    if echo "$K" | grep -qE '/(sperre|stand)(_[bc])?\.(json|txt)$'; then echo "ANDERE SPUR hat Stand-Dateien geschrieben; Konflikt in: $K"; exit 5; fi
    echo "KONFLIKT in: $K"; exit 4
  fi
done
echo "ROT: fuenfmal abgelehnt"; exit 1
