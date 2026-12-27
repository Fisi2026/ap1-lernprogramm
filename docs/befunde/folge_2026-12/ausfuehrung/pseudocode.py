"""Z11 Nr. 1, zweiter Teil: jeder Pseudocode außerhalb der trace-Fragen läuft wirklich.
baukasten: ALLE Belegungen der Lücken laufen; richtig arbeiten darf nur die Lösung. fehlersuche: das Original arbeitet falsch, mit der einen berichtigten Zeile richtig.
code: jede akzeptierte Schreibweise läuft; struktogramm: alle Anordnungen der Bausteine. Was das Programm tun soll, steht hier aus dem Fragetext, nie aus der Lösung."""
import itertools
import json
import re

from pool import FRAGEN, Zaehler
from pseudo import Endlos, Formfehler, laufe, uebersetze

Z = Zaehler("Pseudocode")
LISTEN = ([3, 7, 5], [-5, -2, -9], [4], [6, 6, 6], [9, 1, 2], [1, 2, 9], [])


def arbeitet(zeilen, faelle):
    """Stimmt die Ausgabe in jedem Fall? faelle: (Startwerte, Eingaben, erwartete Ausgaben oder (Aufruf, Rückgabe))."""
    for start, ein, soll in faelle:
        try:
            if isinstance(soll, tuple):
                if laufe(zeilen, ein, rechne=soll[0], **start) != soll[1]:
                    return False
            elif laufe(zeilen, ein, **start)[0] != soll:
                return False
        except (Formfehler, Endlos, IndexError, NameError, TypeError, ZeroDivisionError, SyntaxError):
            return False
    return True


# --- baukasten -------------------------------------------------------------------------------------------------------
def einsetzen(geruest, belegung):
    return [re.sub(r"(?<!\w)\[(\d)\]", lambda m: belegung[int(m[1]) - 1] if int(m[1]) <= len(belegung) else m[0], z) for z in geruest]


F = lambda n, *a: f"{n}({', '.join(map(repr, a))})"
FEST = [2, -1, 0, 7, 5, 0, -3, 8, 1, 4]
note = lambda p: "sehr gut" if p >= 90 else "gut" if p >= 75 else "ausreichend"
BAU = {
    "M04-054": [({}, (), (f"maximum(_feld({l}))", max(l) if l else -1)) for l in LISTEN],
    "M04-931": [({}, (), [55])],
    "M04-932": [({"guthaben": g, "betrag": b}, (), ["Zahlung ausgeführt" if g >= b else "Guthaben zu gering"]) for g, b in ((5, 9), (9, 9), (12, 9))],
    "M04-933": [({}, (), [1, 2, 3, 4, 5])],
    "M04-934": [({}, (), list(range(10, 0, -1)))],
    "M04-935": [({"note": n}, (), [{1: "sehr gut", 2: "gut"}.get(n, "schlechter als gut")]) for n in range(1, 7)],
    "M04-936": [({}, e, ["Zugriff erlaubt"]) for e in (("geheim",), ("a", "b", "geheim"))],
    "M04-937": [({}, (), (F("flaeche", a, b), a * b)) for a, b in ((3, 4), (0, 5), (2.5, 2))],
    "M04-960": [({"n": n}, (), [w]) for n, w in ((0, 1), (1, 1), (3, 6), (5, 120))],
    "M04-961": [({"n": n}, (), [w]) for n, w in ((1, 0), (2, 1), (8, 3), (10, 4))],
    "M04-962": [({}, e, [e[-1]]) for e in ((5,), (-1, 0, 7))],
    "M04-963": [({"zahl": n}, (), ["ungerade" if n % 2 else "gerade"]) for n in range(5)],
    "M04-965": [({}, (), [i * j for i in range(1, 11) for j in range(1, 11)])],
    "M04-966": [({}, (), (F("maximum", a, b), max(a, b))) for a, b in ((1, 2), (2, 1), (3, 3))],
    "M04-968": [({"zahlen": l}, (), [sum(l)]) for l in ([1, 2, 3, 4, 5], [9, -2, 0, 4, 1])],
    "M04-969": [({"werte": l}, (), [sum(x > 0 for x in l)]) for l in (FEST, [-1] * 10, [3] * 10)],
    "M04-970": [({"werte": l}, (), [max(l)]) for l in (FEST, [-x - 1 for x in range(10)], [4] * 10, list(range(10)))],
    "M04-971": [({"a": 3, "b": 8, "summe": 0, "wert": 0}, (), [(8, 3)])],
    "M04-972": [({}, (0, 101, 50), ["Ungültige Eingabe", "Ungültige Eingabe", 50]), ({}, (1,), [1]), ({}, (100,), [100])],
}
# Aufruf eines Unterprogramms ohne Rückgabewert und Verzweigung, die nur eine Variable setzt: mit einer Zeile am Ende sichtbar gemacht
NACHSATZ = {"M04-964": "Ausgabe: note"}
BAU["M04-964"] = [({"punkte": p}, (), [note(p)]) for p in (0, 74, 75, 89, 90, 100)]

for i, q in FRAGEN.items():
    if q["typ"] != "baukasten" or not (q["thema"].startswith("Programmier") or "Schreibtisch" in q["thema"]):
        continue
    stellen = max(int(n) for z in q["geruest"] for n in re.findall(r"(?<!\w)\[(\d)\]", z))
    loesung = tuple(z["loesung"] for z in sorted(q["ziele"], key=lambda z: z["nr"]))
    if i == "M04-967":                       # Unterprogramm ohne Rückgabewert, das etwas ausgibt: nur die Form entscheidet
        gut = []
        for b in itertools.permutations(q["bausteine"], stellen):
            try:
                zeilen = [z.replace("RÜCKGABE: ", "RÜCKGABE ") for z in einsetzen(q["geruest"], b)]
                aus = laufe(zeilen + ["x = begruessung(\"Eva\")"])
                if aus[0] == ["Hallo Eva"] and aus[2]["x"] is None:
                    gut.append(b)
            except (Formfehler, Endlos, NameError, TypeError):
                pass
    else:
        zusatz = [NACHSATZ[i]] if i in NACHSATZ else []
        gut = [b for b in itertools.permutations(q["bausteine"], stellen) if arbeitet(einsetzen(q["geruest"], b) + zusatz, BAU[i])]
    Z.pruefe(i, "einzige Belegung, die richtig arbeitet", gut, [loesung])

# --- fehlersuche: (Zeile, berichtigt), Fälle --------------------------------------------------------------------------
FEHLER = {
    "M04-502": ({1: "SOLANGE i <= 10 TUE"}, [({}, (), list(range(1, 11)))]),
    "M04-503": ({3: "  ergebnis = ergebnis + 1"}, [({}, (), list(range(10)))]),
    "M04-512": ({1: "index = 2"}, [({}, (), [30])]),
    "M04-993": ({1: "FÜR i = 1 BIS 5:"}, [({}, (), [15])]),
    "M04-994": ({3: "    maximum = a"}, [({}, (), [15])]),
}
for i, (neu, faelle) in FEHLER.items():
    z = FRAGEN[i]["zeilen"]
    Z.pruefe(i, "Original arbeitet falsch", arbeitet(z, faelle), False)
    Z.pruefe(i, "berichtigt arbeitet richtig", arbeitet([neu.get(n, x) for n, x in enumerate(z)], faelle), True)
    Z.pruefe(i, "Fehlerzeile", list(neu), [FRAGEN[i]["fehlerZeile"]])
# M04-051: Durchschnitt, leere Liste -> 0. Der Zusatz gehört vor die Rückgabe; die Rückgabezeile teilt durch null.
z = FRAGEN["M04-051"]["zeilen"]
probe = lambda zz, l: laufe(zz, rechne=f"durchschnitt(_feld({l}))")
for l in LISTEN[:-1]:
    Z.pruefe("M04-051", f"Original mit {l}", probe(z, l), sum(l) / len(l))
try:
    probe(z, [])
    absturz = False
except ZeroDivisionError as e:
    absturz = "summe / len(werte)" in uebersetze(z) and bool(e)
Z.pruefe("M04-051", "leere Liste: Rückgabezeile teilt durch null", absturz, True)
mit = z[:4] + ["    WENN LAENGE(werte) = 0 DANN", "        RÜCKGABE 0", "    ENDE WENN"] + z[4:]
Z.pruefe("M04-051", "berichtigt, leere Liste", probe(mit, []), 0)
Z.pruefe("M04-051", "Fehlerzeile", 4, FRAGEN["M04-051"]["fehlerZeile"])
# M04-507: Ausgabe steht vor der Rechnung
z = FRAGEN["M04-507"]["zeilen"]
Z.pruefe("M04-507", "Original arbeitet falsch", arbeitet(z, [({}, (), [55])]), False)
Z.pruefe("M04-507", "Ausgabe ans Ende gestellt", arbeitet(z[1:] + z[:1], [({}, (), [55])]), True)
Z.pruefe("M04-507", "Fehlerzeile", 0, FRAGEN["M04-507"]["fehlerZeile"])


# M04-501: C-artig, mit gcc, wenn vorhanden
def c_lauf(zeilen, wert):
    import subprocess
    import tempfile
    with tempfile.TemporaryDirectory() as t:
        with open(f"{t}/a.c", "w", encoding="utf-8") as f:
            f.write("#include <stdio.h>\nint main(void){int zaehler=%d;\n%s\nreturn 0;}\n" % (wert, "\n".join(zeilen)))
        subprocess.run(["gcc", "-w", "-o", f"{t}/a", f"{t}/a.c"], check=True)
        return subprocess.run([f"{t}/a"], capture_output=True, text=True).stdout


z = FRAGEN["M04-501"]["zeilen"]
Z.pruefe("M04-501", "Original meldet auch bei 3", c_lauf(z, 3), "Zaehler ist 5")
gut = [z[0].replace("= 5", "== 5")] + z[1:]
Z.pruefe("M04-501", "berichtigt bei 3 und 5", (c_lauf(gut, 3), c_lauf(gut, 5)), ("", "Zaehler ist 5"))
Z.pruefe("M04-501", "Fehlerzeile", 0, FRAGEN["M04-501"]["fehlerZeile"])

# --- code: Fälle aus dem Fragetext ------------------------------------------------------------------------------------
voll = [l for l in LISTEN if l]
rab = lambda b: b - b * 0.1 if b >= 500 else b
CODE = {
    "M04-805": [({"w": l, "n": len(l)}, (), [max(l)]) for l in voll],
    "M04-806": [({"betrag": b}, (), [rab(b)]) for b in (0, 499.99, 500, 501, 1000)],
    "M04-807": [({"gespeichert": 42}, e, [s]) for e, s in (((42,), True), ((1, 42), True), ((1, 2, 42), True), ((1, 2, 3), False))],
    "M04-808": [({"m": l, "n": len(l)}, (), [sum(x for x in l if x >= 0) / sum(x >= 0 for x in l)]) for l in ([4, -1, 6], [0], [-3, 5], [2, 2, 2], [0, 10])],
    "M04-809": [({"nr": l, "n": len(l), "gesucht": g}, (), [l.index(g) if g in l else -1]) for l in ([5, 8, 9], [7], [4, 4]) for g in (5, 8, 9, 7, 4, 1)] + [({"nr": [], "n": 0, "gesucht": 3}, (), [-1])],
    "M04-990": [({"n": n}, (), [n * (n + 1) // 2]) for n in (0, 1, 2, 5, 10)],
}
gleich = lambda a, b: isinstance(a, (int, float)) and abs(a - b) < 1e-9


class Nah(list):
    """Ausgaben mit Kommazahlen: Rundung in der letzten Stelle zählt nicht."""

    def __eq__(self, o):
        return len(self) == len(o) and all(x is y or x == y or gleich(x, y) for x, y in zip(self, o))

    def __ne__(self, o):
        return not self == o


for i, faelle in CODE.items():
    q = FRAGEN[i]
    faelle = [(s, e, Nah(a)) for s, e, a in faelle]
    pr = lambda zz: all((lambda r: r is not None and s == r)(versuch(zz, st, e)) for st, e, s in faelle)

    def versuch(zz, st, e):
        try:
            return laufe(zz, e, **st)[0]
        except (Formfehler, Endlos, IndexError, NameError, TypeError, ZeroDivisionError):
            return None

    vor, muster = q["vorgabe"].split("\n"), q["musterloesung"].split("\n")
    Z.pruefe(i, "Vorgabe arbeitet falsch", pr(vor), False)
    Z.pruefe(i, "Musterlösung arbeitet richtig", pr(muster), True)
    for feld in q["zeilen"]:
        # Zeile der Musterlösung, die dieses Feld meint; jede akzeptierte Schreibweise an ihre Stelle setzen
        n = next(n for n, x in enumerate(muster) if x.strip() in feld["soll"])
        ein = muster[n][:len(muster[n]) - len(muster[n].lstrip())]
        for s in feld["soll"]:
            zz = muster[:n] + [ein + s] + muster[n + 1:]
            Z.pruefe(i, f"akzeptiert: {s}", pr(zz), True)

# --- struktogramm: alle Anordnungen ------------------------------------------------------------------------------------


def text(k, ein=0):
    p, aus = "  " * ein, []
    if k["art"] == "folge":
        return [z for x in k["kinder"] for z in text(x, ein)]
    if k["art"] == "anweisung":
        return [p + k["text"]]
    if k["art"] == "solange":
        return [f"{p}while {k['bed']}"] + [z for x in k["rumpf"] for z in text(x, ein + 1)]
    if k["art"] == "wenn":
        aus = [f"{p}if {k['bed']} then"] + [z for x in k["ja"] for z in text(x, ein + 1)]
        aus += [] if k["ja"] else [p + "  nichts = 0"]                    # leerer Zweig ist im Struktogramm erlaubt
        if k.get("nein"):
            aus += [p + "else"] + [z for x in k["nein"] for z in text(x, ein + 1)]
        return aus
    if k["art"] == "zaehle":
        v, a, b = re.fullmatch(r"(\w+) von (\d+) bis (\d+)", k["bed"]).groups()
        return [f"{p}for {v} = {a} to {b}"] + [z for x in k["rumpf"] for z in text(x, ein + 1)]
    raise KeyError(json.dumps(k, ensure_ascii=False)[:200])


def fassungen(i):
    return [text(FRAGEN[i]["soll"])] + [text(a) for a in FRAGEN[i].get("alternativ", [])]


summe = [({}, (n,), [n * (n + 1) // 2]) for n in (0, 1, 2, 5)]
eigene = set()
frei = [b for b in FRAGEN["M04-973"]["bausteine"] if b not in ("summe := 0", "i <= n", "i < n", "Ausgabe summe")]
for bed in ("i <= n", "i < n"):
    for vl in range(4):
        for vor in itertools.permutations(frei, vl):
            rest = [b for b in frei if b not in vor]
            for rl in range(1, len(rest) + 1):
                for rumpf in itertools.permutations(rest, rl):
                    zz = ["summe := 0", *vor, f"while {bed}", *("  " + r for r in rumpf), "Ausgabe summe"]
                    if arbeitet(zz, summe):
                        eigene.add("\n".join(zz))
Z.pruefe("M04-973", "alle richtigen Anordnungen", sorted(eigene), sorted("\n".join(x) for x in fassungen("M04-973")))

shop = [({}, (b,), [b * (100 - (10 if b >= 500 else 5 if b >= 100 else 0)) / 100]) for b in (0, 99, 100, 101, 499, 500, 501, 1000)]
b10, b5, b0 = "rabatt := 10", "rabatt := 5", "rabatt := 0"
grenzen, saetze = ("betrag >= 500", "betrag >= 100", "betrag > 500"), (b10, b5, b0)
aus974, eigene = "Ausgabe betrag * (100 - rabatt) / 100", set()
for c1, c2 in itertools.permutations(grenzen, 2):
    for x, y, w in itertools.permutations(saetze):
        for zz in ([f"if {c1} then", "  " + x, "else", f"  if {c2} then", "    " + y, "  else", "    " + w],       # zweite Frage im Nein-Zweig
                   [f"if {c1} then", f"  if {c2} then", "    " + x, "  else", "    " + y, "else", "  " + w],           # zweite Frage im Ja-Zweig
                   [x, f"if {c1} then", "  " + y, f"if {c2} then", "  " + w],                                              # erst Vorgabe, dann überschreiben
                   [x, f"if {c1} then", "  " + y, f"  if {c2} then", "    " + w],
                   [x, f"if {c1} then", f"  if {c2} then", "    " + y, "  else", "    " + w],
                   [x, f"if {c1} then", "  " + y, "else", f"  if {c2} then", "    " + w]):
            zz = ["Eingabe betrag", *zz, aus974]
            if arbeitet(zz, shop):
                eigene.add("\n".join(zz))
FASS974 = {"\n".join(x) for x in fassungen("M04-974")}
Z.pruefe("M04-974", "jede akzeptierte Fassung arbeitet richtig", all(arbeitet(x.split("\n"), shop) for x in FASS974), True)
Z.pruefe("M04-974", "richtige Fassungen, die nicht als Lösung hinterlegt sind", sorted(eigene - FASS974), [])

test = [({"soll": 1}, f, [sum(x != 1 for x in f)]) for f in ((1, 1, 1, 1, 1), (0, 1, 2, 1, 0), (0, 0, 0, 0, 0))]
for f in fassungen("M05-973"):
    zz = [z.replace("Testfall i ausführen", "Eingabe ist") for z in f]
    Z.pruefe("M05-973", "akzeptierte Fassung arbeitet richtig", arbeitet(zz, test), True)

# --- einzelne Fragen ---------------------------------------------------------------------------------------------------
q = FRAGEN["FALL-09a"]
code = q["frage"].split("\n\n")[1].split("\n")
Z.pruefe("FALL-09a", "Ausgabe", [str(x) for x in laufe(code)[0]], [q["optionen"][q["loesungIndex"]]])
Z.pruefe("FALL-09a", "nur eine Antwort nennt den Wert", q["optionen"].count("6"), 1)
q = FRAGEN["FALL-09b"]
runden = lambda zz: len(laufe(zz, x=9)[1])
kopf, fuss, zaehl = runden(["SOLANGE x < 5:", "  x = x + 1"]), runden(["WIEDERHOLE:", "  x = x + 1", "BIS x > 5"]), runden(["FÜR i = 1 BIS 0:", "  x = 1"])
Z.pruefe("FALL-09b", "Durchläufe bei sofort erfülltem Abbruch (Kopf, Fuß, Zähl)", (kopf, fuss, zaehl), (0, 1, 0))
Z.pruefe("FALL-09b", "Antwort", "fußgesteuerte" in q["optionen"][q["loesungIndex"]], fuss >= 1 and not kopf and not zaehl)
hundert = len(laufe(["i = 0", "SOLANGE i < 1000:", "  i = i + 1"])[1])
wahr = {"mehr als hundert Durchläufe": hundert <= 100, "00417": str(int("00417")) == "00417", "Boolean": len({True, False}) == 2,
        "Verzweigung": [laufe(["WENN x > 1 DANN", "  Ausgabe: 1", "SONST", "  Ausgabe: 2"], x=v)[0] for v in (0, 5)] == [[2], [1]]}
for a in FRAGEN["FALL-09c"]["aussagen"]:
    for k, w in wahr.items():
        if k in a["text"]:
            Z.pruefe("FALL-09c", k, w, a["wahr"])
q = FRAGEN["M04-012"]
z = q["frage"].split("\n\n")[1].replace("Eingabe: n = 3", "n = 3").replace('"Finale Summe: " + Summe', "Summe").split("\n")
aus = laufe(z)[0]
Z.pruefe("M04-012", "Zwischenwerte und Summe", aus, [(1, 2), (2, 6), (3, 12), 12])
for r in aus[:-1]:
    Z.pruefe("M04-012", f"Zeile {r[0]} der Mustertabelle", '"{}, {}"'.format(*r) in q["musterloesung"], True)
q = FRAGEN["M04-106"]
aus = laufe(q["frage"].split("\n\n")[1].replace('"Finaler Wert: " + x', "x").split("\n"))[0]
Z.pruefe("M04-106", "Lücke 1", ", ".join(map(str, aus[:-1])), q["luecken"][0][0])
Z.pruefe("M04-106", "Lücke 2", str(aus[-1]), q["luecken"][1][0])
q = FRAGEN["M04-751"]
code = [z for z in q["frage"].split("\n") if re.match(r"i = 0|SOLANGE|    |ENDE", z)]
try:
    laufe(code, A=list(range(10)))
    index = None
except IndexError as e:
    index = e.args[0]
Z.pruefe("M04-751", "Zugriff außerhalb bei Index", index, 10)
Z.pruefe("M04-751", "Durchläufe mit einem Feld, das groß genug ist", len(laufe(code, A=list(range(20)))[1]), 11)
Z.pruefe("M04-751", "Antwort", all(s in q["optionen"][q["loesungIndex"]] for s in ("11 Durchläufe", "A[10]")), True)
q = FRAGEN["M04-107"]
Z.pruefe("M04-107", "Antwort", "if-else-if" in q["optionen"][q["loesungIndex"]], True)

if __name__ == "__main__":
    Z.schluss()
