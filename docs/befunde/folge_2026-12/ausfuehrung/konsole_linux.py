"""Z11 Nr. 3: jede akzeptierte Linux-Schreibweise läuft in einem Wegwerf-Ordner.
Pfade außerhalb werden in den Ordner umgebogen, fremde Rechner durch localhost ersetzt, PIDs durch einen eigenen Prozess. Geprüft wird die Wirkung, nicht der Wortlaut.
Z11_BIN / Z11_LIB: Ordner mit Programmen, die im System fehlen (ip, ping, ss, dig, traceroute, mtr, nmcli; ausgepackte Pakete genügen)."""
import os
import re
import shlex
import signal
import socket
import struct
import subprocess
import tempfile
import threading
import time

from pool import FRAGEN, Zaehler

Z = Zaehler("Linux-Konsole")
UMG = {**os.environ, "PATH": os.environ.get("Z11_BIN", "") + ":" + os.environ["PATH"], "LD_LIBRARY_PATH": os.environ.get("Z11_LIB", ""), "USER": "root", "PAGER": "cat", "TERM": "dumb", "LC_ALL": "C"}
offen = {}                                     # nur die Schreibweise geprüft, die Wirkung nicht


def sh(befehl, ordner="/", vor="", nach="", zeit=20):
    r = subprocess.run(["bash", "-c", f"shopt -s expand_aliases\n{vor}\n{befehl}\n{nach}"], cwd=ordner, env=UMG, capture_output=True, text=True, timeout=zeit, stdin=subprocess.DEVNULL)
    return r.returncode, r.stdout, r.stderr


def dns():
    """Kleiner Namensdienst auf localhost: beantwortet A-Fragen mit 192.0.2.7 und merkt sich die Frage."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    s.bind(("127.0.0.1", 0))
    fragen = []

    def lauf():
        while True:
            d, a = s.recvfrom(4096)
            n, i = [], 12
            while d[i]:
                n.append(d[i + 1:i + 1 + d[i]].decode())
                i += d[i] + 1
            typ = struct.unpack(">H", d[i + 1:i + 3])[0]
            fragen.append((".".join(n), typ))
            s.sendto(d[:2] + b"\x81\x80" + struct.pack(">HHHH", 1, 1, 0, 0) + d[12:i + 5] + b"\xc0\x0c" + struct.pack(">HHIH", 1, 1, 60, 4) + bytes([192, 0, 2, 7]), a)

    threading.Thread(target=lauf, daemon=True).start()
    return s.getsockname()[1], fragen


PORT, FRAGEN_DNS = dns()
LAUSCH = socket.create_server(("127.0.0.1", 0))
IP_ADR, IP_ROUTE = sh("ip address show")[1], sh("ip route show")[1]


def adressen(b):
    rc, aus, _ = sh(b)
    return rc == 0 and set(re.findall(r"inet6? (\S+)", IP_ADR)) <= set(re.findall(r"\S+", re.sub(r"\x1b\[[\d;]*m", "", aus)))


def route(b):
    rc, aus, _ = sh(b)
    return rc == 0 and re.sub(r"\x1b\[[\d;]*m", "", aus) == IP_ROUTE


def pakete(b):
    rc, aus, _ = sh(b.replace("8.8.8.8", "127.0.0.1"))
    return rc == 0 and "4 packets transmitted, 4 received" in aus


def beende(b, sig):
    p = subprocess.Popen(["sleep", "60"])
    try:
        sh(re.sub(r"\b(4321|4532)\b", str(p.pid), b))
        return p.wait(3) == -sig
    except subprocess.TimeoutExpired:
        return False
    finally:
        p.kill()


def prozesse(b):
    p = subprocess.Popen(["sleep", "61"])
    try:
        rc, aus, _ = sh(b)
        eigene = [z for z in aus.split("\n") if re.search(rf"\b{p.pid}\b", z) and "sleep 61" in z]
        return rc == 0 and len(eigene) == 1 and re.search(r"\bPID\b", aus) is not None and "root" in eigene[0]
    finally:
        p.kill()


def lauscht(b):
    rc, aus, _ = sh(b)
    zeile = [z for z in aus.split("\n") if f"127.0.0.1:{LAUSCH.getsockname()[1]}" in z]
    udp = [z for z in aus.split("\n") if f"127.0.0.1:{PORT}" in z]
    return rc == 0 and len(zeile) == 1 and len(udp) == 1 and "users:" in zeile[0] and str(os.getpid()) in zeile[0]


def weg(b):
    rc, aus, _ = sh(b.replace("www.example.de", "127.0.0.1"), zeit=60)
    if b.startswith("mtr") and "-" not in b.split()[1]:      # ohne -r ein Bildschirmprogramm: ohne Terminal nicht prüfbar
        return "NUR HANDBUCH"
    return rc == 0 and re.search(r"127\.0\.0\.1|localhost", aus) is not None


def frag(b):
    FRAGEN_DNS.clear()
    rc, aus, _ = sh(b.replace("dig ", f"dig @127.0.0.1 -p {PORT} ", 1))
    return rc == 0 and "192.0.2.7" in aus and FRAGEN_DNS[-1:] == [("www.example.de", 1)]


def nm(art, ziel):
    def f(b):
        """Ohne laufenden Dienst: nmcli kürzt Wörter auf eindeutige Anfänge (Handbuchseite nmcli). Bewertet werden Objekt, Befehl und Schnittstelle."""
        w = [x for x in b.split()[1:] if x != "-p"]
        befehl = w[1] if len(w) > 1 else "status" if art == "device" else "show"       # Vorgabe laut Handbuch
        _, _, err = sh(b)
        return "NUR HANDBUCH" if art.startswith(w[0].replace("conn", "conn")) and ziel[0].startswith(befehl) and w[2:] == ziel[1:] and "not understood" not in err else False
    return f


def dienst(b):
    _, _, err = sh(b)
    return "NUR HANDBUCH" if "not been booted" in err and "unrecognized" not in err and "invalid option" not in err else False


def ordner(aufbau, probe, ersetze=()):
    def f(b):
        with tempfile.TemporaryDirectory() as w:
            for x, y in ersetze:
                b = b.replace(x, y.replace("$W", w))
            sh(aufbau, w)
            rc, aus, _ = sh(b, w)
            return rc == 0 and bool(probe(w, aus))
    return f


rechte = lambda name, soll: ordner(f"echo x > {name}; chmod 600 {name}", lambda w, _: oct(os.stat(f"{w}/{name}").st_mode)[-3:] == soll)
inhalt = lambda p: open(p, encoding="utf-8").read()
BAUM = lambda w, z: sorted(os.path.relpath(os.path.join(d, x), z) for d, u, f in os.walk(z) for x in u + f)
zeigt = lambda b: (lambda r: r[0] == 0 and r[1].split() and all(x in re.sub(r"\s+", " ", r[1]) for x in ("127.0.0.1", "localhost")))(sh(b))
ERR = "echo 'a ERROR eins' > syslog; echo 'alles gut' >> syslog; echo 'b ERROR zwei' >> syslog"
MV = [("/home/user/projekt", "$W/z")]
chown = lambda b: ordner("echo x > backup.sh", lambda w, _: (os.stat(f"{w}/backup.sh").st_uid, os.stat(f"{w}/backup.sh").st_gid) == (65534, 65534), [("svc-user", "nobody"), ("svc-group", "nogroup")])(b)
bin_pwd = lambda b: (lambda r: r[0] == 0 and r[1].strip() == "/var/log")(sh(b, "/var/log"))
cd = lambda b: (lambda r: r[0] == 0 and r[1].strip().split("\n")[-1] == "/var/log")(sh(b, nach="pwd"))
lang = ordner("echo abc > datei; chmod 640 datei", lambda w, aus: re.search(r"-rw-r-----\S* +1 +root +root +4\S* .*datei", aus))
PRUEFER = {
    "M04-231": [lambda b: sh(b, nach="alias ll")[1].strip() == "alias ll='ls -l'", lambda b: "alias xy='pwd'" in sh(b, vor="alias xy=pwd")[1], lambda b: sh("true", vor="alias ll=ls\n" + b, nach="alias")[1] == "" and sh(b, vor="alias ll=ls")[0] == 0],
    "M04-914": [adressen, pakete, route],
    "M04-915": [cd, bin_pwd, rechte("start.sh", "755")],
    "M04-916": [lambda b: sh(b)[1].strip() == "root", prozesse, lambda b: beende(b, signal.SIGTERM)],
    "M04-980": [adressen, route, pakete],
    "M04-981": [lauscht, weg, frag],
    "M04-982": [nm("device", ["status"]), nm("connection", ["show"]), nm("device", ["show", "eth0"])],
    "M04-983": [bin_pwd, cd, lang],
    "M04-984": [rechte("backup.sh", "750"), chown, ordner("mkdir -p daten/a/b; echo 1 > daten/a/b/x; echo 2 > daten/y", lambda w, _: BAUM(w, f"{w}/daten") == BAUM(w, f"{w}/ziel") != [], [("/daten_sicherung", "$W/ziel"), ("/daten", "$W/daten")])],
    "M04-985": [ordner("true", lambda w, _: os.path.isdir(f"{w}/z/user/projekt"), [("/home", "$W/z")]),
                ordner("mkdir z; echo b > bericht.txt", lambda w, _: inhalt(f"{w}/z/bericht.txt") == "b\n" and not os.path.exists(f"{w}/bericht.txt"), MV),
                ordner(ERR, lambda w, aus: "ERROR eins" in aus and "ERROR zwei" in aus and "gut" not in aus, [("/var/log/syslog", "$W/syslog")])],
    "M04-986": [zeigt, ordner("mkdir -p l/tief; touch l/a.log l/tief/b.log l/c.txt l/log", lambda w, aus: sorted(aus.split()) == [f"{w}/l/a.log", f"{w}/l/tief/b.log"], [("/var/log", "$W/l")]),
                ordner("mkdir -p alt/tief; touch alt/x alt/tief/y bleibt", lambda w, _: os.listdir(w) == ["bleibt"], [("/tmp/altdaten", "$W/alt")])],
    "M04-987": [prozesse, lambda b: beende(b, signal.SIGKILL), dienst],
}
for i, liste in PRUEFER.items():
    aufg = FRAGEN[i]["aufgaben"]
    Z.pruefe(i, "Zahl der Aufgaben", len(liste), len(aufg))
    for n, (f, a) in enumerate(zip(liste, aufg), 1):
        for b in a["akzeptiert"]:
            try:
                r = f(b)
            except subprocess.TimeoutExpired:
                r = "Zeit abgelaufen"
            if r == "NUR HANDBUCH":
                offen.setdefault(f"{i}/{n}", []).append(b)
            else:
                Z.pruefe(i, f"Aufgabe {n}: {b}", r if isinstance(r, str) else bool(r), True)
linux = {i for i, q in FRAGEN.items() if q["typ"] == "konsole" and i not in PRUEFER}
if __name__ == "__main__":
    assert len(linux) == 12, "die übrigen 12 Konsolenfragen sind Windows"
    print("nur nach Handbuch, nicht ausgeführt:", sum(map(len, offen.values())), "Schreibweisen", {k: len(v) for k, v in offen.items()})
    Z.schluss()
