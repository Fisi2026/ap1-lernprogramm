#!/usr/bin/env python3
"""tools/wichtigkeit.py – Pool-Feld `wichtigkeit` (Ebel 0-3 je Pruefungsteil) setzen und bewachen (A27, 30.11.2026).

WARUM ES DAS GIBT: E083/E084 bewerten jede Frage je Pruefungsteil nach Ebel (3 essenziell, 2 wichtig, 1 ergaenzend,
0 im Teil nicht relevant), Massstab Pruefungskatalog ZPA 2024. Die Werte entstehen in den Qualitaetsrunden als Tabelle
in `docs/befunde/QUALITAET_<modul>.md` (Block BEWERTUNG-START/-ENDE); dieses Werkzeug traegt sie in den Pool ein und
prueft die Querregeln, die ein JSON-Schema nicht ausdruecken kann. Die WIRKUNG (Ziehung, Bereitschaft) steht allein in
`neu/src/kern/wichtigkeit.ts`.

REGELN (--pruefe, Nutzer-Entscheide 30.11.2026, BUILD_LOG 326):
  1. Form: genau {ap1, ap2, grund}; ap1/ap2 ganze Zahlen 0-3 (kein bool); grund nichtleerer Text.
  2. Nicht ap1 = ap2 = 0 – so eine Frage gehoert auf die Loeschliste (E084: „fraglich“ ist kein Skalenwert).
  3. Passt zu `pruefungsteil` (E084 Punkt 5, abgeleitet nur wo gesetzt): ap1 > 0 -> AP1, sonst AP2. Ein Widerspruch
     (z. B. pruefungsteil AP1, aber ap1 = 0) ist ein Befund – die App wuerde die Frage im Teil anders ziehen, als
     `pruefungsteil` (Gebiets-Waechter 4e2b3, Tagesserie, Markiert) es annimmt.

SETZEN (--setze): Rohtext-Einschub wie `frage_loeschen.py` – nie json.load/json.dump auf Pool-Dateien (regeln/pool.md).
  Der Block wird in der Form von `json.dump(indent=2)` direkt hinter die Zeile `"pruefungsteil"` geschrieben, damit ein
  spaeteres `apply_batch.py` ihn nicht umformatiert. Zusicherungen VOR dem Schreiben: jede ID genau einmal im Pool, die
  Zeile `"pruefungsteil"` genau einmal im Element, danach parst die Datei und jedes Objekt ist GENAU das alte plus
  `wichtigkeit` (Gegenprobe ueber die geparsten Objekte). Schon gleich gesetzt -> uebersprungen; anders gesetzt -> Abbruch.
  grund = „ZPA 2024: <Katalog-Spalte>“; Spalte „–“ -> „nicht im Katalog: <Begriff>“ (Begriff = Thema der Frage oder
  `--begriff ID=Text`). Zeilen mit Vorschlag L (geloescht) werden uebersprungen.

Aufruf:
    python3 tools/wichtigkeit.py --probe                     # Faelle mit bekannter Antwort (regeln/messen.md 11.10.)
    python3 tools/wichtigkeit.py --pruefe                    # OK <n> bewertet von <N> | BEFUND … | STUMM
    python3 tools/wichtigkeit.py --stand                     # Verteilung je Modul und Teil
    python3 tools/wichtigkeit.py --setze docs/befunde/QUALITAET_M05.md [--begriff M05-105=Stichprobe] [--trocken]
"""
import glob
import json
import os
import re
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POOL = os.path.join(WURZEL, "pool")
FELDER = ("ap1", "ap2", "grund")


class Abbruch(Exception):
    pass


# ------------------------------------------------------------------ Pruefen

def befunde_frage(f):
    """Liste der Befunde einer Frage (leer = in Ordnung oder unbewertet)."""
    if "wichtigkeit" not in f:
        return []
    w = f["wichtigkeit"]
    fid = f.get("id", "?")
    if not isinstance(w, dict) or sorted(w.keys()) != sorted(FELDER):
        return [fid + ": wichtigkeit braucht genau ap1, ap2, grund"]
    raus = []
    for k in ("ap1", "ap2"):
        v = w[k]
        if isinstance(v, bool) or not isinstance(v, int) or not 0 <= v <= 3:
            raus.append(fid + ": " + k + " = " + json.dumps(v) + " (erlaubt 0-3)")
    if not isinstance(w["grund"], str) or not w["grund"].strip():
        raus.append(fid + ": grund fehlt (Katalogstelle oder 'nicht im Katalog: <Begriff>')")
    if raus:
        return raus
    if w["ap1"] == 0 and w["ap2"] == 0:
        return [fid + ": ap1 = ap2 = 0 – gehoert auf die Loeschliste (E084)"]
    soll = "AP1" if w["ap1"] > 0 else "AP2"
    if f.get("pruefungsteil") != soll:
        return [fid + ": pruefungsteil " + str(f.get("pruefungsteil")) + ", aus wichtigkeit folgt " + soll
                + " (ap1=" + str(w["ap1"]) + ", ap2=" + str(w["ap2"]) + ")"]
    return []


def pruefe(fragen):
    """(zeile, rc): OK / BEFUND / STUMM – die erste Zeile wertet der Waechter 4e19 aus."""
    if not fragen:
        return "STUMM keine Fragen gelesen", 2
    bewertet = [f for f in fragen if "wichtigkeit" in f]
    raus = [b for f in fragen for b in befunde_frage(f)]
    if raus:
        return "BEFUND " + str(len(raus)) + ": " + " · ".join(raus[:8]) + (" …" if len(raus) > 8 else ""), 1
    return "OK " + str(len(bewertet)) + " bewertet von " + str(len(fragen)) + " Fragen", 0


def pool_fragen():
    alle = []
    for p in sorted(glob.glob(os.path.join(POOL, "pool_m*.json"))):
        with open(p, encoding="utf-8") as h:
            roh = json.load(h)            # nur LESEN – geschrieben wird ausschliesslich per Rohtext (setze)
        liste = roh if isinstance(roh, list) else roh.get("fragen", roh.get("items", []))
        alle.extend(x for x in liste if isinstance(x, dict))
    return alle


def stand(fragen):
    zeilen = {}
    for f in fragen:
        w = f.get("wichtigkeit")
        m = f.get("modul", "?")
        z = zeilen.setdefault(m, {"n": 0, "b": 0, "ap1": [0] * 4, "ap2": [0] * 4})
        z["n"] += 1
        if isinstance(w, dict):
            z["b"] += 1
            for k in ("ap1", "ap2"):
                if isinstance(w.get(k), int) and 0 <= w[k] <= 3:
                    z[k][w[k]] += 1
    for m in sorted(zeilen):
        z = zeilen[m]
        print(m, "bewertet", z["b"], "von", z["n"], "· AP1 0/1/2/3", "/".join(map(str, z["ap1"])),
              "· AP2 0/1/2/3", "/".join(map(str, z["ap2"])))


# ------------------------------------------------------------------ Setzen

def _elemente(text):
    """(start, ende, objekt) je Element des obersten Arrays (wie frage_loeschen.py)."""
    dec = json.JSONDecoder()
    i = text.index("[") + 1
    raus = []
    n = len(text)
    while True:
        while i < n and text[i] in " \t\r\n,":
            i += 1
        if i >= n:
            raise Abbruch("Array nicht geschlossen")
        if text[i] == "]":
            return raus
        obj, ende = dec.raw_decode(text, i)
        raus.append((i, ende, obj))
        i = ende


ZEILE_TEIL = re.compile(r'(?m)^([ \t]*)"pruefungsteil": "AP[12]",[ \t]*(?=\r?$)')   # Zeilenende bleibt stehen


def block(einzug, w, nl):
    inner = einzug + "  "
    return nl.join([einzug + '"wichtigkeit": {', inner + '"ap1": ' + str(w["ap1"]) + ",",
                    inner + '"ap2": ' + str(w["ap2"]) + ",", inner + '"grund": ' + json.dumps(w["grund"], ensure_ascii=False),
                    einzug + "},"])


def setze_text(text, werte):
    """werte: {id: {ap1, ap2, grund}}. Gibt (neuer_text, gesetzt, uebersprungen) zurueck; prueft alles vor der Rueckgabe."""
    nl = "\r\n" if "\r\n" in text else "\n"
    el = _elemente(text)
    stuecke, pos, gesetzt, gleich = [], 0, [], []
    for (a, e, o) in el:
        fid = o.get("id") if isinstance(o, dict) else None
        if fid not in werte:
            continue
        w = werte[fid]
        if "wichtigkeit" in o:
            if o["wichtigkeit"] == w:
                gleich.append(fid)
                continue
            raise Abbruch(fid + ": wichtigkeit schon anders gesetzt (" + json.dumps(o["wichtigkeit"], ensure_ascii=False) + ")")
        stueck = text[a:e]
        treffer = list(ZEILE_TEIL.finditer(stueck))
        if len(treffer) != 1:
            raise Abbruch(fid + ': Zeile "pruefungsteil" ' + str(len(treffer)) + "x im Element (erwartet genau 1)")
        t = treffer[0]
        ende_zeile = a + t.end()
        stuecke.append(text[pos:ende_zeile])
        stuecke.append(nl + block(t.group(1), w, nl))
        pos = ende_zeile
        gesetzt.append(fid)
    stuecke.append(text[pos:])
    neu = "".join(stuecke)
    # Gegenprobe ueber die geparsten Objekte: genau das alte plus `wichtigkeit`, Reihenfolge und Rest unveraendert.
    alt_obj = [o for (_, _, o) in el]
    neu_obj = [o for (_, _, o) in _elemente(neu)]
    if len(alt_obj) != len(neu_obj):
        raise Abbruch("Gegenprobe: Elementzahl " + str(len(alt_obj)) + " -> " + str(len(neu_obj)))
    for ao, no in zip(alt_obj, neu_obj):
        soll = dict(ao)
        if isinstance(ao, dict) and ao.get("id") in gesetzt:
            soll["wichtigkeit"] = werte[ao["id"]]
        if soll != no:
            raise Abbruch("Gegenprobe: " + str(ao.get("id") if isinstance(ao, dict) else "?") + " weicht ab")
    json.loads(neu)
    return neu, gesetzt, gleich


def lies_tabelle(pfad):
    """Zeilen des Blocks BEWERTUNG-START/-ENDE: id|E1|E2|F1|F2|V|Katalog|Befund."""
    with open(pfad, encoding="utf-8") as h:
        text = h.read()
    m = re.search(r"<!-- BEWERTUNG-START.*?-->(.*?)<!-- BEWERTUNG-ENDE -->", text, re.DOTALL)
    if not m:
        raise Abbruch(pfad + ": Block BEWERTUNG-START/-ENDE fehlt")
    zeilen = []
    for z in m.group(1).splitlines():
        sp = [s.strip() for s in z.strip().strip("|").split("|")]
        if len(sp) < 7 or not re.match(r"^M0[1-9]-\d{3}$", sp[0]):
            continue
        zeilen.append({"id": sp[0], "ap1": int(sp[1]), "ap2": int(sp[2]), "v": sp[5], "katalog": sp[6]})
    if not zeilen:
        raise Abbruch(pfad + ": keine Zeilen im Block")
    return zeilen


def grund_aus(katalog, begriff):
    k = katalog.strip()
    if k in ("–", "-", ""):
        return "nicht im Katalog: " + begriff
    return "ZPA 2024: " + k


def setze(pfad, begriffe, trocken):
    zeilen = lies_tabelle(pfad)
    fragen = {f["id"]: f for f in pool_fragen()}
    werte = {}
    for z in zeilen:
        if z["v"] == "L":
            if z["id"] in fragen:
                raise Abbruch(z["id"] + ": steht auf der Loeschliste (V = L), ist aber noch im Pool")
            continue
        if z["id"] not in fragen:
            raise Abbruch(z["id"] + ": nicht im Pool")
        begriff = begriffe.get(z["id"], fragen[z["id"]].get("thema", ""))
        werte[z["id"]] = {"ap1": z["ap1"], "ap2": z["ap2"], "grund": grund_aus(z["katalog"], begriff)}
    # Regeln VOR dem Schreiben: jede neue Frage muss --pruefe bestehen.
    fehler = [b for i, w in werte.items() for b in befunde_frage(dict(fragen[i], wichtigkeit=w))]
    if fehler:
        raise Abbruch("Werte verletzen die Regeln: " + " · ".join(fehler))
    gesamt_gesetzt, gesamt_gleich = [], []
    neue_texte = {}
    for p in sorted(glob.glob(os.path.join(POOL, "pool_m*.json"))):
        with open(p, encoding="utf-8", newline="") as h:
            text = h.read()
        neu, gesetzt, gleich = setze_text(text, werte)
        gesamt_gesetzt += gesetzt
        gesamt_gleich += gleich
        if gesetzt:
            neue_texte[p] = neu
    fehlt = sorted(set(werte) - set(gesamt_gesetzt) - set(gesamt_gleich))
    if fehlt:
        raise Abbruch("nicht gefunden: " + ", ".join(fehlt))
    doppelt = len(gesamt_gesetzt) + len(gesamt_gleich) - len(werte)
    if doppelt:
        raise Abbruch(str(doppelt) + " ID(s) mehrfach im Pool")
    if not trocken:
        for p, neu in neue_texte.items():
            with open(p, "w", encoding="utf-8", newline="") as h:
                h.write(neu)
    print(("TROCKEN " if trocken else "") + "gesetzt " + str(len(gesamt_gesetzt)) + ", schon gleich "
          + str(len(gesamt_gleich)) + ", Dateien " + ", ".join(os.path.basename(p) for p in sorted(neue_texte)))


# ------------------------------------------------------------------ Probe

def probe():
    """Faelle mit bekannter Antwort – darunter rote. rc 0 nur, wenn jeder Fall richtig benannt wird."""
    basis = {"id": "M05-001", "pruefungsteil": "AP1", "modul": "M05", "thema": "PDCA & KVP"}
    def mit(w, **x):
        return dict(basis, wichtigkeit=w, **x)
    ok = {"ap1": 3, "ap2": 2, "grund": "ZPA 2024: T1-05.02"}
    faelle = [
        ("unbewertet", dict(basis), True),
        ("in Ordnung", mit(ok), True),
        ("Hoechstwert 3/3", mit({"ap1": 3, "ap2": 3, "grund": "x"}), True),
        ("AP2-Frage 0/3", mit({"ap1": 0, "ap2": 3, "grund": "x"}, pruefungsteil="AP2"), True),
        ("ap1 = 4", mit(dict(ok, ap1=4)), False),
        ("ap2 = -1", mit(dict(ok, ap2=-1)), False),
        ("ap1 als bool", mit(dict(ok, ap1=True)), False),
        ("ap1 als Text", mit(dict(ok, ap1="3")), False),
        ("grund leer", mit(dict(ok, grund="  ")), False),
        ("grund fehlt", mit({"ap1": 3, "ap2": 2}), False),
        ("Zusatzfeld", mit(dict(ok, note="x")), False),
        ("0/0", mit({"ap1": 0, "ap2": 0, "grund": "x"}), False),
        ("AP1, aber ap1 = 0", mit({"ap1": 0, "ap2": 3, "grund": "x"}), False),
        ("AP2, aber ap1 = 2", mit({"ap1": 2, "ap2": 3, "grund": "x"}, pruefungsteil="AP2"), False),
        ("Umlaut im grund", mit(dict(ok, grund="nicht im Katalog: Qualitätskosten")), True),
    ]
    fehl = 0
    for name, f, soll_ok in faelle:
        ist_ok = not befunde_frage(f)
        if ist_ok != soll_ok:
            fehl += 1
            print("FALSCH", name, "erwartet", "ok" if soll_ok else "Befund", "->", befunde_frage(f))
    # pruefe(): leer -> STUMM, Befund -> rc 1
    if pruefe([])[1] != 2 or pruefe([mit({"ap1": 0, "ap2": 0, "grund": "x"})])[1] != 1 or pruefe([mit(ok)])[1] != 0:
        fehl += 1
        print("FALSCH pruefe(): STUMM/BEFUND/OK")
    # setze_text: Einschub in Form von json.dump(indent=2), Rest Byte fuer Byte gleich, Abbruch-Faelle
    roh = json.dumps([basis, dict(basis, id="M05-002")], ensure_ascii=False, indent=2) + "\n"
    neu, gesetzt, _ = setze_text(roh, {"M05-002": ok})
    erwartet = json.dumps([basis, {"id": "M05-002", "pruefungsteil": "AP1", "wichtigkeit": ok, "modul": "M05",
                                   "thema": "PDCA & KVP"}], ensure_ascii=False, indent=2) + "\n"
    if gesetzt != ["M05-002"] or neu != erwartet:
        fehl += 1
        print("FALSCH setze_text: Form weicht von json.dump(indent=2) ab")
    crlf = roh.replace("\n", "\r\n")
    if setze_text(crlf, {"M05-002": ok})[0] != erwartet.replace("\n", "\r\n"):
        fehl += 1
        print("FALSCH setze_text: CRLF-Datei nicht in CRLF ergaenzt")
    if setze_text(neu, {"M05-002": ok})[1:] != ([], ["M05-002"]):
        fehl += 1
        print("FALSCH setze_text: gleich gesetzt muss uebersprungen werden")
    for name, text, werte in [
        ("anders gesetzt", neu, {"M05-002": dict(ok, ap1=1)}),
        ("ohne pruefungsteil-Zeile", roh.replace('"pruefungsteil": "AP1",', '"x": 1,'), {"M05-002": ok}),
    ]:
        try:
            setze_text(text, werte)
            fehl += 1
            print("FALSCH setze_text: kein Abbruch bei", name)
        except Abbruch:
            pass
    n = len(faelle) + 6
    print(("PROBE OK " if not fehl else "PROBE ROT ") + str(n - fehl) + "/" + str(n))
    return 0 if not fehl else 1


def main(argv):
    if not argv or argv[0] in ("-h", "--help"):
        print(__doc__)
        return 0
    try:
        if argv[0] == "--probe":
            return probe()
        if argv[0] == "--pruefe":
            zeile, rc = pruefe(pool_fragen())
            print(zeile)
            return rc
        if argv[0] == "--stand":
            stand(pool_fragen())
            return 0
        if argv[0] == "--setze" and len(argv) >= 2:
            begriffe, trocken = {}, False
            rest = argv[2:]
            i = 0
            while i < len(rest):
                if rest[i] == "--trocken":
                    trocken = True
                elif rest[i] == "--begriff" and i + 1 < len(rest) and "=" in rest[i + 1]:
                    k, v = rest[i + 1].split("=", 1)
                    begriffe[k] = v
                    i += 1
                else:
                    raise Abbruch("unbekannt: " + rest[i])
                i += 1
            setze(os.path.join(WURZEL, argv[1]) if not os.path.isabs(argv[1]) else argv[1], begriffe, trocken)
            return 0
    except Abbruch as e:
        print("ABBRUCH " + str(e))
        return 3
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
