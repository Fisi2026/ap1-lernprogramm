#!/usr/bin/env python3
"""P2_messen.py - misst die Doppelung „Parallel arbeiten“ (A167). Nur lesen. Aufruf: python3 P2_messen.py [--liste] [--wege]

Jeder Abschnitt ist lueckenlos in Stuecke zerlegt: (Gruppe, Regel, Anfang des Stuecks). Ein Stueck reicht bis zum naechsten.
Gruppen: B = Regel steht in beiden · E = nur in dieser Datei · V = Ueberschrift, Verweis, Belegangabe (keine Regel)
"""
import os
import re
import sys

W = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
S = "tools/plugin/fisi/skills/fisi-lernapp/"

SKILL = [
    ("V", "Ueberschrift", "## Parallel arbeiten"),
    ("B", "R1 Standard", "Gilt ohne dass"),
    ("B", "R2 Werkzeuge", "Sitzungs-Werkzeuge:"),
    ("B", "R3 Zerlegungssatz", "0. **Zerlegungssatz"),
    ("E", "S1 ohne Satz kein Schritt", "Ohne diesen Satz kein"),
    ("B", "R3 Zerlegungssatz", "nicht um Erlaubnis fragen"),
    ("B", "R4 zerlegen", "1. Zerlegen in"),
    ("E", "S2 Beispiele Teilung", "(z. B. Pool"),
    ("B", "R4 sofort starten, lokal", "2. Jeden abtrennbaren"),
    ("E", "S3 Brief: Dateien, Ziel, fertig, Zweig", "Brief: Dateien, Ziel"),
    ("B", "R5 Brief traegt Regeln", "diese Regeln + Orchestrator-ID"),
    ("E", "S4 Zusaetze Commit-Weg", "(kein eigener Commit"),
    ("B", "R5 Brief traegt Regeln", "gemeinsame Dateien tabu (Nr. 4)"),
    ("B", "R6 kein voller check.sh", "kein voller `check.sh`"),
    ("B", "R5 Brief traegt Regeln", "kein Version-Bump (Nr. 7)"),
    ("B", "R7 git config (git.md Abschn. 7)", "bei Commits im Worktree"),
    ("B", "R5 Brief traegt Regeln", "bei Subagenten der Pfad"),
    ("B", "R8 Meldung 2 Zeilen", "Meldungen an die Leitung"),
    ("E", "S5 weitere Regeln, die der Teil braucht", "– und jede weitere"),
    ("B", "R9 Leitung uebernimmt", "3. Eine Leitung"),
    ("B", "R10 gemeinsame Dateien", "4. Gemeinsame Dateien"),
    ("B", "R11 nur Orchestrator startet", "5. **Nur der Orchestrator"),
    ("E", "S6 Ablage der Notiz", "in den gemeinsamen"),
    ("B", "R11 nur Orchestrator startet", "Meldung per `SendMessage`"),
    ("B", "R12 archivieren", "6. **Archivieren im selben"),
    ("E", "S7 auch bei PR gemergt / uebergeben", "PR gemergt, Befund"),
    ("B", "R12 archivieren", "→ in derselben"),
    ("E", "S8 Auto-Modus verweigert: sagen", "Verweigert der Auto-Modus"),
    ("B", "R13 gestoppte wecken", "**Gestoppte Unter-Sitzung**"),
    ("E", "S9 Weck-Brief: Rest + neue ID", "Brief = nur der Rest"),
    ("B", "R13 gestoppte wecken", "Vorher ihren Worktree-Diff"),
    ("B", "R14 Release (git.md Abschn. 5)", "7. **Release/Version-Bump"),
    ("B", "R15 Leitung schlank", "8. **Leitung schlank"),
    ("V", "Verweis Abschn. 7", "9. Einrichtung einer"),
    ("V", "Verweis agenten.md", "Sitzungen sind keine"),
    ("E", "S10 Folge-Brief traegt beide Schlagworte", "Jeder Brief an eine Folgesitzung"),
]
GIT = [
    ("V", "Ueberschrift", "## 6. Parallel"),
    ("B", "R4 sofort starten, lokal", "- Ort: Leit-"),
    ("E", "G1 Cloud haengt sich nicht um", "Eine Cloud-Sitzung kann"),
    ("B", "R3 Zerlegungssatz", "- Vor dem ersten"),
    ("E", "G2 nicht ankuendigen", "nicht ankündigen"),
    ("E", "G3 Hook-Zeile [regeln]", "Hook-Zeile `[regeln]`"),
    ("B", "R4 sofort starten, lokal", "- Jeder abtrennbare"),
    ("E", "G4 use_worktree: true", "(`use_worktree: true`"),
    ("B", "R9 Leitung uebernimmt", "Die Leitung übernimmt per"),
    ("B", "R10 gemeinsame Dateien", "`BUILD_LOG.md`, `aufgaben"),
    ("B", "R2 Werkzeuge", "- Sitzungs-Werkzeuge:"),
    ("E", "G5 prompt, title, tags", "(dort `prompt`"),
    ("B", "R2 Werkzeuge", "die Werkzeugliste entscheidet"),
    ("B", "R11 nur Orchestrator startet", "- Nur der Orchestrator"),
    ("B", "R16 Unter-Sitzung laedt nichts (SKILL Start)", "- Unter-Sitzung mit Brief"),
    ("B", "R5 Brief traegt Regeln", "Darum trägt jeder"),
    ("E", "G6 Brief traegt „Parallel arbeiten“", "„Parallel arbeiten = Standard“."),
    ("B", "R6 kein voller check.sh", "- Unter-Sitzungen fahren"),
    ("E", "G7 Befehle der Einzelpruefung", "Einzelprüfung (`bash"),
    ("B", "R6 kein voller check.sh", "Stand als Zweig"),
    ("E", "G8 Ausnahme Messauftrag", "Ausnahme: der Auftrag"),
    ("B", "R8 Meldung 2 Zeilen", "- Meldung einer"),
    ("E", "G9 Notizordner, auch Schlussmeldung", "oder im Notizordner"),
    ("B", "R12 archivieren", "- Archivieren im selben"),
    ("B", "R17 list_sessions (SKILL Start Nr. 6)", "- Start einer Leitung"),
    ("B", "R13 gestoppte wecken", "Gestoppte Unter-Sitzung mit"),
    ("B", "R18 sichern (uebergabe.md)", "Vor dem Abschalten"),
    ("B", "R15 Leitung schlank", "- Leitung schlank"),
]


def lies(p):
    with open(os.path.join(W, p), encoding="utf-8") as f:
        return f.read()


def block(text, kopf):
    a = text.index(kopf)
    e = text.index("\n## ", a) + 1
    return text[a:e]


def teile(text, plan):
    pos, p = [], 0
    for g, r, a in plan:
        i = text.index(a, p)      # Reihenfolge erzwungen, fehlt ein Anfang -> ValueError
        pos.append(i)
        p = i + len(a)
    assert pos[0] == 0
    pos.append(len(text))
    return [(g, r, text[pos[i]:pos[i + 1]]) for i, (g, r, _) in enumerate(plan)]


def b(t):
    return len(t.encode("utf-8"))


def zeige(name, text, plan):
    s = teile(text, plan)
    beleg = 0
    summe = {"B": 0, "E": 0, "V": 0}
    for g, r, t in s:
        bl = sum(b(m) for m in re.findall(r" ?\(Beleg:[^)]*\)", t))
        beleg += bl
        summe[g] += b(t) - bl
        if "--liste" in sys.argv:
            print(f"  {g} {b(t):5d}  {r}: {' '.join(t.split())[:110]}")
    summe["V"] += beleg
    assert sum(summe.values()) == b(text)
    print(f"{name}: {b(text)} Bytes · beide {summe['B']} · nur hier {summe['E']} · Kopf/Verweis/Beleg {summe['V']} (davon Beleg {beleg})")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sk, gi = lies(S + "SKILL.md"), lies("regeln/git.md")
    zeige("SKILL.md Block", block(sk, "## Parallel arbeiten"), SKILL)
    zeige("git.md Abschn. 6", block(gi, "## 6. Parallel"), GIT)
    ag, ue = lies(S + "agenten.md"), lies(S + "uebergabe.md")
    print("agenten.md Punkt „Abgrenzung“:", b(ag[ag.index("- **Abgrenzung:**"):ag.index("- **Ab 80 %")]))
    print("uebergabe.md Satz „Ein Unterchat“:", b(ue[ue.index("Ein Unterchat übergibt"):ue.index(" Ohne Sitzungs-Werkzeug")]))
    print("Ganze Dateien: SKILL.md", b(sk), "· git.md", b(gi))
    if "--wege" in sys.argv:
        with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "P2_entwuerfe.md"), encoding="utf-8") as f:
            m = re.split(r"<!-- ([A-Z-]+) -->\n", f.read())
        ent = dict(zip(m[1::2], m[2::2]))
        alt_s, alt_g = block(sk, "## Parallel arbeiten"), block(gi, "## 6. Parallel")
        sys.path.insert(0, os.path.join(W, "tools"))
        import regelkern
        for weg in "AB":
            ns, ng = ent[weg + "-SKILL"], ent[weg + "-GIT"]
            ds, dg = b(ns) - b(alt_s), b(ng) - b(alt_g)
            bef = regelkern.pruefe_thema("git", gi.replace(alt_g, ng), lies("regeln/belege/git.md"))[0]
            print(f"Weg {weg}: SKILL.md {ds:+d} · git.md {dg:+d} · zusammen {ds + dg:+d} Bytes · Regelkern-Waechter {'OK' if not bef else bef}")
        ohne = regelkern.pruefe_thema("git", gi.replace(alt_g, "## 6. siehe Skill\n\n"), lies("regeln/belege/git.md"))[0]
        print(f"Gegenprobe, Abschnitt 6 nur als Verweis: {len(ohne)} Befunde")
