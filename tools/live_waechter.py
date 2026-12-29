#!/usr/bin/env python3
"""tools/live_waechter.py - B3 Live-Waechter (N42, ND7/E68; gebaut 27.11.2026, BUILD_LOG 316).

Prueft die Live-Seite gegen den ausgecheckten Stand von main und meldet je URSACHE einen Befund:
  1. erreichbar   - GET / liefert 200
  2. header       - jeder Kopf aus v2/_headers (Block /*) kommt live mit gleichem Wert an
  3. version      - der Cache-Name in app-sw.js live == v2/app-sw.js im Repo (Live-Stand = main)
  4. server       - GET /api/stand liefert 200 (Datenbank erreichbar, Schema passt) und die erwartete Version;
                    GET /api/meldungen ohne Schluessel liefert 401
  5. fehler       - neue Fehlerberichte der letzten 26 h aus D1 (Tabelle `fehler`), gruppiert nach bereich+meldung;
                    der Befund nennt nur Bereich, Anzahl, Version und Pruefsumme, den Wortlaut liest man in D1 (`nr`)
                    (nur mit Lesezugang: CLOUDFLARE_D1_LESEN + CLOUDFLARE_ACCOUNT_ID; ohne: Hinweis, kein Befund, live.yml wird rot)
Ausgabe: JSON-Liste [{"schluessel", "titel", "text"}] nach --aus (Standard stdout); der Workflow live.yml macht daraus
GitHub-Issues, EINES je Schluessel (ein offenes Issue mit gleichem Titel wird nicht doppelt angelegt).
Nur LESEN: kein POST auf die App, D1 nur SELECT (regeln: Produktions-D1, PLAN_NEUBAU B1).
Riegel (N42 B1, 28.11.2026): anfrage() lehnt jede Nicht-GET-Anfrage ab, die nicht an api.cloudflare.com geht – auch
die noch nicht freigegebene Version laeuft gegen die PRODUKTIONS-D1.
Rauchtest (N42 B1, seit T2 29.12.2026 ohne Versions-Adresse): --rauchtest --version-id <id> prueft 1-4 an der Version, die
mit 0 % im Deployment steht (Auswahl per Kopfzeile AUSWAHL), und endet mit rc 1 bei jedem Befund – steht sie nicht im
Deployment, antwortet still die alte: darum muss /api/stand genau diese Kennung nennen. Der Deploy-Job gibt die Version nur bei rc 0 frei. Ein Fehler beim D1-Lesen ist ein Befund, kein Abbruch (B3-Rest).

  python3 tools/live_waechter.py [--url U] [--aus datei.json]
  python3 tools/live_waechter.py --rauchtest --version-id <Worker Version ID> [--url U]
  python3 tools/live_waechter.py --probe     # Faelle mit bekannter Antwort, ohne Netz
"""
import hashlib
import http.client
import json
import os
import re
import sys
import time
import urllib.parse

BASIS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = "https://ap1-lernprogramm.fisi2026lernapp.workers.dev"
AUSWAHL = "Cloudflare-Workers-Version-Overrides"
FENSTER_MS = 26 * 3600 * 1000   # taeglicher Lauf + 2 h Puffer


def lies(rel):
    with open(os.path.join(BASIS, rel), encoding="utf-8") as f:
        return f.read()


def soll_header(text):
    """Koepfe des Blocks /* aus v2/_headers -> {name_klein: wert}."""
    out, im = {}, False
    for z in text.splitlines():
        if not z.strip():
            continue
        if not z[0].isspace():
            im = z.strip() == "/*"
            continue
        if im and ":" in z:
            k, v = z.strip().split(":", 1)
            out[k.strip().lower()] = v.strip()
    return out


def cache_name(js):
    m = re.search(r'var CACHE = "([^"]+)"', js or "")
    return m.group(1) if m else None


def vergleiche_header(soll, ist):
    """Befunde fuer fehlende/abweichende Koepfe. ist: {name_klein: wert}."""
    b = []
    for k, v in sorted(soll.items()):
        if k not in ist:
            b.append(befund("header-" + k, f"Kopf {k} fehlt live", f"Soll laut v2/_headers: `{v}`"))
        elif ist[k].strip() != v:
            b.append(befund("header-" + k, f"Kopf {k} weicht ab", f"Soll `{v}`\n\nIst `{ist[k].strip()}`"))
    return b


def bereiche(ts=None):
    """Die feste Bereichsliste der App (BEREICHE in neu/src/kern/route.ts)."""
    m = re.search(r"export const BEREICHE = \[(.*?)\]", lies("neu/src/kern/route.ts") if ts is None else ts, re.DOTALL)
    return set(re.findall(r'"([a-z0-9]+)"', m.group(1))) if m else set()


def fehler_befunde(zeilen):
    """D1-Zeilen (bereich, meldung, version, n, nr) -> ein Befund je bereich+meldung.
    Kein Freitext im Befund: der Wortlaut bleibt in D1, die Pruefsumme haelt den Titel je Ursache gleich."""
    b, bekannt = [], bereiche()
    for r in zeilen:
        bereich = r.get("bereich") if r.get("bereich") in bekannt else "unbekannt"
        kurz = re.sub(r"\s+", " ", str(r.get("meldung", "")))
        summe = hashlib.sha256(kurz.encode("utf-8", "replace")).hexdigest()[:10]
        version = str(r.get("version", ""))
        if not re.fullmatch(r"[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}", version):
            version = "unbekannt"
        n, nr = (r.get(k) if isinstance(r.get(k), int) else "?" for k in ("n", "nr"))
        b.append(befund(f"fehler-{bereich}-{summe}", f"Fehlerbericht {bereich}: Pruefsumme {summe}",
                        f"{n}x in den letzten 26 h, Version {version}\n\n"
                        f"Wortlaut: D1, Tabelle `fehler`, nr {nr} (DEPLOY.md)"))
    return b


def befund(schluessel, titel, text):
    return {"schluessel": schluessel, "titel": "[Live] " + titel, "text": text}


SCHREIB_ERLAUBT = {"api.cloudflare.com"}   # nur die D1-Leseabfrage (SQL-SELECT per POST); nie die App


def erlaubt(url, methode):
    """Riegel: an die App (freigegeben oder nicht) geht nur GET."""
    return methode == "GET" or urllib.parse.urlsplit(url).hostname in SCHREIB_ERLAUBT


def anfrage(url, methode="GET", daten=None, kopf=None):
    """(status, koepfe_klein, text). Nur https (HTTPSConnection kennt kein file: - ruff S310 entfaellt)."""
    teile = urllib.parse.urlsplit(url)
    if teile.scheme != "https":
        raise ValueError("nur https erlaubt: " + url[:60])
    if not erlaubt(url, methode):
        raise ValueError(f"nur GET an die App erlaubt (Produktions-D1): {methode} {url[:60]}")
    pfad = teile.path or "/"
    if teile.query:
        pfad += "?" + teile.query
    verb = http.client.HTTPSConnection(teile.netloc, timeout=30)
    try:
        verb.request(methode, pfad, body=daten, headers={"User-Agent": "ap1-live-waechter", **(kopf or {})})
        r = verb.getresponse()
        return r.status, {k.lower(): v for k, v in r.getheaders()}, r.read().decode("utf-8", "replace")
    finally:
        verb.close()


def auswahl_kopf(version_id, konfig=None):
    """Kopfzeile, die Cloudflare genau diese Version antworten laesst; ohne Kennung keine."""
    if not version_id:
        return {}
    name = re.search(r'^\s*"name"\s*:\s*"([^"]+)"', lies("wrangler.jsonc") if konfig is None else konfig, re.MULTILINE).group(1)
    return {AUSWAHL: f'{name}="{version_id}"'}


def server_befunde(stand, liste, version_id=None):
    """stand/liste: (status, text) von /api/stand und /api/meldungen (ohne Schluessel)."""
    b = []
    try:
        daten = json.loads(stand[1])
    except ValueError:
        daten = None
    if stand[0] != 200 or not isinstance(daten, dict) or daten.get("datenbank") is not True:
        b.append(befund("server", "Schnittstelle antwortet nicht richtig", f"/api/stand liefert HTTP {stand[0]}"))
    elif version_id and daten.get("version") != version_id:
        b.append(befund("server-version", "Falsche Version antwortet", f"Soll `{version_id}`, ist `{str(daten.get('version'))[:40]}`"))
    if liste[0] != 401:
        b.append(befund("server-schutz", "Meldungen ohne Schluessel nicht abgewiesen", f"/api/meldungen liefert HTTP {liste[0]}, Soll 401"))
    return b


def server_teil(url, version_id, holer):
    try:
        stand, liste = (holer(url + p) for p in ("/api/stand", "/api/meldungen"))
    except Exception as e:   # noqa: BLE001 - jeder Netzfehler ist der Befund
        return [befund("server", "Schnittstelle nicht erreichbar", f"`{type(e).__name__}: {e}`")]
    return server_befunde((stand[0], stand[2]), (liste[0], liste[2]), version_id)


def d1_lesen():
    tok, acc = os.environ.get("CLOUDFLARE_D1_LESEN"), os.environ.get("CLOUDFLARE_ACCOUNT_ID")
    if not tok or not acc:
        print("[live] D1: kein Lesezugang (CLOUDFLARE_D1_LESEN/CLOUDFLARE_ACCOUNT_ID) - Fehlerberichte NICHT geprueft", file=sys.stderr)
        return None
    db = re.search(r'"database_id"\s*:\s*"([^"]+)"', lies("wrangler.jsonc")).group(1)
    sql = ("SELECT bereich, meldung, MAX(version) AS version, COUNT(*) AS n, MAX(nr) AS nr FROM fehler "
           "WHERE erstellt > ? GROUP BY bereich, meldung ORDER BY n DESC LIMIT 20")
    daten = json.dumps({"sql": sql, "params": [int(time.time() * 1000) - FENSTER_MS]}).encode()
    _, _, text = anfrage(f"https://api.cloudflare.com/client/v4/accounts/{acc}/d1/database/{db}/query", "POST", daten,
                          {"Authorization": "Bearer " + tok, "Content-Type": "application/json"})
    antwort = json.loads(text)
    if not antwort.get("success"):
        raise RuntimeError("D1-Abfrage: " + json.dumps(antwort.get("errors"))[:200])
    zeilen = antwort["result"][0]["results"]
    print(f"[live] D1: gelesen, {len(zeilen)} Ursache(n) in den letzten 26 h", file=sys.stderr)
    return zeilen


def fehler_teil(leser):
    """Befunde aus den Fehlerberichten; ein Lesefehler ist selbst ein Befund (B3-Rest, 28.11.2026)."""
    try:
        zeilen = leser()
    except Exception as e:   # noqa: BLE001 - jeder Lesefehler ist der Befund
        return [befund("d1", "Fehlerberichte nicht lesbar", f"`{type(e).__name__}: {str(e)[:200]}`")]
    return fehler_befunde(zeilen) if zeilen else []


def lauf(url, mit_d1=True, version_id=None):
    b, kopfzeile = [], auswahl_kopf(version_id)

    def hole(adresse):
        return anfrage(adresse, kopf=kopfzeile)

    try:
        st, kopf, _ = hole(url + "/?v=" + str(int(time.time())))
    except Exception as e:   # noqa: BLE001 - jeder Netzfehler ist der Befund
        return [befund("erreichbar", "Seite nicht erreichbar", f"`{type(e).__name__}: {e}`")]
    if st != 200:
        return [befund("erreichbar", f"Seite liefert HTTP {st}", url)]
    b += vergleiche_header(soll_header(lies("v2/_headers")), kopf)
    try:
        _, _, sw = hole(url + "/app-sw.js?v=" + str(int(time.time())))
    except Exception as e:   # noqa: BLE001
        sw = ""
        b.append(befund("version", "app-sw.js nicht lesbar", f"`{e}`"))
    soll, ist = cache_name(lies("v2/app-sw.js")), cache_name(sw)
    if sw and soll != ist:
        b.append(befund("version", "Live-Stand weicht von main ab", f"main `{soll}`, live `{ist}`"))
    b += server_teil(url, version_id, hole)
    if mit_d1:
        b += fehler_teil(d1_lesen)
    return b


def wirft(f):
    try:
        f()
    except Exception as e:   # noqa: BLE001
        return type(e).__name__
    return None


def probe():
    gut, zu = (200, '{"version":"v-1","datenbank":true}'), (401, "{}")
    faelle = [
        ("Auswahl-Kopfzeile", auswahl_kopf("v-1", '{\n  "name": "ap1-x",\n'), {AUSWAHL: 'ap1-x="v-1"'}),
        ("Auswahl aus wrangler.jsonc", auswahl_kopf("v-1"), {AUSWAHL: 'ap1-lernprogramm="v-1"'}),
        ("ohne Kennung keine Kopfzeile", auswahl_kopf(None), {}),
        ("Server gut", server_befunde(gut, zu, "v-1"), []),
        ("Server gut ohne Soll-Version", server_befunde(gut, zu), []),
        ("alte Version antwortet", [x["schluessel"] for x in server_befunde(gut, zu, "v-2")], ["server-version"]),
        ("Server kaputt", [x["schluessel"] for x in server_befunde((500, "{}"), zu, "v-1")], ["server"]),
        ("Seite statt Schnittstelle", [x["schluessel"] for x in server_befunde((200, "<html>"), zu, "v-1")], ["server"]),
        ("Meldungen offen", [x["schluessel"] for x in server_befunde(gut, (200, "{}"), "v-1")], ["server-schutz"]),
        ("Ansicht nicht eingerichtet", [x["schluessel"] for x in server_befunde(gut, (503, "{}"), "v-1")], ["server-schutz"]),
        ("Server weg", [x["schluessel"] for x in server_teil(URL, "v-1", lambda _: (_ for _ in ()).throw(OSError("weg")))], ["server"]),
        ("header-block", soll_header("/*\n  A: 1\n  B: x y\n/neben\n  C: 3\n"), {"a": "1", "b": "x y"}),
        ("cache", cache_name('x;var CACHE = "ap1-app-2.13.2-e22d6882";'), "ap1-app-2.13.2-e22d6882"),
        ("cache fehlt", cache_name("nichts"), None),
        ("header gleich", len(vergleiche_header({"a": "1"}, {"a": " 1 "})), 0),
        ("header fehlt", [x["schluessel"] for x in vergleiche_header({"a": "1"}, {})], ["header-a"]),
        ("header anders", [x["titel"] for x in vergleiche_header({"a": "1"}, {"a": "2"})], ["[Live] Kopf a weicht ab"]),
        ("fehler je Ursache", [x["schluessel"] for x in fehler_befunde([{"bereich": "ueben", "meldung": m, "n": 3}
                                                                        for m in ("x  y", "x y", "z")])],
         ["fehler-ueben-887fcea6a8", "fehler-ueben-887fcea6a8", "fehler-ueben-594e519ae4"]),
        ("fehler: Anzahl, Version, nr", fehler_befunde([{"bereich": "sim", "meldung": "x y", "version": "2.14.34", "n": 2, "nr": 7}])[0]["text"],
         "2x in den letzten 26 h, Version 2.14.34\n\nWortlaut: D1, Tabelle `fehler`, nr 7 (DEPLOY.md)"),
        ("fehler ohne Freitext", [w for w in ("@name", "example", "http", "Text") if w in json.dumps(fehler_befunde(
            [{"bereich": "@name Text", "meldung": "@name Text http://example.org", "version": "@name http://a.example", "n": "@name", "nr": "@name"},
             {"bereich": "sim", "meldung": "m", "version": "1.2.3\n@name", "n": 1, "nr": 1}]))], []),
        ("Bereichsliste lesbar", {"ueben", "sim", "frage"} <= bereiche(), True),
        ("Bereichsliste fehlt", bereiche("nichts"), set()),
        ("echte _headers lesbar", "strict-transport-security" in soll_header(lies("v2/_headers")), True),
        ("GET an App erlaubt", erlaubt(URL + "/app-sw.js", "GET"), True),
        ("POST an App gesperrt", erlaubt(URL + "/api/meldung", "POST"), False),
        ("POST an andere App-Adresse gesperrt", erlaubt("https://00997a77-ap1-lernprogramm.fisi2026lernapp.workers.dev/api/fehler", "POST"), False),
        ("POST an D1-API erlaubt", erlaubt("https://api.cloudflare.com/client/v4/accounts/x/d1/database/y/query", "POST"), True),
        ("anfrage wirft vor dem Netz", wirft(lambda: anfrage(URL + "/api/meldung", "POST", b"{}")), "ValueError"),
        ("D1-Fehler = Befund", [x["schluessel"] for x in fehler_teil(lambda: (_ for _ in ()).throw(RuntimeError("D1 weg")))], ["d1"]),
        ("D1 leer = kein Befund", fehler_teil(list), []),
    ]
    falsch = [(n, ist, soll) for n, ist, soll in faelle if ist != soll]
    for n, ist, soll in falsch:
        print(f"[live] FALSCH {n}: {ist!r} soll {soll!r}")
    print(f"[live] PROBE {len(faelle) - len(falsch)}/{len(faelle)} richtig")
    return 1 if falsch else 0


def main():
    a = sys.argv[1:]
    if "--probe" in a:
        sys.exit(probe())
    url = a[a.index("--url") + 1] if "--url" in a else URL
    rauch = "--rauchtest" in a
    version_id = a[a.index("--version-id") + 1] if "--version-id" in a else None
    if rauch and not re.fullmatch(r"[0-9a-f-]{36}", version_id or ""):
        sys.exit("[live] --rauchtest braucht --version-id <Worker Version ID>")
    b = lauf(url.rstrip("/"), mit_d1=not rauch, version_id=version_id)
    text = json.dumps(b, ensure_ascii=False, indent=1)
    if "--aus" in a:
        with open(a[a.index("--aus") + 1], "w", encoding="utf-8") as f:
            f.write(text)
    else:
        print(text)
    print(f"[live] {len(b)} Befund(e)", file=sys.stderr)
    if rauch:
        for x in b:
            print(f"[rauchtest] {x['titel']}: {x['text']}", file=sys.stderr)
        print("[rauchtest] " + ("GRUEN - Freigabe" if not b else "ROT - keine Freigabe"), file=sys.stderr)
        sys.exit(1 if b else 0)


main()
