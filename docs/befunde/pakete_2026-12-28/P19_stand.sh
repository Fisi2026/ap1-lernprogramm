#!/usr/bin/env bash
# Legt den Prüfstand für P19 bis P22 an: f91dbd77 plus P19_stand.patch, in _to_delete/s2163b (nicht im Git).
#   bash docs/befunde/pakete_2026-12-28/P19_stand.sh   -> letzte Zeile "STAND FERTIG" mit Pfad
set -eu
HIER="$(cd "$(dirname "$0")" && pwd)"
W="$(cd "$HIER/../../.." && pwd)"
Z="$W/_to_delete/s2163b"
if [ -f "$Z/.fertig" ]; then echo "STAND FERTIG (schon da): $Z"; exit 0; fi
if [ -e "$Z" ]; then echo "ROT: $Z ist halb angelegt, bitte ansehen"; exit 1; fi
git -C "$W" cat-file -e f91dbd77^{commit} 2>/dev/null || git -C "$W" fetch -q --unshallow origin || git -C "$W" fetch -q origin
mkdir -p "$W/_to_delete"
git -C "$W" worktree prune
git -C "$W" worktree add -q --detach "$Z" f91dbd77
cd "$Z"
git apply "$HIER/P19_stand.patch"
git add -N neu/src
mkdir -p _to_delete/diffs
git diff -- neu ':!neu/src/kern/tabellen/kurs.ts' > _to_delete/diffs/code.diff
git diff -- pool '0[1-8]_*.md' BUILD_LOG.md CLAUDE.md aufgaben.json > _to_delete/diffs/pool.diff
git diff -- tools regeln docs START_PROMPT.md EINSTIEG.md > _to_delete/diffs/plugin.diff
cp "$HIER/P19_changelog.txt" _to_delete/diffs/changelog.txt
git reset -q
touch .fertig
wc -c _to_delete/diffs/*
echo "STAND FERTIG: $Z"
