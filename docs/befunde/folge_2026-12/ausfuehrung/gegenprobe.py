"""Z11, Gegenprobe: verfälscht in einer Kopie des Pools die Lösung jeder Frage (in 6 Gruppen, bei einem Abbruch einzeln) und erwartet je Frage ein ROT.
Aufruf: python3 gegenprobe.py <skript.py> [...]. Die Kopie liegt außerhalb des Repos und wird gelöscht."""
import glob
import json
import os
import re
import subprocess
import sys
import tempfile

from pool import ORDNER

GRUPPEN = 6


def plus(t):
    """Zahl oder Text sichtbar falsch machen."""
    return t + 7 if isinstance(t, (int, float)) and not isinstance(t, bool) else "77" + str(t)


def falsch(q):
    t = q["typ"]
    if "fehlerZeile" in q:
        q["fehlerZeile"] = (q["fehlerZeile"] + 1) % len(q["zeilen"])
    elif "loesungIndex" in q:
        q["loesungIndex"] = (q["loesungIndex"] + 1) % len(q["optionen"])
    elif "loesungIndizes" in q:
        q["loesungIndizes"] = [i for i in range(len(q["optionen"])) if i not in q["loesungIndizes"]]
    elif t == "trace":
        z = q["zeilen"][-1][-1]
        q["zeilen"][-1][-1] = [plus(z[0])] if isinstance(z, list) else plus(z)
    elif t == "rechenweg":
        q["ergebnis"]["wert"] = plus(q["ergebnis"]["wert"])
    elif t == "rechenassistent":
        for v in [q, *q.get("varianten", [])]:
            for s in v.get("schritte", []):
                if "formel" in s:
                    s["formel"] = f"({s['formel']})+7"
                for k in ("loesung", "antwort"):
                    if k in s:
                        s[k] = ["falsch"] if isinstance(s[k], list) else "falsch"
    elif t in ("kalkulation", "felder"):
        for z in q["zeilen"]:
            for c in z:
                if "loesungIndex" in c:
                    c["loesungIndex"] = (c["loesungIndex"] + 1) % len(c["optionen"])
                if "loesung" in c:
                    c["loesung"] = [plus(x) for x in c["loesung"]] if isinstance(c["loesung"], list) else plus(c["loesung"])
    elif t == "baukasten":
        z = q["ziele"]
        z[0]["loesung"], z[-1]["loesung"] = z[-1]["loesung"], z[0]["loesung"]
    elif t == "code":
        q["musterloesung"] = q["musterloesung"].replace("print ", "print 1 + ").replace("WHERE", "WHERE NOT")
    elif t == "struktogramm":
        q["soll"]["kinder"][0]["text"] = q["soll"]["kinder"][0]["text"].replace(":= 0", ":= 1")
        q["soll"]["kinder"][-1]["text"] += " + 1"
    elif t == "konsole":
        for a in q["aufgaben"]:
            a["akzeptiert"][0] = "false"
    elif t == "mtf":
        for a in q["aussagen"]:
            a["wahr"] = not a["wahr"]
    elif t == "dropdown":
        for l in q["luecken"]:
            if isinstance(l, dict):
                l["loesung"] = (l["loesung"] + 1) % len(l["optionen"])
    elif t == "lueckentext":
        q["luecken"] = [[plus(x) for x in l] for l in q["luecken"]]
    elif t in ("freitext", "erklaeren"):
        for k in ("musterloesung", "erklaerungLang", "erklaerungKurz", "loesung"):
            if isinstance(q.get(k), str):
                q[k] = re.sub(r"\d", "9", q[k])
    elif "zonen" in q:
        for z in q["zonen"]:
            if "richtig" in z:
                z["richtig"] = not z["richtig"]
    else:
        return False
    return True


def kopie(ziel, gruppe, nur=None):
    ids, n = set(), 0
    for f in sorted(glob.glob(os.path.join(ORDNER, "pool_*.json"))):
        with open(f, encoding="utf-8") as h:
            d = json.load(h)
        for q in d:
            teile = [(q["id"] + "abcdefghij"[i], t) for i, t in enumerate(q["teilaufgaben"])] if "teilaufgaben" in q else [(q["id"], q)]
            for i, t in teile:
                n += 1
                if (i == nur if nur else n % GRUPPEN == gruppe) and falsch(t):
                    ids.add(i)
        with open(os.path.join(ziel, os.path.basename(f)), "w", encoding="utf-8") as h:
            json.dump(d, h, ensure_ascii=False)
    return ids


def einzeln(skript, i):
    """Bricht das Skript ab, sobald nur diese Frage verfälscht ist?"""
    with tempfile.TemporaryDirectory() as t:
        kopie(t, None, i)
        r = subprocess.run([sys.executable, skript], env={**os.environ, "Z11_POOL": t, "Z11_IDS": "1"}, capture_output=True, text=True)
    return "IDS " not in r.stdout


def main():
    schlecht = 0
    for skript in sys.argv[1:]:
        rot, soll = set(), set()
        alle = set(re.findall(r"^IDS (.*)$", subprocess.run([sys.executable, skript], env={**os.environ, "Z11_IDS": "1"}, capture_output=True, text=True).stdout, re.M)[0].split())
        for g in range(GRUPPEN):
            with tempfile.TemporaryDirectory() as t:
                ids = kopie(t, g)
                r = subprocess.run([sys.executable, skript], env={**os.environ, "Z11_POOL": t, "Z11_IDS": "1"}, capture_output=True, text=True)
            soll |= ids & alle
            if "IDS " in r.stdout:
                rot |= {m for m in re.findall(r"^ROT (\S+)", r.stdout, re.M)} & ids
                continue
            for i in sorted(ids & alle):                       # Abbruch: jede Frage der Gruppe einzeln, ein Abbruch zählt als rot
                with tempfile.TemporaryDirectory() as t:
                    kopie(t, None, i)
                    if subprocess.run([sys.executable, skript], env={**os.environ, "Z11_POOL": t}, capture_output=True, text=True).stdout.count(f"ROT {i}") or r.returncode and einzeln(skript, i):
                        rot.add(i)
        still = sorted(soll - rot)
        print(f"{skript}: {len(soll & rot)} von {len(soll)} verfälschten Fragen rot; still: {still}")
        schlecht += len(still)
    return 1 if schlecht else 0


if __name__ == "__main__":
    sys.exit(main())
