"""Z11: Fragen mit Adressen, Masken, Präfixen und Netzzugehörigkeit; gerechnet mit ipaddress (IPv4 und IPv6)."""
import json
import math
import re
from ipaddress import IPv4Address as A4, ip_address as adr, ip_interface as ifc, ip_network as net

from pool import FRAGEN, Zaehler, gegeben

Z = Zaehler("IP-Rechnen")
F = FRAGEN


def wahl(i, pred, teil=None, was="Antwort"):
    """Alle Optionen, auf die die Rechnung passt, müssen genau die Lösung sein."""
    q = F[i] if teil is None else F[i][teil]
    soll = q["loesungIndizes"] if "loesungIndizes" in q else [q["loesungIndex"]]
    Z.pruefe(i, was, [n for n, o in enumerate(q["optionen"]) if pred(o)], sorted(soll))


def luecken(i, *eigen):
    """eigen: je Lücke ein Prädikat oder ein Text; bei Dropdown über die Optionen, sonst über die akzeptierten Antworten."""
    Z.pruefe(i, "Zahl der Lücken", len(eigen), len(F[i]["luecken"]))
    for n, (e, l) in enumerate(zip(eigen, F[i]["luecken"]), 1):
        p = e if callable(e) else (lambda o, e=e: o == str(e))
        if isinstance(l, dict):
            Z.pruefe(i, f"Lücke {n}", [k for k, o in enumerate(l["optionen"]) if p(o)], [l["loesung"]])
        else:
            Z.pruefe(i, f"Lücke {n} ({l})", any(p(o) for o in l), True)


def paare(i, regel):
    """regel(links, rechts) -> wahr: jede linke Seite passt zu genau ihrer rechten (auch gegen die Zusatzkarten)."""
    rechts = [r for _, r in F[i]["paare"]] + F[i].get("extra", [])
    for links, soll in F[i]["paare"]:
        Z.pruefe(i, links, [r for r in rechts if regel(links, r)], [soll])


def mtf(i, *eigen):
    Z.pruefe(i, "Aussagen", list(eigen), [a["wahr"] for a in F[i]["aussagen"]])


def zahl(x):
    return f"{x:,}".replace(",", ".")


def hat(*teile):
    return lambda o: all(re.search(r"(?<![\d.])" + re.escape(str(t)) + r"(?!\d|\.\d)", o) for t in teile)


hosts = lambda p: 2 ** (32 - p) - 2
sub = lambda n, anz: list(net(n).subnets(prefixlen_diff=math.ceil(math.log2(anz))))
praefix_fuer = lambda n: max(p for p in range(1, 31) if hosts(p) >= n)
maske = lambda p: str(net(f"0.0.0.0/{p}").netmask)
gleich = lambda a, b, p: ifc(f"{a}/{p}").network == ifc(f"{b}/{p}").network
RFC1918 = [net(n) for n in ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16")]
privat = lambda a: any(adr(a) in n for n in RFC1918)
APIPA = net("169.254.0.0/16")

# ---------- Subnetting ----------
gegeben("M04-002", "192.168.20.0/24", "4 gleich große")
s = sub("192.168.20.0/24", 4)
luecken("M04-002", f"/{s[0].prefixlen}", s[0].num_addresses - 2)

gegeben("M04-003", "192.168.20.135", "/26")
wahl("M04-003", lambda o: adr("192.168.20.135") in net(o))

gegeben("M04-036", "10.20.30.77/27")
wahl("M04-036", lambda o: o == str(ifc("10.20.30.77/27").network.network_address))

gegeben("M04-037", "192.168.1.70/26", "192.168.1.130/26")
a, b = ifc("192.168.1.70/26").network, ifc("192.168.1.130/26").network
wahl("M04-037", lambda o: o.startswith("Ja" if a == b else "Nein") and f".{str(a[0]).split('.')[-1]} bis .{str(a[-1]).split('.')[-1]}" in o
     and f".{str(b[0]).split('.')[-1]} bis .{str(b[-1]).split('.')[-1]}" in o)

gegeben("M04-056", "192.168.40.0/24", "5 Abteilungen", "40 Geräte")
p_netze, p_hosts = 24 + math.ceil(math.log2(5)), praefix_fuer(40)
passt = p_netze <= p_hosts
wahl("M04-056", lambda o: o.startswith("Mit /") if passt else o.startswith("Das geht mit diesem Netz nicht") and hat(5, hosts(p_netze), 40, hosts(p_hosts))(o)
     and f"/23 mit acht /{p_hosts}" in o and len(sub("192.168.40.0/23", 2 ** (p_hosts - 23))) == 8)

gegeben("M04-057", "192.168.50.96/28", "14 Geräte", "192.168.50.108", "192.168.50.100", "192.168.50.112")
n = net("192.168.50.96/28")
h = list(n.hosts())
wahr = [str(n[0]) == "192.168.50.96" and str(n[-1]) == "192.168.50.111", len(h) == 14, adr("192.168.50.108") in n and adr("192.168.50.100") in n,
        h[0] == adr("192.168.50.96"), adr("192.168.50.112") in h, len(h) == 16]
wahl("M04-057", lambda o: wahr[F["M04-057"]["optionen"].index(o)])

gegeben("M04-058", "192.168.100.0/24", "12 Filialen", "9 Geräte", "7. Subnetz")
s = sub("192.168.100.0/24", 12)
assert s[0].num_addresses - 2 >= 9
p = s[0].prefixlen
luecken("M04-058", p - 24, p, maske(p).split(".")[-1], s[0].num_addresses - 2, str(s[6][0]).split(".")[-1])

gegeben("M04-059", "192.168.30.0/24", "8 Standorte")
s = sub("192.168.30.0/24", 8)
werte = {"Präfix": f"/{s[0].prefixlen}", "Maske": str(s[0].netmask), "Nutzbare Hosts": str(s[0].num_addresses - 2),
         "Netzadresse des 2.": str(s[1][0]), "Broadcast": None}


def w059(l, r):
    nr = re.search(r"(\d)\. Subnetz", l)
    host = re.search(IP_EINFACH, l)
    k = s[int(nr[1]) - 1] if nr else next((x for x in s if host and adr(host[0]) in x), None)
    if "Nutzbare Hosts" in l:
        return r == str(s[0].num_addresses - 2)
    if "Letzte Host" in l:
        return r == str(k[-2])
    return r == str(k[-1] if l.startswith("Broadcast") else k[0])


IP_EINFACH = r"(?:\d+\.){3}\d+"
paare("M04-059", w059)

gegeben("M04-060", "vier Schulungsräume", "28 Geräten", "20 %", "192.168.0.0/24")
bedarf = math.ceil(28 * 120 / 100)
passend = [p for p in (25, 26, 27, 28) if hosts(p) >= bedarf and 2 ** (p - 24) >= 4]
p = max(passend)
wahl("M04-060", lambda o: o.startswith(f"/{p}:") and hat(hosts(p))(o))

gegeben("M04-061", "192.168.1.37", "255.255.255.240")
h = list(ifc("192.168.1.37/255.255.255.240").network.hosts())
wahl("M04-061", lambda o: o.startswith(f"DHCP-Bereich {h[1]} bis {h[-1]}, Standardgateway {h[0]},") and "255.255.255.240" in o)

gegeben("M04-101", "8 Abteilungen", "172.16.8.0/24")
s = sub("172.16.8.0/24", 8)
luecken("M04-101", f"/{s[0].prefixlen}", s[0].num_addresses - 2)

gegeben("M04-102", "mindestens 100")
p = praefix_fuer(100)
wahl("M04-102", lambda o: o.startswith(f"/{p} ") and maske(p) in o)

gegeben("M04-103", "192.168.5.64/26")
wahl("M04-103", lambda o: o == str(net("192.168.5.64/26")[-1]))

gegeben("M04-135", "192.168.30.0/24", "zwei gleich große")
wahl("M04-135", lambda o: o == f"/{sub('192.168.30.0/24', 2)[0].prefixlen}")

gegeben("M04-136", "192.168.70.25", "255.255.255.0")
wahl("M04-136", lambda o: gleich("192.168.70.25", o, "255.255.255.0"))

gegeben("M04-506", "192.168.1.0/24", "8 gleich große")
p = sub("192.168.1.0/24", 8)[0].prefixlen
soll = ["192.168.1.0/24", "8", "3", f"/{p}", maske(p)]
Z.pruefe("M04-506", "Fehlerzeile", [k for k, (z, e) in enumerate(zip(F["M04-506"]["zeilen"], soll)) if not (z.endswith(e) or f": {e} " in z)], [F["M04-506"]["fehlerZeile"]])

gegeben("M04-515", "10.0.5.0/25")
n = net("10.0.5.0/25")
soll = [n[0], n.netmask, n[-1], n[1], n[-2]]
Z.pruefe("M04-515", "Fehlerzeile", [k for k, (z, e) in enumerate(zip(F["M04-515"]["zeilen"], soll)) if z.split(": ")[1] != str(e)], [F["M04-515"]["fehlerZeile"]])

gegeben("M04-538", "192.168.10.0/24", "8 gleich große", "192.168.20.0/24", "4 gleich große", "172.16.5.0/24", "16 gleich große")
for nr, v in enumerate([F["M04-538"]] + F["M04-538"]["varianten"]):
    netz = re.search(r"[\d.]+/24", v["frage"]).group()
    anz = int(re.search(r"in (\d+) gleich", v["frage"]).group(1))
    s = sub(netz, anz)
    p = s[0].prefixlen
    for k, st in enumerate(v["schritte"], 1):
        t, l = st["text"], st["loesung"]
        if "wie viele Bits" in t:
            e = [str(p - 24)]
        elif "Subnetzmaske" in t:
            e = [f"/{p}", str(s[0].netmask)]
        elif "nutzbaren Hosts" in t:
            e = [str(s[0].num_addresses - 2)]
        else:                                      # die ersten vier Netze
            e = None
            alle = [str(x[0]) for x in s[:4]]
            Z.pruefe("M04-538", f"Variante {nr} Schritt {k}: jede akzeptierte Schreibweise nennt {alle}", all(re.findall(r"(?:\d+\.){3}\d+", x) == alle for x in l), True)
        if e is not None:
            Z.pruefe("M04-538", f"Variante {nr} Schritt {k}: {e} in {l}", all(x in l for x in e), True)

# ---------- Praxis, IP-Adressierung ----------
gegeben("M04-124", "172.20.0.0/16", "8 gleich große")
p = sub("172.20.0.0/16", 8)[0].prefixlen
wahl("M04-124", lambda o: f"/16 + {p - 16} = /{p}" in o)

gegeben("M04-125", "192.168.40.0", "255.255.255.192", "70 Geräte")
n = net("192.168.40.0/255.255.255.192")
ok = n.num_addresses - 2 >= 70
wahl("M04-125", lambda o: o.startswith("Ja" if ok else "Nein") and hat(32 - n.prefixlen, n.num_addresses, n.num_addresses - 2)(o))

gegeben("M04-118", "192.168.100.0/24", "4 Subnetze")
s = sub("192.168.100.0/24", 4)
m = F["M04-118"]["musterloesung"]
for x in [f"/{s[0].prefixlen}", str(s[0].num_addresses - 2)] + [f".{str(k[j]).split('.')[-1]}" for k in s for j in (0, -1)]:
    Z.pruefe("M04-118", "Musterlösung nennt " + x, x in m, True)

wahl("M04-401", lambda o: net(re.search(r"\(([\d./]+)", o).group(1)) in RFC1918)
for o in F["M04-401"]["optionen"]:
    a, b, c = re.match(r"([\d.]+) – ([\d.]+) \(([\d./]+)", o).groups()
    Z.pruefe("M04-401", "Bereich " + o, (a, b), (str(net(c)[0]), str(net(c)[-1])))
wahl("M04-905", privat)



def w105(l, r):
    n = net(re.search(r"[\d.]+/\d+", l)[0])
    if n == APIPA:
        return r.startswith("Automatisch vergeben")
    if n.is_loopback:
        return r.startswith("Loopback")
    kl = "A" if int(str(n[0]).split(".")[0]) < 128 else "B" if int(str(n[0]).split(".")[0]) < 192 else "C"
    return n in RFC1918 and r == f"Privat, Klasse {kl}: {zahl(n.num_addresses)} Adressen"


paare("M04-105", w105)

luecken("M04-121", lambda o: "Netz" in o, lambda o: "Host" in o, "CIDR", lambda o: o.startswith(str(max(RFC1918, key=lambda n: n.num_addresses)[0])))
Z.pruefe("M04-121", "rund 16,8 Millionen", round(RFC1918[0].num_addresses / 1e6, 1), 16.8)

luecken("M04-104", adr("::").max_prefixlen, lambda o: o.lower().startswith(str(net("fe80::/10")[0])[:4]))

klasse = lambda a: "A" if int(a.split(".")[0]) < 127 else "C" if 192 <= int(a.split(".")[0]) <= 223 else "-"
luecken("M04-462", lambda o: klasse(o) == "A", lambda o: klasse(o) == "C", lambda o: adr(o).is_loopback)

v4, v6 = A4(0).max_prefixlen, adr("::").max_prefixlen
wahl("M04-904", lambda o: o.startswith(f"{v4} Bit") and "vier" in o and "0 bis 255" in o)
wahl("M04-925", lambda o: o.startswith(f"{v6} Bit") and "acht durch Doppelpunkte" in o and "Hexadezimal" in o)
w926 = [True, adr("fe80::1").is_link_local and net("fe80::/10").is_link_local, adr("2001:0db8::1") == adr("2001:db8::1"), True, False, v6 == 64]
wahl("M04-926", lambda o: w926[F["M04-926"]["optionen"].index(o)])
luecken("M04-927", v6, lambda o: o in ("einmal", "nur einmal", "höchstens einmal", "1-mal", "1"))

gegeben("M04-992", "2001:0db8:0000:0000:0000:0000:0000:00a1", "00-1B-44-11-3A-B7")
a = adr("2001:0db8:0000:0000:0000:0000:0000:00a1")
(z1, z2) = F["M04-992"]["zeilen"]
akz = lambda f: [str(x) for k in ("loesung", "wert", "akzeptiert", "soll") if k in f for x in (f[k] if isinstance(f[k], list) else [f[k]])]
Z.pruefe("M04-992", f"IPv6 gekürzt {akz(z1[1])}", a.compressed in akz(z1[1]), True)
Z.pruefe("M04-992", f"MAC {akz(z2[1])}", "00-1B-44-11-3A-B7".replace("-", ":").lower() in [x.lower() for x in akz(z2[1])], True)
w = [not a.is_link_local, a.is_link_local, a.max_prefixlen == 128]
w[0] = a in net("2001:db8::/32")                  # Dokumentationspräfix aus dem Global-Unicast-Raum 2000::/3
assert a in net("2000::/3")
Z.pruefe("M04-992", "Aussagen v6", [k for k, x in enumerate(w) if x], z1[2]["loesungIndizes"])
Z.pruefe("M04-992", "Aussagen MAC", [0, 2], z2[2]["loesungIndizes"])    # MAC: 48 Bit, Herstellerkennung = erste 24 Bit

gegeben("M04-995", "172.16.8.1/22")
i = ifc("172.16.8.1/22")
for zeile, e in zip(F["M04-995"]["zeilen"], [str(i.network), str(i.network[-1]), str(i.ip), "53"]):
    Z.pruefe("M04-995", f"{zeile[0]['fest']} {e} / {akz(zeile[1])}", e in akz(zeile[1]), True)

# ---------- DHCP ----------
luecken("M04-318", lambda o: "APIPA" in o or "Link-Local" in o, lambda o: o.startswith(str(APIPA.network_address)), lambda o: "lokale" in o.lower())
gegeben("M04-319", ".2–.127", ".128–.254")
wahl("M04-319", lambda o: (lambda r: len(r) >= 4 and int(r[1]) < int(r[2]))(re.findall(r"(?<![\d.])\.(\d+)", o)) and "Jeder DHCP-Server" in o)
gegeben("M04-514", "192.168.10.0/24", "192.168.10.50", "192.168.10.200", "192.168.10.255")
n = net("192.168.10.0/24")
ok = [True, all(adr(x) in list(n.hosts()) for x in ("192.168.10.50", "192.168.10.200")), adr("192.168.10.255") in list(n.hosts()), True]
Z.pruefe("M04-514", "Fehlerzeile", [k for k, x in enumerate(ok) if not x], [F["M04-514"]["fehlerZeile"]])

gegeben("M04-564", "192.168.30.10", "192.168.10.0/24", "192.168.10.1")
assert adr("192.168.30.10") not in net("192.168.10.0/24") and adr("192.168.10.1") in net("192.168.10.0/24")
gegeben("M04-567", "169.254.71.12", "255.255.0.0")
assert adr("169.254.71.12") in APIPA and maske(APIPA.prefixlen) == "255.255.0.0"
Z.pruefe("M04-567", "Musterlösung nennt APIPA", "APIPA" in F["M04-567"]["musterloesung"], True)
gegeben("M04-568", "192.168.40.0/24", "192.168.40.100", "192.168.40.199")
Z.pruefe("M04-568", "Bereich liegt im Netz", all(adr(x) in net("192.168.40.0/24") for x in ("192.168.40.1", "192.168.40.100", "192.168.40.199")), True)
for k in re.findall(r"(\d+) Adressen", F["M04-568"]["musterloesung"] + F["M04-568"]["erklaerungLang"]):
    Z.pruefe("M04-568", "Adressen im Bereich", 199 - 100 + 1, int(k))

gegeben("M04-572", "8 Stunden", "07:00", "08:00")
zeit = lambda h: f"{int(h):02d}:{round(h % 1 * 60):02d}"
wahl("M04-572", lambda o: o.startswith(f"um {zeit(7 + 8 * 0.875)} Uhr"))
gegeben("M04-573", "8 Stunden", "12:00", "5 Stunden", "12:30", "11:00", "11:30", "15:30", "1 Stunde")
ende, t1 = 12 + 5, lambda start: start + 8 / 2
mtf("M04-573", 12 <= 12.5 < ende, 11 + 8 >= ende, t1(11.5) == 15.5 and 15.5 < ende, False, False)
gegeben("M04-574", "192.168.20.100–192.168.20.199", "80/20")
g = 199 - 100 + 1
e1 = 100 + g * 80 // 100 - 1
wahl("M04-574", lambda o: f".100–.{e1}," in o and f".{e1 + 1}–.199" in o)
gegeben("M04-576", "192.168.20.150")
wahl("M04-576", lambda o: o.startswith("Eine Reservierung") and "192.168.20.150" in o and "MAC" in o)
gegeben("M04-577", "192.168.40.0/24", "192.168.30.1", "192.168.40.100 – 192.168.40.199", "255.255.255.0", "192.168.30.10")
n = net("192.168.40.0/24")
ok = [all(adr(x) in n for x in ("192.168.40.100", "192.168.40.199")), maske(24) == "255.255.255.0", adr("192.168.30.1") in n, True, True]
Z.pruefe("M04-577", "Fehlerzeile", [k for k, x in enumerate(ok) if not x], [F["M04-577"]["fehlerZeile"]])
gegeben("M04-578", "192.168.20.0/24", "192.168.30.10", "192.168.0.23", "192.168.0.1")
assert adr("192.168.0.23") not in net("192.168.20.0/24") and adr("192.168.0.23") not in APIPA
wahl("M04-578", lambda o: o.startswith("Ein fremdes Gerät"))
lease = {"Acknowledge": 0, "T1": 50, "T2": 87.5, "Lease-Ende": 100, "Discover": 101}
rang = [next(v for k, v in lease.items() if k in s) for s in F["M04-580"]["schritte"]]
Z.pruefe("M04-580", "Reihenfolge und Prozente", (rang == sorted(rang), "50 %" in F["M04-580"]["schritte"][1], "87,5 %" in F["M04-580"]["schritte"][2]), (True, True, True))
for l, r in F["M04-581"]["paare"] + [["", x] for x in F["M04-581"]["extra"]]:
    for x in re.findall(r"[\d.]+/\d+", r):
        Z.pruefe("M04-581", "Netz " + x, str(net(x)), x)
    for x in re.findall(r"(?<![\d./])(?:\d+\.){3}\d+(?![\d./])", l + " " + r):
        Z.pruefe("M04-581", "Adresse " + x, str(adr(x)), x)
gegeben("M04-582", "VLAN 40", "192.168.30.10")
luecken("M04-582", "Broadcast", lambda o: "Relay" in o, "Unicast", lambda o: re.match(r"[\d.]+", o) is not None and adr(o.split()[0]) in net("192.168.40.0/24"))
gegeben("M04-583", "169.254.40.9")
assert adr("169.254.40.9") in APIPA
wahl("M04-583", lambda o: o.startswith("Der Client bekommt kein Angebot"))
gegeben("M04-589", "08:00", "16:00")
wahl("M04-589", lambda o: o.startswith(f"um {zeit((8 + 16) / 2)} Uhr"))
gegeben("M04-592", "169.254.88.4")
assert adr("169.254.88.4") in APIPA
wahl("M04-592", lambda o: o.startswith("Er hat keine Antwort"), "schritt1")
wahl("M04-592", lambda o: "fehlt ip helper-address" in o, "schritt2")
gegeben("M04-594", "192.168.0.1", "192.168.30.10")
assert adr("192.168.0.1") != adr("192.168.30.10")
wahl("M04-594", lambda o: "Rogue" in o, "schritt1")

# ---------- Konsole ----------
gegeben("M04-047", "169.254.22.9")
assert adr("169.254.22.9") in APIPA
wahl("M04-047", lambda o: o.startswith("Alle Rechner in Halle 2"))
gegeben("M04-052", "192.168.10.1")
for auf, e in zip(F["M04-052"]["aufgaben"], ["ping 127.0.0.1", "ping 192.168.10.1"]):
    Z.pruefe("M04-052", e, e in auf["akzeptiert"], True)
gegeben("M04-924", "169.254.10.7")
assert adr("169.254.10.7") in APIPA
wahl("M04-924", lambda o: "APIPA" in o, "schritt2")
gegeben("M03-774", "169.254.14.7")
assert adr("169.254.14.7") in APIPA
wahl("M03-774", lambda o: "APIPA" in o and str(APIPA) in o)


def zonen(i, ok):
    Z.pruefe(i, "falsche Zone", [k for k, x in enumerate(ok) if not x], [k for k, z in enumerate(F[i]["zonen"]) if z.get("richtig")])


gegeben("M04-998", "127.0.0.1", "192.168.10.50", "192.168.10.1")
ziele = re.findall(r"ping ([\d.]+)", F["M04-998"]["svg"])
zonen("M04-998", [adr(ziele[0]).is_loopback, ziele[1] == "192.168.10.50", ziele[2] == "192.168.10.1", not privat(ziele[3])])
gegeben("M04-999", "192.168.10.0/24", "192.168.20.0/24", "192.168.10.254", "mask 255.255.255.0 192.168.30.254")
lan = net("192.168.10.0/24")
zonen("M04-999", [True, str(net("192.168.20.0/255.255.255.0")) == "192.168.20.0/24", adr("192.168.10.254") in lan, adr("192.168.30.254") in lan])
gegeben("M03-980", "192.168.10.50", "255.255.255.0", "192.168.20.1", "192.168.10.5")
n = ifc("192.168.10.50/24").network
zonen("M03-980", [True, True, True, adr("192.168.20.1") in n, adr("192.168.10.5") in n])
gegeben("M03-981", "192.168.30.87", "255.255.0.0", "192.168.30.1", "192.168.30.10", "192.168.40.20", "/24")
zonen("M03-981", [True, True, maske(24) == "255.255.0.0", gleich("192.168.30.87", "192.168.30.1", 24), True])
gegeben("M03-982", "192.168.40.60", "255.255.255.0", "192.168.40.1", "192.168.40.255")
n = ifc("192.168.40.60/24").network
zonen("M03-982", [True, adr("192.168.40.60") in list(n.hosts()), True, adr("192.168.40.1") in list(n.hosts()), adr("192.168.40.255") in list(n.hosts())])

# ---------- Netzzugehörigkeit, Routing, Firewall ----------
gegeben("M03-044", "192.168.10.25/24", "192.168.10.1", "192.168.20.5")
assert not gleich("192.168.10.25", "192.168.20.5", 24)
wahl("M03-044", lambda o: o.startswith("An das Standardgateway 192.168.10.1") and "bleibt 192.168.20.5" in o)


def route(tab, ziel):
    return max((net(n) for n in tab if adr(ziel) in net(n)), key=lambda n: n.prefixlen)


tab = {"192.168.10.0/24": "eth0", "10.0.0.0/8": "192.168.10.254", "10.20.0.0/16": "192.168.10.253", "0.0.0.0/0": "203.0.113.1"}
gegeben("M03-046", *tab, "192.168.10.254", "192.168.10.253", "203.0.113.1", "10.20.30.40")
r = route(tab, "10.20.30.40")
wahl("M03-046", lambda o: o.startswith(f"An {tab[str(r)]}, weil {r}"))
tab = {"172.16.0.0/16": "10.0.0.2", "172.16.5.0/24": "10.0.0.3", "172.16.5.128/25": "10.0.0.4", "0.0.0.0/0": "10.0.0.1"}
gegeben("M03-069", *tab, *tab.values(), "172.16.5.200", "172.16.5.50")
x, y = (tab[str(route(tab, a))] for a in ("172.16.5.200", "172.16.5.50"))
wahl("M03-069", lambda o: o.startswith(f"172.16.5.200 an {x},") and f"172.16.5.50 an {y}," in o)
gegeben("M03-060", "192.168.10.25/24", "192.168.10.1", "10.0.5.8")
assert not gleich("192.168.10.25", "10.0.5.8", 24)
wahl("M03-060", lambda o: o.startswith("Nach der MAC-Adresse des Standardgateways 192.168.10.1"))
gegeben("M03-057", "192.168.1.x")
assert privat("192.168.1.1")
wahl("M03-057", lambda o: "Portnummer in die Übersetzungstabelle" in o)
gegeben("M03-061", "192.168.1.20")
assert privat("192.168.1.20")
wahl("M03-061", lambda o: o.startswith("Eine Portweiterleitung"))
gegeben("M03-066", "16 Rechnern", "10 Rechnern und 2 Druckern")
wahl("M03-066", lambda o: o.startswith(f"Die {16 - 1} übrigen PCs an Switch A und der Router"))
gegeben("M03-070", "192.168.10.130", "255.255.255.128", "192.168.10.1", "192.168.10.140")
n = ifc("192.168.10.130/255.255.255.128").network
assert adr("192.168.10.140") in n and adr("192.168.10.1") not in n
wahl("M03-070", lambda o: o.startswith("Den Drucker erreicht der PC direkt") and str(n) in o and "nicht" in o)
gegeben("M03-073", "192.168.10.25", "255.255.255.0", "192.168.10.1", "192.168.20.5")
direkt = gleich("192.168.10.25", "192.168.20.5", 24)
w = [not direkt, direkt, not direkt, False, True]
wahl("M03-073", lambda o: w[F["M03-073"]["optionen"].index(o)])
gegeben("M03-081", "192.168.20.45", "255.255.255.0", "192.168.20.1", "VLAN 30", "VLAN 20")
assert gleich("192.168.20.45", "192.168.20.1", 24)
wahl("M03-081", lambda o: o.startswith("Der Port liegt im falschen VLAN"))
gegeben("M03-089", "192.168.1.0/24", "192.168.2.0/24")
assert not net("192.168.1.0/24").overlaps(net("192.168.2.0/24"))
gegeben("M03-846", "192.168.10.57", "192.168.30.20")
assert not gleich("192.168.10.57", "192.168.30.20", 24)
gegeben("M03-849", "192.168.10.57", "192.168.10.1", "192.168.30.20")
assert not gleich("192.168.10.57", "192.168.30.20", 24) and gleich("192.168.10.57", "192.168.10.1", 24)
wahl("M03-849", lambda o: "SVI für VLAN 10" in o, "schritt1")
wahl("M03-849", lambda o: o.startswith("Er setzt neue Quell- und Ziel-MAC"), "schritt2")
gegeben("M03-850", "192.168.40.123/24", "192.168.40.1", "10, 20, 30, 99")
assert gleich("192.168.40.123", "192.168.40.1", 24)
wahl("M03-850", lambda o: o.startswith("Auf dem Weg vom Access-Switch"), "schritt1")
wahl("M03-850", lambda o: o.startswith("VLAN 40 auf dem Trunk-Port"), "schritt2")


def fw(regeln, von, nach, port):
    for erlaubt, q, z, p in regeln:
        if (q is None or adr(von) in net(q)) and (z is None or adr(nach) in net(z)) and p in (None, port):
            return erlaubt


gegeben("M06-064", "10.0.0.5", "10.0.0.0/24", "10.0.1.0/24", "10.0.1.7")
R = [(True, None, "10.0.0.5/32", 443), (False, None, "10.0.0.0/24", None), (True, "10.0.1.0/24", "10.0.0.0/24", 22), (False, None, None, None)]
neu = {0: [R[0], R[2], R[1], R[3]], 1: R[:3], 2: [(True, None, "10.0.0.5/32", None)] + R[1:], 3: R}
assert not fw(R, "10.0.1.7", "10.0.0.5", 22)
# richtig ist die Korrektur, die SSH erlaubt, ohne es für alle zu öffnen
wahl("M06-064", lambda o: (lambda r: bool(fw(r, "10.0.1.7", "10.0.0.5", 22)) and not fw(r, "198.51.100.1", "10.0.0.5", 22))(neu[F["M06-064"]["optionen"].index(o)]))
gegeben("M06-076", "192.168.50.0/24", "192.168.10.0/24", "3306")
R = [(True, None, "192.168.50.10/32", 443), (True, "192.168.50.10/32", "192.168.10.20/32", 3306), (False, "192.168.50.0/24", "192.168.10.0/24", None),
     (True, "192.168.10.0/24", None, 443), (False, None, None, None)]


def w076(o):
    ips = re.findall(r"\(([\d.]+)\)", o)
    if o.startswith("Internet"):
        ips = ["198.51.100.1"] + ips
    return fw(R, ips[0], ips[1], int(o.split()[-1]))


wahl("M06-076", w076)
gegeben("M06-232", "10.1.0.0/16", "10.1.20.0/24", "Port 25")
assert net("10.1.20.0/24").subnet_of(net("10.1.0.0/16"))
wahl("M06-232", lambda o: o.startswith("Regel 1 passt schon"))
gegeben("M06-627", "192.168.20.0/24", "192.168.30.20", "192.168.10.0/24")
R = [(True, "192.168.20.0/24", "192.168.30.20/32", 445), (False, "192.168.20.0/24", "192.168.10.0/24", None), (True, "192.168.10.0/24", None, 443), (False, None, None, None)]


def w627(o):
    ips = re.findall(r"192\.168\.\d+\.\d+", o)
    return fw(R, ips[0], ips[1] if len(ips) > 1 else "198.51.100.1", int(o.split()[-1]))


wahl("M06-627", w627)
gegeben("FALL-11c", "192.168.178.50", "10.20.30.0/24", "DHCP aktiviert: Nein")
assert adr("192.168.178.50") not in net("10.20.30.0/24")
wahl("FALL-11c", lambda o: o.startswith("Am Notebook ist von Hand"))


def w02e(o):
    n = net(o.split()[0])
    return n.subnet_of(RFC1918[0]) or any(n.subnet_of(r) for r in RFC1918) and hat(n.num_addresses - 2)(o)


wahl("FALL-02e", w02e)

assert not gleich("192.168.1.0", "192.168.2.0", 24)          # zwei Netze: der Router entscheidet nach Ziel-IP, MACs wechseln
w = [True, True, True, False, False, False]
wahl("M03-089", lambda o: w[F["M03-089"]["optionen"].index(o)])
gegeben("M03-079", "169.254.0.0/16", "24 Stunden")
Z.pruefe("M03-079", "APIPA-Netz in Lösung", [k for k, o in enumerate(F["M03-079"]["optionen"]) if str(APIPA) in o and k in F["M03-079"]["loesungIndizes"]], [2])
Z.pruefe("M04-564", "Relay-Adresse = Gateway im VLAN 10", "192.168.10.1 als Gateway-Adresse" in F["M04-564"]["musterloesung"], True)
Z.pruefe("M04-571", "Lease 8 Stunden in Sekunden", any(str(8 * 3600) in r for _, r in F["M04-571"]["paare"]), True)
gegeben("M04-134", "2001:db8:10:5::/64")
assert v6 - net("2001:db8:10:5::/64").prefixlen == 64
wahl("M04-134", lambda o: o.startswith("Der Client bildet die Interface-ID selbst"))

# ---------- Ganzer Pool, alle Felder: Schreibweise und Zahlenaussagen ----------
IP = r"(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?![\d]|\.\d)"
BEWUSST_FALSCH = ("distraktorErklaerungen", "optionen", "zeilen", "extra", "aussagen", "feedback1", "feedback2")


def texte(x, pfad=""):
    if isinstance(x, str):
        yield pfad, x
    elif isinstance(x, dict):
        for k, v in x.items():
            yield from texte(v, f"{pfad}.{k}")
    elif isinstance(x, list):
        for k, v in enumerate(x):
            yield from texte(v, f"{pfad}.{k}")


zaehl = {"adressen": 0, "ipv6": 0, "maske": 0, "bereich": 0, "hosts": 0, "paar": 0, "netz": 0}
fragwuerdig = []
mit_adresse = set()
for qid, q in F.items():
    for pfad, t in texte({k: v for k, v in q.items() if k != "svg"} | {"svgtext": " | ".join(re.findall(r">([^<>]+)<", q.get("svg", "")))}):
        for a in re.findall(IP, t):
            g = a.split(".")
            if g[0] != "10" and int(g[0]) < 100 and all(len(o) == 3 for o in g[1:]) or g[-1] == "000":
                continue                            # Zahl mit Tausenderpunkten
            mit_adresse.add(qid)
            zaehl["adressen"] += 1
            if any(int(o) > 255 or (len(o) > 1 and o[0] == "0") for o in a.split(".")):
                fragwuerdig.append((qid, pfad, "ungültige IPv4", a))
        for a in re.findall(r"(?<![\w:])(?:[0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}(?![\w:])", t):
            if ("::" in a and len(a) > 2) or a.count(":") == 7:
                mit_adresse.add(qid)
                zaehl["ipv6"] += 1
                try:
                    adr(a)
                except ValueError:
                    fragwuerdig.append((qid, pfad, "ungültige IPv6", a))
        # Präfix und Maske direkt nebeneinander
        for m in re.finditer(r"/(\d{1,2})\s*(?:\(|=|bzw\.|entspricht)\s*(?:der |die )?(?:(?:Subnetz)?[Mm]aske )?(255(?:\.\d+){3})|(255(?:\.\d+){3})\s*(?:\(|=|bzw\.|entspricht)\s*/(\d{1,2})", t):
            p, ms = (m[1], m[2]) if m[1] else (m[4], m[3])
            zaehl["maske"] += 1
            if maske(int(p)) != ms:
                fragwuerdig.append((qid, pfad, "Präfix/Maske", m[0]))
        # „a – b“ oder „a bis b“ mit Netz daneben
        for m in re.finditer(rf"({IP})/(\d+)\D{{0,25}}?von ({IP}) bis ({IP})", t):
            n = net(f"{m[1]}/{m[2]}", strict=False)
            zaehl["bereich"] += 1
            if (m[3], m[4]) not in ((str(n[0]), str(n[-1])), (str(n[1]), str(n[-2]))):
                fragwuerdig.append((qid, pfad, "Bereich", m[0]))
        # „A – B“ / „A bis B“: ganzer Block, Hostbereich oder in der Frage selbst so gewählter Teilbereich
        for m in re.finditer(rf"({IP}) ?(?:–|-|bis) ?({IP})", t):
            a, b = m[1], m[2]
            zaehl["paar"] += 1
            anz = int(adr(b)) - int(adr(a)) + 1
            if not any(anz + d > 0 and (anz + d) & (anz + d - 1) == 0 and (int(adr(a)) - d // 2) % (anz + d) == 0 for d in (0, 2)):
                fragwuerdig.append((qid, pfad, "Bereich ist kein ganzer Block", m[0]))
        # „Netzadresse X“ / „Broadcastadresse Y“: zu mindestens einem Präfix der Frage passend
        ps = {int(p) for p in re.findall(r"/(\d{1,2})(?!\d)", json.dumps(q, ensure_ascii=False)) if 8 <= int(p) <= 30}
        ps |= {net(f"0.0.0.0/{x}").prefixlen for x in re.findall(r"255(?:\.\d+){3}", json.dumps(q, ensure_ascii=False)) if x != "255.255.255.255"}
        for m in re.finditer(rf"(Netzadresse|Broadcast(?:-?[Aa]dresse)?)(?: ist| lautet|:)? ({IP})", t):
            zaehl["netz"] += 1
            host = lambda p: int(adr(m[2])) % 2 ** (32 - p)
            if ps and not any(host(p) == (0 if m[1] == "Netzadresse" else 2 ** (32 - p) - 1) for p in ps):
                fragwuerdig.append((qid, pfad, "Netz-/Broadcastadresse", m[0]))
        # „/nn … n Hosts“ im selben Satzteil
        for m in re.finditer(r"/(\d{2})(?!\d)([^.;/?!]{0,45}?)(?<![\d.])(\d+(?:\.\d{3})?) (?:nutzbare[nr]? )?(?:Hosts?(?![ -]?[Bb]it)|nutzbar)", t):
            p, k = int(m[1]), int(m[3].replace(".", ""))
            if 8 <= p <= 30:
                zaehl["hosts"] += 1
                if k != hosts(p):
                    fragwuerdig.append((qid, pfad, "Hostzahl", m[0]))

print("Pool-Durchsicht:", zaehl, "Fragen mit Adresse:", len(mit_adresse))
for f in fragwuerdig:
    print("SICHTEN", *f, "(bewusst falsch möglich)" if any("." + b in f[1] for b in BEWUSST_FALSCH) else "")
print("NUR-NENNUNG", " ".join(sorted(mit_adresse - Z.ids)))
Z.schluss()
