"""Z11: übrige Rechenfragen M03 bis M08. Die Rechnung steht hier aus der Aufgabe, der Pool wird nur zum Vergleich gelesen."""
import itertools
import math
import random
import re
from datetime import datetime, timedelta
from decimal import ROUND_HALF_UP, Decimal
from fractions import Fraction as F

from pool import FRAGEN, Zaehler, gegeben

Z = Zaehler("Rechnen Rest")


def r(x, d=2):
    x = F(x)
    return F(str((Decimal(x.numerator) / Decimal(x.denominator)).quantize(Decimal(1).scaleb(-d), ROUND_HALF_UP)))


def zahl(t):
    """Zellentext -> Bruch: deutsche Schreibweise oder Dezimalpunkt, Einheit dahinter oder davor."""
    t = re.search(r"-?\d[\d.,]*", str(t).replace("−", "-")).group().rstrip(".,")
    if "," in t or re.fullmatch(r"-?[1-9]\d{0,2}(\.\d{3})+", t):
        t = t.replace(".", "").replace(",", ".")
    return F(t)


def de(x, d=0):
    return f"{float(r(x, d)):,.{d}f}".replace(",", "#").replace(".", ",").replace("#", ".")


# ---------------- rechenassistent ----------------
def formel(ausdruck, werte):
    py = re.sub(r"(?<![A-Za-z_\d.])(\d+(?:\.\d+)?)", r"F('\1')", ausdruck)
    return eval(py, {"__builtins__": {}, "F": F}, werte)


def RA(qid, rechne):
    """rechne(**variablen) -> Schrittwerte, gerundet wie in der Aufgabe (sonst exakt, Vergleich auf 2 Stellen)."""
    q = FRAGEN[qid]
    namen = list(q["variablen"])
    bereiche = []
    for n in namen:
        v = q["variablen"][n]
        lo, hi, s = (F(str(v[k])) for k in ("min", "max", "schritt"))
        bereiche.append([lo + i * s for i in range(int((hi - lo) / s) + 1)])
    faelle = list(itertools.product(*bereiche))
    if len(faelle) > 20000:
        faelle = random.Random(11).sample(faelle, 3000)
    fehler = {}
    for fall in faelle:
        w = dict(zip(namen, fall))
        eigen = rechne(**w)
        Z.pruefe(qid, "Zahl der Schritte", len(eigen), len(q["schritte"]))
        pw = dict(w)
        for i, (s, e) in enumerate(zip(q["schritte"], eigen), 1):
            d = s.get("dezimalen", 2)
            p = r(formel(s["formel"], pw), d)
            pw[f"s{i}"] = p
            if r(e, d) == p:
                Z.gut += 1
            else:
                fehler.setdefault(i, [0, {k: float(v) for k, v in w.items()}, float(e), float(p)])[0] += 1
    for i, (n, w, e, p) in fehler.items():
        Z.pruefe(qid, f"Schritt {i} ({n} von {len(faelle)} Fällen, z. B. {w})", e, p)


gegeben("M03-500", "1 GB = 1.000 MB")
RA("M03-500", lambda gb, bw, nutz: [gb * 8000, bw * nutz / 100, r(gb * 8000 / (bw * nutz / 100), 0), r(r(gb * 8000 / (bw * nutz / 100), 0) / 3600)])
RA("M03-503", lambda gb, h: [gb * 8000, h * 3600, r(gb * 8000 / (h * 3600))])
gegeben("M03-504", "250 Arbeitstage")
RA("M03-504", lambda seiten, kb, jahre, res: [seiten * kb / 1000, seiten * kb * 250 / 10**6, seiten * kb * 250 * jahre / 10**6,
                                               r(seiten * kb * 250 * jahre * (100 + res) / 10**8)])
gegeben("M03-505", "86.400")
RA("M03-505", lambda n, br, tage: [n * br, n * br * 86400, n * br * 86400 / 8000, r(n * br * 86400 * tage / 8 / 10**6)])
gegeben("M03-506", "48 Monaten")
RA("M03-506", lambda k, w, c: [c - w, r(k / (c - w), 1), k + 48 * w, 48 * c, 48 * c - (k + 48 * w)])
gegeben("M03-507", "3.000 VA")
RA("M03-507", lambda n, ws, sw, wsw, res, lf: [n * ws + sw * wsw, (n * ws + sw * wsw) * (100 + res) / 100,
                                               r((n * ws + sw * wsw) * (100 + res) / 100 / (lf / 10), 0),
                                               3000 - r((n * ws + sw * wsw) * (100 + res) / 100 / (lf / 10), 0)])
RA("M03-508", lambda n, w, std, ct, co: [n * w, n * w * std / 1000, r(n * w * std * ct / 10**5), r(n * w * std * co / 10**6, 0)])
gegeben("M03-531", "365 Tagen")
RA("M03-531", lambda watt, stunden, preisCent: [watt / 1000, watt * stunden / 1000, watt * stunden * 365 / 1000,
                                                watt * stunden * 365 * preisCent / 10**5])
RA("M03-532", lambda mb, bandbreite: [mb, mb * 8, r(mb * 8 / bandbreite), r(r(mb * 8 / bandbreite) / 60)])
RA("M03-533", lambda tagesMB, redundanz, tage: [tagesMB * redundanz, tagesMB * redundanz * tage, r(tagesMB * redundanz * tage / 1000)])
RA("M03-541", lambda anschaffung, jahreskosten, jahre, restwert: [jahreskosten * jahre, anschaffung + jahreskosten * jahre,
                                                                 anschaffung + jahreskosten * jahre - restwert])
RA("M03-544", lambda last, wirkungsgrad: [last * wirkungsgrad / 100, last - last * wirkungsgrad / 100, 100 - wirkungsgrad])
gegeben("M03-726", "10^12", "2^30")
RA("M03-726", lambda tb: [tb * 10**12, 2**30, r(tb * 10**12 / 2**30, 1)])
RA("M03-727", lambda mb: [mb * 10**6, mb * 8 * 10**6, mb * 8])
RA("M03-760", lambda watt, stunden, preisCent: [watt * stunden, watt * stunden / 1000, watt * stunden * preisCent / 10**5])
RA("M03-761", lambda bitrate, dauer: [bitrate * 10**6 * dauer, bitrate * 10**6 * dauer / 8, r(bitrate * dauer / 8000)])
gegeben("M03-908", "8.760")
RA("M03-908", lambda anzahlAlt, wattAlt, anzahlNeu, wattNeu, preisCent, invest: [
    anzahlAlt * wattAlt, anzahlNeu * wattNeu, (anzahlAlt * wattAlt - anzahlNeu * wattNeu) * F(8760, 1000),
    (anzahlAlt * wattAlt - anzahlNeu * wattNeu) * F(876, 100) * preisCent / 100,
    r(invest / r((anzahlAlt * wattAlt - anzahlNeu * wattNeu) * F(876, 100) * preisCent / 100), 1)])
RA("M03-950", lambda mb, bandbreite: [mb * 10**6, mb * 8 * 10**6, r(mb * 8 / bandbreite)])
RA("M03-951", lambda breite, hoehe, farbtiefe: [breite * hoehe, breite * hoehe * farbtiefe, breite * hoehe * farbtiefe / 8,
                                                breite * hoehe * farbtiefe / 8000])
RA("M03-952", lambda watt, stunden, preisCent: [watt * stunden, watt * stunden / 1000, r(watt * stunden * preisCent / 10**5)])
RA("M03-953", lambda gib: [gib * 1024, gib * 1024**2, gib * 1024**3, gib * 1024**3 * 8])
RA("M06-542", lambda vollMB, diffMB, tage: [tage / 7 * vollMB, 5 * tage / 7, 5 * tage / 7 * diffMB,
                                            r((tage / 7 * vollMB + 5 * tage / 7 * diffMB) / 1000)])
RA("M07-500", lambda fp, so, satz, mat, d: [so * satz + mat, fp - so * satz - mat, (so + d) * satz + mat, fp - (so + d) * satz - mat,
                                            r(d * satz / (fp - so * satz - mat) * 100, 1)])
gegeben("M07-501", "99,5 %", "30 Tagen")
RA("M07-501", lambda a, b, wart: [30 * 24 * 60, a + b, r((43200 - a - b) / 43200 * 100), 43200 * F(5, 1000), a + b - 216])
RA("M07-536", lambda ausfallH: [365 * 24, ausfallH / 100, 8760 * ausfallH / 10000, r(8760 * ausfallH / 10000 * 60, 1)])
gegeben("M07-537", "1,5-fachen")
RA("M07-537", lambda soll, satz, ist: [soll * satz, ist - soll, (ist - soll) * satz * F(3, 2), soll * satz + (ist - soll) * satz * F(3, 2)])
RA("M07-543", lambda ausfallH: [30 * 24 * 60, ausfallH / 100, r(43200 * ausfallH / 10000, 1)])
RA("M07-760", lambda sollk, istk: [istk - sollk, r((istk - sollk) / sollk * 100, 1)])

# M04-538: Subnetze mit Varianten; die Lösung je Schritt muss den eigenen Wert nennen
q = FRAGEN["M04-538"]
for var, (basis, netze) in zip([q] + q["varianten"], [("192.168.10", 8), ("192.168.20", 4), ("172.16.5", 16)]):
    gegeben("M04-538", f"{basis}.0/24", f"in {netze} gleich")
    bits = int(math.log2(netze))
    soll = [[str(bits)], [f"/{24 + bits}"], [str(2 ** (8 - bits) - 2)], [f"{basis}.{i * 256 // netze}" for i in range(4)]]
    for i, (teile, s) in enumerate(zip(soll, var["schritte"]), 1):
        pool = " | ".join(map(str, s["loesung"] if isinstance(s["loesung"], list) else [s["loesung"]]))
        fehlt = [t for t in teile if not re.search(re.escape(t if i != 4 else t[len(basis):]) + r"(?!\d)", pool)]
        Z.pruefe("M04-538", f"{netze} Netze, Schritt {i} ({pool})", fehlt, [])


# ---------------- kalkulation ----------------
def KA(qid, werte):
    """werte: {(Zeile, Spalte) ab 1: Zahl}."""
    q = FRAGEN[qid]
    offen, zellen = {}, {}
    for i, zeile in enumerate(q["zeilen"], 1):
        for j, c in enumerate(zeile, 1):
            if "loesung" in c:
                offen[(i, j)] = c["loesung"]
                zellen[f"z{i}s{j}"] = zahl(c["loesung"][0])
            else:
                try:
                    zellen[f"z{i}s{j}"] = zahl(c["v"])
                except AttributeError:
                    pass
    Z.pruefe(qid, "offene Zellen", sorted(werte), sorted(offen))
    for k, lsg in offen.items():
        for t in lsg:
            stellen = len(re.search(r"(?:,(\d+))?\D*$", t.replace(".", ",") if "," not in t and not re.search(r"\.\d{3}", t) else t)[1] or "")
            Z.pruefe(qid, f"Zelle {k} ({t})", r(werte.get(k, -1), stellen), zahl(t))
    for name, f in q.get("folgeformeln", {}).items():
        Z.pruefe(qid, f"folgeformel {name}: {f}", r(formel(f, zellen)), zellen[name])


gegeben("M03-050", "60.000", "8 Stunden", "100 Mbit/s", "250 Mbit/s")
KA("M03-050", {(2, 2): 480000, (2, 3): 480000, (3, 2): 4800, (3, 3): 1920, (4, 2): F(4800, 3600), (4, 3): F(1920, 3600)})
gegeben("M03-055", "20 Arbeitsplätze", "900", "30 je Platz und Monat, 48", "60 je Platz und Jahr")
KA("M03-055", {(1, 2): 20 * 900, (2, 3): 20 * 30 * 48, (3, 2): 20 * 60 * 4, (4, 2): 18000 + 4800, (4, 3): 28800})
gegeben("M03-314", "250.000", "150.000", "180.000", "120.000", "90.000", "50.000")
KA("M03-314", {(1, 4): 100000, (2, 4): 60000, (3, 4): 40000, (4, 2): 520000, (4, 3): 320000, (4, 4): 200000})
gegeben("M03-940", "6.000,00", "500,00", "300,00")
KA("M03-940", {(2, 2): 1500, (3, 2): 900, (4, 2): 8400, (5, 2): F(8400, 3)})
gegeben("M03-941", "4.800,00", "200,00", "150,00")
KA("M03-941", {(2, 3): 1800, (3, 2): 4800 + 800, (3, 3): 7200})
gegeben("M03-942", "400 Watt", "0,30", "30 Tage")
KA("M03-942", {(3, 2): F(96, 10), (4, 2): 288, (6, 2): 288 * F(30, 100)})
gegeben("M03-943", "250 Watt", "220", "0,32")
KA("M03-943", {(3, 2): 2, (5, 2): 440, (7, 2): 440 * F(32, 100)})
gegeben("M03-944", "65 Watt", "200", "0,30")
KA("M03-944", {(3, 2): F(52, 100), (5, 2): 104, (7, 2): 104 * F(30, 100)})
gegeben("M07-921", "50.000", "55.000")
KA("M07-921", {(3, 2): 5000, (4, 2): F(55000, 50000) * 100})
gegeben("M07-922", "60.000", "63.000")
KA("M07-922", {(3, 2): 3000, (4, 2): F(63000, 60000) * 100})
gegeben("M07-940", "8.000,00", "8.800,00", "2.000,00", "1.800,00", "1.000,00")
KA("M07-940", {(1, 4): 800, (2, 4): -200, (3, 4): 0, (4, 2): 11000, (4, 3): 11600, (4, 4): 600})
gegeben("M07-941", "20.000,00", "21.500,00")
KA("M07-941", {(3, 2): 1500, (4, 2): F(1500, 20000) * 100})
gegeben("M07-942", "15.000,00", "7.500,00", "3.200,00", "1.300,00")
KA("M07-942", {(5, 2): 7500 + 3200 + 1300, (6, 2): 15000 - 12000})


# ---------------- rechenweg ----------------
def RW(qid, werte):
    q = FRAGEN[qid]
    schritte = q["zwischen"] + [q["ergebnis"]]
    Z.pruefe(qid, "Schritte", sorted(werte), sorted(s["id"] for s in schritte))
    pool = {s["id"]: F(str(s["wert"])) for s in schritte}
    for s in schritte:
        tol = F(str(s.get("toleranz", 0.005)))
        e = F(werte[s["id"]])
        Z.pruefe(qid, s["id"], float(e) if abs(e - pool[s["id"]]) > tol else "ok", float(pool[s["id"]]) if abs(e - pool[s["id"]]) > tol else "ok")
    for n, weg in enumerate([{}] + q.get("wege", [])):
        w = dict(pool)
        folgen = {s["id"]: s.get("folge") for s in schritte}
        for k, v in weg.items():
            if isinstance(v, str):
                w[k], folgen[k] = w[v], None
            elif isinstance(v, (int, float)):
                w[k], folgen[k] = F(str(v)), None
            elif v:
                w[k], folgen[k] = F(str(v.get("wert", w[k]))), v.get("folge")
        for s in schritte:
            f = folgen[s["id"]]
            if f:
                wert = eval(re.sub(r"(?<![A-Za-z_\d.])(\d+(?:\.\d+)?)", r"F('\1')", f), {"__builtins__": {}, "F": F, "min": min, "max": max}, w)
                ok = abs(wert - w[s["id"]]) <= F(str(s.get("toleranz", 0.005)))
                Z.pruefe(qid, f"Weg {n}, folge {s['id']} = {f}", "ok" if ok else float(wert), "ok" if ok else float(w[s["id"]]))


gegeben("M04-938", "sechs", "3 Stunden", "85 €")
RW("M04-938", {"std": 6 * 3, "e": 6 * 3 * 85})
gegeben("M04-939", "80.000", "20 %", "30.000", "26.000", "12.000", "10.000")
RW("M04-939", {"summe": 78000, "budget": 80000 * F(8, 10), "e": 78000 - 64000})
gegeben("M05-128", "20 min", "200 min", "10 min", "240 min", "30 min")
RW("M05-128", {"d": 20 + 200 + 10 + 240 + 30, "b": F(20 + 10 + 30, 500) * 100, "e": F(200, 500) * 100})
gegeben("M06-989", "500 MB", "120 MB", "28 Tage")
RW("M06-989", {"voll": 4 * 500, "anz": 4 * 5, "diff": 20 * 120, "e": F(2000 + 2400, 1000)})
gegeben("M06-990", "15 GB")
RW("M06-990", {"di": 15, "mi": 30, "do": 45, "fr": 60, "e": 15 + 30 + 45 + 60})
gegeben("M06-994", "200 GB", "15 GB", "vier Wochen")
RW("M06-994", {"inkr": 6 * 15, "woche": 200 + 90, "gesamt": 4 * 290, "e": F(1160, 1000)})
gegeben("M07-010", "3.600", "48 Stunden", "90 €")
RW("M07-010", {"ist": 48 * 90, "e": F(48 * 90, 3600) * 100})
gegeben("M07-104", "20.000", "0,3 %", "5 %", "8 Werktage")
RW("M07-104", {"strafe": 20000 * F(3, 1000) * 8, "deckel": 1000, "e": min(480, 1000)})
gegeben("M07-119", "200 Notebooks", "10 %", "5 Notebooks")
RW("M07-119", {"r": 180, "t": F(180, 2 * 5), "e": F(180, 3 * 5)})
gegeben("M07-314", "40.000", "34.000", "6.000", "2.000")
RW("M07-314", {"ist": 34000 - 6000 + 2000, "e": F(30000, 40000) * 100})
gegeben("M07-981", "24.000", "27.600")
RW("M07-981", {"abw": 3600, "e": F(3600, 24000) * 100})
gegeben("M07-982", "99,7 %", "30 Tage")
RW("M07-982", {"ges": 30 * 24 * 60, "e": r(43200 * F(3, 1000), 1)})
gegeben("M07-983", "40 Stunden", "85 €", "52 Stunden", "1,5-fachen")
RW("M07-983", {"soll": 40 * 85, "mehr": 12, "mk": 12 * 85 * F(3, 2), "e": 3400 + 12 * 85 * F(3, 2)})
gegeben("M07-984", "99,7 %", "365 Tage")
RW("M07-984", {"ges": 8760, "h": r(8760 * F(3, 1000)), "e": r(8760 * F(3, 1000) * 60, 1)})
gegeben("M07-985", "45.000", "49.500")
RW("M07-985", {"abw": 4500, "e": F(49500, 45000) * 100})
gegeben("M07-986", "99,9 %", "365 Tage")
RW("M07-986", {"ges": 365 * 24, "e": 8760 * F(1, 1000)})
gegeben("M07-987", "70.000", "6 Wochen", "400 €", "5 %")
RW("M07-987", {"strafe": 6 * 400, "deckel": 3500, "e": min(2400, 3500)})
gegeben("M07-988", "60.000", "0,4 %", "14 Werktage", "5 %")
RW("M07-988", {"strafe": 60000 * F(4, 1000) * 14, "deckel": 3000, "e": min(3360, 3000)})
gegeben("M07-989", "99,95 %", "30 Tage")
RW("M07-989", {"ges": 43200, "e": 43200 * F(5, 10000)})
gegeben("M07-990", "99,8 %", "30 Tage")
RW("M07-990", {"ges": 720, "h": 720 * F(2, 1000), "e": 720 * F(2, 1000) * 60})
gegeben("M07-997", "30 Tagen", "99,5 %", "5 Stunden")
RW("M07-997", {"std": 720, "zul": 720 * F(5, 1000), "zulmin": 216, "e": 5 * 60 - 216})
gegeben("M07-998", "8 Stunden", "60 €", "19 %")
RW("M07-998", {"h": 24, "n": 24 * 60, "b": 1440 * F(119, 100)})


# ---------------- felder ----------------
def FE(qid, werte):
    """werte: {feld-id: Zahl oder Text der richtigen Auswahl}; Textfelder werden nicht gerechnet."""
    felder = {c["id"]: c for zeile in FRAGEN[qid]["zeilen"] for c in zeile if "id" in c}
    for fid, e in werte.items():
        c = felder[fid]
        if c["art"] == "zahl":
            for x in c["loesung"]:
                Z.pruefe(qid, fid, F(e), F(str(x)))
        else:
            Z.pruefe(qid, fid, e, c["optionen"][c["loesungIndex"]])


gegeben("M06-543", "letzten Stunde", "vier Stunden")
FE("M06-543", {"rpob": "höchstens hinnehmbarer Datenverlust, gemessen als Zeit seit der letzten Sicherung", "rpov": "höchstens 1 Stunde",
               "rtob": "höchstens hinnehmbare Ausfallzeit bis zum Wiederanlauf", "rtov": "höchstens 4 Stunden"})
gegeben("M06-999", "vier Platten zu je 2 TB")
FE("M06-999", {"k5": (4 - 1) * 2, "a5": "eine", "k6": (4 - 2) * 2, "a6": "zwei"})


# ---------------- Auswahlfragen ----------------
def treffer(optionen, nadeln):
    return [i for i, o in enumerate(optionen) if all(re.search(r"(?<![\d.,])" + re.escape(n) + r"(?![\d]|[.,]\d)", o) for n in nadeln)]


def MC(qid, *nadeln, was="Antwort", teil=None):
    q = FRAGEN[qid] if teil is None else FRAGEN[qid][teil]
    Z.pruefe(qid, f"{was} {nadeln}", treffer(q["optionen"], nadeln), [q["loesungIndex"]])


def MF(qid, indizes):
    Z.pruefe(qid, "richtige Antworten", indizes, sorted(FRAGEN[qid]["loesungIndizes"]))


def DD(qid, *werte):
    l = FRAGEN[qid]["luecken"]
    Z.pruefe(qid, "Zahl der Lücken", len(werte), len(l))
    for i, (w, x) in enumerate(zip(werte, l), 1):
        Z.pruefe(qid, f"Lücke {i}", w, x["optionen"][x["loesung"]])


def LT(qid, *werte):
    l = FRAGEN[qid]["luecken"]
    Z.pruefe(qid, "Zahl der Lücken", len(werte), len(l))
    for i, (w, x) in enumerate(zip(werte, l), 1):
        Z.pruefe(qid, f"Lücke {i} ({x})", str(w) in [str(y) for y in x], True)


def WF(qid, *wahr):
    for i, (w, a) in enumerate(zip(wahr, FRAGEN[qid]["aussagen"]), 1):
        Z.pruefe(qid, f"Aussage {i}", w, a["wahr"])


def TEXT(qid, *nadeln):
    """Freitext/Erklären: die eigene Zahl muss in Musterlösung oder Erklärung stehen."""
    q = FRAGEN[qid]
    text = " ".join(str(q.get(k, "")) for k in ("musterloesung", "punkteliste", "erklaerungKurz", "erklaerungLang"))
    Z.pruefe(qid, "Zahl in Musterlösung/Erklärung", [n for n in nadeln if n not in text], [])


gegeben("M03-006", "2,5 GB", "100 Mbit/s")
DD("M03-006", de(F(25, 10) * 8000 / 100))
gegeben("M03-007", "200 W", "10 Stunden", "100 Betriebstage", "0,30")
DD("M03-007", de(F(200 * 10 * 100, 1000) * F(30, 100)))
gegeben("M03-016", "150 W", "16 Stunden", "250 Betriebstagen")
DD("M03-016", de(F(150 * 16 * 250, 1000)))
MC("M03-033", str(5 * 4 // 2))
gegeben("M03-058", "24.000", "9.600")
MC("M03-058", de(F(24000, 9600), 1) + " Jahren", "30 Monaten")
gegeben("M03-074", "780,00", "940,00", "120 Watt", "65 Watt", "100,00", "220", "0,32", "30,00", "25,00")
a = 780 + F(120 * 8 * 220 * 5, 1000) * F(32, 100) + 150 + 25
b = 940 + F(65 * 8 * 220 * 5, 1000) * F(32, 100) + 150 + 25 - 100
MC("M03-074", "Gerät B mit " + de(b, 2), de(a, 2))
gegeben("M03-075", "36.000,00", "21.000,00", "3.000,00")
rueck = 21000 - 3000
dauer = F(36000, rueck) * 12
MF("M03-075", [i for i, ok in enumerate([rueck == 18000 and dauer == 24, False, dauer < 48, False, 18 < dauer]) if ok])
gegeben("M03-076", "12.000,00", "1.800,00", "3.000,00", "390,00", "600,00", "330,00")
kauf, l1, l2 = 12000 + 3 * 1800 - 3000, 390 * 36 + 3 * 600, 330 * 36 + 3 * 1800
assert kauf < l1 < l2
MC("M03-076", f"Kauf ({de(kauf, 2)}", de(l1, 2), de(l2, 2))
gegeben("M03-078", "450", "8.760", "85 %", "90 %", "90,00", "0,30")
diff = F(450 * 100, 85) - F(450 * 100, 90)
jahr = diff * 8760 / 1000 * F(30, 100)
MC("M03-078", f"{de(90 / jahr * 12)} Monaten", f"{de(diff)} Watt", f"{de(jahr)} EUR")
gegeben("M03-082", "acht", "1.500")
MC("M03-082", f"{8 * 7 // 2} Verbindungen", de(28 * 1500))
gegeben("M03-086", "30 Mitarbeiter", "3 Stunden", "zweimal", "45 EUR", "600", "450")
MC("M03-086", de(30 * 3 * 45), de(2 * 4050), de(600 + 450))
gegeben("M03-101", "4000 × 3000", "3 Byte")
DD("M03-101", de(F(4000 * 3000 * 3, 10**6)))
gegeben("M03-102", "1,25 GB", "100 Sekunden")
MC("M03-102", de(F(125, 100) * 8000 / 100) + " Mbit/s")
gegeben("M03-103", "200 Seiten", "3.000 Zeichen")
DD("M03-103", de(200 * 3000 / F(1000)))
gegeben("M03-104", "250 W", "350 W", "100 W", "20 %")
MC("M03-104", f"{de((250 + 350 + 100) * F(12, 10))} W")
gegeben("M03-105", "16-Core")
MC("M03-105", f"{16 * 2} Threads")
gegeben("M03-118", "20 W", "28 W", "35 W", "22 W", "250 Arbeitstagen", "0,30")
kosten = {n: F(w * 8 * 250, 1000) * F(30, 100) for n, w in zip("ABCD", (20, 28, 35, 22))}
MC("M03-118", "Monitor {} und {}".format(*sorted(sorted(kosten, key=kosten.get)[:2])))
gegeben("M03-119", "250 W", "10 Stunden", "220 Tage", "0,35", "3 Jahre")
DD("M03-119", de(F(250 * 10 * 220, 1000) * F(35, 100) * 3, 2))
gegeben("M03-122", "240 W", "80 %", "300 W")
assert 240 / F(8, 10) == 300
MC("M03-122", "Das ist normal", "Abwärme")
gegeben("M03-123", "50 W", "45 W")
MC("M03-123", f"{de(F(45, 50) * 100)} %", f"{50 - 45} W werden zu Wärme")
gegeben("M03-224", "10.000", "2 Jahre", "5 %")
zins = 10000 * F(5, 100) * 2
DD("M03-224", de(zins), de(10000 + zins))
gegeben("M03-301", "24 V / 0,5 A")
MC("M03-301", f"{de(24 * F(1, 2))} W")
gegeben("M03-302", "12 W", "5 V")
DD("M03-302", de(F(12, 5), 1))
gegeben("M03-303", "1.000 W", "6 Stunden", "240", "0,32")
DD("M03-303", de(1 * 6 * 240 * F(32, 100), 2))
gegeben("M03-304", "90 %", "500 W")
DD("M03-304", de(F(5000, 9)))
gegeben("M03-305", "3 GB", "100 Mbit/s")
DD("M03-305", str(3 * 8000 // 100))
gegeben("M03-306", "8 GB", "45 Tagen")
MC("M03-306", f"{8 * 45} GB")
gegeben("M03-308", "50 Mitarbeitern", "15 MB")
DD("M03-308", de(F(50 * 15 * 8, 3600), 2))
gegeben("M03-622", "1.850 Euro", "1.600 Euro", "um 250 Euro")
WF("M03-622", True, 1850 - 1600 == 250, False, False)
gegeben("M03-626", "450-Watt", "300 W", "200 W")
assert 300 + 200 > 450
MF("M03-626", [0, 1, 2])
gegeben("M03-627", "1.600 Euro", "1.850 Euro")
MC("M03-627", f"{1850 - 1600} Euro", teil="schritt1", was="Schritt 1")
gegeben("M03-628", "125 W", "220 W", "50 W", "10 W", "15 W", "30 %")
bedarf = 125 + 220 + 50 + 10 + 10 + 15
netzteil = min(n for n in (450, 550, 650, 750) if n >= bedarf * F(13, 10))
MC("M03-628", f"{bedarf} W", f"{de(bedarf * F(13, 10))} W", f"Netzteil mit {netzteil} W", teil="schritt1", was="Schritt 1")
gegeben("M03-629", "170 W", "285 W", "60 W", "8 W", "20 W", "25 %")
need = (170 + 285 + 60 + 2 * 8 + 20) * F(5, 4)
MC("M03-629", f"{min(n for n in (550, 650, 750, 1000) if n >= need)} W")
gegeben("M03-709", "7,4 TiB", "8 TB", "7,5 TiB")
MC("M03-709", "A ist kleiner", de(F(8 * 10**12, 2**40), 2) + " TiB")
gegeben("M03-715", "4.800,00", "0,25")
MC("M03-715", f"mehr als {de(4800 / F(25, 100))} Auswertungen")
gegeben("M03-717", "900.000,00", "540.000,00")
MC("M03-717", de(900000 - 540000, 2))
MC("M03-720", "1 KiB = 1.024 Byte", "1 kB = 1.000 Byte")
gegeben("M03-721", "931 GiB")
assert int(10**12 / 2**30) == 931
MC("M03-721", "dezimal", "binär")
DD("M03-722", de(2**10), de(10**3), "Gibi", "Tebi")
gegeben("M03-723", "500 GB")
DD("M03-723", str(math.floor(F(500 * 10**9, 2**30))), "nur ein Umrechnungseffekt (dezimale vs. binäre Präfixe)")
faktor = {"Kibi (Ki)": f"2^10 = {de(2**10)}", "Mebi (Mi)": f"2^20 = {de(2**20)}", "Gibi (Gi)": f"2^30 = {de(2**30)}",
          "Tebi (Ti)": f"2^40 = {de(2**40)}", "Kilo (k)": f"10^3 = {de(10**3)}"}
for links, rechts in FRAGEN["M03-724"]["paare"]:
    Z.pruefe("M03-724", links, faktor[links], rechts)
gegeben("M03-725", "1.073.741.824", "59,6", "1 MB entspricht 8 Mbit")
MF("M03-725", [i for i, ok in enumerate([2**30 == 1073741824, True, r(F(64 * 10**9, 2**30), 1) == F("59.6"), 1 * 8 == 8,
                                         2**30 == 10**9, 1024 < 1000]) if ok])
MC("M03-728", "1 Gbit = 10^9 Bit", "1 Gibit = 2^30 Bit", de(F(2**30, 10**9), 3))
gegeben("M03-771", "500 €", "90 €", "700 €", "25 €", "5 Jahre")
MC("M03-771", f"A kostet insgesamt {500 + 5 * 90} €", f"B {700 + 5 * 25} €", f"um {950 - 825} €")
gegeben("M03-785", "1950 W", "2000 Voltampere", "0,8")
MC("M03-785", "Ungeeignet", f"{de(2000 * F(8, 10)).replace('.', '')} W")
gegeben("M03-965", "1.560 W plus 25 %", "1.950 W")
Z.pruefe("M03-965", "1.560 W × 1,25 (Angabe im Aufgabentext)", 1560 * F(5, 4), 1950)
gegeben("M03-909", "120 m")
MC("M03-909", "100 m", teil="schritt1", was="Schritt 1")
gegeben("M03-910", "20 neue", "620,00", "700,00", "60 W", "30 W", "2.000", "5 Jahren", "0,30")
ea, eb = (F(w * 2000 * 5 * 20, 1000) * F(30, 100) for w in (60, 30))
MC("M03-910", "Angebot B mit " + de(14000 + eb, 2), de(12400 + ea, 2), de(12400 + ea - 14000 - eb, 2), teil="schritt2", was="Schritt 2")
gegeben("M04-065", "60.000", "15 %", "18.000", "22.000", "6.000", "14.000")
budget, summe = 60000 * F(85, 100), 18000 + 22000 + 6000 + 14000
assert summe - 6000 > budget >= summe - 14000
MC("M04-065", "Kannkriterium B streichen", de(summe - 14000))
gegeben("M04-907", "fünf", "2 Stunden", "80 EUR")
MC("M04-907", f"{5 * 2 * 80} EUR")
# DHCP-Zeiten: T1 = 50 %, T2 = 87,5 % der Lease
uhr = lambda start, anteil: (datetime(2026, 1, 1, start) + timedelta(hours=8 * anteil)).strftime("%H:%M")
gegeben("M04-572", "8 Stunden", "07:00", "08:00")
MC("M04-572", f"um {uhr(7, 0.875)} Uhr")
gegeben("M04-589", "08:00", "16:00")
MC("M04-589", f"um {uhr(8, 0.5)} Uhr")
gegeben("M04-573", "12:00", "5 Stunden", "11:00", "11:30", "15:30")
WF("M04-573", True, 11 + 8 >= 17, 11.5 + 4 == 15.5, False, False)
gegeben("M04-580", "50 %", "87,5 %")
zeit = [0, 0.5, 0.875, 1, 1.01]
Z.pruefe("M04-580", "Reihenfolge nach Zeitpunkt", [s.split(":")[0] for s in FRAGEN["M04-580"]["schritte"]],
         [n for _, n in sorted(zip(zeit, ["Acknowledge", "Bei 50 % der Lease (T1)", "Bei 87,5 % der Lease (T2)", "Lease-Ende", "Neues Discover bleibt ohne Antwort"]))])
gegeben("M04-574", "192.168.20.100", "80/20")
n1 = 100 * 80 // 100
MC("M04-574", f"Server 1 vergibt .100–.{100 + n1 - 1}", f"Server 2 vergibt .{100 + n1}–.199")
MC("M04-925", "128 Bit", "acht", "vier Hexadezimalziffern")
Z.pruefe("M04-925", "8 Gruppen × 4 Hexziffern × 4 Bit", 8 * 4 * 4, 128)
gegeben("M06-018", "20 GB")
MC("M06-018", f"{sum(20 * t for t in range(1, 5))} GB")
MC("M06-027", str(2 + 1))
gegeben("M06-046", "2-TB", "4-TB")
MC("M06-046", f"{min(2, 4)} TB")
d1, d2, d3 = 0b1011, 0b0110, 0b1110
assert (d1 ^ d2 ^ d3) ^ d1 ^ d3 == d2
MC("M06-058", "XOR")
MC("M06-074", str(2 * 2))
gegeben("M06-545", "vier Festplatten zu je 4 TB")
punkte = [p["text"] for p in FRAGEN["M06-545"]["punkteliste"]["punkte"]]
for text, (level, tb) in zip(punkte, (("RAID 0", 4 * 4), ("RAID 1", 4), ("RAID 5", 3 * 4), ("RAID 10", 2 * 4))):
    Z.pruefe("M06-545", text, text.startswith(level + " ") and text.endswith(f": {tb} TB"), True)
gegeben("M06-028", "vier Festplatten mit je 2 TB")
LT("M06-028", (4 - 1) * 2, 4 // 2 * 2)
gegeben("M06-045", "sechs Platten mit je 4 TB")
LT("M06-045", (6 - 2) * 4, 2)
MC("M06-048", f"{de(F(3, 4) * 100)} %", f"{de(F(2, 4) * 100)} %")
gegeben("M06-081", "1.200", "1.140", "2 Minuten")
MC("M06-081", f"{1200 - 1140} Alarme", f"{(1200 - 1140) * 2 // 60} Stunden", f"{1200 * 2 // 60} Stunden")
gegeben("M06-087", "200 Alarme", "150", "10 echte")
MC("M06-087", f"150 von 200 Alarmen ({150 * 100 // 200} %) sind False Positives;", "False Negatives", "gezielte Ausnahmen")
gegeben("M06-088", "10 TB", "4 TB")
platten = math.ceil(F(10, 4)) + 2
MC("M06-088", f"RAID 6 mit {platten} Platten", f"{(platten - 2) * 4} TB netto")
gegeben("M06-089", "fünf Platten mit je 8 TB")
Z.pruefe("M06-089", "24 TB in Antwort 1", f"{(4 - 1) * 8} TB" in FRAGEN["M06-089"]["optionen"][0], True)
MF("M06-089", [0, 1, 2])
gegeben("M06-092", "12 TB", "4 TB", "120 EUR")
n5, n10 = math.ceil(F(12, 4)) + 1, 2 * math.ceil(F(12, 4))
LT("M06-092", n5, n10, n10 - n5, (n10 - n5) * 120)
gegeben("M06-226", "Freitagabend", "Montag um 9 Uhr")
frist = datetime(2026, 11, 23, 9) + timedelta(hours=72)   # ein Montag
MC("M06-226", ["Montag", "Dienstag", "Mittwoch", "Donnerstag"][frist.weekday()] + f" {frist.hour} Uhr")
gegeben("M06-551", "vier Platten zu je 4 TB")
LT("M06-551", 3 * 4, 2 * 4, 2)
gegeben("M06-552", "sechs Festplatten zu je 3 TB")
LT("M06-552", 6 * 3, 5 * 3, 4 * 3, 3 * 3)
gegeben("M07-101", "99,5 %", "720 Stunden")
m = 720 * 60 * F(5, 1000)
MC("M07-101", f"{int(m // 60)} Stunden {int(m % 60)} Minuten")
gegeben("M07-102", "99,9 %", "720 Stunden")
DD("M07-102", de(720 * 60 * F(1, 1000), 1), de(1 - F(999, 1000), 3))
gegeben("M07-103", "0,5 %", "5 %", "100.000", "15 Werktage")
MC("M07-103", f"{de(min(100000 * F(5, 1000) * 15, 100000 * F(5, 100)))} EUR")
gegeben("M07-118", "80.000", "4 Wochen", "500 EUR", "5 %")
strafe = min(4 * 500, 80000 * F(5, 100))
MC("M07-118", f"Konventionalstrafe von {de(strafe)} EUR für 4 Wochen", "Rücktritt nach erfolgloser Nachfrist")
gegeben("M07-308", "99,0 %", "31 Tage")
MC("M07-308", f"{de(31 * 24 * F(1, 100), 2)} Stunden")
gegeben("M07-313", "60.000", "63.000")
MC("M07-313", f"{de(F(63000, 60000) * 100)} %")
gegeben("M07-966", "20.000", "0,3 %", "5 %", "8 Werktage", "480 €", "1.000 €")
ab = next(t for t in range(1, 99) if 20000 * F(3, 1000) * t >= 1000)
TEXT("M07-966", f"{ab}. ")
gegeben("M07-115", "48.000", "50.000", "2.000")
Z.pruefe("M07-115", "Abweichung Kosten (Angabe)", 50000 - 48000, 2000)
gegeben("M07-965", "3.600", "4.320", "120 %")
Z.pruefe("M07-965", "Kosten und Grad (Angaben)", (48 * 90, F(4320, 3600) * 100), (4320, 120))
gegeben("M07-967", "30.000", "75")
Z.pruefe("M07-967", "Istkosten und Grad (Angaben)", (34000 - 6000 + 2000, F(30000, 40000) * 100), (30000, 75))

Z.schluss()
