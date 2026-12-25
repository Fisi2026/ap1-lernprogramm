# UE2 – Üben, Oberfläche (22.12.2026)

**Ergebnis:** Die vier Übungswege aus UE1 sind in der App bedienbar. Fehlererklärungen je Antwort erscheinen jetzt auch bei Mehrfachauswahl und Bildfragen.

| Weg | Wo | Was der Lerner sieht |
|---|---|---|
| Fehler-Deck nach Thema | Fehler-Deck, oben | Themen mit fälligen Karten, je Thema „Wiederholen“ |
| Ähnliche Aufgabe | Üben, unter der Karte | erscheint nach der Antwort, wenn es eine passende andere Frage gibt |
| Kurzübung | Startseite | „Kurzübung (5 Minuten)“, am Ende die Zahl der richtigen Antworten |
| Abkürzungen trainieren | Glossar, dritter Knopf | zehn Kürzel je Runde, erst nach mehr als 30 beantworteten Fragen wie die Abkürzungsliste |

## Verhalten, das man kennen sollte
- Eine Runde bricht ab, wenn man den Bereich wechselt. Was beantwortet ist, bleibt gebucht. Bei den markierten Fragen war das schon so.
- Sind die Fragen zu einer fälligen Karte gerade erst drangekommen, wartet die Karte. Der Schirm sagt das.
- Bildfragen standen nicht im Auftrag, tragen aber dieselben Erklärungen und zeigten sie nie.

## Prüfung
- 11 neue Tests durch die ganze App. Alle Tests in `neu/` grün (4.074, 2 übersprungen), gemessen vor den Korrekturen unten; danach liefen Schirme, Hülle und Übungsrunden neu (753 grün), dazu Typprüfung und oxlint.
- Sechs eingebaute Fehler: vier sofort erkannt, einer nach einem schärferen Test. Nicht abgesichert ist der seltene Fall, dass dieselbe Frage später noch einmal kommt und „Ähnliche Aufgabe“ schon vor der Antwort zeigt.
- Gegenprüfung (Sonnet) nannte vier Punkte, alle behoben: „Ähnliche Aufgabe“ konnte die Fehler-Karte selbst stellen; der Hinweis auf wartende Karten nannte einen falschen Grund; zweimal Enter bestätigte beim Abkürzungstraining ungelesen; eine Frage der laufenden Themen-Serie konnte doppelt kommen. Der letzte Punkt hat keinen eigenen Test.
- Bilder bei 390 und 1280 px angesehen, bei Startseite und Fehler-Deck auch die alte Fassung: nichts ragt heraus. Danach änderten sich nur Texte im Fehler-Deck und die Breite eines Knopfs.
- Startpaket 163 KB gepackt (vorher 168 KB).
- Nicht gelaufen: der volle `check.sh`. `v2/` ist nicht neu gebaut, beides macht KX2.
