"""Z11 Nr. 1: alle 24 trace-Fragen. Der Code der Frage läuft wirklich (pseudo.py); je Spalte steht nur, welcher Wert dort hingehört."""
from pool import FRAGEN, Zaehler
from pseudo import laufe

Z = Zaehler("Schreibtischtests")
A = lambda r: r[2][-1] if r[2] else ""          # Ausgabe in diesem Durchlauf
NACH = lambda n: lambda r: r[1][n]
VOR = lambda n: lambda r: r[0][n]
LISTE = lambda r: r[1]["Liste"][r[1]["i"] - 1]
KOMMA = lambda l: ",".join(map(str, l))
SPALTEN = {                                       # aus Frage und Spaltentitel, nicht aus der Lösung
    "M04-050": [NACH("wert"), NACH("anzahl"), NACH("muenzen"), NACH("rest")],
    "M04-901": [NACH("i"), NACH("summe"), A],
    "M04-902": ["nr", NACH("x"), A],
    "M04-903": ["nr", NACH("ergebnis")],
    "M04-940": [NACH("i"), NACH("summe"), A],
    "M04-941": [NACH("i"), NACH("produkt"), A],
    "M04-942": [VOR("n"), A, NACH("n")],
    "M04-943": [VOR("zahl"), A, NACH("zahl")],
    "M04-944": [NACH("i"), LISTE, NACH("min"), A],
    "M04-945": [NACH("i"), LISTE, NACH("max"), A],
    "M04-946": [NACH("i"), LISTE, NACH("zaehler"), A],
    "M04-947": [NACH("i"), NACH("rest"), NACH("zahl"), A],
    "M04-948": ["nr", NACH("a"), NACH("b"), lambda r: "a={}, b={}".format(*r[2][-1])],
    "M04-949": [NACH("i"), NACH("ergebnis"), A],
    "M04-950": [NACH("i"), A, NACH("a"), NACH("b")],
    "M04-951": [NACH("ziffer"), NACH("summe"), NACH("zahl"), A],
    "M04-952": [NACH("i"), NACH("summe"), NACH("mittelwert"), A],
    "M04-953": [NACH("i"), lambda r: "ja" if r[0]["Liste"] != r[1]["Liste"] else "nein", lambda r: KOMMA(r[1]["Liste"]), lambda r: KOMMA(r[2][-1])],
    "M04-954": [NACH("i"), NACH("zeichen"), NACH("laenge"), A],
    "M04-955": [NACH("i"), lambda r: r[1]["i"] % 2, lambda r: r[1]["i"] % 4, A],
    "M04-956": [NACH("i"), lambda r: r[1]["i"] ** 2, NACH("summe"), A],
}


def text(w):
    if isinstance(w, float) and w == int(w):
        w = int(w)
    return str(w).replace(".", ",")


def vorwaerts(zeilen):
    """M01-050 aus dem Text: Dauer und Vorgänger lesen."""
    import re
    ende, aus = {}, []
    for z in zeilen:
        n, d, rest = re.match(r"Vorgang (\w): Dauer (\d+), (.*)", z).groups()
        vor = re.findall(r"\b[A-E]\b", rest) if "kein" not in rest else []
        a = max([ende[v] for v in vor], default=0)
        ende[n] = a + int(d)
        aus.append([n, str(a), str(ende[n])])
    return aus


def gantt(zeilen):
    import re
    ende = {}
    for z in zeilen:
        n, s, d = re.match(r"Vorgang (\w): Start Woche (\d+), Dauer (\d+)", z).groups()
        ende[int(s) + int(d) - 1] = n
    schluss = max(ende)
    return [[str(w), ende.get(w, "–"), str(schluss - w)] for w in range(1, schluss + 1)]


def wert(zeilen):
    import re
    aus, vor = [], 0
    for i, z in enumerate(zeilen, 1):
        zahlen = [int(x.replace(".", "")) for x in re.findall(r"([\d.]+) EUR", z)]
        vl = vor + zahlen[0]
        aus.append([i, zahlen[1], vl, zahlen[1] - vl])
        vor = zahlen[1]
    return [[f"Stufe {i}"] + [f"{x:,}".replace(",", ".") for x in r] for i, *r in aus]


for q in FRAGEN.values():
    if q["typ"] != "trace":
        continue
    i = q["id"]
    if i in SPALTEN:
        basis = 1 if "Index 1" in q["frage"] else 0
        code = q["code"]
        if i == "M04-954":                        # Zeichenkette mit erstem Index 1
            code = [z.replace("wort[i]", "wort[i-1]") for z in code]
        _, runden, _ = laufe(code, basis=basis)
        eigen = [[text(n + 1 if s == "nr" else s(r)) for s in SPALTEN[i]] for n, r in enumerate(runden)]
    else:
        eigen = {"M01-050": vorwaerts, "M01-514": gantt, "M03-315": wert}[i](q["code"])
    Z.pruefe(i, "Zahl der Zeilen", len(eigen), len(q["zeilen"]))
    for n, (a, b) in enumerate(zip(eigen, q["zeilen"]), 1):
        for s, x, y in zip(q["spalten"], a, b):
            Z.pruefe(i, f"Zeile {n}, {s}", x, y[0] if isinstance(y, list) else y)
assert len(Z.ids) == 24, "nicht alle trace-Fragen gelaufen"
Z.schluss()
