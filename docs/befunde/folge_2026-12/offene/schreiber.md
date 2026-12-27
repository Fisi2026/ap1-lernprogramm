# Aufgabe: Antworten von Prüflingen schreiben
Du bekommst eine Datei mit 16 offenen Prüfungsfragen (AP1, Fachinformatiker). Du siehst NUR die Fragen. Lies nichts anderes im Rechner, keinen Pool, kein Repo, kein Web.
Schreibe je Frage 12 Antworten so, wie Azubis sie wirklich tippen:
- r1 bis r8: fachlich richtig und VOLLSTÄNDIG (alles, was die Frage verlangt, in der verlangten Anzahl). Verschiedene Inhalte, wo mehrere Nennungen richtig sind, und verschiedene Wörter: r1 bis r3 kurz (Stichworte), r4 bis r6 ganze Sätze, r7 und r8 mit anderen Wörtern als üblich, einfache Alltagssprache. Keine Lehrbuchsprache, nicht die Frage abschreiben. Nicht absichtlich ausgefallen: Formulierungen, die in einer Klasse von 30 Azubis vorkommen.
- f1 bis f4: typische falsche Antworten: verbreiteter Irrtum, Verwechslung mit einem Nachbarbegriff, Ursache und Wirkung vertauscht, ein richtiges Fachwort in falscher Aussage. Die Kernaussage muss klar falsch sein, nicht nur unvollständig.
Hat die Frage "felder": n, ist die Antwort eine Liste mit genau n Texten (ein Text je Nennung), sonst ein Text.
Ausgabe: gültiges JSON in die genannte Zieldatei (Write), Form: { "<ID>": [ {"nr":"r1","art":"richtig","a": ...}, ..., {"nr":"f4","art":"falsch","a": ...} ] }. Umlaute normal schreiben. Prüfe zum Schluss mit node, dass die Datei lesbar ist und 16 × 12 Einträge hat. Antworte nur mit einem Satz.
