#!/usr/bin/env python3
"""Erzeugt neu/src/kern/tabellen/kurs.ts aus den Kursdateien 0[1-8]_*.md (A67 T1, E094).
Aufruf im Projektordner:  python3 tools/build_kurs.py
Wer den Kurstext aendert, aendert die Markdown-Datei und laesst dieses Skript laufen.
Geschrieben wird mit newline="" (LF, nie CRLF; SCHIENE_NEU §3). Gleichheit haelt
neu/src/kern/kurs.gleichheit.test.ts. Export: KURS: Record<"01".."08", string>."""
import glob
import json
import os

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ZIEL = os.path.join(WURZEL, "neu", "src", "kern", "tabellen", "kurs.ts")

eintraege = []
for nr in range(1, 9):
    k = f"{nr:02d}"
    dateien = glob.glob(os.path.join(WURZEL, k + "_*.md"))
    if len(dateien) != 1:
        raise SystemExit(f"Modul {k}: erwartet genau eine Datei {k}_*.md, gefunden {len(dateien)}.")
    with open(dateien[0], encoding="utf-8") as f:   # ohne newline="": CRLF der Quelle wird zu LF
        md = f.read()
    if len(md) < 2000:
        raise SystemExit(f"{os.path.basename(dateien[0])} ist nur {len(md):d} Zeichen lang – kein Kurstext.")
    eintraege.append((k, md))

zeilen = "".join(f"  {json.dumps(k)}: {json.dumps(md, ensure_ascii=False)},\n" for k, md in eintraege)
ts = ('/* tabellen/kurs.ts – ERZEUGT aus 0[1-8]_*.md von tools/build_kurs.py (A67 T1, E094).\n'
      '   NICHT hier aendern, sondern in der Markdown-Datei – sonst faellt die Aenderung beim\n'
      '   naechsten Lauf wieder heraus.\n'
      '   ⛔ Diese Datei importiert nichts - Werkzeuge laden sie direkt (E49). */\n'
      'export const KURS: Readonly<Record<"01" | "02" | "03" | "04" | "05" | "06" | "07" | "08", string>> = {\n'
      + zeilen + '};\n')
with open(ZIEL, "w", encoding="utf-8", newline="") as f:
    f.write(ts)
print(f"tabellen/kurs.ts gebaut: {os.path.getsize(ZIEL)} Bytes")
for k, md in eintraege:
    print(f"  Modul {k}: {len(md)} Zeichen")
