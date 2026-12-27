"""Z11: alle 54 rechenweg-Fragen aus M03. Die Rechnungen stammen allein aus der Aufgabe; verglichen wird innerhalb der
toleranz (ohne Angabe 0,005 wie in neu/src/kern/neutypen/rechenweg.ts), dazu jede folge mit den Pool-Werten."""
from decimal import Decimal, ROUND_HALF_UP

from pool import FRAGEN, Zaehler, gegeben

Z = Zaehler("Rechenwege M03")
RECHNUNG = {}


def D(x):
    return Decimal(str(x))


def r(x, n=2):
    """Kaufmännisch runden."""
    return D(x).quantize(Decimal(1).scaleb(-n), ROUND_HALF_UP)


def aufgabe(qid, *angaben):
    """Merkt sich die Rechnung zur Frage und prüft, dass die Angaben in der Aufgabe stehen."""
    def merke(f):
        gegeben(qid, *angaben)
        RECHNUNG[qid] = {k: D(v) for k, v in f().items()}
        return f
    return merke


def a(qid, angaben, f):
    aufgabe(qid, *angaben)(f)


a("M03-009", ["10 Workstations", "4 Jahre", "1.500", "200", "50 €"], lambda: dict(
    kws=1500 + 200 * 4, kges=(1500 + 200 * 4) * 10, lws=50 * 12 * 4, lges=50 * 12 * 4 * 10, e=(50 * 48 - 2300) * 10))
a("M03-120", ["15 Workstations", "5 Jahre", "1.800", "250", "20 %", "40 €"], lambda: dict(
    rest=1800 * 20 // 100, kauf=1800 + 250 * 5 - 360, leas=40 * 60, e=(1800 + 1250 - 360 - 2400) * 15))
BILD = D(2560) * 1440 * 24 * 60 / D(10**9)
a("M03-129", ["17,28", "2.560 × 1.440", "24 Bit", "60 Bildern", "10 %"], lambda: dict(
    a=r(BILD), b=r(BILD * D("1.1")), c=r(D("17.28") - 2 * BILD * D("1.1"))))
a("M03-226", ["3 Jahre", "12.500", "4 %", "1.000", "20 %", "420"], lambda: dict(
    zins=12500 * 4 * 3 // 100, rest=2500, kauf=12500 + 1500 + 3 * 1000 - 2500, leas=420 * 36, e=420 * 36 - 14500))
a("M03-317", ["12.000", "3.000", "22.000"], lambda: dict(vor=12000 + 3000, e=22000 - 15000))
a("M03-778", ["450 W", "550 W", "je 80 W", "je 40 W", "60 W", "180 W", "25 %"], lambda: dict(
    ges=450 + 550 + 2 * 80 + 4 * 40 + 60 + 180, e=(450 + 550 + 160 + 160 + 60 + 180) * D("1.25")))
a("M03-783", ["350 W", "75 W", "30 W", "50 W", "180 W", "25 %", "0,8"], lambda: dict(
    ges=2 * 350 + 2 * 75 + 4 * 30 + 50 + 180, min=1200 * D("1.25"), e=1200 * D("1.25") / D("0.8")))
a("M03-911", ["6 GB", "250 Mbit/s"], lambda: dict(mbit=6 * 1000 * 8, e=D(48000) / 250))
a("M03-912", ["6 Monitore", "40 W", "9 Stunden", "230", "0,35"], lambda: dict(
    kwh=D(6 * 40 * 9 * 230) / 1000, e=D(6 * 40 * 9 * 230) / 1000 * D("0.35")))
a("M03-913", ["90 %", "120 W", "20 Stunden", "365"], lambda: dict(
    netz=D(120 * 20 * 365) / 1000, nutz=D(876) * D("0.9"), e=D(876) * D("0.1")))
a("M03-914", ["35.000", "10.000"], lambda: dict(jahre=D(35000) / 10000, e=D(35000) / 10000 * 12))
a("M03-915", ["42.000", "19.500", "4.500"], lambda: dict(
    rueck=19500 - 4500, jahre=D(42000) / 15000, e=r(D(42000) / 15000 * 12, 1)))
a("M03-916", ["9.000", "1.500", "2.000", "290", "480", "250", "1.400", "36 Monate"], lambda: dict(
    kauf=9000 + 3 * 1500 - 2000, l1=290 * 36 + 3 * 480, l2=250 * 36 + 3 * 1400, e=13200 - 11500))

PB = r(D(600) / D("0.92"))
EUR = r((750 - PB) * 8760 / 1000 * D("0.35"))
a("M03-917", ["600 W", "8.760", "80 %", "92 %", "180 €", "0,35"], lambda: dict(
    pa=D(600) / D("0.8"), pb=PB, eur=EUR, e=r(180 / EUR * 12, 1)))
a("M03-918", ["200", "5.000 × 4.000", "24 Bit"], lambda: dict(
    mb=D(5000 * 4000 * 24) / 8 / 10**6, e=D(60) * 200 / 1000))
a("M03-919", ["3 GB", "120 Sekunden"], lambda: dict(mbit=3 * 1000 * 8, e=D(24000) / 120))
a("M03-920", ["180 W", "270 W", "80 W", "30 %"], lambda: dict(ges=180 + 270 + 80, e=530 * D("1.3")))
a("M03-921", ["180 W", "9 Stunden", "230", "0,38", "4 Jahre"], lambda: dict(
    kwh=D(180 * 9 * 230) / 1000, kwh4=D(180 * 9 * 230) / 1000 * 4, e=r(D(180 * 9 * 230) / 1000 * 4 * D("0.38"))))
a("M03-922", ["16.000", "3 Jahre", "6 %"], lambda: dict(zins=16000 * 6 * 3 // 100, e=16000 + 2880))
a("M03-923", ["10 W", "24 V", "5 V"], lambda: dict(i24=r(D(10) / 24), e=D(10) / 5))
a("M03-924", ["1.400 W", "4 Stunden", "225", "0,36"], lambda: dict(
    kwh=D(1400 * 4 * 225) / 1000, e=D(1260) * D("0.36")))
a("M03-925", ["92 %", "600 W"], lambda: dict(pin=r(D(600) / D("0.92")), e=r(D(600) / D("0.92") - 600)))
a("M03-926", ["7 GB", "400-Mbit/s"], lambda: dict(mbit=7 * 1000 * 8, e=D(56000) / 400))
a("M03-927", ["14 GB", "75"], lambda: dict(gb=14 * 75, e=D(14 * 75) / 1000))
a("M03-928", ["80 Arbeitsplätze", "12 MB"], lambda: dict(mbit=80 * 12 * 8, e=r(D(80 * 12 * 8) / 3600)))
a("M03-929", ["750 W", "16 Stunden", "365", "0,31"], lambda: dict(
    tag=D(750 * 16) / 1000, jahr=D(12) * 365, e=D(12) * 365 * D("0.31")))
a("M03-935", ["1,8 GB", "60-Mbit/s"], lambda: dict(mbit=D("1.8") * 1000 * 8, sek=D(14400) / 60, e=D(240) / 60))
a("M03-936", ["90 MB", "dreifach", "60 Tage"], lambda: dict(tag=90 * 3, mb=270 * 60, e=D(16200) / 1000))
a("M03-937", ["55.000", "7.500", "5 Jahre", "9.000"], lambda: dict(
    betrieb=7500 * 5, brutto=55000 + 37500, e=92500 - 9000))
a("M03-938", ["650 W", "88 %"], lambda: dict(aus=650 * D("0.88"), verl=650 - 650 * D("0.88"), e=D(78) / 650 * 100))
TIB_A = r(D(12 * 10**12) / 2**40)
a("M03-939", ["11 TiB", "12 TB", "11,5 TiB"], lambda: dict(byte=12 * 10**12, tib=TIB_A, e=D("11.5") - TIB_A))
a("M03-945", ["5.400", "0,05", "0,35"], lambda: dict(
    diff=D("0.35") - D("0.05"), e=5400 / (D("0.35") - D("0.05"))))
a("M03-946", ["1.250.000", "520.000", "180.000"], lambda: dict(vor=520000 + 180000, e=1250000 - 700000))
a("M03-947", ["750 GB"], lambda: dict(byte=750 * 10**9, e=r(D(750 * 10**9) / 2**30)))
a("M03-948", ["6-TB"], lambda: dict(byte=6 * 10**12, e=r(D(6 * 10**12) / 2**30, 1)))
a("M03-949", ["640 MB"], lambda: dict(byte=640 * 10**6, bit=640 * 10**6 * 8, e=D(640 * 10**6 * 8) / 10**6))
a("M03-954", ["450 MB", "40 Mbit/s"], lambda: dict(
    byte=450 * 10**6, bit=450 * 10**6 * 8, e=D(450 * 10**6 * 8) / (40 * 10**6)))
a("M03-955", ["1.200 × 900", "16 Bit"], lambda: dict(
    px=1200 * 900, bit=1200 * 900 * 16, byte=1200 * 900 * 2, e=D(1200 * 900 * 2) / 1000))
a("M03-956", ["900 W", "14 Stunden", "0,34"], lambda: dict(
    wh=900 * 14, kwh=D(900 * 14) / 1000, e=r(D("12.6") * D("0.34"))))
a("M03-957", ["6 GiB"], lambda: dict(mib=6 * 1024, kib=6 * 1024**2, byte=6 * 1024**3, e=6 * 1024**3 * 8))
a("M03-958", ["350 W", "5.000 Stunden", "0,29"], lambda: dict(
    wh=350 * 5000, kwh=D(350 * 5000) / 1000, e=D(1750) * D("0.29")))
a("M03-959", ["16 Mbit/s", "2.400"], lambda: dict(
    bit=16 * 10**6 * 2400, byte=16 * 10**6 * 2400 // 8, e=D(16 * 10**6 * 2400 // 8) / 10**9))
a("M03-978", ["25", "580", "55 W", "660", "25 W", "2.000", "5 Jahre", "0,32"], lambda: dict(
    sa=D(55 * 2000 * 5) / 1000 * D("0.32"), sb=D(25 * 2000 * 5) / 1000 * D("0.32"),
    ga=(580 + 176) * 25, gb=(660 + 80) * 25, e=(580 + 176) * 25 - (660 + 80) * 25))
a("M03-979", ["550", "110", "780", "45", "6 Jahre"], lambda: dict(
    ta=550 + 6 * 110, tb=780 + 6 * 45, e=(550 + 660) - (780 + 270)))
ERSP = r(D((10 * 260 - 4 * 130) * 8760) / 1000 * D("0.28"))
a("M03-983", ["10 Altserver", "260 W", "4 neue", "130 W", "8.760", "0,28", "6.000"], lambda: dict(
    alt=10 * 260, neu=4 * 130, kwh=D((2600 - 520) * 8760) / 1000, eur=ERSP, e=r(6000 / ERSP, 1)))
a("M03-984", ["1.100 W", "1.500 VA", "0,7"], lambda: dict(wirk=1500 * D("0.7"), e=1100 - 1500 * D("0.7")))
a("M03-985", ["550-W", "380 W", "230 W", "20 %"], lambda: dict(
    ges=380 + 230, fehl=610 - 550, e=610 * D("1.2")))
a("M03-986", ["105 W", "200 W", "45 W", "12 W", "8 W", "20 W", "30 %", "550-W"], lambda: dict(
    ges=105 + 200 + 45 + 12 + 8 + 20, res=390 * D("1.3"), e=550 - 390 * D("1.3")))
a("M03-987", ["150 W", "320 W", "55 W", "drei SSDs je 7 W", "25 W", "25 %"], lambda: dict(
    ges=150 + 320 + 55 + 3 * 7 + 25, e=r(571 * D("1.25"))))
a("M03-994", ["42", "1 Patchpanel (2 HE)", "2 Switches (je 1 HE)", "4 HE", "3 HE"], lambda: dict(
    belegt=2 + 2 * 1 + 4 + 3, e=42 - 11))
a("M03-995", ["15 Arbeitsplätze", "900", "120", "35", "vier Jahre"], lambda: dict(
    anschaffung=15 * 900, wartung=15 * 120 * 4, kauf=13500 + 7200, miete=15 * 35 * 48, e=25200 - 20700))
a("M03-996", ["6.000 × 4.000", "24 Bit"], lambda: dict(
    px=6000 * 4000, byte=6000 * 4000 * 3, e=r(D(6000 * 4000 * 3) / 1024**2)))
a("M03-997", ["120 Watt", "365", "0,32"], lambda: dict(
    stunden=24 * 365, kwh=D(120 * 24 * 365) / 1000, e=D(120 * 24 * 365) / 1000 * D("0.32")))
a("M03-998", ["45 GByte", "100 Mbit/s", "1.000 MByte", "8 Bit"], lambda: dict(
    mbit=45 * 1000 * 8, sek=D(360000) / 100, e=D(3600) / 60))

soll = {i for i, q in FRAGEN.items() if i.startswith("M03-") and q["typ"] == "rechenweg"}
assert set(RECHNUNG) == soll and len(soll) == 54, soll ^ set(RECHNUNG)


def nah(qid, was, eigen, pool, tol):
    gleich = abs(D(eigen) - D(pool)) <= D(tol) + D("1e-9")
    Z.pruefe(qid, was, pool if gleich else float(eigen), pool)


for i, eigen in RECHNUNG.items():
    q = FRAGEN[i]
    schritte = q["zwischen"] + [q["ergebnis"]]
    Z.pruefe(i, "Schritte", sorted(eigen), sorted(s["id"] for s in schritte))
    werte = {s["id"]: s["wert"] for s in schritte}
    for s in schritte:
        tol = s.get("toleranz", 0.005)
        nah(i, s["id"], eigen[s["id"]], s["wert"], tol)
        if "folge" in s:
            nah(i, "folge " + s["id"], eval(s["folge"], {"__builtins__": {}, "min": min, "max": max}, dict(werte)), s["wert"], tol)

# Weitere Lösungswege (wege): je Gerät, je Tag, über MByte/s – samt folge mit den Werten des Weges.
WEGE = {
    "M03-995": dict(anschaffung=900, wartung=4 * 120, kauf=900 + 480, miete=35 * 48, e=(35 * 48 - 1380) * 15),
    "M03-997": dict(stunden=D(120) / 1000 * 24, kwh=D("2.88") * 365),
    "M03-998": dict(mbit=D(100) / 8, sek=45 * 1000 / (D(100) / 8)),
}
assert set(WEGE) == {i for i in soll if "wege" in FRAGEN[i]}
for i, eigen in WEGE.items():
    q = FRAGEN[i]
    schritte = q["zwischen"] + [q["ergebnis"]]
    for weg in q["wege"]:
        Z.pruefe(i, "Weg: Schritte", sorted(eigen), sorted(weg))
        werte = {x["id"]: x["wert"] for x in schritte} | {k: v["wert"] if isinstance(v, dict) else v for k, v in weg.items()}
        for x in schritte:
            if x["id"] in weg:
                v = weg[x["id"]]
                nah(i, "Weg " + x["id"], eigen[x["id"]], werte[x["id"]], x.get("toleranz", 0.005))
                if isinstance(v, dict) and "folge" in v:
                    nah(i, "Weg folge " + x["id"], eval(v["folge"], {"__builtins__": {}}, dict(werte)), v["wert"], x.get("toleranz", 0.005))
Z.schluss()
