#!/usr/bin/env python3
"""tools/wissenspunkte_pruefen.py – Pool-Feld `wissenspunkt` pruefen und messen (A106 E2, Pilot M05, 07.12.2026).
WARUM ES DAS GIBT: Nutzer-Entscheid 07.12.2026 (docs/plaene/PLAN_UEBEN_EINSTIEG.md): nach einer falschen Antwort
kommt nicht dieselbe Frage wieder, sondern andere Fragen desselben Wissenspunkts. Dafuer traegt jede Frage
`"wissenspunkt": {"id": "<Modul>-<slug>", "naehe": "kern" | "rand"}`; die Punkte selbst (Kennung -> Titel, Inhalt)
stehen je Modul in `pool/wissenspunkte/<Modul>.json`.
WARUM DIE LISTE DORT STEHT: nicht als `pool/*.json` (gebiete_stand.py, svg_breiter.py, svg_linien.py lesen
`pool/*.json` als Fragen), nicht in `tools/` (Daten, die die App in E3 anzeigt) – ein Unterordner von `pool/`
(Eingabe wie der Pool, `.assetsignore` schliesst `pool/**` aus) und je Modul eine Datei, damit die Ausroll-
Sitzungen in E4 (je Modul eine) nicht in dieselbe Datei schreiben.
REGELN (--pruefe) – nur fuer Module, in denen mindestens eine Frage das Feld traegt oder eine Punkt-Liste liegt:
  1. jede Frage des Moduls (Feld `modul`, alle pool/pool_m*.json) traegt genau ein Objekt {id, naehe};
  2. naehe ist "kern" oder "rand"; id beginnt mit "<Modul>-" und steht in der Punkt-Liste des Moduls;
  3. die Punkt-Liste existiert, jede Kennung genau einmal, Titel und Inhalt nicht leer;
  4. kein Punkt ohne Frage;
  5. ERREICHBAR IM EIGENEN THEMA (08.12.2026, Etappe E3): ist Frage X im Fehler-Deck faellig, zieht E3 eine andere
     Frage desselben Punkts, die zur Auswahl passt (`neu/src/kern/auswahl.ts` `uebenUndAuswahl`: Pruefungsteil UND
     (Gebiet in G ODER Thema in T)). Engste Auswahl = nur das Thema von X, ein Pruefungsteil. Je Teil (ap1, ap2), in dem
     X liegt (`imTeil` aus `neu/src/kern/wichtigkeit.ts`: Wichtigkeit > 0, unbewertet ueber `pruefungsteil`), muss die
     Gutschrift der uebrigen Fragen desselben Punkts im SELBEN `thema` und im selben Teil das Ziel erreichen.
  Faelle (pool/pool_faelle.json) tragen keine IDs je Teilaufgabe und laufen nicht durchs Fehler-Deck – nicht im Nenner.
MESSEN (--bericht): Fragen je Punkt, kern-Fragen, Gutschrift-Erreichbarkeit nach der Formel aus dem Plan
  (Gutschrift = Typpunkte x kern 1 / rand 0,5; Ziel = max(2, Typpunkte der falschen Frage); jede andere Frage des
  Punkts zaehlt EINMAL – Annahme, im Bericht benannt). Typpunkte liest das Werkzeug aus
  neu/src/kern/tabellen/fragetypen.ts (TYP_DATEN), Vorgabe TYP_META_DEFAULT.
Aufruf:
    python3 tools/wissenspunkte_pruefen.py --probe      # Faelle mit bekannter Antwort, letzte Zeile "PROBE OK n/n"
    python3 tools/wissenspunkte_pruefen.py --pruefe     # erste Zeile OK … | BEFUND … | STUMM …
    python3 tools/wissenspunkte_pruefen.py --bericht [Modul]   # Messbericht als Markdown
"""
import glob
import json
import os
import re
import statistics
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POOL = os.path.join(WURZEL, "pool")
LISTEN = os.path.join(POOL, "wissenspunkte")
TYPDATEI = os.path.join(WURZEL, "neu", "src", "kern", "tabellen", "fragetypen.ts")
NEUTYPDATEI = os.path.join(WURZEL, "neu", "src", "kern", "tabellen", "neutypen.ts")
NAEHE = {"kern": 1.0, "rand": 0.5}


# ------------------------------------------------------------------ Laden
def pool_fragen():
    alle = []
    for p in sorted(glob.glob(os.path.join(POOL, "pool_m*.json"))):
        with open(p, encoding="utf-8") as h:
            roh = json.load(h)
        liste = roh if isinstance(roh, list) else roh.get("fragen", roh.get("items", []))
        alle.extend(x for x in liste if isinstance(x, dict))
    return alle


def punkt_listen():
    """{Modul: (objekt | None, fehlertext | None)} je Datei pool/wissenspunkte/<Modul>.json."""
    raus = {}
    for p in sorted(glob.glob(os.path.join(LISTEN, "*.json"))):
        modul = os.path.splitext(os.path.basename(p))[0]
        try:
            with open(p, encoding="utf-8") as h:
                raus[modul] = (json.load(h), None)
        except (OSError, ValueError) as e:
            raus[modul] = (None, str(e))
    return raus


def typpunkte():
    text = ""
    for datei in (TYPDATEI, NEUTYPDATEI):
        with open(datei, encoding="utf-8") as h:
            text += h.read() + "\n"
    werte = {m.group(1): int(m.group(2)) for m in re.finditer(r"^\s*(\w+):\s*\{[^}]*\bpunkte:\s*(\d+)", text, re.MULTILINE)}
    m = re.search(r"TYP_META_DEFAULT\s*=\s*\{[^}]*\bpunkte:\s*(\d+)", text)
    return werte, (int(m.group(1)) if m else None)


# ------------------------------------------------------------------ Pruefen
def befunde(fragen, listen):
    """Liste der Befunde ueber alle Module, die das Feld oder eine Punkt-Liste tragen."""
    module = sorted({f.get("modul") for f in fragen if "wissenspunkt" in f} | set(listen))
    raus = []
    for modul in module:
        fm = [f for f in fragen if f.get("modul") == modul]
        obj, fehler = listen.get(modul, (None, "Punkt-Liste pool/wissenspunkte/" + str(modul) + ".json fehlt"))
        kennungen = {}
        if fehler:
            raus.append(str(modul) + ": " + fehler)
        else:
            punkte = obj.get("punkte") if isinstance(obj, dict) else None
            if not isinstance(punkte, list) or not punkte:
                raus.append(modul + ": Punkt-Liste ohne 'punkte'")
                punkte = []
            if isinstance(obj, dict) and obj.get("modul") != modul:
                raus.append(modul + ": Punkt-Liste nennt modul " + json.dumps(obj.get("modul")))
            for p in punkte:
                pid = p.get("id") if isinstance(p, dict) else None
                if not isinstance(pid, str) or not pid.startswith(modul + "-"):
                    raus.append(modul + ": Punkt-Kennung " + json.dumps(pid) + " beginnt nicht mit " + modul + "-")
                    continue
                if pid in kennungen:
                    raus.append(modul + ": Punkt " + pid + " doppelt in der Liste")
                for k in ("titel", "inhalt"):
                    if not isinstance(p.get(k), str) or not p[k].strip():
                        raus.append(modul + ": Punkt " + pid + " ohne " + k)
                kennungen[pid] = 0
        if not fm:
            raus.append(str(modul) + ": Punkt-Liste, aber keine Frage im Modul")
        for f in fm:
            fid = f.get("id", "?")
            w = f.get("wissenspunkt")
            if w is None:
                raus.append(fid + ": wissenspunkt fehlt")
                continue
            if not isinstance(w, dict) or sorted(w.keys()) != ["id", "naehe"]:
                raus.append(fid + ": wissenspunkt braucht genau ein Objekt {id, naehe}")
                continue
            if w["naehe"] not in NAEHE:
                raus.append(fid + ": naehe " + json.dumps(w["naehe"]) + " (erlaubt kern/rand)")
            if w["id"] not in kennungen:
                raus.append(fid + ": Punkt " + json.dumps(w["id"]) + " steht nicht in der Liste von " + str(modul))
            else:
                kennungen[w["id"]] += 1
        for pid, n in sorted(kennungen.items()):
            if n == 0:
                raus.append(modul + ": Punkt " + pid + " ohne Frage")
    return raus, module


def pruefe(fragen, listen):
    """(zeile, rc): OK / BEFUND / STUMM – die erste Zeile wertet der Waechter 4e20 aus."""
    if not fragen:
        return "STUMM keine Fragen gelesen", 2
    raus, module = befunde(fragen, listen)
    if not raus:
        tp, vorgabe = typpunkte()
        for fid, pid, thema, teil, ziel, verf, n in thema_fehlend([f for f in fragen if f.get("modul") in module], tp, vorgabe):
            raus.append(fid + ": im eigenen Thema " + json.dumps(thema, ensure_ascii=False) + " (" + teil + ") " + f"{verf:g}"
                        + " von " + str(ziel) + " fuer " + pid + " (" + str(n) + " Gegenstueck(e))")
    if raus:
        return "BEFUND " + str(len(raus)) + ": " + " · ".join(raus[:8]) + (" …" if len(raus) > 8 else ""), 1
    n = sum(1 for f in fragen if f.get("modul") in module)
    np = sum(len(listen[m][0]["punkte"]) for m in module)
    return "OK " + str(n) + " Fragen in " + str(len(module)) + " Modul(en) " + ",".join(module) + ", " + str(np) + " Punkte", 0


# ------------------------------------------------------------------ Messen
def im_teil(f, teil):
    """Nachbau von `imTeil` (neu/src/kern/wichtigkeit.ts) fuer ap1/ap2."""
    w = f.get("wichtigkeit")
    if isinstance(w, dict) and isinstance(w.get(teil), (int, float)):
        return w[teil] > 0
    if teil == "ap1":
        return f.get("pruefungsteil") != "AP2"
    return f.get("pruefungsteil") == "AP2"


def thema_fehlend(fragen, tp, vorgabe):
    """Fragen, deren Ziel im eigenen Thema (engste Auswahl) nicht erreichbar ist:
    [(fid, punkt, thema, teil, ziel, verfuegbar, gegenstuecke)] – je Frage hoechstens eine Zeile (der schlechteste Teil)."""
    mit = [f for f in fragen if isinstance(f.get("wissenspunkt"), dict) and f["wissenspunkt"].get("naehe") in NAEHE]
    raus = []
    for x in mit:
        schlecht = None
        for teil in ("ap1", "ap2"):
            if not im_teil(x, teil):
                continue
            geg = [y for y in mit if y is not x and y.get("modul") == x.get("modul")
                   and y["wissenspunkt"]["id"] == x["wissenspunkt"]["id"] and y.get("thema") == x.get("thema")
                   and im_teil(y, teil)]
            verf = sum(tp.get(y.get("typ"), vorgabe) * NAEHE[y["wissenspunkt"]["naehe"]] for y in geg)
            ziel = max(2, tp.get(x.get("typ"), vorgabe))
            if verf < ziel and (schlecht is None or verf < schlecht[5]):
                schlecht = (x.get("id", "?"), x["wissenspunkt"]["id"], x.get("thema"), teil, ziel, verf, len(geg))
        if schlecht:
            raus.append(schlecht)
    return sorted(raus)


def gutschrift(punkte_typ, frage):
    return punkte_typ * NAEHE[frage["wissenspunkt"]["naehe"]]


def punkt_mass(eintraege):
    """eintraege: [(fid, typpunkte, naehe)] eines Punkts -> (erreichbar, je Frage (fid, ziel, verfuegbar), fehlend_mc)."""
    je = []
    for i, (fid, tp, _n) in enumerate(eintraege):
        verf = sum(t * NAEHE[n] for j, (_f, t, n) in enumerate(eintraege) if j != i)
        je.append((fid, max(2, tp), verf))
    erreichbar = sum(1 for _f, z, v in je if v >= z)
    # fehlend: so viele neue kern-Fragen mit 1 Typpunkt (mc), bis JEDE Frage des Punkts – auch die neuen – erreichbar ist
    neu = 0
    while True:
        e2 = eintraege + [("neu", 1, "kern")] * neu
        if all(sum(t * NAEHE[n] for j, (_f, t, n) in enumerate(e2) if j != i) >= max(2, tp)
               for i, (_f, tp, _n) in enumerate(e2)):
            break
        neu += 1
    return erreichbar, je, neu


def bericht(fragen, listen, modul):
    tp, vorgabe = typpunkte()
    fm = [f for f in fragen if f.get("modul") == modul and isinstance(f.get("wissenspunkt"), dict)]
    titel = {p["id"]: p["titel"] for p in listen[modul][0]["punkte"]}
    je = {}
    for f in fm:
        je.setdefault(f["wissenspunkt"]["id"], []).append((f["id"], tp.get(f.get("typ"), vorgabe), f["wissenspunkt"]["naehe"]))
    groessen = sorted(len(v) for v in je.values())
    zeilen = ["| Punkt | Titel | Fragen | kern | rand | Typpunkte (Fragen) | erreichbar | fehlend (mc-kern) |",
              "|---|---|---|---|---|---|---|---|"]
    summe_fehlend = 0
    fehlliste = []
    for pid in sorted(je, key=lambda k: (-len(je[k]), k)):
        e = je[pid]
        erreichbar, detail, fehlend = punkt_mass(e)
        summe_fehlend += fehlend
        kern = sum(1 for x in e if x[2] == "kern")
        tps = "/".join(str(x[1]) for x in sorted(e, key=lambda x: x[0]))
        zeilen.append("| " + pid + " | " + titel.get(pid, "?") + " | " + str(len(e)) + " | " + str(kern) + " | "
                      + str(len(e) - kern) + " | " + tps + " | " + str(erreichbar) + "/" + str(len(e)) + " | " + str(fehlend) + " |")
        if fehlend:
            offen = [fid + " (Ziel " + str(z) + ", da " + f"{v:g}" + ")" for fid, z, v in detail if v < z]
            fehlliste.append("- **" + pid + "** (" + titel.get(pid, "?") + "): " + str(fehlend)
                             + " neue kern-Frage(n) mit 1 Typpunkt; nicht erreichbar: " + ", ".join(offen))
    alle_er = sum(punkt_mass(e)[0] for e in je.values())
    tf = thema_fehlend(fm, tp, vorgabe)
    thema_zeilen = ["| Frage | Punkt | Thema | Teil | Gegenstücke | Gutschrift | Ziel |", "|---|---|---|---|---|---|---|"]
    thema_zeilen += ["| " + fid + " | " + pid + " | " + str(th) + " | " + teil + " | " + str(n) + " | " + f"{v:g}" + " | " + str(z) + " |"
                     for fid, pid, th, teil, z, v, n in tf]
    kopf = [
        "- Fragen im Modul mit Feld: " + str(len(fm)) + " · Punkte: " + str(len(je)),
        "- Fragen je Punkt: min " + str(groessen[0]) + " · Median " + f"{statistics.median(groessen):g}"
        + " · max " + str(groessen[-1]),
        "- Punkte mit nur 1 Frage: " + str(sum(1 for g in groessen if g == 1))
        + " · Punkte mit nur 1 kern-Frage: " + str(sum(1 for e in je.values() if sum(1 for x in e if x[2] == "kern") == 1)),
        "- Fragen, deren Gutschrift-Ziel aus den uebrigen Fragen ihres Punkts erreichbar ist: " + str(alle_er) + " von " + str(len(fm)),
        "- Fehlende Fragen (neue kern-Fragen mit 1 Typpunkt, bis jede Frage jedes Punkts erreichbar ist): " + str(summe_fehlend),
        "- Erreichbar im eigenen Thema (engste Auswahl: nur das Thema der Frage, ein Pruefungsteil): "
        + str(len(fm) - len(tf)) + " von " + str(len(fm)),
    ]
    return kopf, zeilen, fehlliste, summe_fehlend, len(fm), tf, thema_zeilen


# ------------------------------------------------------------------ Probe
def _q(fid, punkt="M99-a", naehe="kern", typ="mc", thema="T", w=None):
    f = {"id": fid, "modul": "M99", "typ": typ, "thema": thema}
    if w is not None:
        f["wichtigkeit"] = w
    if punkt is not None:
        f["wissenspunkt"] = {"id": punkt, "naehe": naehe}
    return f


def _liste(*ids):
    return {"M99": ({"modul": "M99", "punkte": [{"id": i, "titel": "T", "inhalt": "I"} for i in ids]}, None)}


def probe():
    faelle = [
        ("gueltig", [_q("M99-1"), _q("M99-2"), _q("M99-3")], _liste("M99-a"), "OK"),
        ("Feld fehlt an einer Frage", [_q("M99-1"), _q("M99-2", punkt=None)], _liste("M99-a"), "BEFUND"),
        ("naehe falsch", [_q("M99-1", naehe="mittel")], _liste("M99-a"), "BEFUND"),
        ("Kennung nicht in der Liste", [_q("M99-1", punkt="M99-x")], _liste("M99-a"), "BEFUND"),
        ("Punkt ohne Frage", [_q("M99-1")], _liste("M99-a", "M99-b"), "BEFUND"),
        ("Liste fehlt", [_q("M99-1")], {}, "BEFUND"),
        ("Kennung anderes Modul", [_q("M99-1", punkt="M98-a")], _liste("M99-a", "M98-a"), "BEFUND"),
        ("leerer Pool", [], {}, "STUMM"),
        ("Modul ohne Feld bleibt aussen vor", [{"id": "M98-1", "modul": "M98", "typ": "mc"}, _q("M99-1"), _q("M99-2"),
                                               _q("M99-3")], _liste("M99-a"), "OK"),
        # Regel 5: erreichbar im eigenen Thema
        ("Thema: Gegenstueck nur in anderem Thema", [_q("M99-1"), _q("M99-2"), _q("M99-3"), _q("M99-4", thema="U")],
         _liste("M99-a"), "BEFUND"),
        ("Thema: 2 mc kern reichen nicht (1 von 2)", [_q("M99-1"), _q("M99-2")], _liste("M99-a"), "BEFUND"),
        ("Thema: rand zaehlt halb (zuordnung rand 1 fuer mc, Ziel 2)", [_q("M99-1", typ="zuordnung", naehe="rand"),
                                                                         _q("M99-2")], _liste("M99-a"), "BEFUND"),
        ("Thema: freitext + zuordnung kern erreichen sich", [_q("M99-1", typ="freitext"), _q("M99-2", typ="zuordnung")],
         _liste("M99-a"), "OK"),
        ("Thema: Gegenstueck nur im anderen Teil", [_q("M99-1", w={"ap1": 2, "ap2": 2}), _q("M99-2", w={"ap1": 0, "ap2": 2}),
                                                    _q("M99-3", w={"ap1": 0, "ap2": 2})], _liste("M99-a"), "BEFUND"),
        ("Thema: Frage in keinem Teil zaehlt nicht als Fall", [_q("M99-1", w={"ap1": 0, "ap2": 0}), _q("M99-2", typ="zuordnung"),
                                                               _q("M99-3", typ="zuordnung")], _liste("M99-a"), "OK"),
    ]
    ok = 0
    for name, fr, li, soll in faelle:
        ist = pruefe(fr, li)[0].split(" ")[0]
        print(("ok   " if ist == soll else "ROT  ") + name + ": soll " + soll + ", ist " + ist)
        ok += ist == soll
    # Erreichbarkeit mit bekannter Antwort
    mass = [
        ("2 mc kern: Ziel 2, da 1 -> 1 neue", [("a", 1, "kern"), ("b", 1, "kern")], (0, 1)),
        ("3 mc kern: alle erreichbar", [("a", 1, "kern"), ("b", 1, "kern"), ("c", 1, "kern")], (3, 0)),
        ("erklaeren 3 + 2 mc: Ziel 3 da 2", [("a", 3, "kern"), ("b", 1, "kern"), ("c", 1, "kern")], (2, 1)),
        ("rand zaehlt halb", [("a", 1, "kern"), ("b", 2, "rand"), ("c", 2, "rand")], (3, 0)),
        ("eine Frage allein", [("a", 1, "kern")], (0, 2)),
    ]
    for name, e, soll in mass:
        er, _d, fe = punkt_mass(e)
        print(("ok   " if (er, fe) == soll else "ROT  ") + name + ": soll " + str(soll) + ", ist " + str((er, fe)))
        ok += (er, fe) == soll
    tp, vorgabe = typpunkte()
    tp_ok = tp.get("mc") == 1 and tp.get("erklaeren") == 3 and tp.get("zuordnung") == 2 and vorgabe == 1
    print(("ok   " if tp_ok else "ROT  ") + "Typpunkte aus fragetypen.ts (mc 1, zuordnung 2, erklaeren 3, Vorgabe 1)")
    ok += tp_ok
    n = len(faelle) + len(mass) + 1
    print(("PROBE OK " if ok == n else "PROBE ROT ") + str(ok) + "/" + str(n))
    return 0 if ok == n else 1


def main(argv):
    if not argv or argv[0] == "--probe":
        return probe()
    if argv[0] == "--pruefe":
        zeile, rc = pruefe(pool_fragen(), punkt_listen())
        print(zeile)
        return rc
    if argv[0] == "--bericht":
        listen = punkt_listen()
        for modul in (argv[1:] or sorted(listen)):
            kopf, zeilen, fehl, _s, _n, tf, thema_zeilen = bericht(pool_fragen(), listen, modul)
            print("## " + modul + "\n")
            print("\n".join(kopf) + "\n")
            print("\n".join(zeilen) + "\n")
            print("Fehlende Fragen:\n" + ("\n".join(fehl) if fehl else "- keine"))
            print("\nNicht erreichbar im eigenen Thema:\n" + ("\n".join(thema_zeilen) if tf else "- keine"))
        return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
