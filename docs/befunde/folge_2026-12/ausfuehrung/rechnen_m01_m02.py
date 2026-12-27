"""Z11: Rechenfragen aus M01, M02 und den Fall-Teilen. Gerechnet wird nur aus der Aufgabe, dann mit dem Pool verglichen.
Netzplan und Balkenplan: zusätzlich Vergleich mit der Musterlösung, die die App selbst rechnet (node, neuLoesung)."""
import itertools
import json
import math
import random
import re
import subprocess
from datetime import date
from decimal import ROUND_HALF_UP, Decimal
from pathlib import Path

from pool import FRAGEN, WURZEL, Zaehler, gegeben

Z = Zaehler("Rechnen M01/M02/Fälle")
D = lambda x: Decimal(str(x))


def r2(x, n=2):
    return D(x).quantize(Decimal(1).scaleb(-n), ROUND_HALF_UP)


def zahl(s):
    """Zahl im Lösungstext -> Decimal (deutsch; ein Punkt ohne Dreiergruppe ist ein Dezimalpunkt, wie in der App)."""
    t = re.sub(r"[^\d.,\-]", "", str(s).replace("−", "-"))
    if "," in t or re.fullmatch(r"-?\d{1,3}(\.\d{3})+", t):
        t = t.replace(".", "").replace(",", ".")
    return D(t)


def de(x, n=2):
    return f"{r2(x, n):,f}".replace(",", " ").replace(".", ",").replace(" ", ".")


# ---------------------------------------------------------------- rechenweg
def rw(qid, angaben, werte, weitere=None):
    gegeben(qid, *angaben)
    q = FRAGEN[qid]
    felder = q["zwischen"] + [q["ergebnis"]]
    Z.pruefe(qid, "Felder", sorted(werte), sorted(f["id"] for f in felder))
    andere = weitere if isinstance(weitere, list) else [weitere] * len(q.get("wege", []))
    for weg, neben in zip([{}] + q.get("wege", []), [None] + andere):
        pool = {f["id"]: D(f["wert"]) for f in felder}
        folge = {f["id"]: f.get("folge") for f in felder}
        eigen = {k: D(v) for k, v in werte.items()}
        for k, a in weg.items():
            if isinstance(a, str):
                pool[k], folge[k], eigen[k] = pool[a], None, eigen[a]
                continue
            a = a if isinstance(a, dict) else {"wert": a}
            if "wert" in a:
                pool[k], folge[k], eigen[k] = D(a["wert"]), a.get("folge"), D(neben[k])
        for f in felder:
            k, tol = f["id"], D(f.get("toleranz", "0.005"))
            Z.pruefe(qid, f"Wert {k}{' (Weg)' if weg else ''}", r2(eigen[k]) if abs(eigen[k] - pool[k]) > tol else pool[k], pool[k])
            if folge[k]:
                assert re.fullmatch(r"[\w .+\-*/(),]+", folge[k])
                wert = eval(folge[k], {"__builtins__": {}, "min": min, "max": max}, {n: float(v) for n, v in pool.items()})
                Z.pruefe(qid, f"folge {k}", abs(wert - float(pool[k])) <= float(tol) + 1e-9, True)


rw("M01-008", ("120 Std.", "130 Std.", "80 €"), {"vor": 120 * 80, "nach": 130 * 80, "abw": 10 * 80, "e": r2(D(800) * 100 / 9600)})
rw("M01-107", ("24 h à 85", "1.200", "3 × 40"), {"p1": 24 * 85, "p3": 3 * 40, "e": 24 * 85 + 1200 + 3 * 40})
rw("M01-980", ("FAZ = 9", "Dauer = 4", "GP = 5"), {"saz": 9 + 5, "e": 9 + 5 + 4})
rw("M01-981", ("FAZ = 6", "Dauer = 5", "SAZ = 10"), {"fez": 6 + 5, "sez": 10 + 5, "e": 15 - 11})
rw("M01-982", ("40 Arbeitsstunden", "75 €", "800 €", "120 €", "15 %"), {"pers": 40 * 75, "kosten": 3000 + 800 + 120, "gewinn": D(3920) * 15 / 100, "e": D(3920) * D("1.15")})
rw("M01-983", ("4.200", "36 h à 92", "1.800"), {"tech": 36 * 92, "e": 4200 + 36 * 92 + 1800})
rw("M01-998", ("drei Standorten", "sechs Beschäftigte", "300 €", "3.600", "1.800"), {"z1": 6 * 300, "z2": 3 * 6 * 300, "e": 5400 + 3600 + 1800})
rw("M02-006", ("30 %", "40 %", "Preis 7", "Preis 9"), {"nwa": D("7.1"), "nwb": 9 * D(".3") + 6 * D(".4") + 8 * D(".3"), "e": D("7.5") - (7 * D(".3") + 8 * D(".4") + 6 * D(".3"))},
   [{"nwa": 710, "nwb": 750, "e": 750 - 710}, {"nwa": 710, "nwb": 750, "e": D(750 - 710) / 100}])   # Wege in Prozentpunkten
rw("M02-101", ("10 Docking", "180", "15 %", "3 %", "45"), {"liste": 1800, "ziel": 1800 * D(".85"), "bar": 1530 * D(".97"), "e": 1530 * D(".97") + 45},
   {"liste": 180, "ziel": 180 * D(".85"), "bar": 153 * D(".97"), "e": 153 * D(".97") * 10 + 45})        # Weg je Stück
rw("M02-982", ("2.400", "15 %", "3 %", "80 €"), {"ziel": 2400 * D(".85"), "bar": 2040 * D(".97"), "e": 2040 * D(".97") + 80})
rw("M02-983", ("12.500", "12 %", "2 %", "240"), {"ziel": 12500 * D(".88"), "bar": 11000 * D(".98"), "e": 11000 * D(".98") + 240})
bara, barb = 6000 * D(".88") * D(".98"), 5800 * D(".92") * D(".97")
rw("M02-984", ("6.000", "12 %", "2 %", "150", "5.800", "8 %", "3 %", "90"), {"bara": r2(bara), "barb": r2(barb), "beza": r2(bara + 150), "bezb": r2(barb + 90), "e": r2(bara + 150) - r2(barb + 90)})
na, nb = 8 * D(".30") + 6 * D(".45") + 7 * D(".25"), 6 * D(".30") + 9 * D(".45") + 7 * D(".25")
rw("M02-985", ("30 %", "45 %", "25 %", "Kosten 8", "Kosten 6"), {"nwa": na, "nwb": nb, "e": nb - na}, [{"nwa": na * 100, "nwb": nb * 100, "e": (nb - na) * 100}, {"nwa": na * 100, "nwb": nb * 100, "e": nb - na}])
rw("M02-986", ("40 Tage", "2 %", "10 Tagen", "360"), {"tage": 40 - 10, "zins": r2(D(2) / 98 * 100), "e": r2(D(2) / 98 * 360 / 30 * 100)})
rw("M02-987", ("8.000", "15 %", "2 %", "200"), {"ziel": 8000 * D(".85"), "bar": 6800 * D(".98"), "e": 6800 * D(".98") + 200})
barx, bary = 30 * 120 * D(".90") * D(".98"), 30 * 130 * D(".85") * D(".97")
rw("M02-988", ("30 Router", "120 €", "10 %", "90 €", "130 €", "15 %", "3 %", "60 €"), {"barx": barx, "bary": bary, "bezx": barx + 90, "bezy": bary + 60, "e": (bary + 60) - (barx + 90)})
rw("M02-989", ("3.500", "8 %", "3 %", "70 €"), {"ziel": 3500 * D(".92"), "bar": 3220 * D(".97"), "e": 3220 * D(".97") + 70})
t = {"preis": 7 * D(".40"), "leistung": 9 * D(".35"), "service": 6 * D(".25")}
rw("M02-997", ("40 %", "7 Punkte", "35 %", "9 Punkte", "25 %", "6 Punkte"), {**t, "e": sum(t.values())}, [{**{k: v * 100 for k, v in t.items()}, "e": sum(t.values()) * 100}, {**{k: v * 100 for k, v in t.items()}, "e": sum(t.values())}])
rw("M02-998", ("2.000", "10 %", "2 %"), {"r": 2000 * D(".9"), "s": 1800 * D(".98")}, {"r": 1800 * D(".02"), "s": 1800 - 1800 * D(".02")})   # Weg: r = Skontobetrag


# ---------------------------------------------------------------- rechenassistent
def ra(qid, angaben, rechnung):
    gegeben(qid, *angaben)
    q = FRAGEN[qid]
    namen = list(q["variablen"])
    bereiche = [[D(v["min"]) + i * D(v.get("schritt", 1)) for i in range(int((D(v["max"]) - D(v["min"])) / D(v.get("schritt", 1))) + 1)] for v in q["variablen"].values()]
    faelle = list(itertools.product(*bereiche))
    if len(faelle) > 300:
        faelle = random.Random(11).sample(faelle, 300)
    schlecht = {}
    for fall in faelle:
        werte = dict(zip(namen, fall))
        eigen = rechnung(**werte)
        assert len(eigen) == len(q["schritte"]), qid
        pool = {k: float(v) for k, v in werte.items()}
        for i, (s, e) in enumerate(zip(q["schritte"], eigen), 1):
            assert re.fullmatch(r"[\w .+\-*/()]+", s["formel"])
            p = r2(repr(eval(re.sub(r"\bas\b", "as_", s["formel"]), {"__builtins__": {}}, {("as_" if k == "as" else k): v for k, v in pool.items()}) + 1e-9), s.get("dezimalen", 2))
            pool[f"s{i}"] = float(p)
            if r2(e, s.get("dezimalen", 2)) != p:
                schlecht.setdefault(i, (dict(werte), e, p))
    for i in range(1, len(q["schritte"]) + 1):
        Z.pruefe(qid, f"Schritt {i} über {len(faelle)} Fälle", schlecht.get(i, "gleich"), "gleich")


ra("M01-500", ("A -> B -> C", "FAZ = 0"), lambda dauerA, dauerB, dauerC: [dauerA, dauerA + dauerB, dauerA + dauerB + dauerC])
ra("M01-501", ("parallelen",), lambda dauerA, dauerB, dauerC: [dauerA, dauerA + dauerB, dauerA + dauerC, max(dauerA + dauerB, dauerA + dauerC) - (dauerA + dauerB)])
ra("M01-502", ("zwei parallele Pfade",), lambda a1, a2, b1, b2: [a1 + a2, b1 + b2, max(a1 + a2, b1 + b2), max(a1 + a2, b1 + b2) - min(a1 + a2, b1 + b2)])
ra("M01-508", ("einziger Nachfolger",), lambda faz, d, fp, x: [faz + d, faz + d + fp + x, fp + x, fp])
ra("M01-509", ("8 Stunden", "Risikozuschlag"), lambda budget, pt, satz, material, risiko: [pt * 8, pt * 8 * satz, pt * 8 * satz + material, (pt * 8 * satz + material) * (100 + risiko) / 100, budget - (pt * 8 * satz + material) * (100 + risiko) / 100])
ra("M01-513", ("vor dem Ende",), lambda dauer1, dauer2, ueberlappung, dauer3: [dauer1 - ueberlappung, dauer1 - ueberlappung + dauer2, max(dauer1, dauer1 - ueberlappung + dauer2 + dauer3)])
ra("M01-539", ("auf die Gesamtkosten",), lambda stunden, satz, material, anfahrt, marge: [stunden * satz, stunden * satz + material + anfahrt, (stunden * satz + material + anfahrt) * marge / 100, (stunden * satz + material + anfahrt) * (100 + marge) / 100])


def m02_500(gf, ap, af, bf, bs, **k):
    a = (ap * 20 + af * gf + k["as"] * (80 - gf)) / 100
    b = (6 * D(20) + bf * gf + bs * (80 - gf)) / 100
    return [a, b, abs(a - b)]


ra("M02-500", ("Preis 20", "beim Preis 6"), m02_500)
ra("M02-501", ("20 Tage", "360 Tagen"), lambda r, k, z: [r * k / 100, r - r * k / 100, r2((r - r * k / 100) * z / 100 * 20 / 360), r * k / 100 - r2((r - r * k / 100) * z / 100 * 20 / 360)])
ra("M02-502", ("19 %",), lambda menge, stk, g: [stk, stk * g / 100, stk * (100 + g) / 100, r2(stk * (100 + g) / 100 * 19 / 100), stk * (100 + g) / 100 + r2(stk * (100 + g) / 100 * 19 / 100)])


def m02_503(m, a, ra, f, b):
    ziel = m * a * (100 - ra) / 100
    bar = ziel * D(".98")
    return [ziel, bar, bar + f, r2((bar + f) / m), b - r2((bar + f) / m)]


ra("M02-503", ("2 % Skonto", "frei Haus"), m02_503)
ra("M02-760", ("Bezugskosten",), lambda liste, rabatt, skonto, bezug: [liste * (100 - rabatt) / 100, liste * (100 - rabatt) / 100 * (100 - skonto) / 100, liste * (100 - rabatt) / 100 * (100 - skonto) / 100 + bezug])

# M02-535: feste Varianten, Lösungen als Texte
for nr, (v, g, a, b) in enumerate(zip([FRAGEN["M02-535"]] + FRAGEN["M02-535"]["varianten"],
                                      [(35, 40, 25), (30, 50, 20), (40, 35, 25)], [(7, 8, 6), (6, 8, 7), (7, 6, 8)], [(8, 7, 8), (9, 7, 8), (8, 7, 7)])):
    gegeben("M02-535", f"Kosten (Gewichtung {g[0]}%)", f"Dienstleister A: Kosten {a[0]} Punkte", f"Dienstleister B: Kosten {b[0]} Punkte")
    na, nb = (sum(D(x) * y for x, y in zip(p, g)) / 100 for p in (a, b))
    for i, e in enumerate((na, nb)):
        Z.pruefe("M02-535", f"Variante {nr} Schritt {i + 1}", sorted({r2(zahl(s)) for s in v["schritte"][i]["loesung"]}), [r2(e)])
    sieger, vor = "B" if nb > na else "A", r2(abs(na - nb))
    texte = v["schritte"][2]["loesung"]
    passt = [s for s in texte if re.search(rf"\b{sieger}\b", s) and {vor} & {r2(x.replace(",", ".")) for x in re.findall(r"\d+(?:,\d+)?", s)}]
    Z.pruefe("M02-535", f"Variante {nr} Schritt 3 ({sieger}, {vor})", bool(passt), True)


# ---------------------------------------------------------------- kalkulation
def kalk(qid, angaben, werte):
    """werte: die Lösungszellen zeilenweise von links nach rechts."""
    gegeben(qid, *angaben)
    zellen = [(r, c, z["loesung"]) for r, zeile in enumerate(FRAGEN[qid]["zeilen"]) for c, z in enumerate(zeile) if "loesung" in z]
    Z.pruefe(qid, "Zahl der Lösungszellen", len(werte), len(zellen))
    for e, (r, c, l) in zip(werte, zellen):
        Z.pruefe(qid, f"Zelle {r},{c}", sorted({r2(zahl(s)) for s in l}), [r2(e)])


kalk("M02-921", ("0,30", "0,50", "0,20"), [8 * D(".3"), 7 * D(".5"), 6 * D(".2"), 8 * D(".3") + 7 * D(".5") + 6 * D(".2")])
kalk("M02-922", ("2.000,00", "15 %", "2 %", "84,00"), [300, 1700, 34, 1666, 1666 + 84])
kalk("M02-923", ("5.000,00", "3 %"), [5000 * D(".03"), 5000 - 150])
kalk("M02-924", ("0,40", "0,35", "0,25"), [8 * D(".40"), 6 * D(".35"), 9 * D(".25"), 8 * D(".40") + 6 * D(".35") + 9 * D(".25")])
kalk("M02-925", ("1.750,00", "250", "20 %"), [D(1750) / 250, D(7) * D("1.2")])
kalk("M02-940", ("20 %", "2 %", "120,00", "5.000,00"), [1000, 4000, 80, 3920, 3920 + 120])
kalk("M02-942", ("4.000,00", "25 %", "19 %"), [1000, 5000, 5000 * D(".19"), 5000 * D("1.19")])
kalk("M02-943", ('"3"', '"4"', '"5"'), [3 * 4, 4 * 3, 2 * 5, 1 * 4, 3 + 4 + 2 + 1, 12 + 12 + 10 + 4])
g = [8 * D(".30"), 6 * D(".25"), 9 * D(".20"), 7 * D(".25")]
kalk("M02-944", ("30 %", "25 %", "20 %"), g + [sum(g)])


# ---------------------------------------------------------------- Netzplan und Balkenplan
def netz(vorg):
    """vorg: {id: (Dauer, [Vorgänger])} -> Zeiten je Vorgang, Projektdauer, kritische Vorgänge."""
    w, offen = {}, dict(vorg)
    reihe = []
    while offen:
        for n, (d, v) in list(offen.items()):
            if all(x in w for x in v):
                faz = max((w[x]["fez"] for x in v), default=0)
                w[n] = {"faz": faz, "fez": faz + d}
                reihe.append(n)
                del offen[n]
    ende = max(x["fez"] for x in w.values())
    for n in reversed(reihe):
        nach = [m for m, (_, v) in vorg.items() if n in v]
        w[n]["sez"] = min((w[m]["saz"] for m in nach), default=ende)
        w[n]["saz"] = w[n]["sez"] - vorg[n][0]
        w[n]["gp"] = w[n]["saz"] - w[n]["faz"]
        w[n]["fp"] = min((w[m]["faz"] for m in nach), default=ende) - w[n]["fez"]
    return w, ende, sorted(n for n in w if w[n]["gp"] == 0)


def kette(text):
    """"A3 B4:A" -> {"A": (3, []), "B": (4, ["A"])}"""
    aus = {}
    for teil in text.split():
        kopf, _, v = teil.partition(":")
        aus[kopf[0]] = (int(kopf[1:]), list(v))
    return aus


def app_loesung(qids):
    ordner = Path(WURZEL) / "neu/src/kern/neutypen"
    js = f"import {{neuLoesung, setzeNeutypen}} from {json.dumps((ordner / 'register.ts').as_uri())};import {{NEUTYP_REGISTER}} from {json.dumps((ordner / 'alle.ts').as_uri())};setzeNeutypen(NEUTYP_REGISTER);import fs from 'fs';console.log(JSON.stringify(JSON.parse(fs.readFileSync(0)).map(f=>neuLoesung(f).werte)))"
    aus = subprocess.run(["node", "--input-type=module", "-e", js], input=json.dumps([FRAGEN[i] for i in qids]), capture_output=True, text=True, check=True)
    return dict(zip(qids, json.loads(aus.stdout)))


# Netze aus der Aufgabe (Dauern und Vorgänger)
PLAENE = {
    "M01-900": "A2 B3:A C5:A D2:BC E1:D",
    "M01-901": "A2 B3:A C2:B D8:A E4:A F1:CDE",
    "M01-902": "A10 B2 C4 D1:AB E2:CD F1:E",
    "M01-903": "A2 B4:A C6:A D3:B E2:C F1:DE",
    "M01-904": "A1 B7:A C2:A D3:C E2:BD",
    "M01-987": "A4 B6:A C3:A D2:BC",
    "M01-988": "A3 B4:A C2:A D1:A E1:BCD",
    "M01-989": "A2 B5:A C3:A D2:BC E1:D",
    "M01-905": "A3 B6 C2:A D2:BC E1:D",
    "M01-906": "A2 B3:A C4:A D3:B E2:CD F1:E",      # Vorgänger aus dem Fließtext
    "M01-907": "A2 B6:A C5:A D2:B E3:C F1:DE",
    "M01-908": "A2 B4:A C3:A D5:C E1:B F2:DE G1:F",
    "M01-909": "A3 B1 C4:AB D2:B E2:CD F1:E",       # Vorgänger aus dem Fließtext
    "M01-984": "A3 B4:A C2:A D6:BC E3:B F2:D G2:EF",
    "M01-985": "A3 B2:A C4:A D2:BC E1:D",           # Vorgänger aus dem Fließtext
    "M01-986": "A2 B4:A C3:A D2:BC E1:D",
}
APP = app_loesung(list(PLAENE))
for qid, plan in PLAENE.items():
    q, p = FRAGEN[qid], kette(plan)
    for v in q["vorgaenge"]:
        gegeben(qid, v["name"])
        Z.pruefe(qid, f"Dauer/Vorgänger {v['id']}", p[v["id"]], (v["dauer"], sorted(v["vorgaenger"])))
    w, ende, krit = netz(p)
    abfrage, app = q["abfrage"], APP[qid]
    if q["typ"] == "netzplan":
        vor = q.get("gegeben", {})
        for n, felder in vor.items():
            for f, x in felder.items():
                Z.pruefe(qid, f"gegeben {n}.{f}", w[n][f], x)
        for n in w:
            for f in abfrage.get("felder", []):
                if f not in vor.get(n, {}):
                    Z.pruefe(qid, f"{n}.{f}", str(w[n][f]), app["felder"][n][f])
        if abfrage.get("kritischerPfad"):
            Z.pruefe(qid, "kritischer Pfad", krit, sorted(app["kritischerPfad"]))
        if abfrage.get("projektdauer"):
            Z.pruefe(qid, "Projektdauer", str(ende), app["projektdauer"])
    else:
        fertig = q.get("gegeben", [])
        for n in w:
            if abfrage.get("balken") and n not in fertig:
                Z.pruefe(qid, f"Balken {n}", {"start": str(w[n]["faz"] + 1), "ende": str(w[n]["fez"])}, app["zeiten"].get(n))
            if abfrage.get("abhaengigkeiten"):
                Z.pruefe(qid, f"Vorgänger {n}", p[n][1], sorted(app["vorgaenger"].get(n, [])))
        Z.pruefe(qid, "passt in die Zeitachse", ende <= q["zeitachse"]["bis"], True)
# Aussagen im Aufgabentext
Z.pruefe("M01-903", "vorher 10 Tage", netz(kette("A2 B4:A C3:A D3:B E2:C F1:DE"))[1], 10)
Z.pruefe("M01-907", "bisher Freigabe an Tag 11", netz(kette("A2 B4:A C5:A D2:B E3:C F1:DE"))[0]["F"]["faz"] + 1, 11)
Z.pruefe("M01-902", "drei Vorgänge sofort", sum(not v for _, v in kette(PLAENE["M01-902"]).values()), 3)

# M01-503: Netzplan als Tabelle
w = netz(kette("A3 B4:A C6:A D2:BC"))[0]
kalk("M01-503", ("B und C folgen beide direkt auf A", '"6"'), [w[n][f] for n in "ABCD" for f in ("faz", "fez", "saz", "sez", "gp")])

# ---------------------------------------------------------------- felder
gegeben("M02-990", "Kosten (40 %)", "Qualität (60 %)", "angeschafft wird nur einer")
na, nb = 7 * D(".4") + 8 * D(".6"), 9 * D(".4") + 5 * D(".6")
zellen = {z["id"]: z for zeile in FRAGEN["M02-990"]["zeilen"] for z in zeile if "id" in z}
for k, e in (("na", na), ("nb", nb)):
    Z.pruefe("M02-990", k, [r2(e)], [r2(x) for x in zellen[k]["loesung"]])
for k, e in (("ea", "kaufen" if na > nb else "nicht kaufen"), ("eb", "kaufen" if nb > na else "nicht kaufen")):
    Z.pruefe("M02-990", k, zellen[k]["optionen"].index(e), zellen[k]["loesungIndex"])


# ---------------------------------------------------------------- Auswahlfragen und weitere Typen
def mc(qid, angaben, *teile):
    """Genau die Lösungsantwort (und keine andere) enthält alle gerechneten Teile."""
    gegeben(qid, *angaben)
    q = FRAGEN[qid]
    treffer = [i for i, o in enumerate(q["optionen"]) if all(t in o for t in teile)]
    Z.pruefe(qid, f"Antwort mit {teile}", treffer, [q["loesungIndex"]])


def dd(qid, angaben, werte):
    """Dropdown: werte = {Lücke: eigene Antwort}."""
    gegeben(qid, *angaben)
    for i, e in werte.items():
        l = FRAGEN[qid]["luecken"][i]
        Z.pruefe(qid, f"Lücke {i + 1}", [j for j, o in enumerate(l["optionen"]) if o == e], [l["loesung"]])


def mtf(qid, angaben, werte):
    gegeben(qid, *angaben)
    for anfang, e in werte.items():
        [a] = [a for a in FRAGEN[qid]["aussagen"] if a["text"].startswith(anfang)]
        Z.pruefe(qid, f"Aussage '{anfang}'", e, a["wahr"])


mc("FALL-05b", ("1.200,00", "15 %", "2 %", "20,00"), de(1200 * D(".85") * D(".98") + 20) + " €")
mc("FALL-07b", ("99,9", "8.760"), de(8760 * D(".001"), 1), "Stunden")
sek = D(20 * 1000 * 8) / 500
mc("FALL-08e", ("20 GB", "500 Mbit/s"), f"gut {int(sek // 60)} Minuten")
strom = 12 * (90 - 10) * 220 * 8 / D(1000) * D(".35")
mc("FALL-14b", ("220 Tagen", "8 Stunden", "0,35", "90 W", "10 W"), de(strom) + " €")

kwh = D(12 * 65 * 200 * 6) / 1000
dd("FALL-02b", ("65 Watt", "200 Ausbildungstagen", "sechs Stunden", "0,32"), {0: de(kwh, 0), 1: de(kwh * D(".32"), 0)})
mc("FALL-02e", ("zwölf Notebooks",), "192.168.40.0/24", f"{2 ** 8 - 2} nutzbaren")
mc("FALL-05e", ("25,00", "zwölf"), de(25 * 12) + " €")
eff = D(2) / 98 * 360 / 20 * 100
mtf("FALL-05c", ("2 % Skonto in 10 Tagen", "9 %"), {"Bei 2 % Skonto": bool(eff < 9)})
mtf("FALL-07c", ("99,9", "8–17"), {"Eine Verfügbarkeit von 99,9 %": 8760 == 52 * 5 * 9})
mc("FALL-08b", ("25 Watt",), "802.3at")          # 802.3af liefert am Gerät nur 12,95 W
a = 20 * 28 * 48 + 1800
b = 36000 + 4 * 3000
mc("FALL-10a", ("20 Benutzer", "28,00", "48 Monate", "1.800,00"), de(a) + " €")
gegeben("FALL-10b", "36.000,00", "3.000,00")
Z.pruefe("FALL-10b", "A über vier Jahre billiger", a < b and 2 in FRAGEN["FALL-10b"]["loesungIndizes"], True)
mtf("FALL-10c", ("acht Saisonkräfte", "45,00", "acht Monate"), {"Die Cloud-Arbeitsplätze kosten": 8 * 8 * 45 == 2880})
beginn = 8 * 60 + 40 + 30
dd("FALL-11b", ("8:40", "30 Minuten"), {2: f"{beginn // 60}:{beginn % 60:02d} Uhr"})
mtf("FALL-11e", ("9:20", "8:40", "4 Stunden"), {"Die Störung war 40 Minuten": 9 * 60 + 20 - (8 * 60 + 40) == 40 <= 240})
mc("FALL-12c", ("240 GB", "6 GB", "vier vollen Wochen"), de(4 * (240 + 6 * 6), 0) + " GB")
mtf("FALL-12d", ("22:00", "sonntags vollständig"), {"Fällt der Server am Donnerstag": len(["Mo", "Di", "Mi"]) == 3, "Fällt nur der Server": True})
termine = sum(math.ceil(n / 8) for n in (20, 15, 10))
mc("FALL-13b", ("90 Minuten", "acht Personen", "20 Beschäftigte in Hünfeld", "15 in Bebra", "10 in Alsfeld"), de(termine * D("1.5"), 1) + " Stunden")
dd("FALL-14e", ("200 W", "90 %"), {0: f"{200 * 90 // 100} W", 1: f"{200 - 180} W"})
plan, ist = 40 * 80 + 10 * 110 + 200, 46 * 80 + 9 * 110 + 280
dd("FALL-15a", ("40 Stunden", "46 Stunden", "80,00", "110,00", "200,00", "280,00"), {0: de(ist) + " €", 1: "+" + de(ist - plan) + " €", 2: "+" + de(D(ist - plan) * 100 / plan, 1) + " %"})
mc("FALL-15b", ("5.400,00",), de(5400 - plan) + " €", de(5400 - ist) + " €", "sinkt")
gegeben("FALL-09a", "i MOD 2 = 0", "VON 1 BIS 5")
mc("FALL-09a", ("zaehler + i",), str(sum(i for i in range(1, 6) if i % 2 == 0)))

# M01-002 (Bild): A und B parallel, C braucht beide
gegeben("M01-002", "Dauer: 3", "Dauer: 2", "Dauer: 4", "Dauer: 1", "C benötigt A und B")
mc("M01-002", (), f"{netz(kette('A3 B2 C4:AB D2:C E1:D'))[1]} Tage")
# M01-054 (Bild)
gegeben("M01-054", "3 Tage", "4 Tage", "6 Tage", "5 Tage", "2 Tage")
dauer = netz(kette("A3 B4:A C6:A D5:BC E2:D"))[1]
spaeter = netz(kette("A3 B4:A C9:A D5:BC E2:D"))[1] - dauer
mc("M01-054", ("um 3 Tage",), f"Um {spaeter} Tage")
# M01-101
w, ende, _ = netz(kette("A4 B3:A C2:A D5:BC E2:D"))
dd("M01-101", ("A (4 Tage)", "D (5 Tage", "E (2 Tage"), {0: str(ende), 1: str(w["C"]["sez"]), 2: str(w["C"]["saz"]), 3: str(w["C"]["faz"]), 4: str(w["C"]["gp"])})
# M01-003: welcher Ausdruck minus FAZ ergibt den Gesamtpuffer? (am Netz oben ausprobiert)
passt = [n for n in ("fez", "saz", "sez") if all(x[n] - x["faz"] == x["gp"] for x in w.values())]
dd("M01-003", ("− FAZ",), {0: passt[0].upper()})
mc("M01-116", ("FEZ=8", "FAZ D=11"), f"FP(C) = {11 - 8} Tage")
mc("M01-117", ("3.000", "40 h à 95", "2.500"), de(3000 + 40 * 95 + 2500, 0) + " €")
mc("M01-119", ("5+3+2=10", "4+5=9"), "Pfad 1", f"{max(5 + 3 + 2, 4 + 5)} Tagen", "länger")
mc("M01-201", (), de(365 * 24 * D(".01"), 1) + " Stunden")
gp = 8 - 5
mc("M01-771", ("(FAZ) 5", "(SAZ) 8", "4 Tage"), f"= {gp} Tage", f"um {4 - gp} Tag")


def zone(qid, angaben, label):
    gegeben(qid, *angaben)
    zz = FRAGEN[qid]["zonen"]
    Z.pruefe(qid, f"Zone {label}", [i for i, z in enumerate(zz) if z["label"] == label], [i for i, z in enumerate(zz) if z.get("richtig")])


zone("M01-990", ("FAZ = 5", "Dauer = 4", "SAZ = 7"), f"GP = {7 - 5}")
zone("M01-991", ("FAZ = 8", "Dauer = 6", "GP = 3"), f"SAZ = {8 + 3}")
w = netz(kette("A3 B5:A C2:A D4:BC"))[0]
gegeben("M01-471", "A (3)", "B (5)", "C (2)", "D (4)")
[puffer] = [n for n in w if w[n]["gp"] > 0]
zone("M01-471", (), puffer)

# M01-992
w = netz(kette("A4 B6:A C3:A D2:BC"))[0]
gegeben("M01-992", "A - 4 Tage", "B - 6 Tage", "C - 3 Tage", "D - 2 Tage")
q = FRAGEN["M01-992"]
for nr, n in enumerate("ABCD", 1):
    e = f"{n} – kritisch (GP=0)" if w[n]["gp"] == 0 else f"{n} – nicht kritisch (GP={w[n]['gp']})"
    [ziel] = [z for z in q["ziele"] if z["nr"] == nr]
    Z.pruefe("M01-992", f"Vorgang {nr}", e, ziel["loesung"])


# Balkenpläne als Bild: Balken aus dem SVG lesen (Tag 1 bei x=140, 17,5 je Tag)
def balken(qid):
    s = FRAGEN[qid]["svg"]
    paare = re.findall(r">([^<>]+)</text><rect x='([\d.]+)' y='[\d.]+' width='([\d.]+)' height='26'", s)
    return {n: (round((float(x) - 140) / 17.5) + 1, round((float(x) - 140 + float(b)) / 17.5)) for n, x, b in paare}


B = balken("M01-113")
mc("M01-113", (), max(B, key=lambda n: B[n][1]))
B = balken("M01-481")
mc("M01-481", (), f"{B['Entwicklung'][1] - B['Entwicklung'][0] + 1} Tage")
B = balken("M01-482")
mc("M01-482", (), f"Am Ende von Tag {B['Switch-Konfiguration'][1]}")
B = balken("M01-483")
[parallel] = [n for n, (s, e) in B.items() if s <= 9 and e >= 12]
zone("M01-483", ("Tag 9 bis Tag 12",), parallel)
B = balken("M01-485")
L = lambda n: B[n][1] - B[n][0] + 1
aussagen = [L("Anforderungsanalyse") == 3, B["Testbetrieb"][0] > B["Programmierung"][1], L("Schulung") == L("Datenmigration"), max(e for _, e in B.values()) == 20]
[falsch] = [i for i, a in enumerate(aussagen, 1) if not a]
mc("M01-485", (), f"Aussage ({falsch})")
B = balken("M01-487")
L = lambda n: B[n][1] - B[n][0] + 1
za, zb = L("Serverinstallation") + L("Netzwerkanschluss"), L("Softwarepaketierung") + L("Lizenzprüfung")
ende = max(e for _, e in B.values())
ende_neu = ende + max(za, zb + 2) - max(za, zb)
for i, e in enumerate((zb - za, ende_neu)):
    Z.pruefe("M01-487", f"Lücke {i + 1} ({e})", str(e) in FRAGEN["M01-487"]["luecken"][i], True)

# M01-504: erste Zeile, deren Rechnung nicht aufgeht
zeilen = FRAGEN["M01-504"]["zeilen"]
falsch = [i for i, z in enumerate(zeilen) if (m := re.search(r"FEZ = (\d+) \+ (\d+) = (\d+)", z)) and int(m[1]) + int(m[2]) != int(m[3])]
Z.pruefe("M01-504", "Fehlerzeile", falsch, [FRAGEN["M01-504"]["fehlerZeile"]])

# M02
mc("M02-007", ("2.000", "10 %", "2 %", "50"), "= " + de(2000 * D(".9") * D(".98") + 50, 0) + " EUR", "1.764")


def punkte(p, g):
    return sum(D(x) * y for x, y in zip(p, g)) / 100


gegeben("M02-029", "9/6/5/5", "6/9/8/7", "8/8/6/6", "Preis 45 %")
angebote = {"A": (9, 6, 5, 5), "B": (6, 9, 8, 7), "C": (8, 8, 6, 6)}
neu = {n: punkte(p, (45, 25, 20, 10)) for n, p in angebote.items()}
sieger = max(neu, key=neu.get)
mc("M02-029", (), f"Angebot {sieger}", de(neu[sieger]))
x = 40 * 200 * D(".95") * D(".98") + 120
y = 40 * 215 * D(".88") * D(".97") + 80
mc("M02-030", ("40 Monitore", "200,00", "215,00", "120,00", "80,00"), "Lieferant " + ("Y" if y < x else "X"), de(abs(x - y)) + " EUR")
# M02-050: erste Zeile, die nicht aufgeht
gegeben("M02-050", "10 × 250,00", "20 %", "3 %", "80,00")
soll = [2500, 500, 2000, 2000 * D(".03"), None, 80, None]
zeilen = FRAGEN["M02-050"]["zeilen"]
ist = [zahl(z.split("EUR")[-2].split("=")[-1].split(":")[-1]) for z in zeilen]
erste = next(i for i, (s, v) in enumerate(zip(soll, ist)) if s is not None and s != v)
Z.pruefe("M02-050", "Fehlerzeile", erste, FRAGEN["M02-050"]["fehlerZeile"])
dd("M02-104", ("6 Punkten", "25 %"), {0: de(6 * D(".25"), 1)})
g = (40, 30, 20, 10)
dd("M02-118", ("Preis 8", "Leistung 7", "Service 6", "Garantie 9"), {0: de(punkte((8,), (40,)), 1), 1: de(punkte((8, 7, 6, 9), g), 1)})
mc("M02-301", ("5.000", "12%", "2,5%", "150"), "= " + de(5000 * D(".88") * D(".975") + 150, 0) + " EUR")
eff = D(2) / 98 * 360 / 40 * 100
mc("M02-302", ("50 Tage", "2%", "7%"), de(eff, 1), "genutzt werden, notfalls" if eff > 7 else "NICHT")
mc("M02-770", ("1.000", "10 %", "2 %", "50"), de(1000 - 100 - 900 * D(".02") + 50, 0) + " EUR:")
frist = date(date(2026, 12, 31).year, 12 - 3, 30)          # drei Monate vor dem 31.12.
mc("M02-904", ("31. Dezember", "three months"), f"{frist.day}. September schriftlich")
za, zb = 4000 * D(".90") * D(".98") + 120, 3900 * D(".95") * D(".97") + 80
gegeben("M02-926", "4.000,00", "3.900,00", "120,00", "80,00")
s2 = FRAGEN["M02-926"]["schritt2"]
Z.pruefe("M02-926", "günstigeres Angebot", [i for i, o in enumerate(s2["optionen"]) if f"Angebot {'A' if za < zb else 'B'}" in o and de(min(za, zb)) in o], [s2["loesungIndex"]])


# Freitext/Erklären: gerechnete Zahlen müssen in Lösung oder Erklärung stehen
def text(qid, angaben, *zahlen):
    gegeben(qid, *angaben)
    q = FRAGEN[qid]
    alles = json.dumps({k: v for k, v in q.items() if k != "frage"}, ensure_ascii=False)
    for t in zahlen:
        Z.pruefe(qid, f"nennt {t}", t in alles, True)


text("M02-016", ("40 Tagen", "10 Tagen", "2 %", "360"), de(D(2) / 98 * 360 / 30 * 100))
text("M01-965", ("9.600", "10.400", "8,33"), de(D(800) * 100 / 9600))
Z.pruefe("M01-965", "Zahlen der Aufgabe", (120 * 80, 130 * 80, 10400 - 9600), (9600, 10400, 800))
gegeben("M01-007", "E=2, S=5, Prio=10", "E=3, S=4, Prio=12")
Z.pruefe("M01-007", "Prio = E × S", (2 * 5, 3 * 4), (10, 12))

Z.schluss()
