# Aufgabe: Begriffe vorschlagen, damit übliche richtige Antworten zählen
S = der Arbeitsordner aus deinem Auftrag, darin liegen auch die Skripte. Das Repo nur lesen, NICHTS darin ändern oder schreiben. Kein WebFetch.
`$S/w/vor_<n>.json`: 16 Fragen mit Punkteliste (Kernpunkte mit `begriffe`: alle äußeren Einträge müssen treffen, eine innere Liste sind Alternativen) oder `schluesselbegriffe.pflicht`.
`node $S/messe.js $S/w/antworten.json [vorschlag.json] | grep <ID>` zeigt je Antwort Punkte heute -> mit Vorschlag, bei Kernpunkten `fehlt:` (Prüfer sagt: Inhalt ist da, App erkennt ihn nicht, DAS ist zu beheben) und `zuviel:` (App erkennt ihn, Prüfer nicht).
`node $S/tor.js <vorschlag.json> [ID ...]` ist der Wächter: Keine falsche Antwort darf steigen. Er misst auch viele alte Antworten und zwei Testsätze, deren Text er nicht zeigt (dort auch nicht nachlesen).

Je Frage: für jedes `fehlt:` überlegen, welche kurze ALLGEMEINE Wendung fehlt, die auch andere Prüflinge benutzen (nicht den ganzen Satz dieser Antwort abschreiben), und sie in die passende Gruppe aufnehmen. Regeln der Bewertung:
- Einzelwörter treffen am Wortanfang, samt Synonymen und Tippfehlern. Bei Begriffen aus mehreren Wörtern zählen nicht, nur, auch, nach, der, sich, ohne usw. nicht mit, die Reihenfolge ist egal und die Wörter dürfen verstreut stehen. Bleibt nach Abzug nur ein Inhaltswort, gilt die feste Wortfolge.
- Direkt nach „kein“ oder „nicht“ zählt ein Begriff nicht.
- Zu jedem neuen Begriff in Gedanken einen falschen Satz mit denselben Wörtern bilden, auch die Gegenteil-Aussage und den Tausch der Rollen. Trifft er den, nicht aufnehmen, sondern in `nicht_aufnehmen`.
- Nichts aufnehmen, was schon im Fragetext steht. Zahl mit Einheit in beiden Schreibweisen.
- Kernpunkte, die die Frage gar nicht verlangt, NICHT durch weiche Begriffe aushebeln. Fehlt der Inhalt in der Antwort, bleibt der Punkt weg. Das kommt nur in `liste` (kurzer Vorschlag, was an der Punkteliste zu entscheiden wäre: Kernpunkt streichen, Nennung aufnehmen).
- Bringt schon heute ein vorhandener Begriff eine falsche Antwort auf volle Punkte, darfst du ihn mit `entferne` streichen, wenn dadurch keine richtige sinkt.
- Lieber weniger und sicher. Es gibt danach eine Gegenmessung mit neuen falschen Antworten, die genau deine Begriffe benutzen.
Ausgabe `$S/v/vorschlag_<n>.json` (alle 16 Fragen):
{ "<ID>": { "vorschlag": [ { "feld": "punkteliste.punkte[p1].begriffe[0]" oder "schluesselbegriffe.pflicht[0]", "ergaenze": ["..."], "entferne": [] } ], "nicht_aufnehmen": ["..."], "liste": "" } }
Ist eine Gruppe heute ein einzelner Text statt einer Liste, geht `ergaenze` trotzdem. Arbeite alle 16 Fragen durch (Wächter am Ende über alle: „TOR OK“, keine RICHTIGE SINKT). Antworte nur mit den Zahlen vorher und nachher in einem Satz.
