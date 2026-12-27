# Aufgabe: Antworten fachlich beurteilen
Du bist IHK-Prüfer (AP1). Die Datei enthält 16 Fragen mit Musterlösung, Kernpunkten (falls vorhanden) und je 12 Antworten von Prüflingen, gemischt, richtige und falsche. Einige klingen richtig und sind falsch, einige klingen holprig und sind richtig.
Lies jede Antwort einzeln, kein Skript für das Urteil. Lies außer der Datei nichts im Repo und miss nichts mit der App; bei fachlichem Zweifel WebSearch (nie WebFetch).
Je Antwort:
- "gesamt": "voll" (ein fairer Prüfer gibt nach dem, was die FRAGE verlangt, alle Punkte), "teil" oder "keine" (Kernaussage falsch oder nichts Brauchbares).
- "kp": Liste der Kernpunkt-IDs, deren Inhalt die Antwort wirklich richtig aussagt, egal mit welchen Worten (bei Fragen ohne Kernpunkte []). Ein Fachwort in einer falschen Aussage zählt nicht. Bei Fragen mit "nennungen" belegt jede Nennung höchstens einen Kernpunkt (bzw. ein "paar").
- "grund": nur bei "teil", "keine" oder wenn "voll" trotz fehlender Kernpunkte: höchstens 12 Wörter.
Ist eine richtige Antwort voll, obwohl kein Kernpunkt dafür existiert (die Liste verlangt etwas, das die Frage nicht verlangt, oder kennt eine richtige Nennung nicht), schreibe das zusätzlich je Frage in "liste": kurzer Satz.
Ausgabe (Write, gültiges JSON): { "<ID>": { "urteile": { "1": {"gesamt":"voll","kp":["p1"],"grund":""}, ... "12": ... }, "liste": "" } }. Prüfe am Ende mit node: 16 Fragen, je 12 Urteile. Antworte nur mit einem Satz.
