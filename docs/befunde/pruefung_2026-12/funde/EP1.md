# EP1: alles durchspielen am PC (24.12.2026)

Vier Prüfer (Opus) spielten den lokal gebauten Stand 29d66822 bei 1280 × 844 im Browser durch: zwei die Fragetypen, einer die Bereiche und Prüfungen, einer alles Neue und die Bedienung mit der Tastatur. Keine Änderung an App oder Pool; die Fundstellen stehen in `fuer_c.md` für KE2.
Spalte „bestätigt“: Browser = mit eigenem Skript wiederholt, Bewerter = direkt gemessen, Code = Stelle selbst gelesen. „nein“ heißt: nur vom Prüfer nachgestellt.

**Ergebnis:** 26 Funde: 10 Fehler, 16 störend. Fünf davon (2 bis 6) betreffen die Bewertung. Kein Absturz, keine weiße Seite, kein Konsolenfehler, kein Verlust von Lernstand.
Nach der Abbruchregel in `endpruefung.md` (richtige Antwort falsch bewertet) steht die Ampel **auf Rot, bis KE2 die Funde 2 und 3 behoben hat**.

| Nr. | Fund | Art | bestätigt |
|---|---|---|---|
| 1 | Netzplan-, Gantt-Training und Rechen-Generator, direkt geöffnet oder neu geladen: Nach dem ersten „Prüfen“ sind Eingaben und Auswertung weg, gezählt wird trotzdem. Nur auf langsamem Gerät: 15 von 48 bei sechsfach gebremster CPU, 0 von 48 ungebremst | Fehler | Browser (Netzplan, Gantt) |
| 2 | Zeit mit Einheit zählt falsch: Gantt-Frage „Tag 4“ (0 von 5), Netzplan-Frage „2 Tage“ im Knoten, beide Trainings „3 Tage“ | Fehler | Gantt-Frage: Bewerter; Netzplan: Code; Trainings: nein |
| 3 | „5 Tage“ in Zahlenlücke (M01-487) und Kalkulation (M01-503) zählt falsch | Fehler | Bewerter (Lücke) |
| 4 | Netzplan-Frage: überall „0“ bringt bei M01-904 7 von 11 Punkten (Folgefehler ohne Sperre gegen Raten) | Fehler | Bewerter (21 von 31 Elementen anerkannt) |
| 5 | M06-997: 2 von 4 Punkten ohne eine einzige Sicherungsart | Fehler | Bewerter |
| 6 | `ping -c 4` zählt in Windows-Aufgaben voll (M04-911, M04-052) | Fehler | Bewerter (M04-911) |
| 7 | Nach dem Prüfen liegt die Bewertung bei 9 von 16 teilweise richtigen Antworten unter dem Bildrand | störend | nein |
| 8 | Netzplan-Frage: falsche Felder sind in der Zeichnung nicht markiert | störend | nein |
| 9 | Prüfungszeit läuft ab, während ein anderer Bereich offen ist: Die Prüfung verschwindet ohne ein Wort | störend | nein |
| 10 | Zeitablauf im Lauf: Die Auswertung sagt nicht, dass automatisch abgegeben wurde | störend | nein |
| 11 | Statistik: Zufallsaufgaben zu Übertragungszeit, Zahlensysteme, DHCP und Netzteil zählen in keinem Gebiet | Fehler | Code |
| 12 | Statistik: Spalte „Quote“ zeigt die Bereitschaft (A5: 3 % statt 20 %) | Fehler | Code |
| 13 | Tagesserie: Neuladen beginnt eine neue Serie; die Antworten bleiben gezählt | störend | nein |
| 14 | Melden: Zeile bleibt nach dem Nachsenden auf „wartet auf Verbindung“; gesendet wird genau einmal | störend | nein |
| 15 | Tippen und wieder löschen: „Prüfen“ bleibt offen und bucht falsch (kalkulation, code) oder zeigt die Lösung (freitext, erklaeren); konsole nimmt Leerzeichen an | störend | nein |
| 16 | Portfeld lehnt „Port 53“ und „53/UDP“ ab (M04-995) | störend | nein |
| 17 | UML-Diagramme werden wie ER-Diagramme gezeichnet: Verzweigung als Rechteck, Fluss als Raute (M04-803, M04-804) | Fehler | nein |
| 18 | M03-532: zwei Hinweise zu Komma und Punkt widersprechen sich | Fehler | nein |
| 19 | Offene Fragen klappen die ausführliche Erklärung auch bei 0 Punkten nicht auf | störend | nein |
| 20 | Fokus weg nach „Optionen zeigen“ in der Abruf-Übung | störend | nein |
| 21 | Startseite bleibt nach Mitternacht beim alten Tag, der Kopf zeigt den neuen | störend | nein |
| 22 | Bereitschaftsbalken ohne Wert für Vorleseprogramme | störend | nein |
| 23 | Kurs: nach der Hauptüberschrift fehlt eine Stufe | störend | nein |
| 24 | Diagramm: zuerst gewählte Art der Verbindung springt zurück (M04-804) | störend | nein |
| 25 | Drei Kalkulationstabellen breiter als die Karte (M01-503, M03-050, M03-055) | störend | nein |
| 26 | Einstellungen: Fokus weg nach dem Löschen der letzten Sicherung | störend | nein |

**Klein:** Suchfeld der Startseite bleibt ohne Treffer stumm; das Laden einer Datei aus Fassung 1 stellt „Beide“ ohne Hinweis auf „Nur AP1“; „Klausurvorbereitung“ steht noch in Texten.

## Ohne Fund
- **Fragetypen:** alle 28, je mindestens drei gezogene Fragen (Startwert 2026) richtig, teilweise, falsch und leer; über 460 Fälle und rund 440 Schreibweisen. Diagramm ganz mit der Tastatur lösbar (in EA4 offen geblieben).
- **167 weitere Fragen** (10 %), je einmal richtig und einmal falsch beantwortet: Urteile passen, keine Anzeigefehler.
- **Prüfungen:** Simulation und alle drei Übungsprüfungen durchgespielt; Punkte, Note und Summe 100 nachgerechnet und gleich. Uhr startet bei 90 Minuten und gibt bei 0 selbst ab, auch nach drei Stunden Ruhezustand.
- **Rechen-Generator:** alle neun Arten, 202 Aufgaben unabhängig nachgerechnet, alle richtig.
- **Lernstand:** sichern, löschen, laden und Sicherung zurückholen ohne Unterschied; 14 kaputte Dateien abgelehnt.
- **Neues aus dieser Prüfung:** 267 Zeilen, davon 199 stimmen, 4 nicht (Funde 6, 18, 21, 25), 18 am Bildschirm nicht sichtbar, 15 nur am Handy, 31 nicht gemessen.

## Grenzen
- Nur Chromium am PC, kein Vorleseprogramm, kein echtes langsames Gerät. Offline-Start, Update und zwei Fenster nicht gemessen; `axe.js` und `rauch.js` fährt KE2.
- Bei „Neues“ meist ein Beispiel je Zeile. In den Prüfungen blieben Diagramm- und Gantt-Fragen leer.
- Fund 1: Ursache aus Code und Messmuster geschlossen, der Umbau ist nicht erprobt.
