"""Z11: rechnet jede ausgeschriebene Gleichung mit Zahlen nach („120 Std. · 80 €/Std. = 9.600 €“), in allen Texten des Pools, im ganzen Kurs, im Spickzettel und auf den Kurzseiten.
Sicher falsch ist nur, was auch gerundet nicht passt. Antwortmöglichkeiten und Fehlererklärungen sind ausgenommen, dort steht Falsches mit Absicht.
AUSNAHMEN: von Hand angesehen, mit Grund."""
import glob
import os
import re
import sys

from pool import FRAGEN, WURZEL

AUSNAHMEN = {
    ("FALL-11e", "9:20 Uhr − 8:40 Uhr = 40"): "Uhrzeiten, Ergebnis in Minuten",
    ("M01-504", "10 + 3 = 14"): "die gesuchte Fehlerzeile",
    ("M02-016", "2,04 % × (360 ÷ 30) = 2,04 %"): "Zwischenschritt, dahinter steht × 12 ≈ 24,5 %",
    ("M03-942", "400 W ÷ 1000 × 24 h = 0,4"): "Zwischenschritt, dahinter steht kW × 24 h",
    ("M03-943", "250 W ÷ 1000 × 8 h = 0,25"): "Zwischenschritt, dahinter steht kW × 8 h",
    ("M07-101", "3 Stunden + 0,6 × 60 Minuten = 3"): "3 Stunden 36 Minuten",
}
ZAHL = r"\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?"
EINHEIT = r"(?:\s?(?:€/Std\.|€/kWh|Std\.|[A-Za-zÄÖÜäöüß€²³]+(?:/[A-Za-zÄÖÜäöüß]+)?\.?))?"
GLIED = rf"\(?\s?(?:{ZAHL})(?:\s?%)?{EINHEIT}\s?\)?"
GL = re.compile(rf"(?<![\w.,/^·×*÷:−+-])(?<![·×*÷/:−+-] )({GLIED}(?:\s?[·×*÷/:+−–-]\s?{GLIED})+)\s?([=≈])\s?((?:{ZAHL}))(?![.,]?\d)(?![\d.]*\s?[·×*÷/:^+−])(\s?%)?")
WEG = {"optionen", "distraktorErklaerungen", "wege", "bausteine", "svg", "akzeptiert", "frage"}


def zahl(t):
    return float(t.replace(".", "").replace(",", "."))


def wert(t):
    if m := re.fullmatch(rf"\s*({ZAHL})[^\d−–-]*[−–-]\s?({ZAHL})\s?%\D*", t):          # „1.000 € − 10 %“: Prozent vom Vorwert
        return zahl(m[1]) * (1 - zahl(m[2]) / 100)
    t = re.sub(rf"({ZAHL})(\s?%)?", lambda m: f"({zahl(m[1])!r}/100)" if m[2] else repr(zahl(m[1])), t)
    t = re.sub(r"[A-Za-zÄÖÜäöüß€²³]+(?:/[A-Za-zÄÖÜäöüß]+)?\.?", "", t)
    for a, b in (("·", "*"), ("×", "*"), ("÷", "/"), (":", "/"), ("−", "-"), ("–", "-")):
        t = t.replace(a, b)
    if not re.fullmatch(r"[\d.\s*/+()-]+", t):
        raise ValueError(t)
    return eval(t)


def texte(x):
    if isinstance(x, str):
        yield x
    elif isinstance(x, list):
        for y in x:
            yield from texte(y)
    elif isinstance(x, dict):
        for k, y in x.items():
            if k not in WEG:
                yield from texte(y)


def pruefe(ort, t, zaehl):
    t = re.sub(r"(?<=\S): ", ": | ", t)                       # Doppelpunkt mit Leerzeichen ist eine Überschrift, kein Teilen
    for m in GL.finditer(t):
        try:
            w = wert(m[1])
        except (ValueError, SyntaxError, ZeroDivisionError, TypeError):
            zaehl["unlesbar"] += 1
            continue
        soll = zahl(m[3])
        stellen = len(m[3].split(",")[1]) if "," in m[3] else 0
        spiel = 0.5 * 10 ** -stellen + 1e-9
        if any(abs(w * f - soll) <= spiel for f in (1, 100 if m[4] else 1, *((1000, 0.001, 1e-6, 1e-9) if re.search(r"[A-Za-z]", m[1]) else ()))):   # Einheit gewechselt (W -> kW, MB -> GB)
            zaehl["gut"] += 1
        else:
            nah = abs(w - soll) <= abs(soll) * 0.02
            zaehl["rot"].append((ort, m[0], round(w, 4), "gerundet?" if nah else ""))


z = {"gut": 0, "unlesbar": 0, "rot": []}
for i, q in FRAGEN.items():
    for t in texte(q):
        pruefe(i, t, z)
for f in sorted(glob.glob(os.path.join(WURZEL, "[09][0-9]_*.md")) + glob.glob(os.path.join(WURZEL, "kurz", "*.md"))):
    with open(f, encoding="utf-8") as h:
        for n, zeile in enumerate(h, 1):
            pruefe(f"{os.path.basename(f)}:{n}", re.sub(r"\*\*|`", "", zeile), z)
rot = [r for r in z["rot"] if (r[0].split(":")[0], r[1].strip()) not in AUSNAHMEN]
for r in rot:
    print("ROT", *r)
print(f"Gleichungen: {z['gut']} stimmen, {len(rot)} abweichend, {len(z['rot']) - len(rot)} Ausnahmen, {z['unlesbar']} nicht lesbar")
sys.exit(1 if rot else 0)
