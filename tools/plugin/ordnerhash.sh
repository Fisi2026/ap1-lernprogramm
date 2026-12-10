#!/usr/bin/env bash
# Fingerabdruck eines Plugin-Ordners (8 Zeichen) - EINE Rechnung fuer soll.sh, werkzeug_release.sh und die
# Pruefung der installierten Kopie (PC und Cloud). Aufruf: bash tools/plugin/ordnerhash.sh <ordner>
# 10.12.2026 (fisi 1.3.34, pruefer-Befund 1, gemessen): `sha1sum datei` schreibt unter Git Bash "<hash> *datei",
#   unter Linux "<hash>  datei" - ein Hash ueber die sha1sum-Ausgabe weicht darum zwischen PC und CI ab.
#   Hier gehen nur Inhalts-Hash (40 Zeichen) und Dateiname in die Rechnung, unabhaengig vom Format.
# Nur Dateien der obersten Ebene (Unterordner werden uebersprungen, Befund 4); Reihenfolge byteweise sortiert.
set -euo pipefail
cd "$1"
LC_ALL=C find . -maxdepth 1 -type f | LC_ALL=C sort | while IFS= read -r f; do
  printf '%s %s\n' "$(sha1sum < "$f" | cut -c1-40)" "${f#./}"
done | sha1sum | cut -c1-8
