#!/usr/bin/env python3
"""lauf.py - Ablauf der grossen Pruefung (AUFTRAG.md): Sperre, Kontenwechsel, naechstes Paket.

  python3 lauf.py start <web.de|gmail>   rc 0 = dieser Lauf arbeitet · rc 3 = nichts tun, Sitzung sofort beenden
  python3 lauf.py puls                   Sperre erneuern (bei jedem Commit, spaetestens alle 30 min)
  python3 lauf.py naechstes              naechstes Paket nehmen (zaehlt den Versuch)
  python3 lauf.py fertig <paket> <text>  Paket abschliessen (text = kurzes Ergebnis)
  python3 lauf.py frei                   Sperre freigeben (letzter Schritt)
  python3 lauf.py meldung                JA = heute noch keine Handy-Nachricht (vermerkt sie)
  python3 lauf.py --probe                Entscheidung an bekannten Faellen pruefen
"""
import datetime as dt
import json
import os
import sys

HIER = os.path.dirname(os.path.abspath(__file__))
SPERRE, STAND = os.path.join(HIER, "sperre.json"), os.path.join(HIER, "stand.txt")
ENDE = "2026-12-27T06:00:00+00:00"   # Wochenlimit web.de setzt dann zurueck
ZWEIT = "2026-12-25T00:00:00+00:00"  # ab hier nur noch Zweitpruefung und Schluss
SPAET = "2026-12-27T00:00:00+00:00"  # ab hier nur noch LG1, FS1, X19
LAUF_MIN, KONTO_STD, VERSUCHE = 75, 7, 3


def zeit(s):
    return dt.datetime.fromisoformat(s)


def entscheide(sperre, konto, jetzt):
    """'' = arbeiten, sonst der Grund, warum nicht."""
    if jetzt >= zeit(ENDE):
        return "Pruefzeitraum vorbei"
    puls = sperre.get("puls")
    if not puls:
        return ""
    alter = jetzt - zeit(puls)
    if sperre.get("konto") != konto and alter < dt.timedelta(hours=KONTO_STD):
        return f"Konto {sperre.get('konto')} ist noch dran (letzter Puls {puls})"
    if sperre.get("laeuft") and alter < dt.timedelta(minutes=LAUF_MIN):
        return f"ein anderer Lauf arbeitet (Puls {puls})"
    return ""


def lies():
    with open(SPERRE, encoding="utf-8") as f:
        return json.load(f)


def schreib(d):
    with open(SPERRE, "w", encoding="utf-8", newline="\n") as f:
        json.dump(d, f, ensure_ascii=False, indent=1)
        f.write("\n")


def zeilen():
    with open(STAND, encoding="utf-8") as f:
        return [z.split("\t") for z in f.read().rstrip("\n").split("\n")]


def setze(z):
    with open(STAND, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join("\t".join(x) for x in z) + "\n")


def fristen(z, schluss, jetzt):
    """Setzt nach Ablauf der Fristen offene Pakete auf 'verschoben'; Schluss-Pakete kommen aus schluss.txt."""
    ende = ("LG1", "FS1", "X19")
    if jetzt >= zeit(SPAET):
        da = {x[0] for x in z}
        z = z + [x for x in schluss if x[0] in ende and x[0] not in da]
        bleibt = lambda x: x[0].rstrip("b") in ende
    elif jetzt >= zeit(ZWEIT):
        namen = {x[0] for x in schluss} | {"KZ0"}
        bleibt = lambda x: x[0].rstrip("b") in namen or x[0][:1] == "Z" and x[0][1:2].isdigit() or x[1] == "Kontrolle" and x[0][:2] == "KZ"
    else:
        return z
    for x in z[1:]:
        if x[2] == "offen" and not bleibt(x):
            x[2] = "verschoben"
    return z


def probe():
    j = zeit("2026-12-22T12:00:00+00:00")
    def s(konto, std, laeuft):
        return {"konto": konto, "puls": (j - dt.timedelta(hours=std)).isoformat(), "laeuft": laeuft}
    faelle = [
        ({}, "web.de", j, True), (s("web.de", 0.5, True), "web.de", j, False),
        (s("web.de", 0.5, False), "web.de", j, True), (s("web.de", 2, True), "web.de", j, True),
        (s("web.de", 5, True), "gmail", j, False), (s("web.de", 8, True), "gmail", j, True),
        (s("gmail", 2, False), "web.de", j, False), ({}, "web.de", zeit(ENDE), False),
    ]
    falsch = [f for f in faelle if (entscheide(f[0], f[1], f[2]) == "") != f[3]]
    def fr(tag, *ids):
        z = [["paket"] + ["x"] * 5] + [[i, "Kontrolle" if i[0] == "K" else "t", "offen", "0", "i", "-"] for i in ids]
        s = [[i, "t", "offen", "0", "i", "-"] for i in ("DL1", "EP1", "LG1", "FS1", "X19")]
        return [x[0] for x in fristen(z, s, zeit(tag))[1:] if x[2] == "offen"]
    soll = [("2026-12-24T23:00:00+00:00", ["CK1", "ZT1"], ["CK1", "ZT1"]), ("2026-12-25T00:00:00+00:00", ["CK1", "ZT1", "ZF1", "KX7"], []),
            ("2026-12-25T13:00:00+00:00", ["CK1", "KZ0b", "KZ1", "Z001", "Z001b", "DL1b"], ["KZ0b", "KZ1", "Z001", "Z001b", "DL1b"]),
            ("2026-12-27T00:00:00+00:00", ["Z009", "DL1", "EP1"], ["LG1", "FS1", "X19"]),
            ("2026-12-27T01:00:00+00:00", ["EP1b", "LG1b", "FS1", "X19"], ["LG1b", "FS1", "X19", "LG1"])]
    falsch += [x for x in soll if fr(x[0], *x[1]) != x[2]]
    faelle += soll
    print(f"PROBE {'OK' if not falsch else 'ROT'} {len(faelle) - len(falsch)}/{len(faelle)}")
    return 1 if falsch else 0


def main(a):
    if a == ["--probe"]:
        return probe()
    jetzt = dt.datetime.now(dt.timezone.utc).replace(microsecond=0)
    if len(a) == 2 and a[0] == "start" and a[1] in ("web.de", "gmail"):
        d = lies()
        schluss = os.path.exists(os.path.join(HIER, "SCHLUSS"))
        grund = "alles fertig (Datei SCHLUSS)" if schluss else entscheide(d, a[1], jetzt)
        if grund:
            print("NICHTS TUN:", grund)
            return 3
        schreib({"konto": a[1], "puls": jetzt.isoformat(), "laeuft": True, "laeufe": d.get("laeufe", 0) + 1,
                 "letzte_meldung": d.get("letzte_meldung", "")})
        print("ARBEITEN: Sperre committen und pushen; wird der Push abgelehnt, war ein anderer schneller -> beenden")
        return 0
    if a in (["puls"], ["frei"]):
        d = lies()
        d["puls"], d["laeuft"] = jetzt.isoformat(), a == ["puls"]
        schreib(d)
        return 0
    if a == ["meldung"]:
        d = lies()
        alt = d.get("letzte_meldung")
        if alt and jetzt - zeit(alt) < dt.timedelta(hours=23):
            print("NEIN")
            return 0
        d["letzte_meldung"] = jetzt.isoformat()
        schreib(d)
        print("JA")
        return 0
    z = zeilen()
    if a == ["naechstes"]:
        with open(os.path.join(HIER, "schluss.txt"), encoding="utf-8") as f:
            z = fristen(z, [x.split("\t") for x in f.read().rstrip("\n").split("\n")], jetzt)
        for x in z[1:]:
            if x[2] != "offen":
                continue
            if int(x[3]) >= VERSUCHE:
                x[2] = "klemmt"
                continue
            x[3] = str(int(x[3]) + 1)
            setze(z)
            print("\t".join(x))
            return 0
        for x in z[1:]:   # Schluss-Pakete bekommen genau einen zweiten Anlauf
            if x[2] == "klemmt" and x[0].rstrip("b") in ("KZ0", "LG1", "FS1", "X19") and x[5] != "zweiter Anlauf":
                x[2], x[3], x[5] = "offen", "1", "zweiter Anlauf"
                setze(z)
                print("\t".join(x))
                return 0
        setze(z)
        print("KEIN PAKET OFFEN - weiter mit AUFTRAG.md Abschnitt 6 (Zweitpruefung, dann schluss.txt)")
        return 0
    if len(a) == 3 and a[0] == "fertig":
        for x in z[1:]:
            if x[0] == a[1]:
                x[2], x[5] = "fertig", a[2].replace("\t", " ").replace("\n", " ")
                setze(z)
                print(f"{sum(y[2] == 'fertig' for y in z)}/{len(z) - 1} fertig")
                return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))
