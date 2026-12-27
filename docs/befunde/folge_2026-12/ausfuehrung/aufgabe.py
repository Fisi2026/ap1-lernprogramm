"""Zeigt Aufgaben ohne Lösung, Erklärung und Tipp (Z11: erst rechnen, dann vergleichen).
Aufruf: python3 aufgabe.py M03-0 rechenweg   = alle Fragen, deren ID so beginnt und deren Typ passt; auch einzelne IDs oder nur ein Typ."""
import json
import sys

from pool import FRAGEN

WEG = {"erklaerungKurz", "erklaerungLang", "tipp", "folgeformeln", "folge", "wichtigkeit", "wissenspunkt", "verweis", "loesungIndex", "loesungIndizes", "loesungen", "distraktorErklaerungen",
       "musterloesung", "fehlerZeile", "soll", "alternativ", "ziele", "punkteliste", "loesung", "antwort", "akzeptiert", "wert", "formel", "musterweg", "svg", "pruefungsteil",
       "gebiet", "schwierigkeit", "modul", "wahr", "korrekt", "richtig", "loesungstext", "quadrant", "rueckmeldung", "gewichte", "punkte", "schluesselbegriffe", "pflichtgruppen", "wege"}


def ohne(x):
    if isinstance(x, dict):
        if "loesung" in x and "v" not in x and "id" not in x:
            return "?"
        return {k: ohne(v) for k, v in x.items() if k not in WEG}
    return [ohne(v) for v in x] if isinstance(x, list) else x


if __name__ == "__main__":
    ids = [a for a in sys.argv[1:] if a[0].isupper()]
    typen = [a for a in sys.argv[1:] if not a[0].isupper()]
    for q in FRAGEN.values():
        if (not ids or any(q["id"].startswith(i) for i in ids)) and (not typen or q["typ"] in typen):
            o = ohne(q)
            if q["typ"] == "trace":
                o["zeilen"] = len(q["zeilen"])
            if q["typ"] in ("zuordnung", "lueckentext", "dropdown", "reihenfolge", "rechenassistent"):
                o = {k: v for k, v in o.items() if k not in ("luecken", "paare", "elemente", "reihenfolge")} | {"_verdeckt": "Zuordnung oder Lücken erst nach dem Rechnen in FRAGEN ansehen"}
            print("###", json.dumps(o, ensure_ascii=False))
