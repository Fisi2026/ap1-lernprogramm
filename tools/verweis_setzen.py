#!/usr/bin/env python3
"""tools/verweis_setzen.py – das `verweis`-Feld einzelner Fragen aendern.

WARUM ES DAS GIBT (24.08.2026): Das Rezept aus START_PROMPT Abschnitt 3 („Block von
"id" bis zur naechsten ID abgrenzen, alten Wert suchen, auf GENAU EINE Fundstelle
pruefen, ersetzen, json.loads als Syntaxprobe VOR dem Schreiben") wurde bis heute bei
jedem Verweis-Griff von Hand nachgebaut (die Grenze „naechste ID" ist seit 24.12.2026 durch Objektgrenzen ersetzt). Genau davor warnt TASKLIST Sparregel 6.
NIE ueber json.load/json.dump - das formatiert die Pool-Datei um (27.07.: 37.000
Diff-Zeilen fuer 18 Wortkorrekturen).

Aufruf im Training-Ordner:
  python3 tools/verweis_setzen.py --zeige M04-051
  python3 tools/verweis_setzen.py --setze M04-051 "Modul 04, Abschnitt 4.6 - Kontrollstrukturen"
  python3 tools/verweis_setzen.py --batch datei.json      (Objekt: {"M04-051": "neuer Text", ...})
  python3 tools/verweis_setzen.py --batch datei.json --trocken   (nur anzeigen, nichts schreiben)
  python3 tools/verweis_setzen.py --probe                        (7 Faelle mit bekannter Antwort)

Sicherungen: vor dem ersten Schreiben wird pool/ nach <Temp>/verweis_backup_<zeit>/ kopiert (tempfile.gettempdir()).
"""
import json
import os
import re
import shutil
import sys
import tempfile
import time

from frage_loeschen import elemente

BASIS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POOL = os.path.join(BASIS, "pool")

def dateien():
    return sorted(os.path.join(POOL, f) for f in os.listdir(POOL) if f.endswith(".json"))

def finde(fid):
    """Liefert (pfad, text, start, ende) des Frage-Objekts - oder wirft.
    Objektgrenzen statt „bis zur naechsten ID": Steht `verweis` VOR `id` (pool_m_k3_d.json), lag im alten Block der
    Verweis der FOLGEFRAGE und wurde ueberschrieben (EA2, 24.12.2026)."""
    treffer = []
    for p in dateien():
        with open(p, encoding="utf-8", newline="") as fh:
            s = fh.read()
        if s.lstrip().startswith("["):
            treffer += [(p, s, a, b) for a, b, o in elemente(s) if isinstance(o, dict) and o.get("id") == fid]
    if len(treffer) != 1:
        raise SystemExit(f"ABBRUCH: {fid} steht {len(treffer)}x im Pool (erwartet 1)")
    return treffer[0]

def nur_verweis_neu(alt_text, neu_text, fid, neu):
    """Gegenprobe: ausser `verweis` der Ziel-ID ist nichts anders."""
    soll = json.loads(alt_text)
    for o in soll:
        if isinstance(o, dict) and o.get("id") == fid:
            o["verweis"] = neu
    return json.loads(neu_text) == soll

FELD = re.compile(r'("verweis":\s*)"((?:[^"\\]|\\.)*)"')
# Sicherung des Pools hoechstens einmal je Lauf (war ein veraenderlicher Standardwert, ruff B006).
_GESICHERT = [False]

def lies(fid):
    p, s, a, b = finde(fid)
    treffer = FELD.findall(s[a:b])
    if len(treffer) != 1:
        raise SystemExit(f"ABBRUCH: {fid!s} hat {len(treffer):d} verweis-Felder im Block (erwartet 1)")
    return p, json.loads(f'"{treffer[0][1]}"')

def setze(fid, neu, trocken=False, gesichert=_GESICHERT):
    p, s, a, b = finde(fid)
    block = s[a:b]
    treffer = FELD.findall(block)
    if len(treffer) != 1:
        raise SystemExit(f"ABBRUCH: {fid!s} hat {len(treffer):d} verweis-Felder im Block (erwartet 1)")
    alt = json.loads(f'"{treffer[0][1]}"')
    if alt == neu:
        print(f"  = {fid} unveraendert")
        return False
    neu_roh = json.dumps(neu, ensure_ascii=False)
    neu_block, n = FELD.subn(lambda m: m.group(1) + neu_roh, block, count=1)
    if n != 1:
        raise SystemExit(f"ABBRUCH: Ersetzung in {fid} hat nicht genau einmal gegriffen")
    print(f"  {fid!s}\n      alt: {alt!s}\n      neu: {neu!s}")
    if trocken:
        return True
    neu_s = s[:a] + neu_block + s[b:]
    if not nur_verweis_neu(s, neu_s, fid, neu):      # parst zugleich: Syntaxprobe VOR dem Schreiben
        raise SystemExit(f"ABBRUCH: {fid}: Gegenprobe, es haette sich mehr als sein verweis geaendert")
    if not gesichert[0]:
        ziel = os.path.join(tempfile.gettempdir(), "verweis_backup_{!s}".format(time.strftime("%Y%m%d_%H%M%S")))
        shutil.copytree(POOL, ziel)
        print(f"Sicherung: {ziel!s}")
        gesichert[0] = True
    with open(p, "w", encoding="utf-8", newline="") as fh:
        fh.write(neu_s)
    return True

def lies_argumente(a):
    """(befehl, werte, trocken); None bei unbekanntem Schalter oder falscher Anzahl, statt still zu schreiben."""
    trocken = "--trocken" in a
    a = [x for x in a if x != "--trocken"]
    anzahl = {"--zeige": 1, "--setze": 2, "--batch": 1, "--probe": 0}
    if not a or anzahl.get(a[0]) != len(a) - 1 or any(x.startswith("--") for x in a[1:]):
        return None
    return a[0], a[1:], trocken

def probe():
    """Faelle mit bekannter Antwort, in einem Wegwerf-Pool."""
    global POOL
    voll = '[\n  {"verweis": "A alt", "id": "M01-001"},\n  {"verweis": "B alt", "id": "M01-002", "x": "\\"id\\": \\"M01-001\\""}\n]\n'
    echt, gut = POOL, []
    with tempfile.TemporaryDirectory() as ort:
        POOL = ort
        datei = os.path.join(ort, "pool_x.json")
        with open(datei, "w", encoding="utf-8", newline="") as fh:
            fh.write(voll)
        gut.append(("liest den eigenen Verweis (verweis vor id)", lies("M01-001")[1] == "A alt"))
        setze("M01-001", "A neu", True, [True])
        with open(datei, encoding="utf-8", newline="") as fh:
            gut.append(("--trocken schreibt nicht", fh.read() == voll))
        setze("M01-001", "A neu", False, [True])
        with open(datei, encoding="utf-8", newline="") as fh:
            gut.append(("aendert nur die Zielfrage", fh.read() == voll.replace("A alt", "A neu")))
        try:
            finde("M01-009")
            gut.append(("unbekannte ID bricht ab", False))
        except SystemExit:
            gut.append(("unbekannte ID bricht ab", True))
    POOL = echt
    gut.append(("Gegenprobe erkennt die falsche Frage", not nur_verweis_neu(voll, voll.replace("B alt", "A neu"), "M01-001", "A neu")))
    gut.append(("--troken bricht ab", lies_argumente(["--setze", "M01-001", "x", "--troken"]) is None))
    gut.append(("--trocken wird erkannt", lies_argumente(["--setze", "M01-001", "x", "--trocken"]) == ("--setze", ["M01-001", "x"], True)))
    for name, ok in gut:
        print(f"  {'ok ' if ok else 'ROT'} {name}")
    print(f"[verweis_setzen --probe] {sum(ok for _, ok in gut)}/{len(gut)}")
    return all(ok for _, ok in gut)

def main():
    gelesen = lies_argumente(sys.argv[1:])
    if gelesen is None:
        raise SystemExit(__doc__)
    befehl, werte, trocken = gelesen
    if befehl == "--probe":
        raise SystemExit(0 if probe() else 1)
    if befehl == "--zeige":
        p, v = lies(werte[0])
        print(f"{werte[0]!s}  ({os.path.basename(p)!s})\n  {v!s}")
    elif befehl == "--setze":
        setze(werte[0], werte[1], trocken)
    else:
        with open(werte[0], encoding="utf-8") as fh:
            auftrag = json.load(fh)
        for fid in auftrag:
            lies(fid)                      # erst alle IDs pruefen, dann schreiben: kein halb erledigter Batch
        n = sum(1 for fid, neu in sorted(auftrag.items()) if setze(fid, neu, trocken))
        print("{!s}: {:d} von {:d} geaendert".format("TROCKENLAUF" if trocken else "GESCHRIEBEN", n, len(auftrag)))

if __name__ == "__main__":
    main()
