#!/usr/bin/env python3
"""tools/dora.py - DORA-Kennzahlen aus GitHub (N42 B4, 30.11.2026, E082).

Liest NUR (GET ueber `gh api`) die Laeufe von ci.yml auf main, ihre Jobs und die gemergten PRs. Je Monat (UTC):
  Deploy-Haeufigkeit  gruene Deploy-Jobs; ein Job ohne Cloudflare-Token (Schritt "Ohne Token kein Deploy" gruen, bis 29.12.2026) zaehlt nicht
  Liefertempo         Median: erster Commit des PR (Autor-Datum; ohne PR: Kopf-Commit des Laufs) -> Ende des gruenen
                      Deploy-Jobs. Ein Lauf ohne gruenen Deploy (rot, abgebrochen) wird mit dem naechsten gruenen geliefert.
  Ausfallquote        rote Deploy-Jobs / (gruene + rote), jeder Versuch (Re-run) einzeln
  Wiederherstellung   Median: Ende des ersten roten Deploy-Jobs -> Ende des naechsten gruenen; offene zaehlen als offen
NICHT erfasst (Nutzer-Entscheid 30.11.2026, E082): Rollbacks (GitHub kennt sie nicht) und Nacharbeit.
Ohne Daten steht "-", nie 0. Antwortet gh nicht oder liefert es keinen Lauf: rc 2, kein Bericht.

  python3 tools/dora.py [--monat JJJJ-MM | --vormonat] [--aus bericht.md] [--titel-aus titel.txt]
  python3 tools/dora.py --probe      # Faelle mit bekannter Antwort, ohne Netz
"""
import argparse
import datetime as dt
import json
import os
import shutil
import statistics
import subprocess
import sys

REPO = os.environ.get("GITHUB_REPOSITORY") or "Fisi2026/ap1-lernprogramm"
DATEN_AB = "2026-11-26"          # neues Repo (N40 V3) - davor gibt es hier keine Laeufe
DEPLOY_JOB = "Deploy zu Cloudflare"
SCHRITT_OHNE_ZUGANG = "Ohne Token kein Deploy"     # Schrittname aus ci.yml


class Stumm(Exception):
    """Die Quelle antwortet nicht oder leer - es gibt dann keinen Bericht."""


def zeit(text):
    return dt.datetime.fromisoformat(text).astimezone(dt.UTC)


# ---------------------------------------------------------------- Sammeln (nur GET)

def gh(pfad):
    programm = shutil.which("gh")
    if not programm:
        raise Stumm("gh fehlt im PATH")
    # feste Argumentliste, ohne Shell; pfad entsteht nur hier im Skript aus REPO und GitHub-IDs
    try:
        r = subprocess.run([programm, "api", "--method", "GET", pfad],
                           capture_output=True, text=True, encoding="utf-8", timeout=60, check=False)
    except subprocess.TimeoutExpired as e:
        raise Stumm(f"gh api {pfad}: keine Antwort nach 60 s") from e
    if r.returncode != 0:
        raise Stumm(f"gh api {pfad}: {r.stderr.strip()[:200]}")
    return json.loads(r.stdout)


def seiten(pfad, feld=None, hole=gh):
    """Alle Seiten einer Liste (100 je Seite)."""
    alle, seite = [], 1
    while True:
        antwort = hole(f"{pfad}{'&' if '?' in pfad else '?'}per_page=100&page={seite}")
        teil = antwort[feld] if feld else antwort
        alle += teil
        if len(teil) < 100:
            return alle
        seite += 1


def deploy_versuche(jobs):
    """Jobs eines Laufs -> [(ergebnis, ende)] nur fuer echte Deploy-Versuche."""
    out = []
    for j in jobs:
        if not j["name"].startswith(DEPLOY_JOB) or j["conclusion"] not in ("success", "failure"):
            continue
        if any(s["name"] == SCHRITT_OHNE_ZUGANG and s["conclusion"] == "success" for s in j.get("steps") or []):
            continue
        out.append(("gruen" if j["conclusion"] == "success" else "rot", zeit(j["completed_at"])))
    return sorted(out, key=lambda v: v[1])


def sammle(hole=gh):
    """-> [{sha, erstellt, beginn, pr, versuche}] je Lauf auf main, aelteste zuerst."""
    basis = f"repos/{REPO}"
    runs = seiten(f"{basis}/actions/workflows/ci.yml/runs?branch=main&created=%3E%3D{DATEN_AB}",
                  "workflow_runs", hole)
    if not runs:
        raise Stumm("kein einziger CI-Lauf auf main")
    prs = {p["merge_commit_sha"]: p["number"]
           for p in seiten(f"{basis}/pulls?state=closed&base=main", None, hole) if p.get("merged_at")}
    laeufe = []
    for r in sorted(runs, key=lambda x: x["created_at"]):
        pr = prs.get(r["head_sha"])
        if pr:
            daten = [c["commit"]["author"]["date"] for c in seiten(f"{basis}/pulls/{pr}/commits", None, hole)]
        else:
            daten = [r["head_commit"]["timestamp"]]
        jobs = seiten(f"{basis}/actions/runs/{r['id']}/jobs?filter=all", "jobs", hole)
        laeufe.append({"sha": r["head_sha"], "erstellt": zeit(r["created_at"]),
                       "beginn": min(zeit(d) for d in daten), "pr": pr, "versuche": deploy_versuche(jobs)})
    return laeufe


# ---------------------------------------------------------------- Rechnen (rein)

def ereignisse(laeufe):
    """-> (deploys [(ergebnis, ende)], lieferungen [(ende, dauer, mit_pr)], ausfaelle [(beginn, ende|None)], wartend)."""
    versuche = sorted(((ende, erg, i) for i, lauf in enumerate(laeufe) for erg, ende in lauf["versuche"]))
    deploys = [(erg, ende) for ende, erg, _ in versuche]
    lieferungen, ausfaelle, geliefert, rot_seit = [], [], set(), None
    for ende, erg, i in versuche:
        if erg == "rot":
            rot_seit = rot_seit or ende
            continue
        if rot_seit:
            ausfaelle.append((rot_seit, ende))
            rot_seit = None
        for k in range(i + 1):          # dieser Lauf und alle aelteren, noch nicht gelieferten
            if k not in geliefert:
                geliefert.add(k)
                lieferungen.append((ende, ende - laeufe[k]["beginn"], bool(laeufe[k]["pr"])))
    if rot_seit:
        ausfaelle.append((rot_seit, None))
    return deploys, lieferungen, ausfaelle, len(laeufe) - len(geliefert)


def monat_von(t):
    return t.strftime("%Y-%m")


def beobachtete_tage(monat, heute):
    """Tage des Monats, fuer die es Daten geben kann (ab DATEN_AB, hoechstens bis heute)."""
    erster = dt.date.fromisoformat(monat + "-01")
    naechster = (erster + dt.timedelta(days=32)).replace(day=1)
    von = max(erster, dt.date.fromisoformat(DATEN_AB))
    bis = min(naechster - dt.timedelta(days=1), heute)
    return max((bis - von).days + 1, 0)


def kennzahlen(laeufe, monat, heute):
    deploys, lieferungen, ausfaelle, _ = ereignisse(laeufe)
    im = [erg for erg, ende in deploys if monat_von(ende) == monat]
    dauern = [(d, pr) for ende, d, pr in lieferungen if monat_von(ende) == monat]
    aus = [(a, b) for a, b in ausfaelle if monat_von(a) == monat]
    heil = [b - a for a, b in aus if b]
    return {
        "monat": monat,
        "tage": beobachtete_tage(monat, heute),
        "gruen": im.count("gruen"),
        "rot": im.count("rot"),
        "quote": im.count("rot") / len(im) if im else None,
        "tempo": statistics.median(d for d, _ in dauern) if dauern else None,
        "geliefert": len(dauern),
        "ohne_pr": sum(1 for _, pr in dauern if not pr),
        "wieder": statistics.median(heil) if heil else None,
        "ausfaelle": len(aus),
        "offen": sum(1 for _, b in aus if not b),
    }


def dauer_text(d):
    if d is None:
        return "–"
    minuten = d.total_seconds() / 60
    if minuten < 90:
        return f"{minuten:.0f} min"
    if minuten < 48 * 60:
        return f"{minuten / 60:.1f} h".replace(".", ",")
    return f"{minuten / 1440:.1f} Tage".replace(".", ",")


def zeile(k):
    je_woche = f"{k['gruen'] * 7 / k['tage']:.1f}".replace(".", ",") if k["tage"] else "–"
    quote = "–" if k["quote"] is None else f"{k['quote'] * 100:.0f} % ({k['rot']}/{k['gruen'] + k['rot']})"
    tempo = dauer_text(k["tempo"])
    if k["geliefert"]:
        tempo += f" (n={k['geliefert']}, ohne PR {k['ohne_pr']})"
    wieder = dauer_text(k["wieder"])
    if k["ausfaelle"]:
        wieder += f" (Ausfälle {k['ausfaelle']}, offen {k['offen']})"
    return f"| {k['monat']} | {k['tage']} | {k['gruen']} ({je_woche}/Woche) | {tempo} | {quote} | {wieder} |"


def bericht(laeufe, monat, heute):
    monate = sorted({monat_von(lauf["erstellt"]) for lauf in laeufe} | {monat})
    k = kennzahlen(laeufe, monat, heute)
    stand = " – Zwischenstand, Monat läuft noch" if monat == monat_von(heute) else ""
    wartend = ereignisse(laeufe)[3]
    kopf = ["| Monat | Tage mit Daten | Deploys (grün) | Liefertempo (Median) | Ausfallquote | Wiederherstellung (Median) |",
            "|---|---|---|---|---|---|"]
    return "\n".join([
        f"# DORA-Bericht {monat}{stand}", "", *kopf, zeile(k), "",
        "## Verlauf", "", *kopf, *[zeile(kennzahlen(laeufe, m, heute)) for m in monate if m <= monat], "",
        "## Grundlage", "",
        (f"- Daten ab {DATEN_AB} (neues Repo): {len(laeufe)} CI-Läufe auf main bis {heute.isoformat()}, "
         f"davon {wartend} noch ohne grünen Deploy. Monate und Tage in UTC."),
        "- Liefertempo: erster PR-Commit (ohne PR: Kopf-Commit des Laufs) bis Ende des grünen Deploy-Jobs.",
        "- Ausfallquote: rote Deploy-Jobs / alle grünen und roten, jeder Versuch einzeln; „–“ heißt keine Daten.",
        ("- **Nicht erfasst** (Nutzer-Entscheid 30.11.2026, E082): Rollbacks – die Ausfallquote kann darum zu niedrig "
         "sein – und Nacharbeit."),
        "",
    ])


def vormonat(heute):
    return (heute.replace(day=1) - dt.timedelta(days=1)).strftime("%Y-%m")


# ---------------------------------------------------------------- Probe

def _job(ergebnis, ende, token=True, name=DEPLOY_JOB + " (nach gruenem check.sh)"):
    return {"name": name, "conclusion": ergebnis, "completed_at": ende,
            "steps": [{"name": SCHRITT_OHNE_ZUGANG, "conclusion": "skipped" if token else "success"}]}


def _lauf(beginn, *versuche, pr=1):
    return {"sha": "x", "erstellt": zeit(beginn), "beginn": zeit(beginn), "pr": pr,
            "versuche": [(e, zeit(t)) for e, t in versuche]}


def _falsches_gh(pfad):
    if "/workflows/ci.yml/runs" in pfad:
        return {"workflow_runs": [
            {"id": 2, "head_sha": "bbb", "created_at": "2026-12-02T10:00:00Z", "head_commit": {"timestamp": "2026-12-02T09:59:00Z"}},
            {"id": 1, "head_sha": "aaa", "created_at": "2026-12-01T10:00:00Z",
             "head_commit": {"timestamp": "2026-12-01T10:00:00+01:00"}}]}
    if "/pulls?state=closed" in pfad:
        return [{"number": 7, "merge_commit_sha": "bbb", "merged_at": "2026-12-02T10:00:00Z"},
                {"number": 8, "merge_commit_sha": "aaa", "merged_at": None}]
    if "/pulls/7/commits" in pfad:
        return [{"commit": {"author": {"date": d}}} for d in ("2026-12-02T08:00:00Z", "2026-12-01T12:00:00Z")]
    return {"jobs": [_job("success", "2026-12-02T10:05:00Z")] if "/runs/2/" in pfad else []}


def probe_faelle():
    """-> [(name, ist, soll)]"""
    h, std = dt.date(2026, 12, 31), dt.timedelta(hours=1)
    versuche = deploy_versuche([
        _job("success", "2026-12-01T10:00:00Z"), _job("failure", "2026-12-01T09:00:00Z"),
        _job("success", "2026-12-01T11:00:00Z", token=False), _job("cancelled", "2026-12-01T12:00:00Z"),
        _job("skipped", "2026-12-01T12:00:00Z"), _job("failure", "2026-12-01T13:00:00Z", name="check.sh (voll)")])
    leer = kennzahlen([], "2026-12", h)
    gemischt = [_lauf("2026-12-01T08:00:00Z", ("gruen", "2026-12-01T09:00:00Z")),
                _lauf("2026-12-02T08:00:00Z", ("rot", "2026-12-02T09:00:00Z")),
                _lauf("2026-12-03T08:00:00Z", ("rot", "2026-12-03T09:00:00Z"), pr=None),
                _lauf("2026-12-03T09:00:00Z", ("gruen", "2026-12-03T11:00:00Z"))]
    g = kennzahlen(gemischt, "2026-12", h)
    abbruch = kennzahlen([_lauf("2026-12-01T00:00:00Z"),
                          _lauf("2026-12-01T02:00:00Z", ("gruen", "2026-12-01T03:00:00Z"))], "2026-12", h)
    offen_l = [_lauf("2026-12-05T08:00:00Z", ("rot", "2026-12-05T09:00:00Z"))]
    o = kennzahlen(offen_l, "2026-12", h)
    grenze = [_lauf("2026-11-30T22:00:00Z", ("rot", "2026-11-30T23:00:00Z")),
              _lauf("2026-12-01T00:00:00Z", ("gruen", "2026-12-01T01:00:00Z"))]
    nov, dez = kennzahlen(grenze, "2026-11", h), kennzahlen(grenze, "2026-12", h)
    rerun = kennzahlen([_lauf("2026-12-01T00:00:00Z", ("rot", "2026-12-01T01:00:00Z"),
                              ("gruen", "2026-12-01T02:00:00Z"))], "2026-12", h)
    gesammelt = sammle(_falsches_gh)
    blaettern = seiten("x", None, lambda p: list(range(100)) if p.endswith("&page=1") else [1])
    try:
        sammle(lambda p: {"workflow_runs": []})
        stumm = "Bericht"
    except Stumm:
        stumm = "stumm"
    text = bericht(offen_l, "2026-12", h)
    return [
        ("Deploy-Jobs: ohne Token, abgebrochen, uebersprungen, fremder Job zaehlen nicht",
         [e for e, _ in versuche], ["rot", "gruen"]),
        ("leer: keine Daten ist nicht 0", (leer["gruen"], leer["quote"], leer["tempo"], leer["wieder"]),
         (0, None, None, None)),
        ("gemischt: Quote 2 von 4", (g["gruen"], g["rot"], g["quote"]), (2, 2, 0.5)),
        ("zwei rote in Folge sind EIN Ausfall ab dem ersten", (g["ausfaelle"], g["wieder"]), (1, 26 * std)),
        ("rote Laeufe liefert der naechste gruene", (g["geliefert"], g["ohne_pr"], g["tempo"]), (4, 1, 2.5 * std)),
        ("abgebrochener Lauf wird mit dem naechsten geliefert", (abbruch["geliefert"], abbruch["tempo"]), (2, 2 * std)),
        ("offener Ausfall (rot am Ende)", (o["quote"], o["ausfaelle"], o["offen"], o["wieder"]), (1.0, 1, 1, None)),
        ("Monatsgrenze: Ausfall zaehlt im Monat seines Beginns", (nov["ausfaelle"], nov["wieder"], dez["ausfaelle"]),
         (1, 2 * std, 0)),
        ("Re-run: rot dann gruen sind zwei Versuche", (rerun["gruen"], rerun["rot"], rerun["wieder"]), (1, 1, std)),
        ("Sammeln: Reihenfolge, PR nur gemergt, fruehester PR-Commit",
         [(x["sha"], x["pr"], x["beginn"].isoformat()) for x in gesammelt],
         [("aaa", None, "2026-12-01T09:00:00+00:00"), ("bbb", 7, "2026-12-01T12:00:00+00:00")]),
        ("Blaettern ueber 100", len(blaettern), 101),
        ("kein Lauf: kein Bericht", stumm, "stumm"),
        ("Tage: November erst ab Datenbeginn, laufender Monat bis heute",
         (beobachtete_tage("2026-11", h), beobachtete_tage("2026-12", dt.date(2026, 12, 3))), (5, 3)),
        ("Vormonat ueber den Jahreswechsel", vormonat(dt.date(2027, 1, 1)), "2026-12"),
        ("Dauer-Text", [dauer_text(x) for x in (None, std / 2, 26 * std, 72 * std)],
         ["–", "30 min", "26,0 h", "3,0 Tage"]),
        ("Bericht: offener Ausfall und nicht Erfasstes stehen drin",
         ("offen 1" in text, "Nicht erfasst" in text), (True, True)),
        ("Zwischenstand nur fuer den laufenden Monat",
         tuple("Zwischenstand" in bericht(offen_l, "2026-12", t) for t in (h, dt.date(2027, 1, 1))), (True, False)),
    ]


def probe():
    faelle = probe_faelle()
    falsch = [(n, i, s) for n, i, s in faelle if i != s]
    for name, ist, soll in falsch:
        print(f"[dora] FALSCH: {name}: ist {ist!r}, soll {soll!r}")
    print(f"[dora] Probe {len(faelle) - len(falsch)}/{len(faelle)}")
    return 1 if falsch else 0


def main(argv=None):
    p = argparse.ArgumentParser(description="DORA-Kennzahlen aus GitHub (nur lesend)")
    p.add_argument("--monat", help="JJJJ-MM (Standard: laufender Monat)")
    p.add_argument("--vormonat", action="store_true")
    p.add_argument("--aus", help="Bericht in diese Datei")
    p.add_argument("--titel-aus", help="Titel (erste Zeile ohne '# ') in diese Datei")
    p.add_argument("--probe", action="store_true")
    a = p.parse_args(argv)
    if a.probe:
        return probe()
    heute = dt.datetime.now(dt.UTC).date()
    monat = vormonat(heute) if a.vormonat else a.monat or heute.strftime("%Y-%m")
    try:
        dt.date.fromisoformat(monat + "-01")
        text = bericht(sammle(), monat, heute)
    except ValueError as e:
        print(f"[dora] ungueltige Angabe: {e}", file=sys.stderr)
        return 2
    except Stumm as e:
        print(f"[dora] STUMM - kein Bericht: {e}", file=sys.stderr)
        return 2
    for pfad, inhalt in ((a.aus, text), (a.titel_aus, text.split("\n", 1)[0].removeprefix("# ") + "\n")):
        if pfad:
            with open(pfad, "w", encoding="utf-8", newline="\n") as f:
                f.write(inhalt)
    if not a.aus:
        sys.stdout.buffer.write(text.encode("utf-8"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
