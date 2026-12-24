#!/usr/bin/env python3
"""freigabe_bau.py - baut freigabe.html aus aenderungen.txt, offen.md, zweitpruefung.txt, Pool und freigabe_texte.json.

  python3 freigabe_bau.py [Bilderordner]   ohne Ordner bleiben die Bilder der vorhandenen freigabe.html
Bricht ab, wenn eine Zeile aus offen.md keinem Entscheid und nicht "erledigt" zugeordnet ist.
"""
import base64
import collections
import html
import json
import os
import re
import sys

HIER = os.path.dirname(os.path.abspath(__file__))
WURZEL = os.path.join(HIER, "..", "..", "..")
ZIEL = os.path.join(HIER, "freigabe.html")
AMPEL = {"gruen": "Grün", "gelb": "Gelb", "rot": "Rot"}
FRAGE = re.compile(r"M\d\d-\d+|FALL-\d+[a-z]?")


def lies(name):
    with open(os.path.join(HIER, name), encoding="utf-8") as f:
        return f.read()


def tabelle(name):
    return [z.split("\t") for z in lies(name).rstrip("\n").split("\n")][1:]


def nummern(s):
    n = []
    for t in s.split(","):
        a, _, b = t.partition("-")
        n += range(int(a), int(b or a) + 1)
    return n


def pool():
    """ID -> Frage; Teilaufgaben der Faelle als FALL-01a usw."""
    d, ordner = {}, os.path.join(WURZEL, "pool")

    def geh(o):
        if isinstance(o, dict):
            if isinstance(o.get("id"), str) and ("typ" in o or "teilaufgaben" in o):
                d[o["id"]] = o
                for i, t in enumerate(o.get("teilaufgaben", [])):
                    d[o["id"] + "abcdefgh"[i]] = dict(t, szenario=o.get("szenario", ""), titel=o.get("titel", ""))
            else:
                for v in o.values():
                    geh(v)
        elif isinstance(o, list):
            for v in o:
                geh(v)
    for n in sorted(os.listdir(ordner)):
        if n.endswith(".json"):
            with open(os.path.join(ordner, n), encoding="utf-8") as f:
                geh(json.load(f))
    return d


def kurz(v):
    if isinstance(v, dict):
        return " · ".join(f"{k}: {kurz(x)}" for k, x in v.items() if k not in ("id", "svg", "begriffe") and x not in ("", None, []))
    if isinstance(v, list):
        return " | ".join(kurz(x) for x in v)
    return str(v)


def fragetext(q):
    """Ganze Frage in ihrer heutigen Fassung als lesbarer Text."""
    if not q:
        return ""
    z = []
    if q.get("titel"):
        z += ["Fall: " + q["titel"], q.get("szenario", ""), ""]
    z.append(q.get("frage", ""))
    richtig = {q["loesungIndex"]} if "loesungIndex" in q else set(q.get("loesungIndizes", []))
    if "optionen" in q:
        z += [("✓ " if i in richtig else "– ") + str(o) for i, o in enumerate(q["optionen"])]
    for i, lue in enumerate(q.get("luecken", []), 1):
        if isinstance(lue, dict) and isinstance(lue.get("optionen"), list) and isinstance(lue.get("loesung"), int):
            z.append(f"Lücke {i}: ✓ {lue['optionen'][lue['loesung']]} (Auswahl: {', '.join(map(str, lue['optionen']))})")
        else:
            z.append(f"Lücke {i}: {kurz(lue)}")
    for k in ("paare", "extra", "aussagen", "schritte", "schritt1", "schritt2", "zwischen", "ergebnis", "musterweg", "zeilen", "fehlerZeile", "aufgaben", "vorgaenge", "soll", "loesung", "musterloesung"):
        if q.get(k) not in (None, "", []):
            v = q[k]
            z.append(k[0].upper() + k[1:] + ":")
            z += ["  " + kurz(x) for x in v] if isinstance(v, list) else ["  " + kurz(v)]
    if q.get("erklaerungKurz"):
        z.append("Erklärung: " + kurz(q["erklaerungKurz"]))
    return "\n".join(z)


def modul(x):
    """Modul aus der Spalte ID; '' = keins"""
    m = re.search(r"\bM(0[1-9])\b", x[2])
    if m:
        return "M" + m.group(1)
    if x[3] == "kurs":
        m = re.search(r"(?<!\d)(0[0-8]|99)(?!\d)", x[2])
        return {"00": "Übersicht", "99": "Spickzettel, Formeln, Prüfungstag"}.get(m.group(1), "M" + m.group(1)) if m else ""
    return ""


def bilder(texte, ordner):
    """{Name: Adresse}; aus dem Ordner oder aus der vorhandenen Seite"""
    if not ordner:
        with open(ZIEL, encoding="utf-8") as f:
            return dict(re.findall(r'data-bild="([^"]+)" src="([^"]+)"', f.read()))
    da = {}
    for name, _, _ in texte["bilder"]:
        for stand in ("alt", "neu"):
            p = os.path.join(ordner, f"{stand}_{name}.jpg")
            if os.path.exists(p):
                with open(p, "rb") as f:
                    da[f"{stand}_{name}"] = "data:image/jpeg;base64," + base64.b64encode(f.read()).decode()
    return da


def entscheide(texte):
    """HTML der Entscheide; prueft, dass jede Zeile aus offen.md genau einmal vorkommt."""
    roh = {n: z for n, z in enumerate(lies("offen.md").split("\n"), 1) if n > 4 and z.strip()}
    wohin = collections.Counter(nummern(texte["erledigt"]))
    for t in texte["themen"]:
        wohin.update(nummern(t["zeilen"]))
    falsch = [n for n in set(roh) | set(wohin) if n not in roh or wohin[n] != 1]
    if falsch:
        sys.exit(f"offen.md: nicht genau einmal zugeordnet: {sorted(falsch)}")
    e, zahl = html.escape, 0
    aus = []
    for i, t in enumerate(texte["themen"], 1):
        ns = nummern(t["zeilen"])
        zahl += len(ns)
        punkte = "".join(f"<li><span class='nr'>{n}</span> {e(re.sub(r'[*`]', '', roh[n]).strip('-| ').replace(' | ', ' · '))}</li>" for n in ns)
        aus.append(f"<li class='entscheid'><h3>{i}. {e(t['titel'])}</h3><p><b>Empfehlung:</b> {e(t['empfehlung'])}</p><p><b>Grund:</b> {e(t['grund'])}</p>"
                   f"<p><b>Ohne Antwort:</b> {e(t['ohne'])}</p><details><summary>{len(ns)} {'Zeile' if len(ns) == 1 else 'Zeilen'} aus der Liste</summary><ul class='zeilen'>{punkte}</ul></details></li>")
    offen = len(roh) - len(nummern(texte["erledigt"]))
    if offen != zahl:
        sys.exit(f"offen {offen}, gezeigt {zahl}")
    return "".join(aus), offen, zahl, len(roh) - offen


def ergebnisse():
    """Zahlen der Zweit-, dritten und vierten Pruefung aus zweitpruefung.txt"""
    r = collections.defaultdict(lambda: [set(), 0, 0])
    letzte = {}
    for x in tabelle("zweitpruefung.txt"):
        letzte[x[0]] = x
        m = re.match(r"Z([0-4])", x[2])
        if m:
            k = {"0": "Zweitprüfung", "1": "Zweitprüfung", "2": "Zweitprüfung", "3": "Dritte Prüfung", "4": "Vierte Runde (alle Fragen)"}[m.group(1)]
            r[k][0].add(x[0])
            r[k][1 if x[1] == "bestaetigt" else 2] += 1
    zeilen = "".join(f"<tr><td>{k}</td><td class='z'>{len(v[0])}</td><td class='z'>{v[1]}</td><td class='z'>{v[2]}</td></tr>" for k, v in r.items())
    return zeilen, [x for x in letzte.values() if x[1] == "uneinig"]


def main():
    texte = json.loads(lies("freigabe_texte.json"))
    aend, q, e = tabelle("aenderungen.txt"), pool(), html.escape
    ent, offen, gezeigt, erledigt = entscheide(texte)
    bild = bilder(texte, sys.argv[1] if len(sys.argv) > 1 else "")
    daten, voll = [], {}
    for x in aend:
        art = "bewertung" if x[3] == "text" and re.match(r"punkteliste|schluesselbegriffe|akzeptiert", x[4]) else x[3]
        daten.append([x[1], x[2], art, x[4], x[5], x[6], x[7], x[8], modul(x)])
        if art in ("loesung", "neu"):
            for i in FRAGE.findall(x[2]):
                voll[i] = fragetext(q.get(i))
    stand = [z for n in ("stand.txt", "stand_b.txt", "stand_c.txt") for z in tabelle(n)]
    lage = collections.Counter(z[2] for z in stand if not z[0].startswith("CG"))
    haengt = [f"{z[0]} ({z[2]})" for z in stand if z[2] in ("klemmt", "verschoben") and not z[0].startswith("CG")]
    zahl = collections.Counter(d[2] for d in daten)
    lsg = len({i for d in daten if d[2] == "loesung" for i in FRAGE.findall(d[1])})
    faelle = sum(d[2] == "neu" and d[1].startswith("FALL") for d in daten)
    runden, uneinig = ergebnisse()
    a = texte["ampel"]
    marke = lambda f: f"<span class='marke {f}'>{AMPEL[f]}</span>"
    x19 = texte["x19"]
    streifen = f"<p class='streifen'>Letzter Prüflauf (X19): {e(x19)}</p>" if x19 else "<p class='streifen'><b>Letzter Prüflauf (X19) steht noch aus.</b> Bis dahin ist die Gesamtampel höchstens Gelb.</p>"
    if not x19 and a["gesamt"][0] == "gruen":
        sys.exit("ohne X19 hoechstens Gelb")
    ampel = "".join(f"<tr><th scope='row'>{e(n)}</th><td>{marke(f)}</td><td>{e(t)}<br><small>Beleg: {e(b)}</small></td></tr>" for n, f, t, b in a["bereiche"])
    paare = ""
    for name, titel, text in texte["bilder"]:
        fig = "".join(f"<figure><img alt='{e(titel)}, {'heute live' if s == 'alt' else 'neue Fassung'}' data-bild=\"{s}_{name}\" src=\"{bild[f'{s}_{name}']}\"><figcaption>{'Heute live' if s == 'alt' else 'Neue Fassung'}</figcaption></figure>"
                      for s in ("alt", "neu") if f"{s}_{name}" in bild)
        paare += f"<section class='paar{' breit' if name.endswith('1280') else ''}'><h4>{e(titel)}</h4><p>{e(text)}</p><div>{fig}</div></section>"
    un = "".join(f"<li><b>{e(x[0])}:</b> {e(x[2])}</li>" for x in uneinig)
    typ = "".join(f"<h4>{e(b.split(chr(10), 1)[0])}</h4><pre>{e(re.sub(r'[*`]', '', b.split(chr(10), 1)[1]).strip())}</pre>" for b in lies("typvorschlaege.md").split("\n## ")[1:])
    def liste(anker, titel, arten, text, zu=False):
        n = sum(zahl[k] for k in arten.split())
        kern = f"<p>{text}</p><div class='liste' data-arten='{arten}'></div>"
        return f"<section id='{anker}'><h3>{titel} <span class='zahl'>{n}</span></h3>" + (f"<details><summary>Liste öffnen</summary>{kern}</details>" if zu else kern) + "</section>"
    seite = lies("freigabe_vorlage.html")
    ersatz = {
        "STREIFEN": streifen, "GESAMT": marke(a["gesamt"][0]), "GESAMTTEXT": e(a["gesamt"][1]), "EMPFEHLUNG": e(a["empfehlung"]), "AMPEL": ampel,
        "PAKETE": f"{lage['fertig']} von {sum(lage.values())} Paketen fertig" + (f"; nicht abgeschlossen: {', '.join(haengt)}" if haengt else "; keines klemmt, keines ist verschoben") + ". Der Werkzeugtest danach zählt nicht zur Freigabe.",
        "ENTSCHEIDE": ent, "OFFEN": f"{offen} offene Zeilen in offen.md, {gezeigt} davon hier gezeigt. {erledigt} weitere sind entschieden oder geklärt und fehlen hier.",
        "RUNDEN": runden, "UNEINIG": un, "NUNEINIG": str(len(uneinig)), "TYP": typ, "BILDER": paare,
        "LOESUNG": liste("loesungen", "Geänderte Lösungen", "loesung", f"{zahl['loesung']} Änderungen an {lsg} Fragen. Oft blieb die richtige Antwort gleich und nur der Wortlaut änderte sich; der Grund steht dabei."),
        "NEU": liste("neu", "Neue Fragen und Fälle", "neu", f"{zahl['neu'] - faelle} Fragen und {faelle} Teilaufgaben in 6 Fällen (FALL-10 bis FALL-15). „Ganze Frage“ zeigt Lösung und Erklärung."),
        "WEG": liste("geloescht", "Gelöschte Fragen", "geloescht", "Vier doppelte Fragen, von dir am 22.12.2026 entschieden."),
        "KURS": liste("kurs", "Kurs, Kurzseiten und Spickzettel", "kurs", "Berichtigtes und Ergänztes im Lehrtext."),
        "APP": liste("app-liste", "App und Aussehen", "app aussehen", "Neue Funktionen, behobene Fehler, bessere Darstellung."),
        "BEWERTUNG": liste("bewertung", "Bewertung", "bewertung", "Punktelisten, Pflichtbegriffe und angenommene Schreibweisen."),
        "REGEL": liste("regeln", "Prüfregeln und Tests", "regel", "Was unsere Prüfungen jetzt zusätzlich finden."),
        "KLEIN": liste("klein", "Kleinere Änderungen", "text tipp stufe tippfehler verweis", f"{zahl['text']} Textkorrekturen, {zahl['tipp']} Tipps, {zahl['stufe']} Stufen, {zahl['tippfehler']} Tippfehler, {zahl['verweis']} Verweise.", True),
        "DATEN": json.dumps({"zeilen": daten, "voll": voll}, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c"),
    }
    seite = re.sub(r"\{\{([A-Z0-9]+)\}\}", lambda m: ersatz[m.group(1)], seite)
    with open(ZIEL, "w", encoding="utf-8", newline="\n") as f:
        f.write(seite)
    ohne = [i for i, t in voll.items() if not t]
    print(f"freigabe.html {len(seite) // 1024} kB, {len(daten)} Änderungen, {offen} offene Zeilen, Bilder {len(bild)}, Fragen ohne Volltext: {ohne}")


if __name__ == "__main__":
    main()
