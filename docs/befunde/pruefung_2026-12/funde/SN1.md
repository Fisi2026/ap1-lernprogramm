# SN1 – Suche, Notiz und Lesezeichen (22.12.2026)

**Ergebnis:** Eine Suche geht über Glossar, Kurs, Spickzettel und Fragen. Je Frage gibt es eine eigene Notiz. Das Lesezeichen (★) war schon da und blieb unverändert.

| Wo | Was der Lerner sieht |
|---|---|
| neuer Bereich „Suche“ (Schiene, am Handy unter „Mehr“) | Treffer nach Quelle, Fundwörter hervorgehoben; ein Klick öffnet Kursabschnitt, Spickzettel-Abschnitt oder Frage |
| Karteikarte, „Eigene Notiz“ | Textfeld, speichert beim Verlassen, beim Neuladen und beim Tab-Wechsel |
| „Markierte Fragen“, „Eigene Notizen“ | alle Notizen; die Kennung öffnet die Frage |

## Verhalten, das man kennen sollte
- Alle Wörter müssen vorkommen. Umlaute, Bindestriche und Füllwörter sind egal; lange Wörter werden ohne Endung verglichen.
- Bei Fragen wird nur im Fragetext, im Thema, in der Kennung und in der eigenen Notiz gesucht, damit kein Treffer die Lösung verrät.
- Abkürzungen erscheinen erst ab 31 Antworten, mit demselben Hinweis wie im Glossar.
- Fragen des eingestellten Prüfungsteils stehen vorn, die übrigen tragen eine Marke.
- Notizen aus der alten App (dort seit 21.07.2026 ausgeblendet) erscheinen wieder. In der gesicherten Lernstand-Datei stehen Notizen mit drin.
- Ein Kurstreffer springt an den Anfang des Abschnitts, nicht zur Zwischenüberschrift. „Weitere zeigen“ merkt sich die Liste nach dem Zurückkommen nicht.

## Prüfung
- Gegenprüfung (Sonnet) nannte 11 Punkte: 4 Fehler (Notiz weg beim Neuladen, Notiz weg bei Übernahme durch einen zweiten Tab, altes Feld überschreibt neuere Notiz, Rechenausdrücke im Text von 13 Fragen) und 7 Kleinigkeiten. Alle behoben bis auf „Weitere zeigen“. Die korrigierte Fassung ist nicht noch einmal gegengeprüft.
- Der Fall mit dem zweiten Tab ist nur über das Ereignis beim Tab-Wechsel getestet, nicht mit zwei echten Fenstern.
- 25 eingebaute Fehler, alle von den neuen Tests erkannt.
- Alle Tests in `neu/` grün (4192, 2 übersprungen), Typprüfung und oxlint sauber.
- Browser bei 390 und 1280 px, vorher und nachher angesehen: abgeschnittene Kurstitel gefunden und behoben, nichts ragt heraus. Eine Eingabe braucht 13 bis 29 ms, ohne Drosselung gemessen.
- Startpaket 170 KB gepackt (nach LP2 167 KB); die Suche selbst lädt erst beim Öffnen.
- Nicht gelaufen: der volle `check.sh`. `v2/` ist nicht neu gebaut, beides macht KX2.
