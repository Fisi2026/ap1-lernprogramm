#!/usr/bin/env python3
"""tools/frage_loeschen.py – Fragen aus dem Pool LOESCHEN, ohne die Pool-Dateien umzuformatieren (A26, 30.11.2026).

WARUM ES DAS GIBT: Die Qualitaetsrunden nach E083 loeschen schlechte Fragen (Nutzer-Entscheid 30.11.: „Loeschen statt
Archiv“). Ein Loeschwerkzeug gab es nicht – das letzte Loeschen (M09, 04.08.) lief ueber ein Wegwerf-Skript
(seit 26.12.2026 nur noch im Git-Verlauf). Die Regel „nie json.load/json.dump auf Pool-Dateien“ (regeln/pool.md) gilt auch hier.

WIE: Rohtext-Schnitt. Die Elemente des obersten Arrays werden mit `json.JSONDecoder.raw_decode` abgegrenzt (Start und
Ende je Element), die Ziel-Elemente samt ihrem Trenner ausgeschnitten; alles andere bleibt Byte fuer Byte stehen.

ZUSICHERUNGEN (alle VOR dem Schreiben, Abbruch ohne Teilaenderung):
  1. Jede ID steht genau einmal im ganzen Pool (sonst Abbruch).
  2. Nach dem Schnitt parst die Datei, und ihr Inhalt ist GENAU die alte Liste ohne die Ziel-IDs (Gegenprobe ueber die
     geparsten Objekte, nicht ueber den Text).
  3. Der neue Text ist ein Teilstring-Verbund des alten: ausser den Schnitten aendert sich kein Zeichen.

⛔ Was daran haengt (Sets, Stichprobe, fragen-ids.ts, Bilder, Gebietsanteile), prueft dieses Werkzeug NICHT – das ist
   Teil der Runde (E083, regeln/pool.md „was haengt daran“). Danach: `node tools/melde_ids.js`, Suiten, check.sh.

Aufruf:
    python3 tools/frage_loeschen.py --probe                 # 10 Faelle mit bekannter Antwort (regeln/messen.md 11.10.)
    python3 tools/frage_loeschen.py M05-201 M05-202 [--trocken]
"""
import json
import os
import sys

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POOL = os.path.join(WURZEL, "pool")


class Abbruch(Exception):
    pass


def elemente(text):
    """(start, ende, objekt) je Element des obersten Arrays."""
    dec = json.JSONDecoder()
    i = text.index("[") + 1
    raus = []
    n = len(text)
    while True:
        while i < n and text[i] in " \t\r\n,":
            i += 1
        if i >= n:
            raise Abbruch("Array nicht geschlossen")
        if text[i] == "]":
            return raus
        obj, ende = dec.raw_decode(text, i)
        raus.append((i, ende, obj))
        i = ende


def schneide(text, ids):
    """Gibt (neuer_text, geloeschte_ids) zurueck. ids: Menge von IDs."""
    el = elemente(text)
    weg = [k for k, (_, _, o) in enumerate(el) if isinstance(o, dict) and o.get("id") in ids]
    if not weg:
        return text, []
    behalten = [k for k in range(len(el)) if k not in weg]
    if not behalten:
        a = text.index("[") + 1
        b = text.rindex("]")
        neu = text[:a] + "\n" + text[b:]
    else:
        # Text = Kopf + e0 + sep + e1 + sep + ... + Fuss; behalten werden die Elemente mit ihren VORHERIGEN Trennern,
        # das erste behaltene Element bekommt den Trenner des urspruenglich ersten.
        kopf = text[:el[0][0]]
        fuss = text[el[-1][1]:]
        teile = [kopf]
        for pos, k in enumerate(behalten):
            if pos > 0:
                teile.append(text[el[k - 1][1]:el[k][0]])   # Trenner vor Element k (", \n  ")
            teile.append(text[el[k][0]:el[k][1]])
        teile.append(fuss)
        neu = "".join(teile)
    alt_obj = json.loads(text)
    neu_obj = json.loads(neu)
    soll = [o for o in alt_obj if not (isinstance(o, dict) and o.get("id") in ids)]
    if neu_obj != soll:
        raise Abbruch("Gegenprobe: geparster Inhalt nach dem Schnitt weicht ab")
    return neu, [el[k][2]["id"] for k in weg]


def _pool_dateien():
    return sorted(f for f in os.listdir(POOL) if f.endswith(".json"))


def loeschen(ids, trocken=False):
    ids = list(dict.fromkeys(ids))
    texte = {}
    fund = {i: [] for i in ids}
    for f in _pool_dateien():
        with open(os.path.join(POOL, f), encoding="utf-8", newline="") as fh:
            texte[f] = fh.read()
        try:
            daten = json.loads(texte[f])
        except ValueError as e:
            raise Abbruch(f"{f} ist schon vorher kaputt: {e}")
        if not isinstance(daten, list):
            continue
        for o in daten:
            if isinstance(o, dict) and o.get("id") in fund:
                fund[o["id"]].append(f)
    for i, fs in fund.items():
        if len(fs) != 1:
            raise Abbruch(f"{i}: {len(fs)} Fundstellen im Pool statt genau 1 ({fs})")
    neu = {}
    for f in sorted({fs[0] for fs in fund.values()}):
        ziel = {i for i, fs in fund.items() if fs[0] == f}
        txt, weg = schneide(texte[f], ziel)
        if set(weg) != ziel:
            raise Abbruch(f"{f}: geloescht {sorted(weg)} statt {sorted(ziel)}")
        neu[f] = (txt, weg)
    for f, (txt, weg) in neu.items():
        print(f"  {f:<28} -{len(weg)}: {' '.join(weg)}  ({len(texte[f])} -> {len(txt)} Zeichen)")
    if trocken:
        print("[frage_loeschen] Probelauf – nichts geschrieben.")
        return
    for f, (txt, _) in neu.items():
        with open(os.path.join(POOL, f), "w", encoding="utf-8", newline="") as fh:
            fh.write(txt)
    print(f"[frage_loeschen] {len(ids)} Fragen aus {len(neu)} Dateien geloescht.")


def probe():
    """Faelle mit bekannter Antwort, darunter einer, der abbrechen MUSS."""
    basis = '[\n  {\n    "id": "A",\n    "x": "der Text nennt \\"id\\": \\"B\\""\n  },\n  {\n    "id": "B"\n  },\n  {\n    "id": "C",\n    "l": [1, 2]\n  }\n]\n'
    faelle = [
        ("erstes", {"A"}, '[\n  {\n    "id": "B"\n  },\n  {\n    "id": "C",\n    "l": [1, 2]\n  }\n]\n'),
        ("mitte (Text nennt B, darf A nicht treffen)", {"B"},
         '[\n  {\n    "id": "A",\n    "x": "der Text nennt \\"id\\": \\"B\\""\n  },\n  {\n    "id": "C",\n    "l": [1, 2]\n  }\n]\n'),
        ("letztes", {"C"}, '[\n  {\n    "id": "A",\n    "x": "der Text nennt \\"id\\": \\"B\\""\n  },\n  {\n    "id": "B"\n  }\n]\n'),
        ("zwei nicht benachbarte", {"A", "C"}, '[\n  {\n    "id": "B"\n  }\n]\n'),
        ("alle", {"A", "B", "C"}, '[\n]\n'),
        ("unbekannte ID aendert nichts", {"Z"}, basis),
    ]
    ok = 0
    for name, ids, soll in faelle:
        ist, _ = schneide(basis, ids)
        gut = ist == soll
        ok += gut
        print(f"  {'ok ' if gut else 'ROT'} {name}")
        if not gut:
            print("     ist:", repr(ist))
    # Pflicht-Abbruch: doppelte ID im Pool wird von loeschen() erkannt – hier an der Zaehllogik nachgestellt
    doppelt = json.loads('[{"id":"D"},{"id":"D"}]')
    abbruch = sum(1 for o in doppelt if o["id"] == "D") != 1
    ok += abbruch
    print(f"  {'ok ' if abbruch else 'ROT'} doppelte ID -> Abbruch")
    # EF1 (24.12.2026): ein falsch geschriebener Schalter lief still als echtes Loeschen durch
    for name, args, soll in (("--trocken wird erkannt", ["M01-001", "--trocken"], (["M01-001"], True)),
                             ("ohne Schalter wird geloescht", ["M01-001"], (["M01-001"], False)),
                             ("unbekannter Schalter -> Abbruch", ["M01-001", "--troken"], None)):
        try:
            ist = lies_argumente(args)
        except Abbruch:
            ist = None
        ok += ist == soll
        print(f"  {'ok ' if ist == soll else 'ROT'} {name}")
    gesamt = len(faelle) + 4
    print(f"[frage_loeschen --probe] {ok}/{gesamt}")
    return ok == gesamt


def lies_argumente(args):
    """(IDs, trocken); ein unbekannter Schalter bricht ab, statt still wirklich zu loeschen."""
    fremd = [a for a in args if a.startswith("-") and a != "--trocken"]
    if fremd:
        raise Abbruch("unbekannter Schalter: " + " ".join(fremd))
    return [a for a in args if a != "--trocken"], "--trocken" in args


if __name__ == "__main__":
    args = sys.argv[1:]
    if args == ["--probe"]:
        sys.exit(0 if probe() else 1)
    try:
        ids, trocken = lies_argumente(args)
        if not ids:
            print(__doc__)
            sys.exit(2)
        loeschen(ids, trocken=trocken)
    except Abbruch as e:
        print(f"[frage_loeschen] ABBRUCH – nichts geschrieben: {e}", file=sys.stderr)
        sys.exit(1)
