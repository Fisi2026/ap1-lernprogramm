#!/usr/bin/env python3
"""lauf.py - Ablauf der grossen Pruefung (AUFTRAG.md): drei Spuren, Sperren, Kontenwechsel, naechstes Paket.

Spur A (stand.txt, sperre.json): Fragen. Spur B (stand_b.txt, sperre_b.json): Lehrtext, Recherche, Tipps.
Spur C (stand_c.txt, sperre_c.json): App, Code, alle Kontrollen. gmail arbeitet zuerst in C, dann B, dann A; web.de ist pausiert (PAUSE).
Haben die eigenen Spuren nichts Freies oder ist eine fremde seit 2 h still, hilft ein Konto dort aus.

  python3 lauf.py start <web.de|gmail>   rc 0 = dieser Lauf arbeitet · rc 3 = nichts tun, Sitzung sofort beenden
  python3 lauf.py puls                   Sperre erneuern (bei jedem Commit, spaetestens alle 30 min)
  python3 lauf.py naechstes              naechstes Paket nehmen (zaehlt den Versuch); legt am Ende Z- und Schluss-Pakete selbst an
  python3 lauf.py fertig <paket> <text>  Paket abschliessen (text = kurzes Ergebnis)
  python3 lauf.py teile <paket> <text>   Rest eines zu grossen Pakets als eigene Zeile darunter (Kennung + b)
  python3 lauf.py meins                  rc 3 = ein anderer Lauf hat diese Spur uebernommen (ruft hoch.sh auf)
  python3 lauf.py frei                   Sperre freigeben (letzter Schritt)
  python3 lauf.py meldung                JA = heute noch keine Handy-Nachricht (vermerkt sie)
  python3 lauf.py --probe                Entscheidungen an bekannten Faellen pruefen
"""
import datetime as dt
import json
import os
import re
import subprocess
import sys
import tempfile
import uuid

HIER = os.path.dirname(os.path.abspath(__file__))
MERKER = os.path.join(tempfile.gettempdir(), "pruefung_spur")   # welche Spur dieser Lauf hat (nicht im Repo)
SPUREN = "ABC"
SPERRE = {"A": "sperre.json", "B": "sperre_b.json", "C": "sperre_c.json"}
STAND = {"A": "stand.txt", "B": "stand_b.txt", "C": "stand_c.txt"}
EIGEN = {"web.de": "ACB", "gmail": "CBA"}   # eigene Spuren je Konto, die erste freie zuerst (C ist der Engpass, 22.12.2026)
PAUSE = ("web.de",)   # Nutzer 24.12.2026: Limit von web.de, der Rest laeuft nur auf gmail; leeren = web.de arbeitet wieder mit
ENDE = "2026-12-27T06:00:00+00:00"   # Wochenlimit web.de setzt dann zurueck
ZWEIT = "2026-12-25T00:00:00+00:00"  # ab hier nur noch Zweitpruefung und Schluss
SPAET = "2026-12-27T00:00:00+00:00"  # ab hier nur noch LG1, FS1, X19, danach CG
LAUF_MIN, FREMD_STD, VERSUCHE = 75, 2, 5
LETZTE = ("LG1", "FS1", "X19")
NACH = ("X13", "ZT1", "FB1", "KX7")   # liefen neben der Zweitpruefung (Nutzer 23.12.2026); ihre Fragen und Kursstellen prueft ein Nachtrag (Z201 ...)
SCHLUSS_SPUR = {"DL1": "A", "EA3": "A", "EV1": "A", "EA2": "B", "EA4": "B", "EP2": "B", "CG2": "A", "CG5": "A", "CG8": "A", "CG3": "B", "CG6": "B", "CG9": "B"}   # uebrige Schluss-Pakete: Spur C
# Paket: was vorher erledigt sein muss (auch aus der anderen Spur). 'TI' = alle Pakete, deren Kennung so beginnt.
BRAUCHT = {
    "BR5": ["BR1", "BW1"], "BR6": ["BR2", "BR5"], "BR7": ["P08", "GW1"], "BR8": ["BR7"], "BR9": ["BR8"], "GW1": ["G3", "RT4", "E1"], "NEU1": ["PR1"], "NEU2": ["PR1"], "AB1": ["L99", "PT1"],
    "N1": ["L-KAT"], "N2": ["L-KAT"], "N3": ["L-KAT"], "N4": ["L-KAT"], "G1": ["L-KAT"], "G2": ["L-KAT"], "G3": ["L-KAT"],
    "PS1": ["GW1", "G3", "RT4"], "PS2": ["PS1"], "PS3": ["PS1"], "MU1": ["RT4", "E1", "G3"],
    "KS5": ["KS4", "BSP2", "PT1"], "CR1": ["CR0"], "CR2": ["CR0"], "CR3": ["CR0"], "SI1": ["CR0"], "SI3": ["SI1"], "V1": ["KX5"], "PA1": ["PS1", "PS2", "PS3"],
    "RG1": ["CR2", "CR3", "SI1", "CK1", "CK2", "CK3"],
    "KX2": ["PT1", "SE4"], "K7": ["T05", "P08"], "KX3": ["G3", "E1"], "DO1": ["TI", "PS3"], "KX7": ["X13", "ZT1", "FB1", "TI", "R3", "V1", "PS3", "FE1", "AB1", "DO1", "PA1", "BR9"],
    "EF1": ["KE1"], "EA1": ["EF1"], "EA2": ["EF1"], "EA3": ["EF1"], "EA4": ["EF1"], "DL1": ["EA3"], "EP1": ["EA1", "EA2", "EA3", "EA4", "DL1"],
    "EP2": ["EA1", "EA2", "EA3", "EA4", "DL1"], "EV1": ["EA1", "EA2", "EA3", "EA4", "DL1"], "KE2": ["EP1", "EP2", "EV1"], "LG1": ["KE2"], "FE1": ["UE2"], "FS1": ["LG1"], "X19": ["FS1"],
}
# CG = Werkzeugtest nach dem Plan (Nutzer 23.12.2026): erst nach X19, zaehlt nicht zur Freigabe
BRAUCHT["CG1"] = ["X19"]
BRAUCHT.update({f"CG{i}": ["X19", "CG1"] for i in range(2, 11)})
BRAUCHT["CG11"] = [f"CG{i}" for i in range(1, 11)]
BRAUCHT["QL7"] = ["KS1", "KS2", "KS3", "KS4"]
BRAUCHT.update({f"P{i:02d}": ["BR6"] for i in range(1, 9)})
BRAUCHT.update({f"TI{i}": ["TI0", "SE4", "P08", "T05"] for i in range(1, 21)})
BRAUCHT.update({p: ["KR0", "GV1", "CR1", "CR2", "CR3"] for p in ("CK1", "CK2", "CK3", "WK1", "TA1")})
BRAUCHT["TA1"] = BRAUCHT["TA1"] + ["X17"]
BRAUCHT["TI20"] = BRAUCHT["TI20"] + ["PS3", "FE1"]
ARTEN = ("loesung", "bewertung", "text", "neu", "geloescht", "verweis", "tippfehler", "tipp", "stufe", "kurs", "app", "aussehen", "regel")
FRAGE = re.compile(r"M\d\d-\d+|FALL-\d+[a-z]?")
STATUS = ("offen", "fertig", "klemmt", "verschoben")
Z_NR = re.compile(r"Z\d")
# Dritte Pruefung (Nutzer 23.12.2026, AUFTRAG.md Abschnitt 13): erst eichen, dann pruefen; was web.de bestaetigt hat, prueft gmail
EICH = {"gmail": "Z300", "web.de": "Z320"}
FREMD_BIS = "2026-12-24T18:00:00+00:00"   # danach darf jedes Konto auch Z301 bis Z307
NUR_GMAIL = {f"Z{i}" for i in range(301, 308)}
# Vierte Runde (Nutzer 23.12.2026, AUFTRAG.md Abschnitt 14): jede Frage beim anderen Konto als zuletzt, solange es arbeitet
VIERTE = {"gmail": ["Z401", "Z402", "Z403", "Z404", "Z405", "Z414", "Z415", "Z416", "Z417", "Z418", "Z419", "Z422", "Z423", "Z424", "Z425", "Z426", "Z427", "Z428", "Z429", "Z430", "Z431", "Z432", "Z433", "Z434", "Z435", "Z436", "Z437", "Z438", "Z439", "Z440", "Z441"], "web.de": ["Z406", "Z407", "Z408", "Z409", "Z410", "Z411", "Z412", "Z413", "Z420", "Z421", "Z442", "Z443", "Z444", "Z445", "Z446", "Z447", "Z448", "Z449", "Z450", "Z451", "Z452", "Z453", "Z454", "Z455", "Z456"]}
VIERTE_FREMD_BIS = "2026-12-24T14:00:00+00:00"   # danach darf jedes Konto alle Z4-Pakete
BRAUCHT.update({"KZ3": ["Z4"], "EF1": ["KE1", "KZ3"]})
BRAUCHT.update({f"Z{i}": ["Z480"] for i in range(481, 492)})
BRAUCHT.update({"Z319": ["Z0"], "Z321": ["Z0"], "Z322": ["Z317"]})


def zeit(s):
    return dt.datetime.fromisoformat(s)


def stamm(p):
    return p.rstrip("b")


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


def tabelle(name):
    with open(pfad(name), encoding="utf-8") as f:
        return [z.split("\t") for z in f.read().rstrip("\n").split("\n")]


def setze(spur, z):
    with open(pfad(STAND[spur]), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join("\t".join(x) for x in z) + "\n")


def besetzt(sperre, jetzt):
    return bool(sperre.get("laeuft")) and jetzt - zeit(sperre["puls"]) < dt.timedelta(minutes=LAUF_MIN)


def still(sperre, jetzt):
    return not sperre.get("puls") or jetzt - zeit(sperre["puls"]) >= dt.timedelta(hours=FREMD_STD)


def fristen(z, schluss, jetzt, spur="C"):
    """Setzt nach Ablauf der Fristen offene Pakete auf 'verschoben'; LG1, FS1, X19 kommen notfalls aus schluss.txt nach."""
    if jetzt >= zeit(SPAET):
        if spur == "C":
            da = {x[0] for x in z}
            z = z + [x for x in schluss if x[0] not in da and (x[0] in LETZTE or x[0].startswith("CG") and "X19" not in da)]
        bleibt = lambda x: stamm(x[0]) in LETZTE or x[0].startswith("CG")
    elif jetzt >= zeit(ZWEIT):
        namen = {x[0] for x in schluss}
        bleibt = lambda x: stamm(x[0]) in namen or Z_NR.match(x[0]) or x[0].startswith("KZ")
    else:
        return z
    for x in z[1:]:
        if x[2] == "offen" and not bleibt(x):
            x[2] = "verschoben"
    return z


def frei_von(p, alle):
    """Sind alle Voraussetzungen von Paket p erledigt?"""
    offen = {x[0] for x in alle if x[2] == "offen"}
    if Z_NR.match(p) or stamm(p) == "KZ0":
        if stamm(p) != "KZ0" and "KZ0" in {stamm(o) for o in offen}:
            return False
    for v in BRAUCHT.get(stamm(p), []):
        if any(stamm(o) == v or v in ("TI", "Z0", "Z4") and o.startswith(v) for o in offen):
            return False
    return True


def klemme(z):
    """Pakete nach zu vielen Versuchen auf klemmt; KZ0, KE1, KE2, LG1, FS1, X19 bekommen genau einen zweiten Anlauf. True = etwas geaendert."""
    neu = False
    for x in z[1:]:
        if x[2] == "offen" and int(x[3]) >= VERSUCHE:
            neu = True
            if stamm(x[0]) in ("KZ0", "KE1", "KE2") + LETZTE and x[5] != "zweiter Anlauf":
                x[3], x[5] = str(VERSUCHE - 2), "zweiter Anlauf"
            else:
                x[2] = "klemmt"
    return neu


def darf(p, alle, konto, jetzt):
    """Darf dieses Konto das Paket nehmen? QL braucht WebFetch, das hat gmail nicht. Dritte Pruefung: Eichung je Konto, danach erst Z301 ff."""
    if konto == "gmail" and p.startswith("QL"):
        return False
    if konto and jetzt < zeit(VIERTE_FREMD_BIS) and any(stamm(p) in v for k, v in VIERTE.items() if k != konto):
        return False
    if not konto or not re.match(r"Z3\d\d", p):
        return True
    if stamm(p) in EICH.values():
        return stamm(p) == EICH[konto] or jetzt >= zeit(FREMD_BIS)   # faellt ein Konto aus, darf das andere
    if stamm(p) in NUR_GMAIL and konto != "gmail" and jetzt < zeit(FREMD_BIS):
        return False
    return stamm(p) in ("Z317", "Z318") or not any(stamm(x[0]) == EICH[konto] and x[2] == "offen" for x in alle)


def waehle(z, alle, konto="", jetzt=None):
    """Erstes offenes Paket der Spur, dessen Voraussetzungen erledigt sind und das dieses Konto nehmen darf."""
    jetzt = jetzt or dt.datetime.now(dt.timezone.utc)
    return next((x for x in z[1:] if x[2] == "offen" and frei_von(x[0], alle) and darf(x[0], alle, konto, jetzt)), None)


def lage(jetzt, eigene=None):
    """Alle Listen nach Fristen und Klemmen; besetzte fremde Spuren bleiben unberuehrt. (Listen, geaenderte Spuren)"""
    schluss, z, neu = tabelle("schluss.txt"), {}, []
    for s in SPUREN:
        roh = tabelle(STAND[s])
        fremd_aktiv = s != eigene and besetzt(lies(s), jetzt)
        z[s] = roh if fremd_aktiv else fristen(roh, schluss, jetzt, s)
        if not fremd_aktiv and klemme(z[s]):
            neu.append(s)
    return z, neu


def kursdateien(s):
    """'Kursdatei 06', 'KURS-08', '03_Netz.md', 'kurz/kurz_01.md, kurz/kurz_02.md', 'Spickzettel' -> Kursnummern; [] = keine"""
    n = re.findall(r"(?<!\d)(0[0-8]|99)(?!\d)", FRAGE.sub(" ", s))
    return sorted(set(n + (["99"] if "spickzettel" in s.lower() else [])))


def zeile_unklar(x):
    """Grund, warum eine Zeile aus aenderungen.txt in der Zweitpruefung verloren ginge; '' = in Ordnung"""
    if len(x) < 5:
        return "zu wenige Spalten"
    if x[3] not in ARTEN:
        return f"Art '{x[3]}' unbekannt"
    if x[3] in ("app", "aussehen", "regel"):
        return ""
    if re.search(r"\d[a-z]?\s*(bis|–|\.\.)\s*(M\d\d-\d|FALL-\d|\d|[a-z]\b)|M\d\d-\d+\s*-\s*M\d\d", x[2]):
        return "Bereich statt einzelner IDs"
    if FRAGE.search(x[2]) and re.search(r"\d{3}", FRAGE.sub(" ", x[2])):
        return "abgekuerzte ID"
    if x[3] not in ("app", "aussehen", "regel") and not FRAGE.search(x[2]) and not kursdateien(x[2]):
        return "weder Frage noch Kursnummer in Spalte ID"
    return ""


def zweitpakete(aend, nachtrag=False):
    """Z-Pakete aus aenderungen.txt: Loesung, Bewertung und Neues zuerst, je 15; nur Tipp oder Stufe je 40; Kursdateien einzeln."""
    art, weg, kurs = {}, set(), []
    for x in aend[1:]:
        if len(x) < 5:
            continue
        for i in FRAGE.findall(x[2]):
            if x[3] == "geloescht":
                weg.add(i)
            elif x[3] in ("tipp", "stufe") or x[4] in ("tipp", "schwierigkeit"):
                art.setdefault(i, set()).add("klein")
            else:
                art.setdefault(i, set()).add("bewertung" if re.match(r"punkteliste|schluesselbegriffe|akzeptiert", x[4]) else x[3])
        if x[3] not in ("app", "aussehen", "regel"):
            kurs += [k for k in kursdateien(x[2]) if k not in kurs]
    ids = sorted(i for i in art if i not in weg)
    erst = [i for i in ids if art[i] & {"loesung", "neu", "bewertung"}]
    klein = [i for i in ids if art[i] == {"klein"}]
    rest = [i for i in ids if i not in set(erst) | set(klein)]
    teile = [l[k:k + n] for l, n in ((erst, 15), (rest, 15), (klein, 40)) for k in range(0, len(l), n)]
    texte = ["Zweitpruefung: " + ",".join(t) for t in teile] + [f"Zweitpruefung Kursdatei {k} samt kurz/kurz_{k}*: geaenderte Abschnitte" for k in sorted(kurs)]
    if nachtrag:
        return {s: [[f"Z{201 + n}", "Zweitpruefung", "offen", "0", t, "-"] for n, t in enumerate(texte) if SPUREN[n % 3] == s] for s in SPUREN}
    neu = {"A": [], "B": [], "C": [["KZ0", "Kontrolle", "offen", "0", "voller check.sh samt Bau v2/, Rot beheben (Abschnitt 6)", "-"]]}
    for n, t in enumerate(texte):
        neu[SPUREN[n % 3]].append([f"Z{n + 1:03d}", "Zweitpruefung", "offen", "0", t, "-"])
        if n % 40 == 39:
            neu["C"].append([f"KZ{n // 40 + 1}", "Kontrolle", "offen", "0", "voller check.sh samt Bau v2/, Rot beheben", "-"])
    return neu


def nimm(spur, jetzt):
    """(Paket oder None, Hinweis); schreibt die geaenderten Stand-Dateien."""
    mit = "\nMITCOMMITTEN: stand.txt, stand_b.txt und stand_c.txt zusammen, sonst gehen Pakete verloren"
    angelegt = ""
    for _ in range(3):
        z, neu = lage(jetzt, spur)
        alle = [y for s in SPUREN for y in z[s][1:]]
        fremd = any(besetzt(lies(s), jetzt) for s in SPUREN if s != spur)
        x = waehle(z[spur], alle, lies(spur).get("konto", ""), jetzt)
        if x and jetzt >= zeit(SPAET) and fremd and not x[0].startswith("CG"):
            x = None   # Schluss erst auf ruhigem Stand
        if x:
            x[3] = str(int(x[3]) + 1)
        for s in set(neu) | {spur}:
            setze(s, z[s])
        angelegt = angelegt or (mit if set(neu) - {spur} else "")
        if x:
            return x, angelegt
        if fremd:
            return None, "NICHTS FREI, andere Spuren arbeiten noch - frei, committen, hoch.sh, Sitzung beenden" + angelegt
        if any(y[2] == "offen" for y in alle):
            return None, "NICHTS FREI in dieser Spur - frei, committen, hoch.sh, Sitzung beenden" + angelegt
        namen = {y[0] for y in alle}
        pakete = {}
        if "X19" not in namen and not any(n.startswith("Z2") for n in namen):
            pakete = zweitpakete([[]] + [y for y in tabelle("aenderungen.txt")[1:] if len(y) > 1 and stamm(y[1]) in NACH], nachtrag=True)
        if any(pakete.values()):
            pass
        elif "X19" not in namen:
            pakete = {s: [y for y in tabelle("schluss.txt") if SCHLUSS_SPUR.get(y[0], "C") == s] for s in SPUREN}
        else:
            break
        for s in SPUREN:
            setze(s, z[s] + pakete[s])
        angelegt = mit
    return None, "ALLES ERLEDIGT - Datei SCHLUSS anlegen (AUFTRAG.md Abschnitt 6 Nr. 3), frei, committen, hoch.sh"


def spur_fuer(konto, sperren, arbeit, jetzt):
    """Welche Spur bekommt ein neuer Lauf? None = keine. arbeit = {Spur: gibt es dort ein freies Paket?}"""
    eigen = EIGEN[konto]
    frei = [s for s in SPUREN if arbeit[s] and not besetzt(sperren[s], jetzt)]
    hilft = not any(arbeit[s] for s in eigen)
    wahl = [s for s in eigen if s in frei] + [s for s in frei if s not in eigen and (hilft or still(sperren[s], jetzt))]
    return wahl[0] if wahl else None


def arbeit(jetzt, konto=""):
    z, _ = lage(jetzt)
    alle = [y for s in SPUREN for y in z[s][1:]]
    leer = not any(x[2] == "offen" for x in alle)
    ruhig = jetzt < zeit(SPAET) or not any(besetzt(lies(s), jetzt) for s in SPUREN) or all(x[0].startswith("CG") for x in alle if x[2] == "offen")
    return {s: ruhig and (waehle(z[s], alle, konto, jetzt) is not None or leer and s == "C") for s in SPUREN}


def meldung_faellig(sperren, jetzt):
    alt = [zeit(d["letzte_meldung"]) for d in sperren if d.get("letzte_meldung")]
    return not alt or jetzt - max(alt) >= dt.timedelta(hours=23)


def probe():
    j = zeit("2026-12-22T12:00:00+00:00")
    def s(std, laeuft):
        return {"puls": (j - dt.timedelta(hours=std)).isoformat(), "laeuft": laeuft}
    w = lambda t: {x: x in t for x in SPUREN}
    sp = lambda a, b, c: {"A": a, "B": b, "C": c}
    an, aus, tot = s(.5, True), s(.5, False), s(3, True)
    faelle = [
        ("web.de", sp({}, {}, {}), w("ABC"), "A"), ("gmail", sp({}, {}, {}), w("ABC"), "C"), ("gmail", sp(an, aus, an), w("ABC"), "B"), ("gmail", sp(aus, aus, aus), w("AB"), "B"),
        ("web.de", sp(an, an, aus), w("ABC"), "C"), ("web.de", sp(an, aus, an), w("ABC"), "B"), ("web.de", sp(aus, aus, an), w("BC"), "B"), ("web.de", sp(an, an, an), w("ABC"), None), ("web.de", sp(an, tot, an), w("ABC"), "B"),
        ("web.de", sp(s(1.5, True), an, an), w("ABC"), "A"), ("web.de", sp(aus, aus, aus), w("BC"), "C"), ("web.de", sp(aus, aus, aus), w("B"), "B"),
        ("gmail", sp(aus, aus, aus), w("AC"), "C"), ("gmail", sp(aus, aus, an), w("A"), "A"), ("gmail", sp(an, aus, aus), w("AC"), "C"), ("gmail", sp(an, an, aus), w("ABC"), "C"), ("gmail", sp(an, an, an), w("ABC"), None), ("gmail", sp(aus, an, an), w("ABC"), "A"),
        ("gmail", sp(tot, an, an), w("ABC"), "A"), ("web.de", sp({}, {}, {}), w(""), None),
    ]
    falsch = [f for f in faelle if spur_fuer(f[0], f[1], f[2], j) != f[3]]
    def fr(tag, *ids):
        z = [["paket"] + ["x"] * 5] + [[i, "t", "offen", "0", "i", "-"] for i in ids]
        sl = [[i, "t", "offen", "0", "i", "-"] for i in ("DL1", "EP1") + LETZTE]
        return [x[0] for x in fristen(z, sl, zeit(tag))[1:] if x[2] == "offen"]
    soll = [("2026-12-24T23:00:00+00:00", ["CK1", "ZT1"], ["CK1", "ZT1"]), (ZWEIT, ["CK1", "ZT1", "ZF1", "KX7"], []),
            ("2026-12-25T13:00:00+00:00", ["CK1", "KZ0b", "KZ1", "Z001", "Z001b", "DL1b"], ["KZ0b", "KZ1", "Z001", "Z001b", "DL1b"]),
            (SPAET, ["Z009", "DL1", "EP1"], ["LG1", "FS1", "X19"]), (SPAET, ["EP1b", "LG1b", "FS1", "X19"], ["LG1b", "FS1", "X19", "LG1"]), (SPAET, ["Z009", "X19", "CG2", "CG5b"], ["X19", "CG2", "CG5b", "LG1", "FS1"])]
    falsch += [x for x in soll if fr(x[0], *x[1]) != x[2]]
    o = lambda *ids: [[i, "t", "offen", "0", "i", "-"] for i in ids]
    vor = [("CR2", o("CR0"), False), ("CR2", o("CR0b"), False), ("CR2", o("CR1"), True), ("Z001", o("KZ0"), False), ("Z001", o("KZ1"), True),
           ("DO1", o("TI7"), False), ("KZ0", o("KZ0"), True), ("X19", o("FS1"), False), ("CG1", o("X19"), False), ("CG2", o("CG1b"), False), ("CG2", o("CG3"), True), ("CG11", o("CG10"), False), ("CG11", o("CG11"), True)]
    falsch += [x for x in vor if frei_von(x[0], x[1]) != x[2]]
    ql = [["x"] * 6] + o("QL1", "CR1")
    falsch += [] if (waehle(ql, [], "gmail")[0], waehle(ql, [], "web.de")[0]) == ("CR1", "QL1") else ["QL"]
    d3 = o("Z300", "Z301", "Z317", "Z320", "Z316")
    w3 = lambda k, t, *weg: (waehle([["x"] * 6] + [x for x in d3 if x[0] not in weg], [x for x in d3 if x[0] not in weg], k, zeit(t)) or ["-"])[0]
    falsch += [] if [w3("gmail", "2026-12-23T18:00:00+00:00"), w3("gmail", "2026-12-23T18:00:00+00:00", "Z300"), w3("web.de", "2026-12-23T18:00:00+00:00", "Z300", "Z317"), w3("web.de", "2026-12-23T18:00:00+00:00", "Z300", "Z317", "Z320"),
                     w3("web.de", "2026-12-24T19:00:00+00:00", "Z300", "Z317", "Z320"), w3("web.de", "2026-12-23T18:00:00+00:00"), w3("web.de", "2026-12-24T19:00:00+00:00")] == ["Z300", "Z301", "Z320", "Z316", "Z301", "Z317", "Z300"] else ["dritte Pruefung"]
    falsch += [x for x in [("Z319", o("Z041"), False), ("Z319", o("Z301"), True), ("Z322", o("Z317"), False), ("Z301", o("Z041"), True)] if frei_von(x[0], x[1]) != x[2]]
    w4 = lambda k, t: darf(VIERTE["gmail"][0], [], k, zeit(t))
    falsch += [] if [w4("gmail", "2026-12-23T20:00:00+00:00"), w4("web.de", "2026-12-23T20:00:00+00:00"), w4("web.de", "2026-12-24T15:00:00+00:00")] == [True, False, True] else ["vierte Runde Konto"]
    falsch += [x for x in [("KZ3", o("Z481"), False), ("KZ3", o("EF1"), True), ("EF1", o("KZ3"), False)] if frei_von(x[0], x[1]) != x[2]]
    kopf = [["x"] * 9]
    neu = zweitpakete(kopf + [["t", "p", f"M01-{i:03d}", "tipp" if i > 40 else "text", "tipp" if i > 40 else "frage"] for i in range(1, 101)]
                       + [["t", "p", "M02-001", "loesung", "optionen"], ["t", "p", "M01-001", "geloescht", "-"], ["t", "p", "03_Netz.md", "kurs", "-"], ["t", "p", "Kursdatei 06", "kurs", "6.1"],
                          ["t", "p", "KURS-08", "kurs", "8.8"], ["t", "p", "Spickzettel", "kurs", "Modul 06"], ["t", "p", "M02-002", "text", "punkteliste.begriffe"], ["t", "p", "Kurs 01 und 02", "tippfehler", "1.1"], ["t", "p", "M02-002, Kursdatei 05", "kurs", "5.1"]])
    zz = [x for s in SPUREN for x in neu[s] if Z_NR.match(x[0])]
    nt = zweitpakete(kopf + [["t", "FB1", f"M01-{i:03d}", "text", "frage"] for i in range(1, 17)] + [["t", "FB1", "x", "app", "-"]], nachtrag=True)
    falsch += [] if [[x[0] for x in nt[s]] for s in SPUREN] == [["Z201"], ["Z202"], []] and not any(zweitpakete(kopf, nachtrag=True).values()) else ["nachtrag"]
    pruef = [neu["C"][0][0] == "KZ0", "M02-001" in neu["A"][0][4], "M02-002" in neu["A"][0][4], sum(x[4].count("M0") for x in zz) == 101,
             not any("M01-001" in x[4] for x in zz), sum("Kursdatei" in x[4] for x in zz) == 7,
             zeile_unklar(["t", "p", "M01-001", "gelöscht", "-"]) != "", zeile_unklar(["t", "p", "formel.md", "kurs", "-"]) != "", zeile_unklar(["t", "p", "M01-002 bis M01-054", "tipp", "-"]) != "",
             zeile_unklar(["t", "p", "M01-001, 002", "text", "-"]) != "", zeile_unklar(["t", "p", "FALL-04a bis FALL-04e", "text", "-"]) != "", zeile_unklar(["t", "p", "00_Themenuebersicht.md", "kurs", "-"]) == "",
             zeile_unklar(["t", "p", "M01-002, M01-003", "tipp", "-"]) == "", zeile_unklar(["t", "p", "kurz/kurz_01.md, kurz/kurz_02.md", "kurs", "-"]) == "", zeile_unklar(["t", "p", "x", "app", "-"]) == "", zeile_unklar(["t", "p", "M01-001 bei 390 px", "aussehen", "-"]) == ""]
    falsch += [i for i, w in enumerate(pruef) if not w]
    k = [["x"] * 6, ["P01", "t", "offen", "5", "x", "-"], ["X19", "t", "offen", "5", "x", "-"], ["X19", "t", "offen", "5", "x", "zweiter Anlauf"]]
    falsch += [] if klemme(k) and [x[2] for x in k[1:]] == ["klemmt", "offen", "klemmt"] and k[2][3] == "3" else ["klemme"]
    m = lambda *std: [{"letzte_meldung": (j - dt.timedelta(hours=h)).isoformat()} for h in std] + [{}]
    falsch += [] if (meldung_faellig(m(30, 2), j), meldung_faellig(m(30, 24), j), meldung_faellig([{}], j)) == (False, True, True) else ["meldung"]
    if os.path.exists(pfad(STAND["C"])):   # Listen in sich stimmig?
        ids = [x[0] for s in SPUREN for x in tabelle(STAND[s])[1:]]
        bekannt = set(ids) | {x[0] for x in tabelle("schluss.txt")}
        falsch += [k for k in list(BRAUCHT) + sum(BRAUCHT.values(), []) if k not in ("TI", "Z0", "Z4") and k not in bekannt]
        falsch += sorted({i for i in ids if ids.count(i) > 1})
        for n in list(STAND.values()) + ["schluss.txt"]:   # Format jeder Zeile
            falsch += [f"{n}: {x[0]}" for x in tabelle(n)[n != "schluss.txt":] if len(x) != 6 or not x[3].isdigit() or x[2] not in STATUS]
        falsch += [f"aenderungen.txt {x[1:3]}: {zeile_unklar(x)}" for x in tabelle("aenderungen.txt")[1:] if zeile_unklar(x)]
    print("PROBE", "OK" if not falsch else f"ROT {falsch}")
    return 1 if falsch else 0


def main(a):
    if a == ["--probe"]:
        return probe()
    jetzt = dt.datetime.now(dt.timezone.utc).replace(microsecond=0)
    if len(a) == 2 and a[0] == "start" and a[1] in EIGEN:
        sperren = {s: lies(s) for s in SPUREN}
        spur = None
        if os.path.exists(pfad("SCHLUSS")):
            grund = "alles fertig (Datei SCHLUSS)"
        elif jetzt >= zeit(ENDE):
            grund = "Pruefzeitraum vorbei"
        elif a[1] in PAUSE:
            grund = f"Konto {a[1]} ist pausiert, der Rest laeuft ueber das andere Konto (Nutzer 24.12.2026)"
        else:
            spur = spur_fuer(a[1], sperren, arbeit(jetzt, a[1]), jetzt)
            grund = "alle Spuren sind besetzt oder haben gerade nichts Freies"
        if not spur:
            print("NICHTS TUN:", grund)
            return 3
        d, kennung = sperren[spur], uuid.uuid4().hex[:12]
        schreib(spur, {"konto": a[1], "puls": jetzt.isoformat(), "laeuft": True, "laeufe": d.get("laeufe", 0) + 1, "kennung": kennung,
                       "letzte_meldung": d.get("letzte_meldung", "")})
        with open(MERKER, "w", encoding="utf-8") as f:
            f.write(f"{spur} {kennung}")
        print(f"ARBEITEN in Spur {spur} ({STAND[spur]}): Sperre committen, dann hoch.sh; Rueckgabewert 3 = ein anderer war schneller -> beenden")
        return 0
    if a == ["meins"]:
        if not os.path.exists(MERKER):
            return 0
        with open(MERKER, encoding="utf-8") as f:
            spur, nr = f.read().split()
        return 0 if lies(spur).get("kennung") == nr else 3
    if a == ["spur"]:
        with open(MERKER, encoding="utf-8") as f:
            print(f.read().split()[0])
        return 0
    if not os.path.exists(MERKER):
        print("Erst 'start <konto>' aufrufen: Spur unbekannt")
        return 2
    with open(MERKER, encoding="utf-8") as f:
        spur = f.read().split()[0]
    if a in (["puls"], ["frei"]):
        d = lies(spur)
        d["puls"], d["laeuft"] = jetzt.isoformat(), a == ["puls"]
        schreib(spur, d)
        return 0
    if a == ["meldung"]:
        d = lies(spur)
        if not meldung_faellig([lies(s) for s in SPUREN], jetzt):
            print("NEIN")
            return 0
        d["letzte_meldung"] = jetzt.isoformat()
        schreib(spur, d)
        print("JA")
        return 0
    if a == ["naechstes"]:
        x, hinweis = nimm(spur, jetzt)
        print("\t".join(x) + hinweis if x else hinweis)
        return 0
    if len(a) == 3 and a[0] == "teile":
        z = tabelle(STAND[spur])
        n = next((i for i, x in enumerate(z) if x[0] == a[1]), None)
        if n is None:
            print("Paket nicht in dieser Spur")
            return 2
        neu, da = a[1] + "b", {x[0] for x in z}
        while neu in da:
            neu += "b"
        z.insert(n + 1, [neu, z[n][1], "offen", "0", a[2].replace("\t", " ").replace("\n", " "), "-"])
        setze(spur, z)
        return 0
    if len(a) == 3 and a[0] == "fertig":
        if re.match(r"Z[234]\d\d", a[1]):   # Riegel der dritten Pruefung: ohne Messung kein "fertig"
            p = subprocess.run(["node", "--no-warnings", pfad("mess_d3.js"), a[1], "--pruefe"], capture_output=True, text=True, encoding="utf-8")
            if p.returncode:
                print("NICHT FERTIG, Messung unvollstaendig (AUFTRAG.md Abschnitt 13):\n" + (p.stdout + p.stderr)[-3000:])
                return 1
        z = tabelle(STAND[spur])
        for x in z[1:]:
            if x[0] == a[1]:
                x[2], x[5] = "fertig", a[2].replace("\t", " ").replace("\n", " ")
                setze(spur, z)
                alle = [y for s in SPUREN for y in tabelle(STAND[s])[1:]]
                print(f"{sum(y[2] == 'fertig' for y in alle)}/{len(alle)} fertig")
                return 0
    print(__doc__)
    return 2


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))
