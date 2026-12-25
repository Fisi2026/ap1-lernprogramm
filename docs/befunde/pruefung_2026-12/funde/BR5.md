# BR5 – Bewertungsverfahren im Vergleich (22.12.2026)

Beide Testsätze, 80 Fragen, 560 Antworten, für alle Verfahren dieselben Maßzahlen. Messen: `node docs/befunde/pruefung_2026-12/mess_verfahren.js` (Probe 10/10, 5 Sekunden).

| Verfahren | Richtige zu streng (von 241) | Falsche Aussage anerkannt (von 169) | Wortsalat anerkannt (von 80) | Mittlere Abweichung zum Prüfer (von 100 Punkten) |
|---|---|---|---|---|
| **Wortabgleich, heute in der App** | 49 (20 %) | 53 (31 %) | 18 (23 %) | 28,7 |
| + alle Begriffe im selben Satz | 56 (23 %) | 50 (30 %) | 18 (23 %) | 29,2 |
| + Verneinung im ganzen Teilsatz | 51 (21 %) | 50 (30 %) | 18 (23 %) | 29,0 |
| + beides | 58 (24 %) | 47 (28 %) | 18 (23 %) | 29,5 |
| + Wortstamm CISTEM | 44 (18 %) | 69 (41 %) | 19 (24 %) | 30,6 |
| heute oder viele Wörter des Kernpunkts | 49 (20 %) | 54 (32 %) | 18 (23 %) | 28,6 |
| heute oder ähnliche Buchstabenfolgen | 49 (20 %) | 55 (33 %) | 18 (23 %) | 28,8 |
| nur Satzmodell (118 MB) | 28 (12 %) | 109 (64 %) | 15 (19 %) | 35,7 |
| heute oder Satzmodell | 44 (18 %) | 76 (45 %) | 19 (24 %) | 32,0 |
| **KI Haiku** | 0 | 3 (2 %) | 1 (1 %) | 1,4 |
| **KI Sonnet** | 0 | 0 | 1 (1 %) | 0,5 |

Je Testsatz, Wortabgleich heute: Satz 1 (Umschreibungen ergänzt) 4 % zu streng, Abweichung 20,0; Satz 2 (noch nicht ergänzt) 36 % und 37,4.

## Was daraus folgt
1. **Keine Regel ohne Netz bringt einen klaren Gewinn.** Jede tauscht nur „zu milde“ gegen „zu streng“; die mittlere Abweichung bewegt sich um höchstens 2 Punkte.
   Satzbezug und Verneinung sparen 6 falsche Anerkennungen und kosten 9 richtige Antworten.
2. **Der große Hebel ohne Netz sind die Umschreibungen je Frage** (Satz 1 gegen Satz 2, auch wenn es verschiedene Fragen sind). Also P01 bis P08.
3. **Falsche Aussagen mit richtigen Fachwörtern** erkennt keines der Verfahren ohne Netz. Für BR6 bleiben: typische falsche Aussagen je Frage hinterlegen und den Lerner beim Bestätigen
   besser führen. Beides ist hier nicht gemessen.
4. **Satzmodell nicht einbauen:** Es hält 64 % der falschen Aussagen für richtig. „Das ist kein Kaufvertrag“ ist für das Modell näher an „Das ist ein Kaufvertrag“ (0,55)
   als die richtige Umschreibung „Man erwirbt eine Sache gegen Geld“ (0,35).
5. **Ein Sprachmodell wäre mit Abstand am genauesten**, braucht aber Netz, und die Antwort verlässt das Gerät. Kosten und Recht: `bewertung_recherche.md`. Entscheidung des Nutzers.

## Wie gemessen
- KI: je Modell vier Subagenten, sie bekamen nur Frage, Kernpunkte und Antwort in zufälliger Reihenfolge. Bei 18 Fragen ohne Punkteliste stand die Musterlösung als Kernpunkt da.
  Urteile: `bewertung_ki_urteile.json`.
- Schwellen wurden jeweils auf dem anderen Testsatz gewählt, nicht auf dem gemessenen. Satzmodell: `paraphrase-multilingual-MiniLM-L12-v2`, verkleinerte Fassung, nur außerhalb des Repos.
- „Verneinung“ und „Satz“ wurden als einfache Regeln geprüft, eine feinere Grammatik nicht.
- Das alte Messwerkzeug `mess_bewertung.js` zählt bei „nicht voll“ einen Fall weniger (57 statt 58 in Satz 1), sonst gleich. Angenommene Ursache: Hier werden Nennungen einfacher zugeordnet als in der App.

## Wie weit man den KI-Zahlen trauen darf
Die Übereinstimmung war so hoch, dass sie nachgeprüft wurde: Die Testsätze liegen mit Urteil im Repo, ein Subagent hätte sie lesen können.
- **Gegenversuch** mit frischen Subagenten, 20 Fragen, 140 Antworten, neutralen Kennungen und neu gemischten Kernpunkten: Haiku 3 von 140 Gesamturteilen und 17 von 693 Kernpunkten anders als der Prüfer, Sonnet 3 und 6. Das entspricht dem ersten Lauf (Haiku 5 und 15, Sonnet 2 und 6).
  Die Zahlen sind also wiederholbar und nicht abgeschrieben.
- **Trotzdem ist das eine Obergrenze.** Antworten, Prüferurteile und KI-Urteile stammen alle von Sprachmodellen, die Prüferurteile sogar vom selben Modell (Sonnet) nach demselben Maßstab.
  Die Antworten waren außerdem als „richtig“ oder „falsch“ bestellt, also eindeutiger als echte. Studien mit echten Klausuren finden deutlich größere Abstände (`bewertung_recherche.md`, R3 bis R5).
- Der Abstand zwischen den Verfahren ohne Netz ist davon weniger betroffen, sie rechnen alle gegen dasselbe Urteil.
