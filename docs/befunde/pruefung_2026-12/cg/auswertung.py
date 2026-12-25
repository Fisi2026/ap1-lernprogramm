#!/usr/bin/env python3
"""auswertung.py - CG11: Antworten verblinden und rechnen (AUFTRAG.md Abschnitt 12).

  python3 cg/auswertung.py blind <ordner>    schreibt <ordner>/urteil/teil_1..6.md (fuer den Beurteiler), <ordner>/schluessel.json (nicht zeigen)
                                             und <ordner>/zweit/zweit.md (40 zufaellige Antworten fuer den zweiten Beurteiler)
  python3 cg/auswertung.py eintragen <ordner>  Urteile beider Beurteiler mit Schluessel nach cg/urteile.json
  python3 cg/auswertung.py rechnen           Tabellen aus laeufe_CG*.jsonl und urteile.json
"""
import json
import pathlib
import random
import re
import statistics as st
import sys

HIER = pathlib.Path(__file__).resolve().parent
START = 20261225
NENNT = re.compile(r"codegraph|`?callers`?-Ausgabe", re.I)
METHODE = re.compile(r"^\W*(Geprüft|Gemessen|Gesucht|Gefunden|Textsuche|Grundlage|Quelle)\b.*\b(grep|Textsuche|Importsuche|Lesen|Suche)\b", re.I | re.S)


def fragen():
    return {f["nr"]: f for f in json.loads((HIER / "fragen.json").read_text(encoding="utf-8"))["fragen"]}


def laeufe(pakete):
    aus = []
    for n in pakete:
        for z in (HIER / f"laeufe_CG{n}.jsonl").read_text(encoding="utf-8").splitlines():
            aus.append({"paket": n, **json.loads(z)})
    return aus


def saeubern(t):
    """Saetze entfernen, die das Werkzeug oder den Suchweg nennen; Ordnernamen der Kopien entfernen."""
    t = re.sub(r"\s*\((?:per|mit) `?grep[^()]*(?:\([^()]*\))?[^()]*\)", "", t, flags=re.I)
    t = re.sub(r", laut Grep über `<ziel>/ohne`", "", t)
    t = re.sub(r"\(?Pfade relativ zu `<ziel>/(?:mit|ohne)`\.?\)?", "", t)
    zeilen = []
    for zeile in t.split("\n"):
        saetze = re.split(r"(?<=[.!?])\s+(?=[A-ZÄÖÜ`*(])", zeile)
        neu = " ".join(s for s in saetze if not NENNT.search(s) and not METHODE.search(s))
        if neu.strip() or not zeile.strip():
            zeilen.append(neu)
    return re.sub(r"\n{3,}", "\n\n", re.sub(r"<ziel>/(?:mit|ohne)/?", "", "\n".join(zeilen))).strip()


def blind(ziel):
    z = random.Random(START)
    f, l = fragen(), laeufe([2, 3, 4, 5, 6, 7, 10])
    codes = z.sample(range(1000, 9999), len(l))
    schluessel, je = {}, {}
    for c, x in zip(codes, l):
        schluessel[f"A{c}"] = {k: x[k] for k in ("paket", "frage", "art", "lauf")}
        je.setdefault(x["frage"], []).append((f"A{c}", saeubern(x["antwort"])))
    def block(nr, liste):
        q = f[nr]
        kern = "\n".join(f"{i}. {k}" for i, k in enumerate(q["kern"], 1))
        falle = f"\nFalle: {q['falle']}" if q.get("falle") else ""
        return f"# Frage {nr}\n{q['frage']}\n\nLösung: {q['loesung']}\n\nKernpunkte:\n{kern}{falle}\n\n" + "".join(f"## {c}\n{t}\n\n" for c, t in liste)
    for d in ("urteil", "zweit"):
        (ziel / d).mkdir(parents=True, exist_ok=True)
    for x in je.values():
        z.shuffle(x)
    for n in range(6):
        (ziel / "urteil" / f"teil_{n + 1}.md").write_text("".join(block(q, je[q]) for q in range(n * 5 + 1, n * 5 + 6)), encoding="utf-8")
    wahl = set(z.sample(sorted(schluessel), 40))
    (ziel / "zweit" / "zweit.md").write_text("".join(block(q, t) for q in sorted(je) if (t := [y for y in je[q] if y[0] in wahl])), encoding="utf-8")
    (ziel / "schluessel.json").write_text(json.dumps(schluessel), encoding="utf-8")
    print(len(l), "Antworten,", len(wahl), "fuer die Nachpruefung")


def eintragen(ziel):
    k = json.loads((ziel / "schluessel.json").read_text(encoding="utf-8"))
    lies = lambda d: {x["id"]: x for p in sorted((ziel / d).glob("*.jsonl")) for x in map(json.loads, p.read_text(encoding="utf-8").splitlines())}
    eins, zwei = lies("urteil"), lies("zweit")
    if set(eins) != set(k) or len(zwei) != 40 or not set(zwei) <= set(k):
        sys.exit(f"ROT: Urteile {len(eins)} von {len(k)}, zweite {len(zwei)} von 40")
    aus = [{**k[i], "urteil": eins[i]["urteil"], "grund": eins[i]["grund"], **({"zweit": zwei[i]["urteil"], "zweit_grund": zwei[i]["grund"]} if i in zwei else {})} for i in k]
    (HIER / "urteile.json").write_text("[\n" + ",\n".join(json.dumps(x, ensure_ascii=False) for x in aus) + "\n]\n", encoding="utf-8")
    print(len(aus), "Urteile")


def pct(mit, ohne):
    return (mit / ohne - 1) * 100


def tokentabelle(titel, l, art_von):
    je = {}
    for x in l:
        je.setdefault(x["frage"], {"mit": [], "ohne": []})[x["art"]].append(x)
    zeilen = []
    for nr, d in sorted(je.items()):
        m, o = ([y["tokens"] for y in d[a]] for a in ("mit", "ohne"))
        zeilen.append({"nr": nr, "art": art_von(nr), "u": pct(st.median(m), st.median(o)), "abs": st.median(m) - st.median(o),
                       "streu": [(max(t) - min(t)) / st.median(t) * 100 for t in (m, o)], "getrennt": max(m) < min(o) or min(m) > max(o),
                       "auf": st.median(y["aufrufe"] for y in d["mit"]) - st.median(y["aufrufe"] for y in d["ohne"]), "benutzt": sum(y["codegraph"] for y in d["mit"])})
    gruppen = {}
    for z in zeilen:
        gruppen.setdefault(z["art"], []).append(z)
    print(f"\n== {titel}")
    def zeile(name, g):
        u = [z["u"] for z in g]
        print(f"{name:12} n={len(g):2} Median {st.median(u):+6.1f} % Spanne {min(u):+.1f} bis {max(u):+.1f} | Tokens {st.median(z['abs'] for z in g):+.0f} | sparsamer {sum(x < 0 for x in u)}/{len(g)}"
              f" | klar getrennt weniger {sum(z['getrennt'] and z['u'] < 0 for z in g)} mehr {sum(z['getrennt'] and z['u'] > 0 for z in g)} | Streuung mit/ohne {st.median(z['streu'][0] for z in g):.1f}/{st.median(z['streu'][1] for z in g):.1f} % | Aufrufe {st.median(z['auf'] for z in g):+.1f}")
    for a, g in gruppen.items():
        zeile(a, g)
    return zeilen, zeile


def rechnen():
    f = fragen()
    sonnet = laeufe([2, 3, 4, 5, 6, 7])
    zeilen, zeile = tokentabelle("Fragen, Sonnet", sonnet, lambda n: f[n]["art"])
    code = [z for z in zeilen if z["art"] != "gegenprobe"]
    zeile("CODE gesamt", code)
    zeile("benutzt 3/3", [z for z in code if z["benutzt"] == 3])
    boden = min(x["tokens"] for x in sonnet)
    netto = []
    for z in code:
        m, o = (st.median(x["tokens"] - boden for x in sonnet if x["frage"] == z["nr"] and x["art"] == a) for a in ("mit", "ohne"))
        netto.append((m, o))
    print(f"kleinster Lauf {boden}; Summe der Mediane Code mit/ohne {pct(sum(a for a, _ in netto) + 24 * boden, sum(b for _, b in netto) + 24 * boden):+.1f} %, ohne Grundanteil {pct(sum(a for a, _ in netto), sum(b for _, b in netto)):+.1f} %")
    auf = laeufe([8, 9])
    zeilen, zeile = tokentabelle("Aufgaben, Sonnet", auf, lambda n: "aufgabe")
    for a in ("mit", "ohne"):
        t = [x for x in auf if x["art"] == a]
        print(a, "verborgener Test gruen", sum(x["pruefung"]["verborgen"] == "gruen" for x in t), "von", len(t), "| tsc", sum(x["pruefung"]["tsc"] == "gruen" for x in t), "| betroffene Tests", sum(x["pruefung"]["betroffene Tests"] == "gruen" for x in t))
    zeilen, zeile = tokentabelle("Opus", laeufe([10]), lambda n: "opus")
    if not (HIER / "urteile.json").exists():
        return
    u = json.loads((HIER / "urteile.json").read_text(encoding="utf-8"))
    print("\n== Richtigkeit (richtig/teilweise/falsch)")
    gruppe = lambda x: "Opus" if x["paket"] == 10 else ("Gegenprobe" if f[x["frage"]]["art"] == "gegenprobe" else "Code")
    for g in ("Code", "Gegenprobe", "Opus"):
        for a in ("mit", "ohne"):
            t = [x["urteil"] for x in u if gruppe(x) == g and x["art"] == a]
            print(f"{g:10} {a:5}", "/".join(str(t.count(w)) for w in ("richtig", "teilweise", "falsch")), "von", len(t))
    for a in ("wo", "wer", "ablauf", "bricht"):
        print(a, {b: "/".join(str(sum(x["urteil"] == w for x in u if x["paket"] != 10 and f[x["frage"]]["art"] == a and x["art"] == b)) for w in ("richtig", "teilweise", "falsch")) for b in ("mit", "ohne")})
    print("je Frage nicht richtig (Sonnet) mit/ohne:", {n: [sum(x["urteil"] != "richtig" for x in u if x["frage"] == n and x["paket"] != 10 and x["art"] == b) for b in ("mit", "ohne")] for n in f
                                                 if any(x["urteil"] != "richtig" for x in u if x["frage"] == n and x["paket"] != 10)})
    zw = [x for x in u if "zweit" in x]
    ab = [x for x in zw if x["zweit"] != x["urteil"]]
    print("Nachpruefung:", len(zw), "davon abweichend", len(ab))
    for x in ab:
        print("  ", x["paket"], x["frage"], x["art"], x["lauf"], x["urteil"], "->", x["zweit"], "|", x["grund"], "||", x["zweit_grund"])


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) == 2 and a[0] in ("blind", "eintragen"):
        {"blind": blind, "eintragen": eintragen}[a[0]](pathlib.Path(a[1]))
    elif a == ["rechnen"]:
        rechnen()
    else:
        sys.exit(__doc__)
