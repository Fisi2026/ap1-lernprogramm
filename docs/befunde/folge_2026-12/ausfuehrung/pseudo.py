"""Führt den Pseudocode des Pools wörtlich aus (Z11): übersetzt ihn Zeile für Zeile nach Python.
Deutsch (FÜR, SOLANGE, WIEDERHOLE … BIS, WENN) und Englisch (for, while, if). Falsche Form -> Formfehler, zu viele Schritte -> Endlos."""
import re


class Formfehler(Exception):
    pass


class Endlos(Exception):
    pass


class Feld(list):
    """Liste mit wählbarem ersten Index; Zugriff außerhalb ist ein Fehler, auch bei negativem Index."""
    basis = 0

    def _i(self, i):
        if not isinstance(i, int) or not 0 <= i - self.basis < len(self):
            raise IndexError(i)
        return i - self.basis

    def __getitem__(self, i):
        return list.__getitem__(self, self._i(i))

    def __setitem__(self, i, v):
        list.__setitem__(self, self._i(i), v)


def feld(werte, basis=0):
    f = Feld(werte)
    f.basis = basis
    return f


def ausdruck(t, wahr=False):
    """Ausdruck übersetzen; wahr=True: Bedingung, dort heißt '=' Vergleich."""
    teile = re.split(r'("[^"]*")', t.strip())
    for i in range(0, len(teile), 2):
        s = teile[i]
        for a, b in (("≤", "<="), ("≥", ">="), ("≠", "!="), ("<>", "!=")):
            s = s.replace(a, b)
        for a, b in (("MOD", "%"), ("DIV", "//"), ("UND", "and"), ("ODER", "or"), ("NICHT", "not"), ("true", "True"), ("false", "False"), ("LAENGE", "len")):
            s = re.sub(rf"\b{a}\b", b, s)
        if wahr:
            s = re.sub(r"(?<![<>!=:])=(?!=)", "==", s)
        s = s.replace("&&", " and ").replace("||", " or ")
        s = re.sub(r"!(?=[A-Za-z(])", " not ", s)
        s = re.sub(r"(?<=\d),(?=\d)", ".", s)                    # Dezimalkomma
        s = re.sub(r"(\d+) ?%(?= *$)", r"\1 / 100", s)             # „* 10 %“
        teile[i] = s
    aus = "".join(teile)
    try:
        compile(aus.strip(), "<ausdruck>", "eval")
    except SyntaxError as e:
        raise Formfehler(t) from e
    if not wahr and re.search(r"(?<![<>!=])=(?!=)", re.sub(r'"[^"]*"', "", aus)):
        raise Formfehler(t)
    return aus.strip()


N = r"[A-Za-zÄÖÜäöüß_]\w*"
ENDE = {"ENDE": None, "ENDE WENN": "wenn", "ENDE FÜR": "fuer", "ENDE FUER": "fuer", "ENDE SOLANGE": "solange", "ENDE FUNKTION": "funktion",
        "end if": "wenn", "end for": "fuer", "end while": "solange", "ENDE PROZEDUR": "prozedur"}


def uebersetze(zeilen):
    """Pseudocode -> Python-Text. Blöcke folgen der Einrückung; steht ein Ende da, muss es zum Kopf passen."""
    aus, stapel = [], []          # stapel: [Einrückung, Art, Tiefe in Python, hat Inhalt, Zusatz]
    tief = 0

    def schreib(s):
        aus.append("    " * tief + s)

    def schliesse(bis):
        nonlocal tief
        while stapel and stapel[-1][0] >= bis:
            ein, art, t, inhalt, zusatz = stapel.pop()
            if not inhalt:
                raise Formfehler("leerer Block")
            if art == "wiederhole":
                raise Formfehler("WIEDERHOLE ohne BIS")
            if zusatz == "schleife":
                schreib("_runde(1, globals(), locals())")
            tief = t

    def auf(ein, art, zusatz=None):
        nonlocal tief
        stapel.append([ein, art, tief, False, zusatz])
        tief += 1
        if zusatz == "schleife":
            schreib("_runde(0, globals(), locals())")

    for roh in zeilen:
        if not roh.strip():
            continue
        roh = re.sub(rf"^(\s*)({N})\s*\+\+$|^(\s*)\+\+({N})$", lambda m: f"{m[1] or m[3] or ''}{m[2] or m[4]} = {m[2] or m[4]} + 1", roh)
        roh = re.sub(rf"^(\s*)({N})\s*([+*-])=\s*(.+)$", r"\1\2 = \2 \3 (\4)", roh)
        ein, z = len(roh) - len(roh.lstrip()), roh.strip()
        kopf = z.rstrip(":").strip()
        offen = next((s for s in reversed(stapel) if s[0] == ein), None)
        # Zeilen, die einen offenen Block auf gleicher Höhe schließen oder teilen
        if z in ENDE:
            if not offen or ENDE[z] not in (None, offen[1]):
                raise Formfehler(z)
            schliesse(ein)
            continue
        if offen and offen[1] == "wiederhole" and (m := re.fullmatch(r"(BIS|SOLANGE) (.+?)", kopf)):
            schliesse(ein + 1)
            if not stapel[-1][3]:
                raise Formfehler("leerer Block")
            b = ausdruck(m[2], True)
            stapel[-1][1] = "fertig"
            schreib("_runde(1, globals(), locals())")
            schreib(f"if {b}: break" if m[1] == "BIS" else f"if not ({b}): break")
            stapel.pop()
            tief = tief - 1
            continue
        if m := re.fullmatch(r"(?:SONST WENN|else if) (.+) (?:DANN|then)", z):
            if not offen or offen[1] != "wenn":
                raise Formfehler(z)
            schliesse(ein)
            schreib(f"elif {ausdruck(m[1], True)}:")
            auf(ein, "wenn")
            continue
        if z in ("SONST", "SONST:", "else"):
            if not offen or offen[1] != "wenn" or offen[4] == "sonst":
                raise Formfehler(z)
            schliesse(ein)
            schreib("else:")
            auf(ein, "wenn", "sonst")
            continue
        schliesse(ein)
        if stapel:
            stapel[-1][3] = True
        fuss = re.sub(r"\s+(TUN|TUE|do)$", "", kopf)
        if m := re.fullmatch(rf"(?:FÜR|FUER) jeden ({N}) IN (.+)", fuss):
            schreib(f"for {m[1]} in list({ausdruck(m[2])}):")
            auf(ein, "fuer", "schleife")
        elif m := re.fullmatch(rf"(?:FÜR|FUER|for) ({N}) (?:=|VON) (.+?) (?:BIS|to) (.+?)(?: (?:SCHRITT|step) (.+))?", fuss):
            schreib(f"for {m[1]} in _bis({ausdruck(m[2])}, {ausdruck(m[3])}, {ausdruck(m[4] or '1')}):")
            auf(ein, "fuer", "schleife")
        elif m := re.fullmatch(r"(?:SOLANGE|while) (.+)", fuss):
            schreib(f"while {ausdruck(m[1], True)}:")
            auf(ein, "solange", "schleife")
        elif m := re.fullmatch(r"WIEDERHOLE (.+) mal", fuss):
            schreib(f"for _mal in _bis(1, {ausdruck(m[1])}, 1):")
            auf(ein, "mal", "schleife")
        elif fuss == "WIEDERHOLE":
            schreib("while True:")
            auf(ein, "wiederhole", "schleife")
        elif m := re.fullmatch(r"(?:WENN|if) (.+?)(?: (DANN|then))?", z):
            if m[1] and not m[2] and z.startswith("WENN"):
                raise Formfehler(z)
            schreib(f"if {ausdruck(m[1], True)}:")
            auf(ein, "wenn")
        elif m := re.fullmatch(rf"(FUNKTION|PROZEDUR) ({N})\((.*)\)", kopf):
            schreib(f"def {m[2]}({m[3]}):")
            auf(ein, m[1].lower())
        elif m := re.fullmatch(r"RÜCKGABE (.+)", z):
            if not any(s[1] == "funktion" for s in stapel):
                raise Formfehler("RÜCKGABE außerhalb einer Funktion")
            schreib(f"return {ausdruck(m[1])}")
        elif m := re.fullmatch(r"(?:Ausgabe:|AUSGABE|Ausgabe|print) ?(.+)", z) or re.fullmatch(r"ausgabe\((.+)\)", z):
            schreib(f"_aus({ausdruck(m[1])})")
        elif m := re.fullmatch(rf"(?:Eingabe:|Eingabe|read) ({N})", z) or re.fullmatch(rf"eingabe\(({N})\)", z):
            schreib(f"{m[1]} = _ein('{m[1]}')")
        elif m := re.fullmatch(r"Eingabe: (.+=.+)", z):
            for teil in m[1].split(", "):
                name, wert = teil.split("=", 1)
                schreib(f"{name.strip()} = {ausdruck(wert)}")
        elif m := re.fullmatch(rf"({N}(?:\[.+?\])?) *(?::=|=)(?!=) *(.+)", z):
            rechts = m[2]
            schreib(f"{m[1]} = " + (f"_feld({rechts})" if rechts.startswith("[") else ausdruck(rechts)))
        else:
            raise Formfehler(z)
    schliesse(0)
    text = "\n".join(aus)
    try:
        compile(text, "<pseudo>", "exec")
    except SyntaxError as e:
        raise Formfehler(str(e)) from e
    if re.search(r"^ *def ", text, re.M) and any(z.strip().startswith("FUNKTION") for z in zeilen) and "return" not in text:
        raise Formfehler("Funktion ohne Rückgabe")
    return text


def laufe(zeilen, eingaben=(), basis=0, grenze=5000, rechne=None, **start):  # rechne: Ausdruck, der danach ausgewertet wird (Aufruf einer Funktion)
    """Ausführen. Ergebnis: (Ausgaben, Runden, Variablen). Eine Runde = (Werte vor, Werte nach dem Durchlauf, Ausgaben darin)."""
    if isinstance(zeilen, str):
        zeilen = zeilen.split("\n")
    text = uebersetze(zeilen)
    ausgaben, runden, offen, ein = [], [], [], list(eingaben)
    schritte = [0]

    def nur(g, l):
        d = {**g, **l}
        return {k: (list(v) if isinstance(v, list) else v) for k, v in d.items() if not k.startswith("_") and not callable(v)}

    def runde(ende, g, l):
        schritte[0] += 1
        if schritte[0] > grenze:
            raise Endlos()
        if ende:
            vor, ab = offen.pop()
            runden.append((vor, nur(g, l), ausgaben[ab:]))
        else:
            offen.append((nur(g, l), len(ausgaben)))

    def eingabe(name):
        if not ein:
            raise Endlos("keine Eingabe mehr: " + name)
        return ein.pop(0)

    def bis(a, b, s):
        return range(a, b + (1 if s > 0 else -1), s)

    umg = {k: (feld(v, basis) if isinstance(v, list) else v) for k, v in start.items()}
    umg.update(_aus=lambda *x: ausgaben.append(tuple(list(y) if isinstance(y, list) else y for y in x) if len(x) > 1 else (list(x[0]) if isinstance(x[0], list) else x[0])),
               _ein=eingabe, _runde=runde, _bis=bis, _feld=lambda werte: feld(werte, basis))
    exec(compile(text, "<pseudo>", "exec"), umg)
    if rechne:
        return eval(rechne, umg)
    return ausgaben, runden, {k: v for k, v in umg.items() if not k.startswith("_") and not callable(v)}
