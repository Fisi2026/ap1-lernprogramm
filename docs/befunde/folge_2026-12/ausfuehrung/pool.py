"""Pool samt Fall-Teilen laden (Z11). Mit Z11_POOL=<ordner> läuft alles gegen eine Kopie (Gegenprobe)."""
import glob
import json
import os
import sys

WURZEL = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
ORDNER = os.environ.get("Z11_POOL", os.path.join(WURZEL, "pool"))


def alle():
    for f in sorted(glob.glob(os.path.join(ORDNER, "pool_*.json"))):
        with open(f, encoding="utf-8") as h:
            for q in json.load(h):
                if "teilaufgaben" in q:
                    for i, t in enumerate(q["teilaufgaben"]):
                        yield {**t, "id": q["id"] + "abcdefghij"[i], "fall": q["szenario"], "thema": t.get("thema", q["thema"])}
                else:
                    yield q


FRAGEN = {q["id"]: q for q in alle()}


def gegeben(qid, *teile):
    """Die Angaben, mit denen ein Skript rechnet, müssen wörtlich in der Aufgabe stehen (ändert sie sich, wird das Skript rot)."""
    text = json.dumps(FRAGEN[qid], ensure_ascii=False)
    fehlt = [t for t in teile if str(t) not in text]
    if fehlt:
        print("ROT", qid, "Angabe steht nicht mehr in der Aufgabe:", fehlt)
        sys.exit(1)


class Zaehler:
    """Zählt Vergleiche; schluss() endet mit rc 1, wenn einer abweicht."""

    def __init__(self, name):
        self.name, self.gut, self.rot, self.ids = name, 0, [], set()

    def pruefe(self, qid, was, eigen, pool):
        self.ids.add(qid)
        if eigen == pool:
            self.gut += 1
        else:
            self.rot.append((qid, was, eigen, pool))

    def schluss(self):
        for r in self.rot:
            print("ROT", r[0], r[1], "gerechnet:", r[2], "Pool:", r[3])
        if os.environ.get("Z11_IDS"):
            print("IDS", " ".join(sorted(self.ids)))
        print(f"{self.name}: {len(self.ids)} Fragen, {self.gut} Vergleiche gleich, {len(self.rot)} abweichend")
        sys.exit(1 if self.rot else 0)
