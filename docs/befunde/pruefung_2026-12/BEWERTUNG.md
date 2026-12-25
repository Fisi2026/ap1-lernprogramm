# Wie offene Antworten bewertet werden (Paket B1, 21.12.2026)

Quellen sinngemäß wiedergegeben. „Belegt“ = im Original gelesen. „Angenommen“ = keine Quelle gefunden.
**Lücke:** Eine öffentliche Korrekturanweisung nur für die AP1 der IT-Berufe wurde nicht gefunden. Die Regeln stammen aus allgemeinen
Unterlagen für IHK-Prüfer (Aus- und Fortbildung) und aus Hinweisen für Prüflinge; dass sie für die AP1 gleich gelten, ist angenommen.

## Regeln

| Nr. | Regel | Quelle | Stand |
|---|---|---|---|
| 1 | Lösungshinweise sind keine Musterlösung, sie stecken nur den Rahmen ab. Andere richtige, begründete Lösungen bekommen Punkte. | Q1 Nr. 1, Q2 Folie 34, Q3, Q4 | belegt |
| 2 | Verlangt die Aufgabe keinen bestimmten Weg, darf ein vertretbarer, nachvollziehbar begründeter anderer Weg nicht als falsch gelten. Die Hinweise binden den Prüfer nicht. | Q5 Seite 3 | belegt |
| 3 | Punkte je Teilaspekt, bei Bedarf in halben Punkten. | Q1 Nr. 2 | belegt |
| 4 | Folgefehler: Abzug möglichst nur beim ersten Fehler. Das ist Ermessen des Prüfers, kein Anspruch. Immer erneut abziehen wäre willkürlich. | Q1 Nr. 2, Q2 Folie 35, Q3 Folie 30, Q5 Seite 4 | belegt |
| 5 | Ausnahme zum Folgefehler: Der weitergerechnete Wert ist so unglaubwürdig, dass es auffallen musste, oder der Rest ist nur bruchstückhaft. | Q5 Seite 4 | belegt |
| 6 | Zu viele Nennungen: Nur die ersten n zählen, in der Reihenfolge der Antwort. | Q6 Regel 4, Q4, Q2 Folie 35 | belegt |
| 7 | „Nennen“: Stichworte genügen, keine Begründung erwarten. | Q7, Q4 | belegt |
| 8 | „Beschreiben“: geordnete Darstellung in Sätzen, ohne Begründung. | Q7, Q4 | belegt |
| 9 | „Erläutern/Erklären“: Zusammenhang oder Ursache in eigenen Worten. Bloße Schlagworte reichen nicht. | Q7 | belegt |
| 10 | „Berechnen“: Rechenweg, Ergebnis und Einheit gehören zur Leistung. | Q7 | belegt |
| 11 | Rechtschreibung und äußere Form kosten keine Punkte, solange klar ist, was gemeint ist (Ausnahmen möglich). | Q2 Folie 35, Q5 letzte Seite | belegt |
| 12 | Unklare Formulierungen gehen zu Lasten des Prüflings. | Q1 Korrekturzeichen | belegt |
| 13 | Zwei Prüfende können unabhängig bewerten. Bis 10 % Abweichung zählt der Durchschnitt, darüber entscheidet ein weiteres Mitglied. | Q8 § 25 Abs. 4 | belegt |
| 14 | Eine sinngemäße Umschreibung ohne das Fachwort bekommt den Punkt, wenn der Gedanke eindeutig ist. Fragt die Aufgabe nach dem Begriff selbst, ist der Begriff nötig. | folgt aus 1, 2 und 9, nirgends wörtlich | angenommen |
| 15 | Widerspricht sich eine Antwort im selben Punkt, gibt es diesen Punkt nicht. | keine | angenommen |

Regel 13 zeigt: Auch zwei Fachleute weichen ab. Eine Automatik darf deshalb nur vorschlagen.

## Quellen
- Q1 IHK, Leitlinien zur Korrektur von Prüfungsaufgaben, Stand 19.05.2022: https://ihk.de/blueprint/servlet/resource/blob/6370510/2c5993564d1e6a95ef4db76e52d578a2/03-2-leitlinien-zur-korrektur-19-05-2022neu2-data.pdf
- Q2 IHK Neubrandenburg, Vortrag Prüferkongress 2023: https://www.neubrandenburg.ihk.de/fileadmin/user_upload/Aus_und_Weiterbildung/Ausbildung/Pr%C3%A4sentation_Pr%C3%BCferkongress_2023_Eiling.pdf
- Q3 IHK Gera, Prüferschulung schriftliche Prüfung, 17.09.2026: https://www.ihk.de/blueprint/servlet/resource/blob/7058960/e84220af3765400199bfc6e1fef32395/prueferschulung-schriftl-pruefung-data.pdf
- Q4 IHK Braunschweig, Fragen zur Prüfung (Weiterbildung): https://www.ihk.de/braunschweig/aus-und-weiterbildung/weiterbildung/fragen-zur-pruefung-5479042
- Q5 IHK-Prüfungspraxis, E-Letter 2/2022: https://www.ihk.de/blueprint/servlet/resource/blob/5650492/0faaae7205306ffab1a613975b261e00/ihk-pruefungspraxis-e-letter-222-data.pdf
- Q6 AkA, Hinweise für Teilnehmer, Winter 2026/27 (kaufmännische Berufe): https://www.ihk-aka.de/fileadmin/AkA/Hinweise/hinweise_ap.pdf
- Q7 DIHK-Bildungs-GmbH, Schnellübersicht Operatoren: https://www.dihk-bildungs-gmbh.de/resource/blob/176624/5a7122eb41a759a2bd412d995aa4461f/schnelluebersicht-data.pdf
- Q8 BIBB-Hauptausschuss, Musterprüfungsordnung, Bundesanzeiger 07.11.2025: https://www.bibb.de/dokumente/pdf/HA120.pdf

## Was daraus für die App folgt
1. Kernpunkt = Gedanke, nicht Wort. Die `begriffe` brauchen übliche Umschreibungen (Regel 1, 14).
2. Nicht erkannt heißt nicht falsch: Die Anzeige sagt „nicht erkannt, prüfe selbst“ (Regel 1, 13).
3. Bei „erläutern“ reicht ein Schlagwort nicht, Wortsalat darf nicht als richtig gelten (Regel 9, 12).
4. Nur die ersten n Nennungen zählen: so gebaut (`punkteliste.ts`), bleibt (Regel 6).
5. Tippfehler nie abziehen: so gebaut, bleibt (Regel 11).
6. Halbe Punkte je Kernpunkt: vorhanden, bleibt (Regel 3).
7. Das Schreibfeld von `erklaeren` verlangt „vollständige Sätze, keine Stichpunkte“. Das passt zu „erläutern“ und „beschreiben“, nicht zu „nennen“ (Regel 7–9).

## Maßstab für die Prüfer-Rolle in B2 und P
Je Antwort: voll, teilweise oder keine Punkte. Voll = alle verlangten Gedanken sind erkennbar, egal mit welchen Worten. Teilweise = mindestens
einer fehlt oder ist falsch. Keine = kein verlangter Gedanke richtig, oder nur Wörter ohne Aussage. Rechtschreibung zählt nie.
