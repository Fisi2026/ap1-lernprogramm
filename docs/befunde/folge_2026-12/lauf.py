#!/usr/bin/env python3
"""lauf.py - Ablauf des Folgeplans (AUFTRAG.md): drei Spuren, Sperren, naechstes Paket. Nachbau der grossen Pruefung, gekuerzt.

  python3 lauf.py start <gmail|web.de>   rc 0 = dieser Lauf arbeitet · rc 3 = nichts tun, Sitzung sofort beenden
  python3 lauf.py puls | frei | meins | spur
  python3 lauf.py naechstes              naechstes Paket nehmen (zaehlt den Versuch)
  python3 lauf.py fertig <paket> <text>  · klemmt <paket> <grund> · teile <paket> <rest>
  python3 lauf.py meldung                JA = heute noch keine Handy-Nachricht (vermerkt sie)
  python3 lauf.py --probe                Listen und Regeln pruefen
"""
import datetime as dt
import json
import os
import sys
import tempfile
import uuid

HIER = os.path.dirname(os.path.abspath(__file__))
MERKER = os.path.join(tempfile.gettempdir(), "folge_spur")
SPUREN = "ABC"
SPERRE = {"A": "sperre.json", "B": "sperre_b.json", "C": "sperre_c.json"}
STAND = {"A": "stand.txt", "B": "stand_b.txt", "C": "stand_c.txt"}
REIHE = "CBA"             # C traegt die meisten Abhaengigkeiten, darum zuerst
PAUSE = ()                # Nutzer 26.12.2026: web.de arbeitet ab Sonntag, 27.12., mit; aendern nur auf sein Wort
LAUF_MIN, VERSUCHE = 75, 5
STATUS = ("offen", "fertig", "klemmt")
# Paket: was vorher erledigt sein muss. Ein '*' am Ende meint alle Pakete, die so beginnen.
BRAUCHT = {
    "I1": ["QL"], "I2": ["QL"], "I3": ["QL"], "I6": ["QL"], "I7": ["QL"], "I9": ["S3"], "I10": ["I9"],
    "U1": ["S1"], "U2": ["S1", "U1"], "U3": ["U2"], "U4": ["U3"],
    "K1": ["S*", "U*", "N1", "N2", "N3", "I12"], "W4": ["K1"], "W6": ["K1"], "W7": ["K1"],
    "I14": ["I13"], "N6": ["I13", "N5"], "I16": ["I14", "I15"], "I17": ["I13", "K1"], "P1": ["K1", "I*", "N*", "W1", "W2", "W3", "W4", "W6", "W7"], "W5": ["P1"], "K4": ["P1", "W5"],
    "Z1": ["K4"], "Z2": ["K4"], "Z3": ["K4"], "Z4": ["K4"], 
    "Z5": ["K4"], "Z6": ["K4"], "Z7": ["K4"], "Z8": ["K4"], "Z9": ["K4"], "Z10": ["K4"], "Z11": ["K4"], "Z12": ["K4"], "K2": ["Z*"], "V1": ["K2"], "K3": ["K2", "V1"],
}

HART = ("I13", "P1", "K4", "K2", "V1")   # klemmt eines davon, warten die Folgepakete auf die Leitung, statt auf falschem Stand zu arbeiten


def pfad(n):
    return os.path.join(HIER, n)


def lies(spur):
    if not os.path.exists(pfad(SPERRE[spur])):
        return {}
    with open(pfad(SPERRE[spur]), encoding="utf-8") as f:
        return json.load(f)


def schreib(spur, d):
    with open(pfad(SPERRE[spur]), "w", encoding="utf-8", newline="\n") as f:
        json.dump(d, f, ensure_ascii=False, indent=1)
        f.write("\n")


def tabelle(spur):
    with open(pfad(STAND[spur]), encoding="utf-8") as f:
        return [z.split("\t") for z in f.read().rstrip("\n").split("\n")]


def setze(spur, z):
    with open(pfad(STAND[spur]), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join("\t".join(x) for x in z) + "\n")


def alle_pakete():
    return [x for s in SPUREN for x in tabelle(s)[1:]]


def besetzt(d, jetzt):
    return bool(d.get("laeuft")) and jetzt - dt.datetime.fromisoformat(d["puls"]) < dt.timedelta(minutes=LAUF_MIN)


def stamm(p):
    return p.rstrip("b")


def frei_von(p, alle):
    offen = {stamm(x[0]) for x in alle if x[2] == "offen" or x[2] == "klemmt" and stamm(x[0]) in HART} - {stamm(p)}
    for v in BRAUCHT.get(stamm(p), []):
        if any(o == v or v.endswith("*") and o.startswith(v[:-1]) for o in offen):
            return False
    return True


def erschoepft(x):
    """Zu oft abgebrochen: `naechstes` setzt es auf klemmt. Auch dafuer muss ein Lauf die Spur bekommen."""
    return x[2] == "offen" and int(x[3]) >= VERSUCHE


def waehle(z, alle):
    return next((x for x in z[1:] if x[2] == "offen" and int(x[3]) < VERSUCHE and frei_von(x[0], alle)), None)


def spur_fuer(sperren, listen, jetzt):
    alle = [x for z in listen.values() for x in z[1:]]
    frei = [s for s in REIHE if not besetzt(sperren[s], jetzt)]
    arbeit = next((s for s in frei if waehle(listen[s], alle) or any(map(erschoepft, listen[s][1:]))), None)
    # Keine Arbeit, aber ein Paket haelt den Plan an und niemand hat es gemeldet: ein Lauf bekommt eine Spur, um zu melden.
    return arbeit or (frei[0] if frei and zu_melden(sperren.values(), alle) else None)


def haelt_an(alle):
    """Pakete, ohne die der Plan nicht zu Ende kommt und die nur die Leitung loesen kann."""
    return [f"{x[0]} {x[5].rpartition(' seit ')[2]}" for x in alle if x[2] == "klemmt" and (stamm(x[0]) in HART or stamm(x[0]) == "K3")]   # mit Zeit: klemmt es spaeter wieder, zaehlt es neu


def zu_melden(sperren, alle):
    return set(haelt_an(alle) + (["ENDE"] if bericht_da(alle) else [])) - {p for x in sperren for p in x.get("klemmt_gemeldet", [])}


def bericht_da(alle):
    """K3 samt abgetrennten Teilen fertig."""
    k3 = [y[2] for y in alle if stamm(y[0]) == "K3"]
    return bool(k3) and set(k3) == {"fertig"}


def darf_melden(sperren, alle, jetzt):
    """Eine Nachricht am Tag; klemmt etwas neu, das den Plan anhaelt, sofort und je Paket einmal."""
    alt = [dt.datetime.fromisoformat(x["letzte_meldung"]) for x in sperren if x.get("letzte_meldung")]
    return bool(zu_melden(sperren, alle)) or not alt or jetzt - max(alt) >= dt.timedelta(hours=23)


def probe():
    falsch = []
    listen = {s: tabelle(s) for s in SPUREN}
    ids = [x[0] for z in listen.values() for x in z[1:]]
    falsch += [f"doppelt {i}" for i in set(ids) if ids.count(i) > 1]
    falsch += [f"Format {x[0]}" for z in listen.values() for x in z if len(x) != 6]
    falsch += [f"Status {x[0]}" for z in listen.values() for x in z[1:] if x[2] not in STATUS or not x[3].isdigit()]
    falsch += [f"BRAUCHT {k}" for k in list(BRAUCHT) + [v for l in BRAUCHT.values() for v in l] if not any(i == k or k.endswith("*") and i.startswith(k[:-1]) for i in map(stamm, ids))]
    # Laeuft der Plan ohne Verklemmung durch? (Reihenfolge der Abhaengigkeiten)
    offen = [[stamm(i), "", "offen", "0"] for i in dict.fromkeys(map(stamm, ids))]
    while offen:
        los = [x for x in offen if frei_von(x[0], offen)]
        if not los:
            falsch.append("Kreis: " + ",".join(x[0] for x in offen))
            break
        offen = [x for x in offen if x not in los]
    j = dt.datetime(2026, 12, 25, 12, tzinfo=dt.timezone.utc)
    sp = lambda minuten, an: {"puls": (j - dt.timedelta(minutes=minuten)).isoformat(), "laeuft": an}
    li = {s: [["x"] * 6, [f"Q{s}", "t", "offen", "0", "i", "-"]] for s in SPUREN}
    for sperren, soll in (({"A": {}, "B": {}, "C": {}}, "C"), ({"A": {}, "B": {}, "C": sp(10, True)}, "B"), ({"A": {}, "B": sp(10, True), "C": sp(10, True)}, "A"),
                          ({s: sp(10, True) for s in SPUREN}, None), ({"A": sp(1, True), "B": sp(1, True), "C": sp(80, True)}, "C")):
        if spur_fuer(sperren, li, j) != soll:
            falsch.append(f"Spur {soll}")
    kl, neu = [["I13", "", "klemmt", "1", "", "Grund, seit X"]], {"letzte_meldung": (j - dt.timedelta(hours=1)).isoformat()}
    if [darf_melden([neu], kl, j), darf_melden([{**neu, "klemmt_gemeldet": ["I13 X"]}], kl, j), darf_melden([neu], [], j)] != [True, False, False]:
        falsch.append("Meldung bei klemmt")
    li["B"][1][3] = str(VERSUCHE)
    if spur_fuer({"A": sp(1, True), "B": {}, "C": sp(1, True)}, li, j) != "B":
        falsch.append("erschoepftes Paket haelt die Spur an")
    print("PROBE", "OK" if not falsch else f"ROT {falsch}")
    return 1 if falsch else 0


def merker():
    if not os.path.exists(MERKER):
        return None, None
    with open(MERKER, encoding="utf-8") as f:
        return f.read().split()


def abschluss(spur, paket, status, text):
    z = tabelle(spur)
    x = next((x for x in z[1:] if x[0] == paket), None)
    if x is None:
        print("Paket nicht in dieser Spur")
        return 2
    if status == "teile":
        neu = paket + "b"
        while any(y[0] == neu for y in z):
            neu += "b"
        z.insert(z.index(x) + 1, [neu, x[1], "offen", "0", text, "-"])
    else:
        x[2], x[5] = status, text + (f", seit {dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds')}" if status == "klemmt" else "")
    setze(spur, z)
    alle = alle_pakete()
    if stamm(paket) == "K3" and bericht_da(alle):
        open(pfad("SCHLUSS"), "w", encoding="utf-8").close()
    print(f"{sum(y[2] == 'fertig' for y in alle)}/{len(alle)} fertig")
    return 0


def main(a):
    if a == ["--probe"]:
        return probe()
    jetzt = dt.datetime.now(dt.timezone.utc).replace(microsecond=0)
    spur, nr = merker()
    if len(a) == 2 and a[0] == "start" and a[1] in ("gmail", "web.de"):
        sperren = {s: lies(s) for s in SPUREN}
        wahl = None
        if os.path.exists(pfad("SCHLUSS")):
            grund = "alles fertig (Datei SCHLUSS)"
        elif a[1] in PAUSE:
            grund = f"Konto {a[1]} ist pausiert"
        else:
            wahl = spur_fuer(sperren, {s: tabelle(s) for s in SPUREN}, jetzt)
            grund = "alle Spuren sind besetzt oder haben gerade nichts Freies"
        if not wahl:
            print("NICHTS TUN:", grund)
            return 3
        d, kennung = sperren[wahl], uuid.uuid4().hex[:12]
        schreib(wahl, {"konto": a[1], "puls": jetzt.isoformat(), "laeuft": True, "laeufe": d.get("laeufe", 0) + 1, "kennung": kennung, "letzte_meldung": d.get("letzte_meldung", ""), "klemmt_gemeldet": d.get("klemmt_gemeldet", [])})
        with open(MERKER, "w", encoding="utf-8") as f:
            f.write(f"{wahl} {kennung}")
        print(f"ARBEITEN in Spur {wahl} ({STAND[wahl]}): Sperre committen, dann hoch.sh; Rueckgabewert 3 = ein anderer war schneller -> beenden")
        return 0
    if a == ["meins"]:
        return 0 if not spur or lies(spur).get("kennung") == nr else 3
    if not spur:
        print("Erst 'start <konto>' aufrufen: Spur unbekannt")
        return 2
    d = lies(spur)
    if a == ["spur"]:
        print(spur)
        return 0
    if a in (["puls"], ["frei"]):
        d["puls"], d["laeuft"] = jetzt.isoformat(), a == ["puls"]
        schreib(spur, d)
        return 0
    if a == ["meldung"]:
        if not darf_melden([lies(s) for s in SPUREN], alle_pakete(), jetzt):
            print("NEIN")
            return 0
        d["letzte_meldung"] = jetzt.isoformat()
        d["klemmt_gemeldet"] = sorted(set(d.get("klemmt_gemeldet", [])) | zu_melden([d], alle_pakete()))
        schreib(spur, d)
        print("JA")
        return 0
    if a == ["naechstes"]:
        z = tabelle(spur)
        for x in z[1:]:
            if erschoepft(x):
                x[2], x[5] = "klemmt", f"{VERSUCHE} Versuche ohne Ergebnis, seit {jetzt.isoformat()}"
        alle = [y for s in SPUREN for y in (z if s == spur else tabelle(s))[1:]]
        x = waehle(z, alle)
        if x:
            x[3] = str(int(x[3]) + 1)
        setze(spur, z)
        if x:
            print("\t".join(x))
        elif any(y[2] == "offen" for y in alle):
            hart = haelt_an(alle)
            if hart:
                print("KLEMMT: " + ", ".join(hart) + " haelt den Plan an - meldung (Leitung noetig)")
            print("NICHTS FREI in dieser Spur - frei, committen, hoch.sh, Sitzung beenden")
        elif not bericht_da(alle):
            print("KLEMMT: K3 ist nicht fertig, kein SCHLUSS - meldung (Leitung noetig), frei, committen, hoch.sh, Sitzung beenden")
        else:
            print("ALLES ERLEDIGT - leere Datei SCHLUSS anlegen, frei, committen, hoch.sh")
        return 0
    if len(a) == 3 and a[0] in ("fertig", "klemmt", "teile"):
        return abschluss(spur, a[1], a[0], a[2].replace("\t", " ").replace("\n", " "))
    print(__doc__)
    return 2


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))
