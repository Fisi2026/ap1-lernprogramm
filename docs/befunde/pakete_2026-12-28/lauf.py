#!/usr/bin/env python3
"""lauf.py - kleine Paketliste (AUFTRAG.md). Der Push ist die Sperre: wer zuerst pusht, hat das Paket.

  python3 lauf.py start               naechstes Paket nehmen · rc 3 = nichts zu tun, Sitzung beenden
  python3 lauf.py sichern             Zwischenstand committen und pushen (zugleich Lebenszeichen)
  python3 lauf.py fertig|klemmt TEXT  Paket abschliessen, committen, pushen
rc 0 gut · rc 1 beheben, nochmal · rc 3 nichts zu tun oder Paket gehoert einem anderen Lauf
"""
import datetime as dt
import os
import subprocess
import sys
import tempfile
import uuid

HIER = os.path.dirname(os.path.abspath(__file__))
WURZEL = os.path.abspath(os.path.join(HIER, "..", "..", ".."))
ORDNER = "docs/befunde/pakete_2026-12-28"
ZWEIG = "pakete/2026-12-28"
STAND = os.path.join(HIER, "stand.txt")
MERKER = os.path.join(tempfile.gettempdir(), "paket_2026-12-28")
FRIST = dt.timedelta(minutes=75)


def git(*a):
    return subprocess.run(["git", *a], cwd=WURZEL, capture_output=True, text=True, encoding="utf-8")


def jetzt():
    return dt.datetime.now(dt.timezone.utc).replace(microsecond=0)


def lies(text=None):
    if text is None:
        with open(STAND, encoding="utf-8") as f:
            text = f.read()
    return [z.split("\t") for z in text.rstrip("\n").split("\n")]


def schreib(z):
    with open(STAND, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join("\t".join(x) for x in z) + "\n")


def waehle(z, t):
    """Immer nur ein Lauf: arbeitet einer, nichts tun; ist er seit 75 Minuten stumm, sein Paket uebernehmen."""
    x = next((y for y in z[1:] if y[1] == "laeuft"), None)
    if x:
        return x if t - dt.datetime.fromisoformat(x[3]) > FRIST else None
    return next((y for y in z[1:] if y[1] == "offen"), None)


def hoch(betreff):
    """Prueft, committet nur ORDNER, pusht. Abgelehnter Push = jemand war schneller."""
    fremd = [z for z in git("status", "--porcelain", "-uall").stdout.splitlines() if ORDNER not in z]
    if fremd:
        print("ROT: Aenderungen ausserhalb von " + ORDNER + ":\n" + "\n".join(fremd[:20]))
        return 1
    git("add", "--", ORDNER)
    # Die Waechter melden ueber ok/melde wie in check.sh.
    probe = 'F=0; ok(){ :; }; melde(){ echo "ROT: $*"; F=1; }; l(){ . "$1"; }; for w in tools/waechter/4e13_geheimnisse.sh tools/waechter/4e14_veroeffentlichung.sh; do l "$w"; done; exit $F'
    r = subprocess.run(["bash", "-c", probe], cwd=WURZEL, capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        print(r.stdout + r.stderr)
        return 1
    n = os.path.join(tempfile.gettempdir(), "paket_nachricht.txt")
    with open(n, "w", encoding="utf-8", newline="\n") as f:
        f.write(betreff + "\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n")
    r = subprocess.run(["bash", "tools/gitc.sh", "commit", "-F", n.replace("\\", "/")], cwd=WURZEL, capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        print("ROT: Commit\n" + r.stdout + r.stderr)
        return 1
    for _ in range(4):
        if git("push", "origin", "HEAD:refs/heads/" + ZWEIG).returncode == 0:
            return 0
        git("fetch", "origin", "+refs/heads/" + ZWEIG + ":refs/remotes/origin/" + ZWEIG)
        if git("merge-base", "--is-ancestor", "origin/" + ZWEIG, "HEAD").returncode:
            return 3
    print("ROT: Push viermal gescheitert, Netz oder Rechte")
    return 1


def start():
    git("config", "user.name", "Fisi2026")
    git("config", "user.email", "304312238+Fisi2026@users.noreply.github.com")
    z, t = lies(), jetzt()
    x = waehle(z, t)
    if not x:
        print("NICHTS ZU TUN - Sitzung beenden")
        return 3
    k = uuid.uuid4().hex[:8]
    vorher = list(x)
    x[1:4] = ["laeuft", k, t.isoformat()]
    schreib(z)
    rc = hoch("Pakete: " + x[0] + " begonnen")
    if rc:
        if rc == 1:   # zuruecknehmen, sonst nimmt der zweite Versuch das naechste Paket
            git("reset", "-q", "--soft", "origin/" + ZWEIG)
            x[:] = vorher
            schreib(z)
        print("Ein anderer Lauf war schneller - Sitzung beenden" if rc == 3 else "Start gescheitert")
        return rc
    with open(MERKER, "w", encoding="utf-8") as f:
        f.write(x[0] + " " + k)
    print("DEIN PAKET: " + x[0] + " (Abschnitt in AUFTRAG.md; liegt schon eine Ergebnisdatei da, dort weitermachen)")
    return 0


def weiter(status, text):
    if not os.path.exists(MERKER):
        print("ROT: kein Paket genommen - erst start")
        return 1
    with open(MERKER, encoding="utf-8") as f:
        p, k = f.read().split()
    z = lies()
    x = next(y for y in z[1:] if y[0] == p)
    if x[2] != k:
        print("Paket gehoert einem anderen Lauf")
        return 3
    x[1], x[3] = status, jetzt().isoformat()
    if text:
        x[4] = " ".join(text.split())
    schreib(z)
    rc = hoch("Pakete: " + p + " " + {"laeuft": "Zwischenstand"}.get(status, status))
    if rc == 3:
        print("Ein anderer Lauf hat weitergemacht - eigene Arbeit verwerfen, beenden")
    if rc == 0:
        print("gesichert: " + p + " " + status)
        if status != "laeuft":
            os.remove(MERKER)
    return rc


def main(a):
    if a == ["start"]:
        return start()
    if a == ["sichern"]:
        return weiter("laeuft", "")
    if len(a) == 2 and a[0] in ("fertig", "klemmt") and a[1].strip():
        return weiter(a[0], a[1])
    print(__doc__)
    return 2


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main(sys.argv[1:]))
