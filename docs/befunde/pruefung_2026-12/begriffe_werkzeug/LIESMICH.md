# Arbeitsskripte aus B3 für die P-Pakete (Verfahren: `../funde/B3.md`)
Aus dem Repo-Wurzelordner, `ARB` = Arbeitsordner außerhalb des Repos. Dort liegen je Teil 1 und 2:
- `auszug_<n>.json`: Liste `{id, frage, musterloesung, punkteliste | schluesselbegriffe}` aus dem Pool **vor** der Änderung
- `zusatz_<n>.json`: neue Umschreibungen `{"<id>": {"p1": [[…je begriffe-Stelle…]]}}`, ohne Punkteliste `{"<id>": {"pflicht": [[…]]}}`
- `dev_<n>.json` (frische Übungsantworten), nach Wunsch `proben_<n>.json`: `{"<id>": [{"text": …, "soll": {"p1": true}}]}`, in `dev` die 11 unabhängigen zuerst

1. `for i in 0 1 2 3; do ARB=… node …/matrix.js $i/4 & done; wait` (rund 1 Minute, genau 4 Teile)
2. `ARB=… node …/gier.js` schreibt `aus_<Gewicht>_<alte auch>.json`; B3 nahm `aus_2_1.json`
3. Bei „Nennen Sie“ die alten Begriffe zurückholen, knappe Standardantworten prüfen, Gegenprüfung
4. `ARB=… python3 …/setzen.py <aus.json> --schreiben` (blockweise, bricht bei fremdem Format ab)
