"""Z11: Rechnet jedes Rechenbeispiel im Lehrtext (Module 03, 04, Spickzettel, Formelsammlung) selbst nach.

Schreibweise: In einer Textstelle markiert «…» eine Zahl oder Angabe, die das Skript selbst ausrechnet. Die Stelle muss
(ohne die Marken) wörtlich in der Datei stehen, sonst rot. Mit Z11_KURS=<ordner> läuft alles gegen eine Kopie (Gegenprobe).
"""
import itertools
import math
import os
import random
import re
import sqlite3
import sys
from decimal import Decimal as D, ROUND_HALF_UP
from fractions import Fraction
from ipaddress import ip_address, ip_network

import pseudo

WURZEL = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
ORDNER = os.environ.get("Z11_KURS", WURZEL)
DATEIEN = {"M3": "03_IT-Systeme_Hardware_Wirtschaftlichkeit.md", "M4": "04_IT-Loesungen_Software_Programmierung.md",
           "SZ": "99_Spickzettel.md", "FS": "kurz/kurz_99_formeln.md"}
TEXT = {}
for k, f in DATEIEN.items():
    with open(os.path.join(ORDNER, f), encoding="utf-8") as h:
        TEXT[k] = h.read()

gut, rot, stellen = 0, [], set()


def gleich(dat, was, eigen, text):
    global gut
    stellen.add((dat, was))
    if eigen == text:
        gut += 1
    else:
        rot.append((DATEIEN[dat], was, eigen, text))


def steht(dat, stelle):
    if stelle in TEXT[dat]:
        return True
    rot.append((DATEIEN[dat], stelle, "Stelle steht nicht (mehr) wörtlich in der Datei", "-"))
    return False


def p(dat, muster, *eigen):
    """Jede «Marke» der Textstelle gegen den eigenen Wert; Zahlen auf die im Text gezeigten Stellen gerundet."""
    stelle = muster.replace("«", "").replace("»", "")
    if not steht(dat, stelle):
        return
    marken = re.findall(r"«(.*?)»", muster)
    assert len(marken) == len(eigen), muster
    for marke, wert in zip(marken, eigen):
        if isinstance(wert, str):
            gleich(dat, stelle, wert, marke)
        else:
            z = D(marke.replace(".", "").replace(",", ".").replace("−", "-").replace(" ", ""))
            if isinstance(wert, Fraction):
                wert = D(wert.numerator) / D(wert.denominator)
            gleich(dat, stelle, D(str(wert)).quantize(D(1).scaleb(z.as_tuple().exponent), ROUND_HALF_UP), z)


def tabelle(dat, kopf):
    """Zeilen einer Markdown-Tabelle (ohne Kopf und Trennzeile), Zellen ohne Fettdruck."""
    if not steht(dat, kopf):
        return []
    zeilen = TEXT[dat][TEXT[dat].index(kopf):].split("\n")[2:]
    return [[c.strip().replace("*", "") for c in z.strip().strip("|").split("|")]
            for z in itertools.takewhile(lambda z: z.startswith("|"), zeilen)]


def block(dat, anfang):
    """Codeblock, der mit `anfang` beginnt."""
    for b in re.findall(r"^ *```\w*\n(.*?)^ *```", TEXT[dat], re.M | re.S):
        if b.lstrip().startswith(anfang):
            return b
    steht(dat, "```\n" + anfang)
    return ""


def F(a, b=1):
    return Fraction(str(a)) / Fraction(str(b))


# ================= Formelsammlung =================
# 1 Netzplan
def netzplan(dauer, vor):
    faz, fez = {}, {}
    for v in dauer:                                   # Reihenfolge ist topologisch
        faz[v] = max((fez[x] for x in vor[v]), default=0)
        fez[v] = faz[v] + dauer[v]
    ende = max(fez.values())
    nach = {v: [w for w in dauer if v in vor[w]] for v in dauer}
    saz, sez = {}, {}
    for v in reversed(list(dauer)):
        sez[v] = min((saz[w] for w in nach[v]), default=ende)
        saz[v] = sez[v] - dauer[v]
    gp = {v: saz[v] - faz[v] for v in dauer}
    fp = {v: min((faz[w] for w in nach[v]), default=ende) - fez[v] for v in dauer}
    return faz, fez, saz, sez, gp, fp, ende, nach


vorg = tabelle("FS", "| Vorgang | Dauer | Vorgänger |")
dauer = {z[0][0]: int(z[1]) for z in vorg}
vor = {z[0][0]: re.findall(r"\b[A-F]\b", z[2]) for z in vorg}
faz, fez, saz, sez, gp, fp, ende, nach = netzplan(dauer, vor)
for z in tabelle("FS", "| Vorgang | FAZ | FEZ | SAZ | SEZ | GP | FP | kritisch |"):
    v = z[0]
    gleich("FS", f"Netzplan-Tabelle {v}", [str(x[v]) for x in (faz, fez, saz, sez, gp, fp)] + ["ja" if gp[v] == 0 else "nein"], z[1:])
p("FS", "D endet an Tag «12», E an Tag «8». Es zählt der größere Wert: FAZ(F) = «12».", fez["D"], fez["E"], faz["F"])
p("FS", "Projektende ist «14».", ende)
p("FS", "B muss spätestens bei «3» beginnen, C spätestens bei «7». Es zählt der kleinere Wert: SEZ(A) = «3».", saz["B"], saz["C"], sez["A"])
p("FS", "**Ergebnis:** Projektdauer «14» Tage, kritischer Weg «A – B – D – F».", ende, " – ".join(v for v in dauer if gp[v] == 0))
p("FS", "Beginnt C bis zu «4» Tage später", gp["C"])
p("FS", "Das ergibt «19» Tage und ist falsch", sum(dauer.values()))
# Formeln GP und FP gegen das Verschieben einzelner Vorgänge in 300 Zufallsnetzen
zz = random.Random(11)
abw = 0
for _ in range(300):
    d = {i: zz.randint(1, 6) for i in range(7)}
    vv = {i: [j for j in range(i) if zz.random() < 0.3] for i in d}
    a, e, sa, se, g, f, en, na = netzplan(d, vv)

    def mit(v, t):                                    # frühester Anfang aller, wenn v um t später beginnt
        s, x = {}, {}
        for i in d:
            s[i] = max((x[j] for j in vv[i]), default=0) + (t if i == v else 0)
            x[i] = s[i] + d[i]
        return s, max(x.values())

    for v in d:
        gesamt = max(t for t in range(60) if mit(v, t)[1] == en)
        frei = max(t for t in range(gesamt + 1) if all(mit(v, t)[0][w] == a[w] for w in d if w != v) and mit(v, t)[1] == en)
        abw += (g[v], f[v], se[v] - e[v]) != (gesamt, frei, gesamt)
gleich("FS", "Formeln GP = SAZ − FAZ = SEZ − FEZ und FP (Zufallsnetze)", abw, 0)

# 2 Gantt: Balken aus dem Textbild lesen
bild = block("FS", "Tag  1").split("\n")
if bild[0]:
    spalte = {m.end() - 1: int(m.group()) for m in re.finditer(r"\d+", bild[0])}
    for z in bild[1:]:
        if z.strip():
            tage = [spalte.get(i) or spalte.get(i + 1) for i, c in enumerate(z) if c == "■"]
            gleich("FS", f"Gantt-Balken {z[0]}", list(range(faz[z[0]] + 1, fez[z[0]] + 1)), tage)
p("FS", "B hat FAZ «3» und beginnt deshalb an Tag «4».", faz["B"], faz["B"] + 1)
p("FS", "B: «7» − «4» + 1 = «4» Tage.", fez["B"], faz["B"] + 1, dauer["B"])
beide = set(range(faz["B"] + 1, fez["B"] + 1)) & set(range(faz["C"] + 1, fez["C"] + 1))
p("FS", "B und C laufen an Tag «4» und «5» gleichzeitig, das sind «2» Tage.", min(beide), max(beide), len(beide))
p("FS", "A endet mit Tag «3», B beginnt mit Tag «4».", fez["A"], faz["B"] + 1)
p("FS", "E endet an Tag «8», F beginnt an Tag «13». Dazwischen liegen «4» freie Tage.", fez["E"], faz["F"] + 1, faz["F"] - fez["E"])
p("FS", "am Ende von Tag «14»", ende)
p("FS", "Von Tag 4 bis Tag 7 sind es «4» Tage, nicht «3».", 7 - 4 + 1, 7 - 4)

# 3 Nutzwertanalyse
nwa = tabelle("FS", "| Kriterium | Gewicht | A Punkte | A Teilnutzwert | B Punkte | B Teilnutzwert |")
sa = sb = pa = pb = F(0)
for z in nwa[:-1]:
    g = F(z[1].rstrip(" %"), 100)
    for i in (2, 4):
        erg = F(z[i]) * g
        links, rechts = z[i + 1].split(" = ")
        gleich("FS", f"NWA {z[0]} Spalte {i}", (f"{z[i]} × {float(g):.2f}".replace(".", ","), erg), (links, F(rechts.replace(",", "."))))
    sa, sb, pa, pb = sa + F(z[2]) * g, sb + F(z[4]) * g, pa + F(z[2]), pb + F(z[4])
p("FS", "| **Summe** | **100 %** | | **«7,3»** | | **«7,0»** |", sa, sb)
p("FS", "A gewinnt mit «7,3» zu «7,0». Ohne Gewichte läge B vorn («22» zu «20» Punkte).", sa, sb, pb, pa)

# 4 Bezugs- und Verkaufspreis
liste = 12 * F(250)
rab = liste * F("0.10")
ziel = liste - rab
sk = ziel * F("0.02")
bar = ziel - sk
bez = bar + 90
p("FS", "| 12 × 250 € | «3.000,00» € |", liste)
p("FS", "| 3.000 € × 0,10 | «300,00» € |", rab)
p("FS", "| = Zieleinkaufspreis | | «2.700,00» € |", ziel)
p("FS", "| **2.700 €** × 0,02 | «54,00» € |", sk)
p("FS", "| = Bareinkaufspreis | | «2.646,00» € |", bar)
p("FS", "| = **Bezugspreis** | | **«2.736,00» €** |", bez)
p("FS", "| 2.736 € ÷ 12 | «228,00» € |", bez / 12)
p("FS", "Das wären «60» € statt «54» €. Auch 10 % + 2 % = «12» % ist falsch.", liste * F("0.02"), sk, 12)
gew = bez * F("0.25")
netto = bez + gew
ust = netto * F("0.19")
p("FS", "| 2.736 € × 0,25 | «684,00» € |", gew)
p("FS", "| = Nettoverkaufspreis | | «3.420,00» € |", netto)
p("FS", "| 3.420 € × 0,19 | «649,80» € |", ust)
p("FS", "| = **Bruttoverkaufspreis** | | **«4.069,80» €** |", netto + ust)
p("FS", "4.069,80 € ÷ 1,19 = «3.420,00» €.", F("4069.80", "1.19"))


def jahreszins(satz, ziel_t, frist):
    return F(satz, 100 - satz) * F(360, ziel_t - frist) * 100


p("FS", "2 ÷ 98 × 360 ÷ 20 × 100 = **«36,7» % im Jahr**", jahreszins(2, 30, 10))
zinsen = bar * F("0.09") * 20 / 360
p("FS", "2.700 € × 0,02 = «54,00» €", ziel * F("0.02"))
p("FS", "2.700 € − 54 € = «2.646,00» €", ziel - sk)
p("FS", "2.646 € × 0,09 × 20 ÷ 360 = «13,23» €", zinsen)
p("FS", "54,00 € − 13,23 € = **«40,77» €**", sk - zinsen)

# Vor- und Nachkalkulation
soll, ist = 50 * 90 + 1500, 58 * 90 + 1380
p("FS", "| 50 h × 90 € = «4.500» € | 58 h × 90 € = «5.220» € |", 50 * 90, 58 * 90)
p("FS", "| **Summe** | **«6.000» €** | **«6.600» €** |", soll, ist)
p("FS", "6.600 € − 6.000 € = **+«600» €**", ist - soll)
p("FS", "600 € ÷ 6.000 € × 100 = **+«10» %**", F(ist - soll, soll) * 100)
p("FS", "6.600 € ÷ 6.000 € × 100 = **«110» %**", F(ist, soll) * 100)
p("FS", "Der Gewinn sinkt von «1.200» € auf **«600» €**.", 7200 - soll, 7200 - ist)

# Kauf/Leasing, Break-even, Amortisation, ROI
kauf, leas = 6000 + 300 * 3 - 600, 190 * 36
p("FS", "6.000 € Anschaffung + 300 € Betrieb je Jahr × 3 − 600 € Restwert = **«6.300» €**", kauf)
p("FS", "190 € × 36 = **«6.840» €**", leas)
p("FS", "Der Kauf ist «540» € günstiger.", leas - kauf)
menge = F(900, F("0.05") - F("0.02"))
p("FS", "900 € ÷ (0,05 € − 0,02 €) = **«30.000» Seiten**", menge)
p("FS", "A = 900 € + «600» € = «1.500» €, B = 30.000 × 0,05 € = «1.500» €.", menge * F("0.02"), 900 + menge * F("0.02"), menge * F("0.05"))
gleich("FS", "Drucker: oberhalb ist A günstiger", 900 + F("0.02") * (menge + 1) < F("0.05") * (menge + 1), True)
p("FS", "600 € ÷ 12 € = **«50» Stück**. Ab dem «51». Stück entsteht Gewinn.", F(600, 30 - 18), next(n for n in range(999) if n * 12 - 600 > 0))
p("FS", "12.000 € ÷ 5.000 € je Jahr = **«2,4» Jahre**. In Monaten: 2,4 × 12 = «28,8» Monate.", F(12000, 5000), F(12000, 5000) * 12)
p("FS", "Gewinn = 3 × 5.000 € − 12.000 € = «3.000» €. 3.000 € ÷ 12.000 € × 100 = **«25» %**", 3 * 5000 - 12000, F(3000, 12000) * 100)

# 5 Zahlensysteme
p("FS", "202 − 128 = «74», 74 − 64 = «10», 10 − 8 = «2», 2 − 2 = «0». **Ergebnis: «1100 1010».**", 74, 10, 2, 0,
  f"{202:08b}"[:4] + " " + f"{202:08b}"[4:])
gleich("FS", "Stellenwerttabelle 202", list(f"{202:08b}"), tabelle("FS", "| 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |")[0])
p("FS", "128 + 64 + 8 + 2 = «202»", int("11001010", 2))
p("FS", "1100 = «12» = «C», 1010 = «10» = «A». Ergebnis: **«CA»**.", int("1100", 2), "C", int("1010", 2), "A", format(202, "X"))
p("FS", "CA = 12 × 16 + 10 × 1 = «202».", int("CA", 16))
p("FS", "10 ist «0000 1010».", f"{10:08b}"[:4] + " " + f"{10:08b}"[4:])
for zeichen, wert in zip("ABCDEF", range(10, 16)):
    gleich("FS", f"Hexziffer {zeichen}", int(zeichen, 16), wert)

# 6 Subnetz
for z in tabelle("FS", "| Präfix | Letztes Oktett der Maske | Binär | Blockgröße | Nutzbare Hosts |"):
    n = ip_network("10.0.0.0/" + z[0][1:])
    okt = int(n.netmask) & 255
    gleich("FS", f"Subnetztabelle {z[0]}", [str(okt), f"{okt:08b}"[:4] + " " + f"{okt:08b}"[4:], str(256 - okt), str(n.num_addresses - 2)], z[1:])


def teile(netz, n):
    netz = ip_network(netz)
    bits = math.ceil(math.log2(n))
    return bits, list(netz.subnets(prefixlen_diff=bits))


def praefix_hosts(h):
    return 32 - next(b for b in range(2, 32) if 2 ** b - 2 >= h)


bits, s = teile("192.168.50.0/24", 6)
p("FS", "**«3» Bit** leihen", bits)
p("FS", "Neues Präfix: 24 + 3 = **/«27»**, Maske 255.255.255.**«224»**.", s[0].prefixlen, int(s[0].netmask) & 255)
p("FS", "Blockgröße: 256 − 224 = **«32»**. Die Subnetze beginnen bei «.0, .32, .64, .96, .128, .160, .192 und .224». Zwei bleiben frei.",
  s[0].num_addresses, ", ".join("." + str(int(x.network_address) & 255) for x in s[:-1]) + " und ." + str(int(s[-1].network_address) & 255))
gleich("FS", "6 Abteilungen: zwei bleiben frei", len(s) - 6, 2)
p("FS", "Nutzbare Hosts: 2⁵ − 2 = **«30»** je Subnetz.", s[0].num_addresses - 2)
n = ip_network("192.168.50.100/27", strict=False)
p("FS", "100 ÷ 32 = «3» Rest «4», also 3 × 32 = «96».", *divmod(100, 32), int(n.network_address) & 255)
h = list(n.hosts())
p("FS", "| «192.168.50.96» | «192.168.50.97» | «192.168.50.126» | «192.168.50.127» |", str(n.network_address), str(h[0]), str(h[-1]), str(n.broadcast_address))
ger = math.ceil(45 * F("1.2"))
p("FS", "45 × 1,2 = «54» Geräte.", ger)
p("FS", "2⁵ − 2 = «30» reicht nicht, 2⁶ − 2 = «62» reicht. Also h = «6» und 32 − 6 = **/«26»**.", 30, 62, 32 - praefix_hosts(ger), praefix_hosts(ger))
p("FS", "5 Netze brauchen /«27», 40 Geräte brauchen /«26».", teile("10.0.0.0/24", 5)[1][0].prefixlen, praefix_hosts(40))
bits, s = teile("172.20.0.0/16", 8)
p("FS", "3 Bit leihen: 16 + 3 = **/«19»**, Maske 255.255.**«224»**.0.", s[0].prefixlen, (int(s[0].netmask) >> 8) & 255)
gleich("FS", "8 Netze brauchen 3 Bit", bits, 3)
p("FS", "«172.20.0.0, 172.20.32.0, 172.20.64.0» und so weiter.", ", ".join(str(x.network_address) for x in s[:3]))
for pre in range(17, 24):
    gleich("FS", f"/{pre}: Blockgröße im 3. Oktett = 256 − Maskenwert", 256 - ((int(ip_network(f'10.0.0.0/{pre}').netmask) >> 8) & 255),
           ip_network(f"10.0.0.0/{pre}").num_addresses // 256)

# 7 Speicher
for a, b in [("1 kB = 1.000 Byte", 0), ("1 KiB = 1.024 Byte", 0), ("1 MiB = 1.024 KiB", 0), ("1 TiB = 1.024 GiB", 0)]:
    steht("FS", a)
p("FS", "rund **«1.862,6» GiB**", F(2 * 10**12, 2**30))
px = 3000 * 2000
p("FS", "Pixel: 3.000 × 2.000 = «6.000.000»", px)
p("FS", "Bit: 6.000.000 × 24 = «144.000.000»", px * 24)
p("FS", "144.000.000 ÷ 8 = «18.000.000» = **«18» MB** je Foto (binär: 18.000.000 ÷ 1.024 ÷ 1.024 ≈ «17,17» MiB)", px * 3, F(px * 3, 10**6), F(px * 3, 2**20))
p("FS", "18 MB × 400 = «7.200» MB = **«7,2» GB**", 18 * 400, F(18 * 400, 1000))
p("FS", "Datenrate: 3 × 4 = «12» Mbit/s", 3 * 4)
p("FS", "Dauer: 7 × 24 × 3.600 = «604.800» s", 7 * 24 * 3600)
p("FS", "Menge: 12 × 604.800 = «7.257.600» Mbit", 12 * 604800)
p("FS", "7.257.600 ÷ 8 = «907.200» MB = **«907,2» GB**, also rund «0,91» TB", F(7257600, 8), F(7257600, 8000), F(7257600, 8 * 10**6))
p("FS", "200 + 6 × 10 = «260» GB. Für 4 Wochen 260 × 4 = «1.040» GB = **«1,04» TB**.", 200 + 6 * 10, 260 * 4, F(1040, 1000))


# 8 Übertragung
def zeit(mbit, rate):
    return F(mbit, rate)


p("FS", "4,5 × 1.000 = «4.500» MB", F("4.5") * 1000)
p("FS", "4.500 × 8 = «36.000» Mbit", 4500 * 8)
p("FS", "36.000 ÷ 100 = «360» s = **«6» Minuten**", zeit(36000, 100), zeit(36000, 100) / 60)
p("FS", "100 × 0,80 = «80» Mbit/s. 36.000 ÷ 80 = «450» s = «7,5» Minuten = **«7» Minuten «30» Sekunden**.", 80, zeit(36000, 80), F(450, 60), 450 // 60, 450 % 60)
p("FS", "6 × 1.000 × 8 = «48.000» Mbit, 4 × 60 = «240» s. 48.000 ÷ 240 = **«200» Mbit/s**.", 6 * 1000 * 8, 240, F(48000, 240))
p("FS", "Ohne „× 8“ kämen in Beispiel 1 nur «45» Sekunden heraus.", zeit(4500, 100))
p("FS", "0,5 × 60 = «30» Sekunden.", F("0.5") * 60)

# 9 Strom, Netzteil, USV
p("FS", "230 × 2 = **«460» W**", 230 * 2)
kwh = F(300, 1000) * 24 * 365
p("FS", "24 × 365 = «8.760» h", 24 * 365)
p("FS", "300 ÷ 1.000 × 8.760 = «2.628» kWh", kwh)
p("FS", "2.628 × 0,35 € = **«919,80» €**", kwh * F("0.35"))
a, b = F(360, "0.80"), F(360, "0.90")
p("FS", "360 ÷ 0,80 = «450» W | 360 ÷ 0,90 = «400» W |", a, b)
p("FS", "| Verlust | «90» W | «40» W |", a - 360, b - 360)
spar = (a - b) * 8760 / 1000
p("FS", "«50» W × 8.760 h ÷ 1.000 = «438» kWh im Jahr", a - b, spar)
p("FS", "438 × 0,35 € = **«153,30» € im Jahr**", spar * F("0.35"))
p("FS", "90 ÷ 153,30 ≈ «0,59» Jahren wieder drin, das sind rund **«7» Monate**", 90 / (spar * F("0.35")), 90 / (spar * F("0.35")) * 12)
p("FS", "438 × 0,4 kg = **«175,2» kg im Jahr**", spar * F("0.4"))
p("FS", "360 × 0,90 = «324» W rechnen", 360 * F("0.9"))
summe = 2 * 500 + 2 * 60
p("FS", "2 × 500 + 2 × 60 = «1.120» W", summe)
p("FS", "1.120 × 1,25 = «1.400» W", summe * F("1.25"))
p("FS", "1.400 ÷ 0,8 = **«1.750» VA**", summe * F("1.25") / F("0.8"))
gleich("FS", "2.000-VA-Modell reicht für 1.750 VA", 2000 >= 1750, True)
pc = 95 + 200 + 60 + 25
p("FS", "95 W + 200 W + 60 W + 25 W = «380» W.", pc)
p("FS", "380 × 1,3 = «494» W. Gewählt wird ein Netzteil mit **«500» W**.", pc * F("1.3"), next(w for w in (300, 400, 450, 500, 550, 650) if w >= pc * F("1.3")))
p("FS", "1.500 VA liefert bei Leistungsfaktor 0,8 nur «1.200» W", 1500 * F("0.8"))


# 10 RAID: nutzbare Platten und sicher verkraftete Ausfälle durch Durchprobieren
def raid(level, n):
    lebt = {"RAID 0": lambda weg: not weg, "RAID 1": lambda weg: len(weg) < n, "RAID 5": lambda weg: len(weg) <= 1,
            "RAID 6": lambda weg: len(weg) <= 2, "RAID 10": lambda weg: all(not {i, i + 1} <= set(weg) for i in range(0, n, 2))}[level]
    nutz = {"RAID 0": n, "RAID 1": 1, "RAID 5": n - 1, "RAID 6": n - 2, "RAID 10": n // 2}[level]
    sicher = max(k for k in range(n) if all(lebt(w) for w in itertools.combinations(range(n), k)))
    return nutz, sicher


for z in tabelle("FS", "| Level | Nutzbar | Beispiel mit 4 Platten zu 3 TB | Ausfall sicher verkraftet |"):
    level = z[0].split(" (")[0]
    nutz, sicher = raid(level, 2 if level == "RAID 1" else 4)
    gleich("FS", f"{level} Kapazität", str(nutz * 3), re.findall(r"(\d+) TB", z[2])[-1])
    gleich("FS", f"{level} Ausfälle", sicher, 0 if z[3] == "keiner" else int(z[3].split()[0]))
p("FS", "10 ÷ 3 = «3,33», aufgerundet «4» Platten für Daten, plus 1 für die Parität = **«5» Platten**.", F(10, 3), math.ceil(F(10, 3)), math.ceil(F(10, 3)) + 1)

# ================= Spickzettel =================
p("SZ", "*12.700 € geplant, 14.100 € Ist → +«1.400» € ÷ 12.700 € = +«11,0» %.*", 14100 - 12700, F(1400, 12700) * 100)
z_ = 5000 * F("0.8")
p("SZ", "*5.000 € − 20 % = «4.000» € − 2 % = «3.920» € + 100 € Fracht = «4.020» €.*", z_, z_ * F("0.98"), z_ * F("0.98") + 100)
p("SZ", "*2 % in 10 Tagen, sonst 50 Tage: 2 ÷ 98 × 360 ÷ 40 × 100 = «18,4» %.*", jahreszins(2, 50, 10))
p("SZ", "*Beispiel: 2,5 GB über 50 Mbit/s = «20.000» Mbit ÷ 50 = «400» s ≈ «6:40» min.*", F("2.5") * 8000, F(20000, 50), "%d:%02d" % divmod(400, 60))
e = F(150, 1000) * 8 * 220
p("SZ", "*150 W × 8 h × 220 Tage = «264» kWh × 0,35 € = «92,40» €/Jahr.*", e, e * F("0.35"))
p("SZ", "*450 W ÷ 0,90 = «500» W aus der Steckdose.*", F(450, "0.9"))
p("SZ", "*1.560 W × 1,25 = «1.950» W; 1.950 W ÷ 0,8 ≈ «2.438» VA.*", 1560 * F("1.25"), F(1950, "0.8"))
p("SZ", "*1.920 × 1.080 × 24 ÷ 8 = «6.220.800» Byte ≈ «6,22» MB.*", 1920 * 1080 * 3, F(1920 * 1080 * 3, 10**6))
p("SZ", "*100.000 € ÷ 67.000 € ≈ «1,5» Jahre.*", F(100000, 67000))
for z in tabelle("SZ", "| Präfix | Maske endet auf | Subnetze aus /24 | Blockgröße | Hosts |"):
    n = ip_network("10.0.0.0/" + z[0][1:])
    gleich("SZ", f"Subnetztabelle {z[0]}", [f".{int(n.netmask) & 255}", str(2 ** (n.prefixlen - 24)), str(n.num_addresses), str(n.num_addresses - 2)], z[1:])
n = ip_network("10.0.0.135/26", strict=False)
h = list(n.hosts())
p("SZ", "*Host .135 bei /26: 135 ÷ 64 = «2» Rest «7» → Netzadresse .«128», erster Host .«129», letzter .«190», Broadcast .«191».*",
  *divmod(135, 64), *(int(x) & 255 for x in (n.network_address, h[0], h[-1], n.broadcast_address)))
verf = F(30 * 24 - 2, 30 * 24) * 100
p("SZ", "*30 Tage, 2 h Ausfall: «718» h ÷ «720» h = «99,72» %, also unter «99,9» %.*", 718, 720, verf, "99,9" if verf < F("99.9") else "-")
p("SZ", "*11.200 € ÷ 10.000 € = «112» %.*", F(11200, 10000) * 100)
for stelle, netz in (("10.0.0.0/8", "10"), ("172.16.0.0/12", "172"), ("192.168.0.0/16", "192")):
    steht("SZ", stelle)
    gleich("SZ", f"RFC 1918 {stelle}", ip_network(stelle).is_private, True)
for stelle, bit in (("**IPv6:** 128 Bit", 128),):
    steht("SZ", stelle)
    gleich("SZ", "IPv6-Länge", ip_address("::").max_prefixlen, bit)

# ================= Modul 03 =================
p("M3", "1.920 · 1.080 · 24 · 60 = «2.985.984.000» Bit/s ≈ «2,99» Gbit/s, mit Zuschlag ≈ «3,28» Gbit/s je Monitor. Drei solche Monitore brauchen rund «9,9» Gbit/s.",
  r := 1920 * 1080 * 24 * 60, F(r, 10**9), F(r, 10**9) * F("1.1"), F(r, 10**9) * F("1.1") * 3)
p("M3", "Ein Rack mit 42 HE bietet also gut «1,86» m nutzbare", F("44.45") * 42 // 10 / F(100))
he = 2 + 2 * 1 + 4 + 3
p("M3", "mit 3 HE belegen «11» HE — in einem 42-HE-Schrank bleiben **«31» HE** frei.", he, 42 - he)
w = 450 + 550 + 80 + 80 + 4 * 40 + 60 + 180
p("M3", "450 + 550 + 80 + 80 + 4 × 40 + 60 + 180 = **«1560» W**; mit 25 % Reserve 1560 W × 1,25 = **«1950» W**.", w, w * F("1.25"))
p("M3", "(bei 0,8: 1950 W ÷ 0,8 ≈ «2438» VA)", w * F("1.25") / F("0.8"))
p("M3", "bei 5 Routern 5 × 4 ÷ 2 = **«10»**, bei 10 Routern **«45»**", len(list(itertools.combinations(range(5), 2))), len(list(itertools.combinations(range(10), 2))))
p("M3", "12-Bit-VLAN-ID (nutzbar 1–«4094»; 0 und «4095» reserviert)", 2**12 - 2, 2**12 - 1)
steht("M3", "MAC-Adressen (48 Bit, Format: XX:XX:XX:XX:XX:XX)")
steht("M3", "8 Kerne × 2 = 16 Threads")
gleich("M3", "Threads", 8 * 2, 16)
p("M3", "1 EB (Exabyte) = «1» Million TB", F(10**18, 10**12 * 10**6))
# WLAN: Kanalabstand im 2,4-GHz-Band (Mitte = 2407 + 5 · Kanal MHz), Band 2400–2483,5 MHz
for satz in ("Kanäle **1, 6 und 11**", "auch 1, 5, 9 und 13", "ein 40-MHz-Kanal belegt etwa die"):
    steht("M3", satz)
for reihe in ((1, 6, 11), (1, 5, 9, 13)):
    gleich("M3", f"Kanäle {reihe} überlappungsfrei bei 20 MHz", min(5 * (y - x) for x, y in zip(reihe, reihe[1:])) >= 20, True)
gleich("M3", "40 MHz etwa halbes Band", round(40 / 83.5, 1), 0.5)
# Netzteil
w = 125 + 220 + 50 + 10 + 10 + 15
p("M3", "125 + 220 + 50 + 10 + 10 + 15 = «430» W · 1,3 = «559» W → **«650»-W-Netzteil**", w, w * F("1.3"), next(x for x in (450, 500, 550, 650, 750) if x >= w * F("1.3")))
# Präfixe
p("M3", "**1 KiB (Kibibyte) = 2¹⁰ = «1.024» Byte**", 2**10)
p("M3", "1 MiB (Mebibyte) = 2²⁰ = «1.048.576»", 2**20)
p("M3", "1 GiB (Gibibyte) = 2³⁰ = «1.073.741.824»", 2**30)
p("M3", "1 TiB (Tebibyte) = 2⁴⁰ = «1.099.511.627.776»", 2**40)
p("M3", "deshalb rund **«931» GiB**", F(10**12, 2**30))
p("M3", "1.000.000.000.000 Byte ÷ 1.073.741.824 Byte ≈ **«931» GiB**", F(10**12, 1073741824))
# Übertragung, Bild, Video
p("M3", "2,5 × 1.000 × 1.000 × 1.000 Byte = «2.500.000.000» Byte", F("2.5") * 10**9)
p("M3", "2.500.000.000 Byte × 8 = «20.000.000.000» Bit = «20.000» Mbit", 2500000000 * 8, 20000)
p("M3", "20.000 Mbit ÷ 50 Mbit/s = «400» Sekunden ≈ «6» Minuten «40» Sekunden", F(20000, 50), *divmod(400, 60))
p("M3", "1.920 × 1.080 = «2.073.600» Pixel", 1920 * 1080)
p("M3", "2.073.600 × 24 Bit = «49.766.400» Bit", 2073600 * 24)
p("M3", "49.766.400 ÷ 8 = «6.220.800» Byte ≈ **«6,22» MB**", F(49766400, 8), F(49766400, 8 * 10**6))
p("M3", "8 × 600 = «4.800» Mbit, ÷ 8 = **«600» MB**", 8 * 10 * 60, F(4800, 8))
# Energie
p("M3", "Bei 1000 W Leistungsaufnahme werden nur «900» W genutzt, «100» W gehen als Wärme verloren.", 1000 * F("0.9"), 1000 * F("0.1"))
p("M3", "450 W ÷ 0,90 = **«500» W**", F(450, "0.9"))
p("M3", "Hier 450 × 0,90 = «405» W zu rechnen", 450 * F("0.9"))
p("M3", "150 W × 8 h × 220 Tage = «264.000» Wh = «264» kWh/Jahr", 150 * 8 * 220, e)
p("M3", "264 kWh × 0,35 €/kWh = «92,40» €/Jahr", e * F("0.35"))
p("M3", "92,40 € × 5 = «462,00» €", e * F("0.35") * 5)
# Kosten
p("M3", "6.000 × 4 % = «240» € im Jahr, × 3 = «720» € Zinsen, zusammen **«6.720» €**", 6000 * F("0.04"), 6000 * F("0.04") * 3, 6000 + 6000 * F("0.12"))
kauf = 8000 + 1500 * 3 - 8000 * F("0.3")
leas, betr = 250 * 36, 500 * 3
p("M3", "8.000 € + (1.500 € × 3) = «12.500» €", 8000 + 1500 * 3)
p("M3", "Restwert nach 3 Jahren (30%): −«2.400» €", 8000 * F("0.3"))
p("M3", "**Gesamtkosten:** «10.100» €", kauf)
p("M3", "250 € × 36 = «9.000» €", leas)
p("M3", "500 € × 3 = «1.500» €", betr)
p("M3", "**Gesamtkosten:** «10.500» €", leas + betr)
p("M3", "um «400» € günstiger", leas + betr - kauf)
p("M3", "9.000 Punkte ÷ 600 € = «15» Punkte je Euro; 10.000 Punkte ÷ 800 € = «12,5» Punkte je Euro", F(9000, 600), F(10000, 800))
ga, gb = F(0), F(0)
for z in tabelle("M3", "| Kriterium | Gewicht | Angebot A (Punkte) | Angebot B (Punkte) |"):
    if z[0] == "Gesamtnutzwert":
        gleich("M3", "Nutzwert-Summen", [ga, gb], [F(x.replace(",", ".")) for x in z[2:]])
        continue
    g = F(z[1].rstrip("%"), 100)
    for i in (2, 3):
        pkt, erg = z[i].split(" → ")
        gleich("M3", f"Nutzwert {z[0]} Spalte {i}", F(pkt) * g, F(erg.replace(",", ".")))
    ga, gb = ga + F(z[2].split()[0]) * g, gb + F(z[3].split()[0]) * g
p("M3", "8 × 0,40 = «3,2»", 8 * F("0.4"))
p("M3", "4.800 € ÷ 0,25 € = **«19.200» Auswertungen**", F(4800, "0.25"))
p("M3", "8.000 + 4.500 − 2.400 = **«10.100» €**", 8000 + 4500 - 2400)
p("M3", "Entsorgung an, wären es «10.400» €", kauf + 300)
p("M3", "ROI = 3 × 67.000 ÷ 100.000 = **«2,01»**", F(3 * 67000, 100000))
p("M3", "67.000 ≈ **«1,49» Jahre ≈ «17,9» Monate** (gleichwertig: 36 Monate ÷ 2,01)", F(100000, 67000), F(100000, 67000) * 12)
p("M3", "Gewinn = 3 × 67.000 − 100.000 = «101.000» €, ROI = 101.000 ÷ 100.000 × 100 = **«101» %**", 3 * 67000 - 100000, F(101000, 100000) * 100)
ws = 22000 - 12000 - 3000
p("M3", "für 22.000 € verkauft, schöpft **«7.000» €**", ws)
p("M3", "7.000 ÷ 22.000 × 100 ≈ **«31,8» %**", F(ws, 22000) * 100)
# Selbsttest
p("M3", "3 × 1.000.000.000 Byte = «3.000.000.000» Byte", 3 * 10**9)
p("M3", "3.000.000.000 Byte × 8 = «24.000.000.000» Bit = «24.000» Mbit", 24 * 10**9, 24000)
p("M3", "24.000 Mbit ÷ 25 Mbit/s = «960» Sekunden = «16» Minuten", F(24000, 25), F(960, 60))
p("M3", "24 h × 365 Tage = «8.760» h", 24 * 365)
p("M3", "400 W × 8.760 h = «3.504.000» Wh = «3.504» kWh", 400 * 8760, F(400 * 8760, 1000))
p("M3", "3.504 kWh × 0,40 €/kWh = «1.401,60» €", 3504 * F("0.4"))
k5, l5 = 2000 + 300 * 5, 60 * 12 * 5
p("M3", "2.000 € + (300 € × 5) = «3.500» €", k5)
p("M3", "60 € × 60 Monate = «3.600» €", l5)
p("M3", "um «100» € pro Workstation günstiger** (bei 20 Workstations: «2.000» € Ersparnis)", l5 - k5, (l5 - k5) * 20)
gleich("M3", "Beispielsadresse 192.0.2.1 liegt im RFC-5737-Bereich", steht("M3", "192.0.2.1") and ip_address("192.0.2.1") in ip_network("192.0.2.0/24"), True)

# ================= Modul 04 =================
for z in tabelle("M4", "| Bereich | CIDR | Adressen |"):
    n = ip_network(z[1])
    gleich("M4", f"RFC 1918 {z[1]}", [f"{n[0]} – {n[-1]}", f"{n.num_addresses:,}".replace(",", ".")], [z[0], z[2]])
for a in ("10.0.0.0/8 (10.0.0.0 – 10.255.255.255)", "172.16.0.0/12 (172.16.0.0 – 172.31.255.255)", "192.168.0.0/16 (192.168.0.0 – 192.168.255.255)"):
    n = ip_network(a.split()[0])
    p("M4", a.split()[0] + " («" + a[a.index("(") + 1:-1] + "»)", f"{n[0]} – {n[-1]}")
for z in tabelle("M4", "| Klasse | Erstes Oktett | Standardmaske | Typischer Einsatz |"):
    bitfolge = {"A": "0", "B": "10", "C": "110"}[z[0]]
    okt = [o for o in range(1, 256) if f"{o:08b}".startswith(bitfolge) and o != 127]
    pre = {"A": 8, "B": 16, "C": 24}[z[0]]
    gleich("M4", f"Klasse {z[0]}", [f"{okt[0]} – {okt[-1]}", f"/{pre} ({ip_network(f'0.0.0.0/{pre}').netmask})"], z[1:3])
for z in tabelle("M4", "| Präfix | Subnetzmaske | Subnetze aus einem /24 | Blockgröße | Nutzbare Hosts |"):
    n = ip_network("10.0.0.0/" + z[0][1:])
    gleich("M4", f"Subnetztabelle {z[0]}", [str(n.netmask), str(2 ** (n.prefixlen - 24)), str(n.num_addresses), str(n.num_addresses - 2)], z[1:])


def anfang(s, ende=" und "):
    a = ["." + str(int(x.network_address) & 255) for x in s]
    return ", ".join(a[:-1]) + ende + a[-1]


bits, s = teile("192.168.20.0/24", 4)
p("M4", "**«2» Bits leihen** → neues Präfix **/«26»**, Maske **«255.255.255.192»**", bits, s[0].prefixlen, str(s[0].netmask))
p("M4", "**«62» nutzbare Hosts** je Subnetz. Die vier Subnetze beginnen bei **«.0, .64, .128 und .192»**", s[0].num_addresses - 2, anfang(s))
bits, s = teile("172.16.8.0/24", 8)
p("M4", "**«3» Bits** → **/«27»**, Maske **«255.255.255.224»**, **«30» Geräte** je Subnetz", bits, s[0].prefixlen, str(s[0].netmask), s[0].num_addresses - 2)
n = ip_network("192.168.20.135/26", strict=False)
p("M4", "135 ÷ 64 = «2» Rest «7» → 2 × 64 = «128»", *divmod(135, 64), int(n.network_address) & 255)
p("M4", "192.168.20.128/26** (es reicht von .«128» bis .«191»)", int(n[0]) & 255, int(n[-1]) & 255)
n = ip_network("10.0.5.0/25")
h = list(n.hosts())
for name, a in (("| Netzadresse | 10.0.5.**«0»** |", n[0]), ("| Erste Host-Adresse | 10.0.5.**«1»** |", h[0]),
                ("| Letzte Host-Adresse | 10.0.5.**«126»** |", h[-1]), ("| Broadcastadresse | 10.0.5.**«127»** |", n[-1])):
    p("M4", name, int(a) & 255)
p("M4", "/26 hätte nur «62», /25 hat «126» → **/«25» ist die geringste ausreichende Maske.**", 62, 126, praefix_hosts(100))
p("M4", "Fünf Subnetze brauchen «3» Bit (/«27», nur «30» Hosts); 40 Hosts brauchen mindestens\n/«26» («62» Hosts), das ergibt aber nur «4» Subnetze.",
  teile("10.0.0.0/24", 5)[0], 27, 30, praefix_hosts(40), 62, 2 ** (26 - 24))
p("M4", "ein /23, daraus entstehen «acht» /26-Subnetze", {8: "acht"}.get(len(list(ip_network("10.0.0.0/23").subnets(new_prefix=26)))))
p("M4", "20 Geräten (/«27» genügt)", praefix_hosts(20))
p("M4", "28 Geräte + 20 % = «34», aufgerundet", math.ceil(28 * F("1.2")))
p("M4", "255.255.255.240 = /«28»", ip_network("0.0.0.0/255.255.255.240").prefixlen)
# IPv6
lang, kurz = "2001:0db8:0000:0000:0000:ff00:0042:8329", "2001:db8::ff00:42:8329"
p("M4", "`" + lang + "`")
p("M4", "Kurzform des Beispiels: `«2001:db8::ff00:42:8329»`", ip_address(lang).compressed)
a = "2001:0db8:85a3::8a2e:0370:7334"
gleich("M4", a, steht("M4", a) and len(ip_address(a).exploded.split(":")), 8)
gleich("M4", "fe80::1 ist Link-Local", steht("M4", "fe80::1") and ip_address("fe80::1").is_link_local, True)
# Selbsttests
bits, s = teile("192.168.1.0/24", 8)
p("M4", "**«3» Bits** leihen → Präfix **/«27»**, Subnetzmaske **«255.255.255.224»**", bits, s[0].prefixlen, str(s[0].netmask))
p("M4", "**«30» nutzbare Hosts** je Subnetz (2^5 − 2). Blockgröße «32», die Subnetze beginnen bei\n«.0, .32, .64, .96, .128, .160, .192, .224».",
  30, s[0].num_addresses, anfang(s, ", "))
p("M4", "255.255.255.128 wäre /«25» und damit nur **zwei** Subnetze", ip_network("0.0.0.0/255.255.255.128").prefixlen)
n = ip_network("192.168.5.64/26")
h = list(n.hosts())
p("M4", "von 192.168.5.**«64»** bis 192.168.5.**«127»**", int(n[0]) & 255, int(n[-1]) & 255)
p("M4", "**«192.168.5.127»**. Nutzbar sind .«65» bis .«126».", str(n[-1]), int(h[0]) & 255, int(h[-1]) & 255)
# Beispiele Arbeitsplätze und Lizenzen
p("M4", "20 × 0,70 = «14» im Homeoffice, «6» im Büro", 20 * F("0.7"), 20 - 14)
p("M4", "20 × 150 € = «3.000» €", 20 * 150)
p("M4", "20 × 80 € = «1.600» €", 20 * 80)
p("M4", "20 × 10 € × 12 Monate = «2.400» €/Jahr", 20 * 10 * 12)
p("M4", "80 € statt 150 € pro Platz, also fast die Hälfte")
gleich("M4", "Ersparnis fast die Hälfte", 0.4 < 1 - 80 / 150 < 0.5, True)
# DHCP, Adressen in Befehlen
p("M4", "Bei 8 h Lease: T1 nach «4» h, T2 nach «7» h.", 8 * F("0.5"), 8 * F("0.875"))
p("M4", "Nach «12» Stunden (50 % der Lease, T1)", 24 * F("0.5"))
scope = [ip_address(f"192.168.40.{i}") for i in range(100, 200)]
steht("M4", "z. B. 192.168.40.100–.199")
steht("M4", "z. B. .100–.179 und .180–.199")
gleich("M4", "Split-Scope 80/20", [len(range(100, 180)), len(range(180, 200))], [len(scope) * 80 // 100, len(scope) * 20 // 100])
steht("M4", "auf der Schnittstelle 192.168.40.1 `ip helper-address 192.168.30.10`")
gleich("M4", "Relay: Server in anderem Netz, Bereich im Netz der giaddr",
       [ip_address("192.168.30.10") in ip_network("192.168.40.0/24"), all(x in ip_network("192.168.40.0/24") for x in scope)], [False, True])
steht("M4", "192.168.1.100, Gateway 192.168.1.1")
gleich("M4", "DHCP-Angebot: Adresse und Gateway im selben /24", ip_address("192.168.1.100") in ip_network("192.168.1.1/24", strict=False), True)
steht("M4", "C:\\> ping 192.168.1.1")
gleich("M4", "Router liegt in anderem Netz als APIPA", ip_address("192.168.1.1") in ip_network("169.254.0.0/16"), False)
steht("M4", "route add 192.168.20.0 mask 255.255.255.0 192.168.10.254")
r = ip_network("192.168.20.0/255.255.255.0")
p("M4", "für das Netz «192.168.20.0/24»", str(r))
p("M4", "7 = 4 + 2 + 1 (rwx) für den Eigentümer, 5 = 4 + 1 (r-x) für Gruppe und andere")


def rwx(z):
    return "".join(c if int(z) & w else "-" for c, w in zip("rwx", (4, 2, 1)))


gleich("M4", "chmod 755", [rwx(c) for c in "755"], ["rwx", "r-x", "r-x"])
# Datentypen
p("M4", "«-2.147.483.648» bis «2.147.483.647»", -2**31, 2**31 - 1)
p("M4", "aus 01067 die «1067»", int("01067"))
# Array, Switch, Fehlerbeispiel
p("M4", "int zahlen[5] = {10, 20, 30, 40, 50};\n  zahlen[2]       // liefert «30»", [10, 20, 30, 40, 50][2])
p("M4", "1! = «1» · 2! = «2» · 3! = «6» · 4! = «24» · 5! = «120»", *(math.factorial(i) for i in range(1, 6)))
p("M4", "`17 DIV 5 = «3»`", 17 // 5)
p("M4", "`17 MOD 5 = «2»`", 17 % 5)


def ggt(a, b):
    weg = [f"{a}/{b}"]
    while a != b:
        a, b = (a - b, b) if a > b else (a, b - a)
        weg.append(f"{a}/{b}")
    return weg, a


weg, g = ggt(6, 18)
p("M4", "Beispiel 6 und 18 → «6/12» → «6/6» → **ggT = «6».**", weg[1], weg[2], g)
fib = [0, 1]
while len(fib) < 8:
    fib.append(fib[-1] + fib[-2])
p("M4", "«0, 1, 1, 2, 3, 5, 8, 13», …", ", ".join(map(str, fib)))
steht("M4", "summe = i;  // Fehler: sollte summe += i sein")
s1 = s2 = 0
for i in range(1, 6):
    s1, s2 = i, s2 + i
p("M4", "// Ergebnis: summe = «5» (statt «15»)", s1, s2)
# Pseudocode
prog = block("M4", "WIEDERHOLE\n").rstrip().split("\n")
for folge, meld in (([0, 101, 50], 2), ([1], 0), ([100], 0)):
    aus = pseudo.laufe(prog, folge)[0]
    gleich("M4", f"Eingabeprüfung {folge}", aus, ["Ungültige Eingabe"] * meld + [folge[-1]])


def mitstr(zeilen):                                    # "Text" + Zahl ist im Pseudocode erlaubt, in Python nicht
    return [re.sub(r"\+ (i|Summe)\b", r"+ str(\1)", z) if "Ausgabe" in z else z for z in zeilen]


prog = block("M4", "Eingabe: Alter").split("\n")
teil = prog[: next((i for i, z in enumerate(prog) if z.startswith("Summe = 0")), len(prog))]
for alter, soll_ in ((17, "Du bist minderjährig"), (18, "Du bist berufstätig"), (64, "Du bist berufstätig"), (65, "Du bist Rentner")):
    gleich("M4", f"Pseudocode Alter {alter}", pseudo.laufe([z for z in teil if not z.startswith("Eingabe")], Alter=alter)[0], [soll_])
aus, _, var = pseudo.laufe(mitstr(prog[len(teil):]))
gleich("M4", "Pseudocode Summe 1 bis 10", [var.get("Summe"), aus[-1:]], [55, ["i = 10, Summe = 55"]])
prog = block("M4", "Eingabe: n = 3").split("\n")
aus, runden, var = pseudo.laufe(mitstr(prog))
tab = tabelle("M4", "| Iteration | i | Bedingung (i <= n) | Summe (alt) | i*2 | Summe (neu) | Ausgabe |")
for nr, (vorher, nachher, a) in enumerate(runden, 1):
    i = nachher["i"]
    if nr < len(tab):
        gleich("M4", f"Schreibtischtest Durchlauf {nr}",
               [str(nr), str(i), f"{i} <= 3? JA", str(vorher["Summe"]), str(i * 2), f"{vorher['Summe']}+{i * 2}={nachher['Summe']}", f'"{a[0][0]}, {a[0][1]}"'], tab[nr])
gleich("M4", "Schreibtischtest Ende", [len(runden), str(var["Summe"]), f'"{aus[-1]}"'], [3, tab[-1][5], tab[-1][6]])
p("M4", "**Ergebnis:** Finale Summe = «12»", var["Summe"])
# SQL mit eigenen Tabellen
db = sqlite3.connect(":memory:")
db.executescript("""
create table Ticket(Standort, Status);
insert into Ticket values ('Nord','offen'),('Süd','offen'),('Süd','offen'),('Süd','zu'),('West','zu'),('Ost','offen'),('Ost','offen'),('Ost','offen');
create table Kunde(KundenNr, Name); create table Auftrag(KundenNr, Datum);
insert into Kunde values (1,'A'),(2,'B'),(3,'C');
insert into Auftrag values (1,'2025-12-31'),(1,'2026-01-01'),(2,'2026-05-05'),(9,'2026-06-06');
""")
sql = re.findall(r"```sql\n(.*?)```", TEXT["M4"], re.S)
gleich("M4", "Zahl der SQL-Beispiele", len(sql), 2)
if len(sql) == 2:
    gleich("M4", "SQL offene Tickets je Standort", db.execute(sql[0]).fetchall(), [("Ost", 3), ("Süd", 2), ("Nord", 1)])
    gleich("M4", "SQL JOIN ab 2026", sorted(db.execute(sql[1]).fetchall()), [("A", "2026-01-01"), ("B", "2026-05-05")])
p("M4", "Stufe L etwa «7» %, M «15» %, Q «25» %, H «30» %", 7, 15, 25, 30)   # Normwerte QR-Code

for r in rot:
    print("ROT", r[0], "|", r[1], "| gerechnet:", r[2], "| Text:", r[3])
print(f"kurs_rechnen: {len(stellen)} Stellen, {gut} Vergleiche gleich, {len(rot)} abweichend")
sys.exit(1 if rot else 0)
