# EV1: alt gegen neu (24.12.2026)

`origin/main` (4207bb04, App 2.14.39) und Zweig (63699f04) wurden lokal gebaut und nebeneinander gemessen. Eine Gegenprüfung (Sonnet) hat den Fund an der Bewertung nachgestellt.

**Ergebnis:** 1 Fehler in der Bewertung (für KE2, `fuer_c.md`), 1 fehlende Zeile in `aenderungen.txt` (nachgetragen). Alle anderen gemessenen Abweichungen sind gewollt. Kein Lernstand ging verloren.

| Punkt | Ergebnis | Messung |
|---|---|---|
| E1 Urteil und Punkte | 1 Fehler | Alle Fragen und Fallteile, gleiche Eingaben durch beide Bewerter. Volle Punkte für die richtige Antwort weichen nur bei M03-917 und M03-925 ab |
| E2 Zuordnung | ok | 1406 Fragen und Fallteile weichen ab: 83 neu, 4 gelöscht, 1319 geändert. Nur M06-113 hatte keine Zeile. Kein Lösungsindex wurde geändert |
| E3 Lernstand alt → neu | ok | 190 Antworten, kein Feld verändert: Fehler-Deck, Statistik, Markierungen, Notizen, Verlauf, Einstellungen |
| E3 Lernstand neu → alt | ok | 209 Antworten, kein Feld verändert; hin und zurück gleich. Fragen, die es nur neu gibt, führt die alte Fassung als „verwaist“, sie bleiben gespeichert |
| E4 gelöschte Fragen | ok | Alle vier im Fehler-Deck und markiert: kein Absturz. Fällig 75 statt 77, Markierte 8 statt 12, Trefferquote und Zahl der Antworten gleich |
| E5 alte Adressen | ok | Alle alten Bereiche, `#frage=…`, `#kurs=3.1` und unbekannte Adressen gehen. Gelöschte Fragen zeigen einen Hinweis. Keine nummerierte Kursstelle fehlt |

## Der Fehler
„600 W / 0,92 = 652,17 W“ ist richtig gerechnet. Die neue Fassung meldet „kann die App nicht nachrechnen, prüfe sie selbst“, die alte erkannte die Zeile sicher. Ohne „W“ stimmt es auch neu.
Der Lerner muss den Punkt deshalb selbst bestätigen. Ohne Bestätigung gibt die Musterlösung 0,75 (M03-917) und 0,33 (M03-925) statt 1.
Ursache ist die Umrechnungsregel aus Z319: Sie hält eine gerundete Rechnung mit derselben Einheit auf beiden Seiten für eine Umrechnung. Die vorgeschlagene Änderung ist gemessen: 3227 Tests in `kern/` grün, beide Fragen wieder voll.

## Gewollte Unterschiede der Bewertung
- **Reihenfolge:** 640 Umstellungen mit einem verschobenen Schritt geben mehr Punkte, keine gibt weniger, keine volle (BR3).
- **Kreuztabelle:** leere Zellen zählen nicht mehr (BR3).
- **Rechenwege:** engere Toleranz, 0,01 daneben zählt nicht mehr (Z400, KZ3).
- **Rechenassistent:** falsche Einheit im Schritt zählt nicht (BR4), richtig weitergerechnete Schritte zählen.
- **Lückentext:** ein Tippfehler kostet keine Punkte (Z480).

## Bildschirme
16 gemeinsame Bereiche bei 1280 und 390 px: kein Konsolenfehler, kein Absturz, kein waagerechtes Scrollen. Die Texte wurden für 15 davon verglichen, die Abweichungen passen zu den Einträgen der Art `app`. Drei Bildpaare angesehen (Start, Simulation, Konsolenfrage).
Im Lexikon fehlt kein Begriff; zwei heißen anders (Duales System, Sprint).

## Nicht gemessen
- Die Umstellung eines Geräts mit altem Service Worker (D3 bis D5) gehört zu EP2.
- Offene Fragen: verglichen wurden die Vorschläge zur Musterlösung und die Punkte ohne Bestätigung, nicht die Vorschläge zu beliebigen Antworten.
- Reine Zufallsaufgaben (Generator, Netzplan- und Gantt-Training) wurden nur geöffnet, nicht verglichen.
