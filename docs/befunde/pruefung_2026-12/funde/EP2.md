# EP2: Alles durchspielen am Handy (24.12.2026)

Lokal gebauter Stand 988118ac (Kurs und Spickzettel frisch erzeugt, Bau danach verworfen), Chromium mit Touch bei 390 × 844, dazu 320 × 568, 360 × 740 und 844 × 390.
Leerer Lernstand und einer mit 27 gespielten und auf 37 aufgefüllten Antworten. Keine Änderung an App oder Pool; die Funde stehen für KE2 in `fuer_c.md`.

**Ergebnis:** 1 Fehler, 3 störende Punkte. Kein Absturz, kein Konsolenfehler, keine falsche Bewertung, kein Verlust von Lernstand. Abbruchgrund: keiner.

| Nr. | Fund | Art |
|---|---|---|
| 1 | Rechen-Generator, „Übertragungszeit“: Die Karte ist 455 px breit und wird rechts abgeschnitten, bei jeder Aufgabe, bei 390 und 360 px. Ganze Wörter der Aufgabe fehlen, rollen geht nicht. Die übrigen fünf Arten passen | Fehler |
| 2 | Rechenweg: „600 W / 0,92 = 652,17 W“ gilt als „kann die App nicht nachrechnen“, ohne Einheiten wird dieselbe Zeile gelesen. Betrifft gerundete Ergebnisse mit gleicher Einheit links und rechts. Der Punkt fehlt, bis der Lerner bestätigt (Musterweg von M03-917 und M03-925) | störend |
| 3 | Kleines Handy (320 × 568), direkt aufgerufene Frage: nur 108 px für die Frage, mit Trefferquote im Kopf 65 px; bei 375 × 667 sind es 233 px. Gleiche Ursache wie EA4-1 | störend |
| 4 | Fehlt beim Start das Programm (Netz bricht beim ersten Besuch ab), bleibt „wird geladen …“ stehen, nach 20 s noch ohne Hinweis (Checkliste D6). Der Text steht auch in main | störend |

## A. Bereiche
| Bereich | Ergebnis |
|---|---|
| Startseite, Üben | ok: 36 Karten gezogen, 27 davon beantwortet, 9 Zufallsaufgaben übersprungen; Zähler 27, Trefferquote 67 % und 9 Karten im Deck stimmen, auch nach Neuladen. Filter einzeln und kombiniert: nicht gemessen |
| Klausurvorbereitung | ok, weder in der Leiste noch unter „Mehr Bereiche“; nur die Adresse `#unterricht` öffnet sie noch |
| Tagesserie, Kurzübung | ok, Serie nach Verlassen an derselben Karte. Tageswechsel in der Serie: nicht gemessen |
| Fehler-Deck | ok: zwei Tage später fällig, Runde nach Thema, Zähler sinkt nach richtiger Antwort |
| Markieren, Notiz | ok, nach Neuladen da |
| Prüfungssimulation, Übungsprüfungen | ok: alle drei starten, 41, 41 und 39 Fragen, je Summe 100, keine Tipps, Ablauf nach 90 Minuten gibt selbst ab, Verlassen und Neuladen bieten „Weitermachen“, Abgabe mit 26 Lücken fragt nach, Teilsummen ergeben 34 von 100 |
| Generator, Netzplan, Gantt | falsche Eingaben ok, Aufgabe „5 GB bei 16 Mbit/s“ von Hand nachgerechnet; Anzeige siehe Fund 1. Richtige Eingaben im Training: nicht gemessen |
| Suche, Glossar, Spickzettel, Kurs, Kurzseiten | ok: Umlaut, „ue“, kein Treffer, Sprung aus der Erklärung in den Kursabschnitt, Abkürzungstraining nach dem Tor |
| Statistik | ok, leer und gefüllt, Simulation steht im Verlauf |
| Einstellungen | ok: sichern, löschen, laden ergibt bis auf den Zähler `rev` denselben Stand; kaputte und fremde Datei abgelehnt |
| Melden | ohne Netz vorgemerkt, nach Neuladen nachgesendet (nachgestellte Antwort, kein echter Server) |

## B. Fragetypen, alle über die Oberfläche getippt
| Eingabe | Fragen | Ergebnis |
|---|---|---|
| richtig, alle Typen außer offenen | 1.509 | alle voll oder „Richtig.“, bis auf 6: M03-917, M03-925, M06-989, M06-997, M06-998 und M06-999 schlagen Punkte erst zum Bestätigen vor |
| falsch, alle Typen außer Rechenassistent, Diagramm und Struktogramm | 1.616 | nie voll; Teilpunkte nur bei Folgefehlern und einzelnen passenden Feldern |
| teilweise | 14 Typen | nie voll, außer M07-404 (nur eine Lücke, also ganz richtig) |
| leer | alle Typen | „Prüfen“ bleibt gesperrt (an 24 Typen gesehen) |
| offen (`erklaeren`, `freitext`) | 151 | nur Bedienung und Anzeige; Urteil liegt beim Lerner |

Vom Diagramm (11) und Struktogramm (3) je eine Frage ganz gelöst (M04-871, M04-973: volle Punkte). Komma, Punkt, Tausenderpunkt und Einheit wurden hier nicht erneut je Typ gemessen (Z480 ff.).

## C und D
- **C2:** 23 Ansichten bei vier Größen, nichts ragt hinaus; Höhe siehe Fund 3. Schriftgröße und 400 % hat EA4 gemessen.
- **C7:** Feld bleibt bei 480 px Resthöhe sichtbar und bedienbar; jeder Knopf war mit dem Finger erreichbar, Reihenfolge geht mit Pfeilen. Echte Bildschirmtastatur und Ziehen: nicht gemessen.
- **D2:** zehn Bereiche ohne Netz ok.
- **D3 bis D5, echtes Update von main auf den Zweig:** Im zweiten Fenster kommt der Hinweis, das Fenster mit laufender Prüfung wird nicht neu geladen und rechnet zu Ende, danach läuft die neue Fassung. Der alte Zwischenspeicher ist weg, Antworten, Deck und Notizen bleiben.
- **D1, C1, C3 bis C5:** hier nicht gemessen; A7, KE1 und EA4 haben sie.

## Grenzen
Kein echtes Handy, kein Safari. Die richtigen Antworten kamen aus dem Pool: Geprüft ist, dass die App sie annimmt, nicht ob sie fachlich stimmen. „37 Antworten“ sind teils künstlich aufgefüllt.
