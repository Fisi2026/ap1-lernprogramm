#!/usr/bin/env python3
"""P14: Eintraege, deren LOESUNG sich zwischen zwei Staenden des Pools geaendert hat. Nur lesen (git show).

  python3 P14_auswahl.py [ALT] [NEU] [--ids]     Vorgabe 836e3083 gegen f91dbd77
Verglichen wird, was als richtig gilt, nicht Tipp, Erklaerung, Fragetext oder falsche Antworten.
Rang 1 richtige Option oder Ergebnis · 2 Zuordnung, Reihenfolge, Beschriftung, Luecke · 3 Toleranz, Rechenweg, Einheit
Rang 4 Punkteliste, Musterloesung · 5 nur mehr Schreibweisen anerkannt · 6 nur anders formuliert (gleiche Zahlen, mind. 60 % gleiche Woerter)
"""
import collections
import json
import re
import subprocess
import sys

NAMEN = {1: "richtige Option oder Ergebnis", 2: "Zuordnung, Reihenfolge, Beschriftung, Luecke", 3: "Toleranz, Rechenweg, Einheit",
         4: "Punkteliste, Musterloesung", 5: "nur mehr Schreibweisen anerkannt", 6: "nur anders formuliert"}


def git(*a):
    return subprocess.run(["git", *a], capture_output=True, check=True).stdout.decode("utf-8")


def lade(rev):
    """Faelle werden in Teilaufgaben zerlegt: FALL-01.1, FALL-01.2 ..."""
    r = {}
    for f in git("ls-tree", "--full-tree", "--name-only", rev, "pool/").split():
        for e in json.loads(git("show", rev + ":" + f)) if f.endswith(".json") else []:
            for i, x in enumerate(e.get("teilaufgaben", [e]), 1):
                r[e["id"] + (".%d" % i if "teilaufgaben" in e else "")] = x
    return r


def worte(s):
    return set(re.findall(r"[a-zäöüß]{4,}|\d+(?:[.,]\d+)*", s.lower()))


def gleich(a, b):
    """gleiche Zahlen und mindestens 60 % gemeinsame Woerter = nur anders formuliert"""
    x, y = worte(a), worte(b)
    zahl = lambda w: {z for z in w if z[0].isdigit()}
    return zahl(x) == zahl(y) and len(x & y) >= 0.6 * max(1, len(x | y))


def text(rang, a, b):
    """zwei Listen von Texten, die als richtig gelten"""
    if a == b:
        return 0
    if len(a) != len(b):
        return rang
    return rang if any(not gleich(x, y) for x, y in zip(a, b)) else 6


def wahl(e, idx="loesungIndex"):
    return [e["optionen"][e[idx]]]


def rang(a, n):
    t = n.get("typ")
    if a.get("typ") != t:
        return 1
    r = []
    if t == "mc":
        r.append(text(1, wahl(a), wahl(n)))
    elif t == "mehrfach":
        r.append(text(1, sorted(a["optionen"][i] for i in a["loesungIndizes"]), sorted(n["optionen"][i] for i in n["loesungIndizes"])))
    elif t == "szenario2":
        r += [text(1, wahl(a[s]), wahl(n[s])) for s in ("schritt1", "schritt2")]
    elif t == "dropdown":
        for x, y in zip(a["luecken"], n["luecken"]):
            r += [text(1, [x["optionen"][x["loesung"]]], [y["optionen"][y["loesung"]]]), 5 if x.get("akzeptiert") != y.get("akzeptiert") else 0]
    elif t == "bild" and "optionen" in n:
        r.append(text(1, wahl(a), wahl(n)))
    elif t in ("bild", "lueckentext"):
        r += [(0 if x == y else 5 if x[0] == y[0] else 2) for x, y in zip(a["luecken"], n["luecken"])]
    elif t == "zuordnung":
        r += [text(2, x, y) for x, y in zip(a["paare"], n["paare"])] + [0 if len(a["paare"]) == len(n["paare"]) else 2]
    elif t in ("reihenfolge", "matrix", "kreuztabelle", "mtf", "beschriftung"):
        for k in ("schritte", "elemente", "zeilen", "aussagen", "ziele"):
            f = lambda e: [json.dumps(x, ensure_ascii=False) for x in e.get(k, [])]
            r.append(text(2, f(a), f(n)))
    elif t == "rechenweg":
        wert = lambda e: [{k: v for k, v in x.items() if k in ("wert", "formel", "folge")} for x in [e["ergebnis"], *e.get("zwischen", [])]]
        r += [1 if wert(a) != wert(n) else 0] + [3 if a.get(k) != n.get(k) else 0 for k in ("ergebnis", "zwischen", "wege", "einheit")]
    elif t == "rechenassistent":
        def schritte(e):
            return [s for v in [e, *e.get("varianten", [])] for s in v["schritte"]]
        for x, y in zip(schritte(a), schritte(n)):
            p, q = ([x.get("loesung")], [y.get("loesung")])
            r.append(0 if x == y else 5 if p != q and x["loesung"][0] == y["loesung"][0] else 1 if p != q else 3 if x.get("dezimalen") != y.get("dezimalen") else 0)
    elif t in ("trace", "kalkulation"):
        for x, y in zip(sum(a["zeilen"], []), sum(n["zeilen"], [])):
            if isinstance(y, dict) and "loesung" in y:
                r.append(0 if x["loesung"] == y["loesung"] else 5 if x["loesung"][0] == y["loesung"][0] else 1)
            elif isinstance(y, str):
                r.append(1 if x != y else 0)
    elif t == "hotspot":
        f = lambda e: [json.dumps(z, ensure_ascii=False) for z in e["zonen"] if z["richtig"]]
        r.append(text(1, f(a), f(n)))
    elif t == "fehlersuche":
        i = n["fehlerZeile"] if "fehlerZeile" in n else None
        r.append(1 if {k: v for k, v in a.items() if "ehler" in k} != {k: v for k, v in n.items() if "ehler" in k} else 0)
        if isinstance(i, int):
            r.append(text(1, [a["zeilen"][i]], [n["zeilen"][i]]))
    elif t in ("freitext", "erklaeren"):
        r += [4 if a.get(k) != n.get(k) else 0 for k in ("punkteliste", "musterloesung", "schluesselbegriffe")]
    else:   # felder, code, konsole, diagramm, baukasten, struktogramm, netzplan, gantt
        for k in ("aufgaben", "sql", "zeilen", "soll", "bausteine", "geruest", "alternativ", "loesung"):
            if a.get(k) != n.get(k):
                r.append({"felder": 3}.get(t, 2 if t in ("baukasten", "struktogramm") else 5))
    return min([x for x in r if x], default=0)


def main(arg):
    rev = [x for x in arg if not x.startswith("--")] or ["836e3083", "f91dbd77"]
    a, n = lade(rev[0]), lade(rev[1])
    beide = [i for i in n if i in a]
    print("in beiden Staenden:", len(beide), "· geaendert:", sum(a[i] != n[i] for i in beide))
    je = collections.defaultdict(list)
    for i in beide:
        if a[i] != n[i]:
            je[rang(a[i], n[i])].append(i)
    print("Loesung unveraendert:", len(je[0]))
    for k in sorted(NAMEN):
        c = collections.Counter(n[i].get("typ", "fall") for i in je[k])
        print("Rang", k, NAMEN[k] + ":", len(je[k]), dict(c.most_common()))
        if "--ids" in arg:
            print("   ", " ".join(je[k]))
    folge = ["zuordnung", "kreuztabelle", "reihenfolge", "mtf", "matrix", "struktogramm", "baukasten"]
    zwei = sorted(je[2], key=lambda i: folge.index(n[i]["typ"]))
    platz = max(0, 150 - len(je[1]))
    print("Geloest:", len(je[1]), "+", len(zwei[:platz]), "· Rest aus Rang 2:", " ".join(zwei[platz:]))


if __name__ == "__main__":
    main(sys.argv[1:])
