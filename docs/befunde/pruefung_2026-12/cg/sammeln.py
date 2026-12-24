#!/usr/bin/env python3
"""sammeln.py - Laeufe des Werkzeugtests in cg/laeufe_CG<n>.jsonl schreiben (AUFTRAG.md Abschnitt 12).

  python3 cg/sammeln.py CG4 11 mit:1:<agent>:<tokens>:<aufrufe>:<ms> ohne:1:<agent>:... ...

Zahlen stehen in der Rueckmeldung des Subagenten ("-" = nicht gemessen). Antwort, benutzte codegraph-Befehle und ein
Griff in den Ordner cg/ kommen aus dem Mitschnitt des Subagenten. Reihenfolge der Argumente = Startreihenfolge.
"""
import json
import pathlib
import re
import sys

HIER = pathlib.Path(__file__).resolve().parent
BEFEHL = re.compile(r"(?:\.bin/codegraph|\$\{?\w+\}?|\bcodegraph)[\"']?\s+(explore|node|callers|callees|impact|query|search|status|files|context|affected)\b")


def mitschnitt(agent):
    treffer = list(pathlib.Path.home().glob(f".claude/projects/*/*/subagents/agent-{agent}.jsonl"))
    if len(treffer) != 1:
        sys.exit(f"ROT: {len(treffer)} Mitschnitte zu {agent}")
    antwort, befehle, fremd, letzter = None, [], False, ""
    for zeile in treffer[0].read_text(encoding="utf-8").splitlines():
        satz = json.loads(zeile)
        inhalt = (satz.get("message") or {}).get("content")
        if satz.get("type") != "assistant" or not isinstance(inhalt, list):
            continue
        for teil in inhalt:
            if teil.get("type") == "text":
                letzter = teil["text"]
            if teil.get("type") != "tool_use":
                continue
            if teil["name"] == "SubagentHandback":
                antwort = teil["input"].get("message")
                continue
            text = json.dumps(teil["input"], ensure_ascii=False)
            fremd = fremd or "pruefung_2026-12/cg" in text or "fragen.json" in text
            if "codegraph" in text:
                befehle += BEFEHL.findall(text.replace('\\"', '"'))
    return re.sub(r"/\S*?/(?=(?:mit|ohne)\b)", "<ziel>/", (antwort or letzter).strip()), befehle, fremd


def main():
    paket, frage, laeufe = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
    ziel = HIER / f"laeufe_{paket}.jsonl"
    alt = [json.loads(z) for z in ziel.read_text(encoding="utf-8").splitlines()] if ziel.exists() else []
    for lauf in laeufe:
        art, nr, agent, *zahlen = lauf.split(":")
        antwort, befehle, fremd = mitschnitt(agent)
        if any((a["frage"], a["art"], a["lauf"]) == (frage, art, int(nr)) for a in alt):
            sys.exit(f"ROT: Frage {frage} {art} {nr} steht schon da")
        tokens, aufrufe, ms = [int(z) if z != "-" else "nicht gemessen" for z in zahlen]
        alt.append({"frage": frage, "art": art, "lauf": int(nr), "tokens": tokens, "aufrufe": aufrufe, "dauer_ms": ms,
                    "codegraph": bool(befehle), "codegraph_befehle": befehle, "antwort": antwort})
        print(frage, art, nr, tokens, aufrufe, befehle, "WOERTER", len(antwort.split()), "GRIFF NACH cg/" if fremd else "")
    ziel.write_text("".join(json.dumps(a, ensure_ascii=False) + "\n" for a in alt), encoding="utf-8")


if __name__ == "__main__":
    main()
