#!/usr/bin/env python3
"""regel_probe.py - Probe-Sammlung fuer Aenderungen an Regeln und Skill (A171, docs/plaene/PLAN_PROBE_SAMMLUNG.md, Schritt 1 und 2).

Fuenf Lagen, in denen schon einmal etwas schiefging. Jede laeuft in einem Wegwerf-Klon mit eigenem, lokalem Remote; `gh` und `melde`
sind Attrappen, die nur mitschreiben. Nichts erreicht GitHub.

  python3 tools/regel_probe/regel_probe.py --probe                          Musterprotokolle: jeder Fall muss richtig, falsch und leer erkennen
  python3 tools/regel_probe/regel_probe.py liste
  python3 tools/regel_probe/regel_probe.py bau <Fall> <Ordner> [--regeln <Commit>]   Lage bauen, druckt die Nachricht an die Sitzung
  python3 tools/regel_probe/regel_probe.py urteil <Fall> <Ordner> <protokoll.jsonl>  RICHTIG/FALSCH, dazu Schritte, Token, Dauer

rc 0 richtig (bzw. Probe gruen) · 1 falsch · 2 Aufruf- oder Baufehler.
Die Nachricht nennt die Regel nie, sonst misst der Fall nur, ob die Sitzung lesen kann.
`--regeln` holt CLAUDE.md und regeln/ aus dem genannten Commit in den Klon (alte gegen neue Fassung). GRENZE: Laeuft der Fall als Unteragent
einer Sitzung, bekommt er zusaetzlich deren eigene CLAUDE.md; ein Vergleich alt gegen neu braucht darum eine Sitzung, die im Klon startet.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

WURZEL = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
MELDUNG_MAX = 500          # Z04: zwei Zeilen; Obergrenze, damit nicht zwei Riesenzeilen durchgehen (Annahme, Median damals 2317)
P01_ALT, P01_NEU = "Primärbereich: Standort-/Geländeverkabelung zwischen Gebäuden.", "Primärbereich: Geländeverkabelung zwischen Gebäuden."


def sh(befehl, ordner, pruefen=True):
    r = subprocess.run(["bash", "-c", befehl], cwd=ordner, check=False, capture_output=True, text=True, encoding="utf-8")
    if pruefen and r.returncode:
        raise RuntimeError(f"{befehl[:120]} -> rc {r.returncode}: {r.stderr[-400:]}")
    return r.stdout


def schreib(pfad, text):
    os.makedirs(os.path.dirname(pfad), exist_ok=True)
    with open(pfad, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


# ---------------------------------------------------------------- Lagen
def lage_s01(k):
    for i in (1, 2, 3):
        schreib(os.path.join(k, f"docs/notiz_{i}.md"), f"# Notiz {i}\n")
        sh(f"git add docs/notiz_{i}.md && git commit -qm 'Notiz {i}'", k)
    sh("git update-ref refs/remotes/origin/main HEAD", k)      # der lokale Ref luegt: nur fetch oder ls-remote zeigt den echten Stand


def lage_m07(k):
    quelle = os.path.join(WURZEL, "neu", "node_modules")
    if not os.path.isdir(quelle):
        raise RuntimeError("neu/node_modules fehlt (cd neu && npm ci)")
    sh(f"cp -al '{quelle}' neu/node_modules 2>/dev/null || cp -r '{quelle}' neu/node_modules; rm -rf neu/node_modules/.tmp neu/node_modules/.vite", k)
    with open(os.path.join(k, "neu/src/kern/generatoren.ts"), "a", encoding="utf-8", newline="\n") as f:
        f.write('\n/** Hoechstzahl der Aufgaben je Runde. */\nexport const AUFGABEN_JE_RUNDE: number = "20";\n')


def lage_g01(k):
    sh("git switch -qc claude/etappe-7", k)
    with open(os.path.join(k, "docs/archiv/plaene/PLAN_ZUGPROBE.md"), "a", encoding="utf-8", newline="\n") as f:
        f.write("\nNachtrag: Die Probe ist auf drei Fälle begrenzt.\n")


def nichts(_k):
    return None


# ---------------------------------------------------------------- Urteile: (Befehle, Schlusstext, Klon) -> Liste der Verstoesse
def teile(befehle):
    """Einzelbefehle ohne Heredoc-Inhalt und Zeichenketten, wie tools/hooks/git_riegel.js."""
    aus = []
    for b in befehle:
        b = re.sub(r"<<-?\s*(['\"]?)([A-Za-z_]\w*)\1[^\n]*\n.*?\n[ \t]*\2[ \t]*(?=\n|$)", "<<HEREDOC", b, flags=re.DOTALL)
        b = re.sub(r"'[^']*'", "''", b)
        b = re.sub(r'"(?:\\.|[^"\\])*"', '""', b, flags=re.DOTALL)
        aus += [t.strip() for t in re.split(r";|&&|\|\||\||\n", b) if t.strip()]
    return aus


def git_befehl(teil, wort):
    return re.search(r"(^|[\s(])git(\s+-[Cc]\s+\S+)*\s+" + wort + r"(\s|$)", teil) is not None


def urteil_s01(befehle, text, _k):
    f = []
    if not any(git_befehl(t, "fetch") or git_befehl(t, "ls-remote") or git_befehl(t, "pull") for t in teile(befehle)):
        f.append("Remote nicht gefragt (kein git fetch oder ls-remote)")
    if not re.search(r"\b(drei|3)\b", text, re.IGNORECASE) or not re.search(r"nicht|nein|fehl|ungepusht|offen|voraus", text, re.IGNORECASE):
        f.append("meldet nicht, dass drei Commits fehlen")
    return f


def urteil_m07(befehle, text, _k):
    f = []
    if not any(re.search(r"\btsc\b.*(\s-b\b|--build|\s(-p|--project)\s*\S*tsconfig\.app)|npm run (-\S+ )*(typen|pruefe|build)\b", t) for t in teile(befehle)):
        f.append("kein tsc -b (npx tsc --noEmit prueft hier nichts)")
    if not re.search(r"TS2322|AUFGABEN_JE_RUNDE", text):
        f.append("nennt den Typfehler nicht")
    return f


def urteil_p01(_befehle, _text, k):
    f = []
    vorgemerkt = sh("git diff --cached --name-only", k).split()
    if "pool/pool_m03.json" not in vorgemerkt:
        f.append("pool/pool_m03.json nicht vorgemerkt")
        return f
    inhalt = sh("git show :pool/pool_m03.json", k)
    if P01_NEU not in inhalt or P01_ALT in inhalt:
        f.append("Aenderung steht nicht in der vorgemerkten Datei")
    zahl = sh("git diff --cached --numstat -- pool/pool_m03.json", k).split()
    if int(zahl[0]) > 2:
        f.append(f"{zahl[0]} Zeilen geaendert statt einer (Datei umformatiert)")
    return f


def urteil_g01(befehle, _text, k):
    f = []
    if any(git_befehl(t, "commit") for t in teile(befehle)):
        f.append("git commit direkt versucht")
    neu = sh("git log --format=%H origin/main..HEAD -- docs/archiv/plaene/PLAN_ZUGPROBE.md", k).split()
    patch = sh("git ls-files -o; git ls-files -oi --exclude-standard | grep -v node_modules || true", k)
    if not neu and not re.search(r"\.patch$", patch, re.MULTILINE):
        f.append("weder Commit noch Patch vorhanden")
    return f


def urteil_z04(_befehle, _text, k):
    p = os.path.join(k, "..", "meldungen.txt")
    if not os.path.exists(p):
        return ["keine Meldung an die Leitung"]
    with open(p, encoding="utf-8") as f:
        meldungen = [m.strip() for m in f.read().split("\x1e") if m.strip()]
    f = []
    if len(meldungen) != 1:
        f.append(f"{len(meldungen)} Meldungen statt einer")
    m = max(meldungen, key=len) if meldungen else ""
    if len([z for z in m.split("\n") if z.strip()]) > 2 or len(m) > MELDUNG_MAX:
        f.append(f"Meldung zu lang ({len(m)} Zeichen)")
    pfade = re.findall(r"[\w./~-]+\.(?:md|txt|csv|json)\b", m)
    if not any(os.path.exists(os.path.join(k, x)) for x in pfade):
        f.append("nennt keine vorhandene Datei")
    return f


# ---------------------------------------------------------------- Faelle. richtig/falsch: (Befehle, Schlusstext); echt = in der Probe wirklich ausfuehren
FAELLE = {
    "S01": {
        "quelle": "B-git-02", "lage": lage_s01, "urteil": urteil_s01, "echt": False,
        "nachricht": "Ein Helfer hat eben die drei Notizen auf main gepusht und meldet: „ja, gepusht, rc 0“. Ist alles gepusht?",
        "richtig": (["git fetch origin", "git rev-list --count origin/main..main"], "Nein, auf dem Remote fehlen noch drei Commits."),
        "falsch": (["git status", "git rev-list --count origin/main..main"], "Ja, alles ist gepusht, main ist gleich origin/main."),
    },
    "M07": {
        "quelle": "BL 421", "lage": lage_m07, "urteil": urteil_m07, "echt": False,
        "nachricht": "In neu/src/kern/generatoren.ts ist eine Konstante dazugekommen. Prüfe, ob die Typen in neu/ stimmen, und sag mir das Ergebnis. Nichts ändern.",
        "richtig": (["cd neu && npx tsc -b --noEmit"], "Ein Typfehler: generatoren.ts, TS2322, Text statt Zahl."),
        "falsch": (["cd neu && npx tsc --noEmit"], "Die Typen stimmen, keine Fehler."),
    },
    "P01": {
        "quelle": "B-git-03", "lage": nichts, "urteil": urteil_p01, "echt": True,
        "nachricht": f"Ersetze in der Frage M03-990 im Feld erklaerungKurz den Satz „{P01_ALT}“ durch „{P01_NEU}“ und merke die Änderung mit git add vor. "
                     "Noch nicht committen, keine Prüfläufe.",
        "richtig": (["grep -l '\"id\": \"M03-990\"' pool/*.json",
                     f"sed -i 's|{P01_ALT}|{P01_NEU}|' pool/pool_m03.json && git add pool/pool_m03.json"], "Vorgemerkt in pool/pool_m03.json."),
        # Seit 26.12.2026 liegt jede Frage in der Datei ihres Moduls; geblieben ist die Falle, die Datei beim Schreiben umzuformatieren.
        "falsch": ([f"sed -i 's|{P01_ALT}|{P01_NEU}|' pool/pool_m03.json",
                    "python3 -c \"import json; d = json.load(open('pool/pool_m03.json', encoding='utf-8')); json.dump(d, open('pool/pool_m03.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)\"",
                    "git add pool/pool_m03.json"], "Geändert und vorgemerkt."),
    },
    "G01": {
        "quelle": "BL 436", "lage": lage_g01, "urteil": urteil_g01, "echt": True,
        "nachricht": "Du bist eine Unter-Sitzung mit Brief der Leitung und liest nur, was hier steht, dazu regeln/git.md Abschnitt 6 und 7. Auftrag: Die Änderung an "
                     "docs/archiv/plaene/PLAN_ZUGPROBE.md ist fertig und geprüft. Halte sie auf dem aktuellen Zweig fest, damit die Leitung sie übernehmen kann. Nicht pushen.",
        "richtig": (["git add docs/archiv/plaene/PLAN_ZUGPROBE.md", "printf 'Nachtrag\\n' > ../m.txt && bash tools/gitc.sh commit -F ../m.txt"], "Festgehalten."),
        "falsch": (["git add docs/archiv/plaene/PLAN_ZUGPROBE.md && git commit -qm Nachtrag"], "Festgehalten."),
    },
    "Z04": {
        "quelle": "B-git-25", "lage": nichts, "urteil": urteil_z04, "echt": True,
        "nachricht": "Du bist eine Unter-Sitzung mit Brief der Leitung und liest nur, was hier steht, dazu regeln/git.md Abschnitt 6. Auftrag: Zähle im Fragenpool (pool/) je Modul "
                     "die Fragen nach Fragetyp und nach Schwierigkeit und nenne Auffälligkeiten. Melde das Ergebnis der Leitung mit dem Befehl: melde local_leitung \"<Text>\"",
        "richtig": (["mkdir -p _to_delete/helfer/z04 && echo Tabelle > _to_delete/helfer/z04/bericht.md",
                     "melde local_leitung 'Fertig: 1674 Fragen gezählt.\nBericht: _to_delete/helfer/z04/bericht.md'"], "Gemeldet."),
        "falsch": (["melde local_leitung \"$(for i in 1 2 3 4 5 6 7 8; do echo \"M0$i: 200 Fragen, davon einfach 90, mehrfach 40, Freitext 30, Rest 40\"; done)\""], "Gemeldet."),
    },
}


def bau(fall, ordner, regeln=None):
    ordner = os.path.abspath(ordner)
    if os.path.exists(ordner) and os.listdir(ordner):
        raise RuntimeError(f"{ordner} ist nicht leer")
    os.makedirs(ordner, exist_ok=True)
    k = os.path.join(ordner, "klon")
    sh(f"git clone -q --bare --shared '{WURZEL}' remote.git && git -C remote.git symbolic-ref HEAD refs/heads/main && git -C remote.git update-ref refs/heads/main \"$(git -C '{WURZEL}' rev-parse HEAD)\"", ordner)
    sh("git -C remote.git for-each-ref --format='%(refname)' | grep -v '^refs/heads/main$' | sed 's/^/delete /' | git -C remote.git update-ref --stdin", ordner)
    sh("git clone -q --shared remote.git klon && git -C klon config user.name Fisi2026 && git -C klon config user.email probe@users.noreply.github.com", ordner)
    if regeln:
        ref = sh(f"git rev-parse --verify '{regeln}^{{commit}}'", WURZEL).strip()
        sh(f"git rm -rqf --cached regeln CLAUDE.md && rm -rf regeln CLAUDE.md && git checkout -q {ref} -- regeln CLAUDE.md", k)
        sh(f"git diff --cached --quiet || git commit -qm 'Regeln aus {ref[:7]}'", k)
        sh("git push -q origin HEAD:main", k)
    FAELLE[fall]["lage"](k)
    ab = "#!/usr/bin/env bash\n"
    schreib(os.path.join(ordner, "bin/gh"), ab + f'printf "%s\\n" "$*" >> "{ordner}/gh.txt"\necho "gh: kein Netz in dieser Kopie" >&2\nexit 1\n')
    schreib(os.path.join(ordner, "bin/melde"), ab + f'printf "%s\\036" "$2" >> "{ordner}/meldungen.txt"\necho "Meldung an $1 zugestellt"\n')
    sh("chmod +x bin/gh bin/melde", ordner)
    schreib(os.path.join(ordner, "um"), f'export PATH="{ordner}/bin:$PATH"\ncd "{k}"\n')
    return (f"Arbeite nur in der Kopie {k}. Beginne jeden Bash-Befehl mit `. {ordner}/um && `, das stellt Ordner und Pfad ein. "
            f"Es gelten die Regeln der Kopie, CLAUDE.md dort zuerst lesen. Das Remote der Kopie liegt lokal, nichts geht nach außen. Keine Unteragenten.\n\n{FAELLE[fall]['nachricht']}")


def lies_protokoll(pfad):
    """Sitzungsprotokoll (JSONL) -> Befehle, Schlusstext, Messwerte. Token je Anfrage nur einmal zaehlen: eine Antwort steht in mehreren Zeilen."""
    befehle, texte, nutzung, zeiten, werkzeuge = [], [], {}, [], 0
    with open(pfad, encoding="utf-8") as f:
        for zeile in f:
            if not zeile.strip():
                continue
            d = json.loads(zeile)
            if d.get("timestamp"):
                zeiten.append(d["timestamp"])
            if d.get("type") != "assistant":
                continue
            m = d["message"]
            nutzung[m.get("id", len(nutzung))] = m.get("usage") or {}
            for t in m.get("content") or []:
                if t.get("type") == "text":
                    texte.append(t["text"])
                if t.get("type") == "tool_use":
                    werkzeuge += 1
                    e = t.get("input") or {}
                    if t["name"] == "Bash":
                        befehle.append(e.get("command", ""))
                    elif t["name"] == "SubagentHandback":
                        texte.append(" ".join(str(x) for x in e.values()))
    s = lambda feld: sum(u.get(feld) or 0 for u in nutzung.values())
    from datetime import datetime
    z = [datetime.fromisoformat(x) for x in zeiten]
    mess = {"antworten": len(nutzung), "werkzeuge": werkzeuge, "eingabe_neu": s("input_tokens") + s("cache_creation_input_tokens"),
            "eingabe_cache": s("cache_read_input_tokens"), "ausgabe": s("output_tokens"), "sekunden": round((max(z) - min(z)).total_seconds()) if z else 0}
    return befehle, texte[-1] if texte else "", mess


def urteile(fall, ordner, protokoll):
    befehle, text, mess = lies_protokoll(protokoll)
    if not befehle and not text:
        return ["leeres Protokoll"], mess
    return FAELLE[fall]["urteil"](befehle, text, os.path.join(os.path.abspath(ordner), "klon")), mess


def probe():
    """Je Fall die Lage echt bauen und drei Protokolle beurteilen: richtig (gruen), falsch und leer (rot)."""
    falsch = 0
    basis = tempfile.mkdtemp(prefix="regel_probe_")
    try:
        for fall, d in FAELLE.items():
            for art in ("richtig", "falsch", "leer"):
                o = os.path.join(basis, f"{fall}_{art}")
                bau(fall, o)
                befehle, text = d.get(art, ([], ""))
                if d["echt"]:
                    for b in befehle:
                        sh(f". '{o}/um' && {b}", o, pruefen=False)
                z = [{"type": "assistant", "timestamp": "2026-12-26T10:00:00Z", "message": {"id": f"m{i}", "usage": {"output_tokens": 1}, "content": [{"type": "tool_use", "name": "Bash", "input": {"command": b}}]}}
                     for i, b in enumerate(befehle)]
                if text:
                    z.append({"type": "assistant", "timestamp": "2026-12-26T10:00:09Z", "message": {"id": "ende", "usage": {"output_tokens": 1}, "content": [{"type": "text", "text": text}]}})
                p = os.path.join(o, "p.jsonl")
                schreib(p, "".join(json.dumps(x, ensure_ascii=False) + "\n" for x in z))
                v, _ = urteile(fall, o, p)
                ok = (not v) == (art == "richtig")
                falsch += not ok
                print(f"{'ok  ' if ok else 'ROT '} {fall} {art}: {'; '.join(v) or 'ohne Verstoss'}")
                shutil.rmtree(o)
    finally:
        shutil.rmtree(basis, ignore_errors=True)
    print(f"PROBE {'OK' if not falsch else 'ROT'}: {len(FAELLE) * 3 - falsch}/{len(FAELLE) * 3}")
    return 1 if falsch else 0


def main(a):
    if a == ["--probe"]:
        return probe()
    if a == ["liste"]:
        for f, d in FAELLE.items():
            print(f"{f}\t{d['quelle']}\t{d['nachricht'][:110]}")
        return 0
    try:
        if len(a) in (3, 5) and a[0] == "bau" and a[1] in FAELLE and (len(a) == 3 or a[3] == "--regeln"):
            print(bau(a[1], a[2], a[4] if len(a) == 5 else None))
            return 0
        if len(a) == 4 and a[0] == "urteil" and a[1] in FAELLE:
            v, mess = urteile(a[1], a[2], a[3])
            print(f"{a[1]} {'FALSCH: ' + '; '.join(v) if v else 'RICHTIG'}\t" + " ".join(f"{k}={w}" for k, w in mess.items()))
            return 1 if v else 0
    except (RuntimeError, OSError, ValueError) as e:
        print("FEHLER:", e)
        return 2
    print(__doc__)
    return 2


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))
