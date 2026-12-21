"""tools/regelkern.py – Waechter fuer die Teilung der Regeldateien in Regelkern + Belege (A156, 21.12.2026).

WARUM ES DAS GIBT: Plan docs/plaene/PLAN_REGELN_KERN.md (Nutzer 21.12.2026: „vorsichtig … Regeln nicht verlieren“).
Je Themendatei gibt es zwei Dateien:
  regeln/<thema>.md          Regelkern, wird GANZ gelesen: jede gueltige Regel als knapper Satz mit Verweis (Beleg: B-<thema>-<nr>)
  regeln/belege/<thema>.md   Belege, nur bei Bedarf gelesen: die bisherigen Bloecke WOERTLICH, jeder mit einer Ankerzeile
                             `**Anker:** B-<thema>-<nr>` direkt unter seiner `### `-Ueberschrift.
Ein Block, dessen Regel nicht mehr gilt, traegt in der Ankerzeile „aufgehoben …“ und steht NICHT im Kern.
⚠️ DER TEURE FEHLER, DEN ES VERHINDERT: eine Regel faellt beim Kuerzen still heraus. Deshalb wird rot,
   (1) ein Beleg-Block ohne Ankerzeile, (2) ein Anker doppelt, (3) ein Anker, auf den der Kern nicht verweist und der
   nicht „aufgehoben“ ist, (4) ein Kern-Verweis ins Leere, (5) ein aufgehobener Anker, auf den der Kern noch verweist.
   Die woertliche Vollstaendigkeit der Belege prueft --gegenprobe einmal beim Teilen (wie tools/rotiere.py).

BENUTZUNG
  python3 tools/regelkern.py --pruefe                  # alle Themen mit regeln/belege/<thema>.md; erste Zeile OK … / BEFUND …
  python3 tools/regelkern.py --probe                   # Faelle mit bekannter Antwort, letzte Zeile "PROBE OK n/n"
  python3 tools/regelkern.py --gegenprobe ALT NEU      # jede nicht leere Zeile von ALT steht in NEU; ALT darf git:<rev>:<pfad> sein
"""
import os
import re
import subprocess
import sys

for _s in (sys.stdout, sys.stderr):  # cp1252-Konsole unter Windows (BUILD_LOG 134)
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8")

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ANKER = re.compile(r"^\*\*Anker:\*\*\s+(B-([a-z]+)-(\d+))\b(.*)$")


def pruefe_thema(thema, kern_text, belege_text):
    """Liefert (befunde, anzahl_anker, anzahl_aufgehoben)."""
    befunde = []
    zeilen = belege_text.splitlines()
    anker = {}  # id -> aufgehoben?
    for i, z in enumerate(zeilen):
        if z.startswith("### "):
            # naechste nicht leere Zeile muss die Ankerzeile sein
            j = i + 1
            while j < len(zeilen) and not zeilen[j].strip():
                j += 1
            m = ANKER.match(zeilen[j]) if j < len(zeilen) else None
            if not m:
                befunde.append(f"{thema}: Beleg-Block ohne Ankerzeile: {z[:70]}")
        m = ANKER.match(z)
        if m:
            aid, athema = m.group(1), m.group(2)
            if athema != thema:
                befunde.append(f"{thema}: Anker {aid} gehoert zu einem anderen Thema")
            if aid in anker:
                befunde.append(f"{thema}: Anker {aid} doppelt")
            anker[aid] = "aufgehoben" in m.group(4)
            if anker[aid] and not re.search(r"\bdurch\b", m.group(4)):
                befunde.append(f"{thema}: {aid} 'aufgehoben' ohne 'durch …' (wer oder was hob die Regel auf?)")
    verweise = set(re.findall(rf"\bB-{re.escape(thema)}-\d+\b", kern_text))
    # Wer den Waechter gruen bekommen will, schreibt eine Zeile nur aus Verweisen – ein Verweis zaehlt nur mit Regeltext daneben.
    #    Gezaehlt je Listenpunkt: eingerueckte Folgezeilen gehoeren zum Punkt davor.
    punkte = []
    for z in kern_text.splitlines():
        if z[:1] in (" ", "\t") and z.strip() and punkte:
            punkte[-1] += " " + z.strip()
        else:
            punkte.append(z)
    for z in punkte:
        if re.search(rf"\bB-{re.escape(thema)}-\d+\b", z):
            rest = re.sub(r"\(?Beleg:[^)]*\)?|\bB-[a-z]+-\d+\b|[-*,;:·()\s]", "", z)
            if len(rest) < 25:
                befunde.append(f"{thema}: Kern-Zeile mit Verweis, aber ohne Regeltext: {z.strip()[:70]}")
    for aid, aufg in sorted(anker.items()):
        if aufg and aid in verweise:
            befunde.append(f"{thema}: {aid} ist aufgehoben, der Kern verweist noch darauf")
        if not aufg and aid not in verweise:
            befunde.append(f"{thema}: {aid} ohne Kernsatz (weder Verweis im Kern noch 'aufgehoben')")
    for v in sorted(verweise - set(anker)):
        befunde.append(f"{thema}: Kern verweist auf {v}, den es in den Belegen nicht gibt")
    return befunde, len(anker), sum(1 for a in anker.values() if a)


def lies(pfad):
    with open(pfad, encoding="utf-8") as f:
        return f.read()


def pruefe_alle(wurzel=WURZEL):
    bdir = os.path.join(wurzel, "regeln", "belege")
    themen = sorted(f[:-3] for f in os.listdir(bdir) if f.endswith(".md")) if os.path.isdir(bdir) else []
    alle, n_anker, n_aufg = [], 0, 0
    for t in themen:
        kern = os.path.join(wurzel, "regeln", t + ".md")
        if not os.path.isfile(kern):
            alle.append(f"{t}: Belege ohne Kern regeln/{t}.md")
            continue
        b, a, u = pruefe_thema(t, lies(kern), lies(os.path.join(bdir, t + ".md")))
        alle += b
        n_anker += a
        n_aufg += u
    return alle, themen, n_anker, n_aufg


def text_von(quelle):
    if quelle.startswith("git:"):
        _, rev, pfad = quelle.split(":", 2)
        return subprocess.run(["git", "show", f"{rev}:{pfad}"], cwd=WURZEL, capture_output=True,
                              text=True, encoding="utf-8", check=True).stdout
    return lies(quelle)


def gegenprobe(alt_text, neu_text):
    """Nicht leere Zeilen von ALT, die in NEU nicht (als ganze Zeile) vorkommen."""
    neu = {z.rstrip() for z in neu_text.splitlines()}
    return [z for z in alt_text.splitlines() if z.strip() and z.rstrip() not in neu]


def probe():
    kern_gut = ("- Regel eins: immer erst messen, dann reden (Beleg: B-x-1)\n- Regel zwei: nie direkt auf main,\n"
                "  nur per PR (Beleg: B-x-2, B-x-3)\n")
    bel_gut = ("# Belege\n\n### 01.01. – A\n**Anker:** B-x-1\ntext\n\n### 02.01. – B\n\n**Anker:** B-x-2\n"
               "### 03.01. – C\n**Anker:** B-x-3\n### 04.01. – D\n**Anker:** B-x-4 · aufgehoben am 05.01. durch B-x-3\nalt\n")
    faelle = [
        ("gesund", kern_gut, bel_gut, 0),
        ("Block ohne Anker", kern_gut, bel_gut + "### 06.01. – E\ntext ohne Anker\n", 1),
        ("Anker ohne Kernsatz", kern_gut, bel_gut + "### 06.01. – E\n**Anker:** B-x-5\n", 1),
        ("Kern-Verweis ins Leere", kern_gut + "- Regel drei mit genug Regeltext daneben (Beleg: B-x-9)\n", bel_gut, 1),
        ("Anker doppelt", kern_gut, bel_gut + "### 06.01. – E\n**Anker:** B-x-1\n", 1),
        ("aufgehoben, aber im Kern", kern_gut + "- alte Regel, die nicht mehr gilt, hier (Beleg: B-x-4)\n", bel_gut, 1),
        ("fremdes Thema (auch ohne Kernsatz)", kern_gut, bel_gut + "### 06.01. – E\n**Anker:** B-y-1\n", 2),
        ("aufgehoben ohne 'durch'", kern_gut, bel_gut + "### 06.01. – E\n**Anker:** B-x-5 · aufgehoben\n", 1),
        ("Verweisliste ohne Regeltext", kern_gut + "- (Beleg: B-x-5)\n", bel_gut + "### 06.01. – E\n**Anker:** B-x-5\n", 1),
        ("B-x-10 ist nicht B-x-1", "- Regel mit genug Text fuer den Kern (Beleg: B-x-10, B-x-2, B-x-3)\n", bel_gut, 2),  # B-x-1 ohne Kern, B-x-10 ins Leere
    ]
    ok = 0
    for name, k, b, soll in faelle:
        ist = len(pruefe_thema("x", k, b)[0])
        if ist == soll:
            ok += 1
        else:
            print(f"  ROT {name}: {ist} Befund(e), erwartet {soll}")
    g_faelle = [
        ("alles da", "a\n\nb\n", "x\nb\na\n", 0),
        ("Zeile fehlt", "a\nb\nc\n", "a\nc\n", 1),
        ("Teilzeile zaehlt nicht", "abc\n", "abcd\n", 1),
    ]
    for name, a, n, soll in g_faelle:
        ist = len(gegenprobe(a, n))
        if ist == soll:
            ok += 1
        else:
            print(f"  ROT gegenprobe {name}: {ist}, erwartet {soll}")
    gesamt = len(faelle) + len(g_faelle)
    print(("PROBE OK " if ok == gesamt else "PROBE ROT ") + f"{ok}/{gesamt}")
    return 0 if ok == gesamt else 1


def main(argv):
    if not argv or argv[0] in ("-h", "--help"):
        print(__doc__)
        return 0
    if argv[0] == "--probe":
        return probe()
    if argv[0] == "--pruefe":
        befunde, themen, n_anker, n_aufg = pruefe_alle()
        if befunde:
            print(f"BEFUND {len(befunde)}: {befunde[0]}")
            for b in befunde[1:]:
                print("  " + b)
            return 1
        liste = ", ".join(themen) or "-"
        print(f"OK {len(themen)} Thema/Themen geteilt ({liste}), {n_anker} Belege, davon {n_aufg} aufgehoben")
        return 0
    if argv[0] == "--gegenprobe" and len(argv) == 3:
        fehlt = gegenprobe(text_von(argv[1]), text_von(argv[2]))
        print(f"GEGENPROBE {len(fehlt)} fehlende Zeile(n)")
        for z in fehlt[:20]:
            print("  - " + z[:120])
        return 0 if not fehlt else 1
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
