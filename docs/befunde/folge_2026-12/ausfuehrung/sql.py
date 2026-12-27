"""Z11 Nr. 2: M04-988 und M04-989 in sqlite3. Die eigene Rechnung läuft ohne SQL über dieselben Zeilen."""
import itertools
import sqlite3
from collections import Counter

from pool import FRAGEN, Zaehler

Z = Zaehler("SQL")
GERAET = [(1, "Drucker", "R12", 2021), (2, "Beamer", "R11", 2015), (3, "Scanner", "R12", 2018), (4, "PC", "r12", 2010), (5, "NAS", "R12", 2023), (6, "Plotter", "R1", 2001)]
TICKET = [(1, "Kassel", "offen"), (2, "Kassel", "zu"), (3, "Fulda", "offen"), (4, "Kassel", "offen"), (5, "Marburg", "zu"), (6, "Fulda", "Offen")]
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE Geraet(GeraetNr INTEGER PRIMARY KEY, Bezeichnung TEXT, Raum TEXT, Baujahr INTEGER)")
db.execute("CREATE TABLE Ticket(TicketNr INTEGER PRIMARY KEY, Standort TEXT, Status TEXT)")
db.executemany("INSERT INTO Geraet VALUES (?,?,?,?)", GERAET)
db.executemany("INSERT INTO Ticket VALUES (?,?,?)", TICKET)
SOLL = {
    "M04-988": [(b, j) for _, b, r, j in sorted(GERAET, key=lambda z: z[3]) if r == "R12"],
    "M04-989": sorted(Counter(o for _, o, s in TICKET if s == "offen").items()),
}
for i, soll in SOLL.items():
    q = FRAGEN[i]
    wort = {"select": "SELECT ", "from": " FROM ", "where": " WHERE ", "orderBy": " ORDER BY ", "groupBy": " GROUP BY "}
    teile = [[wort[e["klausel"]] + ", ".join(s) for s in e["soll"]] for e in q["sql"]["elemente"]]
    abfragen = {"".join(k) for k in itertools.product(*teile)} | {q["musterloesung"]}      # jede akzeptierte Schreibweise mit jeder
    for a in sorted(abfragen):
        cur = db.execute(a)
        zeilen = cur.fetchall()
        Z.pruefe(i, a, zeilen if i == "M04-988" else sorted(zeilen), soll)
if __name__ == "__main__":
    Z.schluss()
