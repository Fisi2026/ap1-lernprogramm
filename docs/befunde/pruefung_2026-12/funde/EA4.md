# EA4: frische Prüfer für die Bedienung (24.12.2026)

Zwei Prüfer (Opus) ohne Vorwissen aus Berichten spielten den lokal gebauten Stand 5e074ef2 im Browser durch: einer als Prüfling am PC und Handy, einer mit Tastatur, Vergrößerung und Fehlbedienung.
Keine Änderung an App oder Pool; alle Funde stehen mit Fundstelle in `fuer_c.md` für KE2. Spalte „nachgestellt“: Ich habe den Fund mit eigenem Skript wiederholt; sonst stammt er allein vom Prüfer (Browser und Code).

**Ergebnis:** 23 Funde, davon 11 Fehler und 12 störend, dazu 6 Geschmacksfragen. Kein Absturz, kein Konsolenfehler, kein Verlust von gespeichertem Lernstand.

| Nr. | Fund | Art | nachgestellt |
|---|---|---|---|
| 1 | Bei 400 % Vergrößerung (320 × 256) ist die Frage 0 px hoch und unerreichbar; auch bei 640 × 360 | Fehler | ja |
| 2 | Schriftgröße 200 % am Handy: Frage 0 px hoch, Knöpfe rechts abgeschnitten (bis 575 von 390 px) | Fehler | ja |
| 3 | Durchsicht nach der Prüfung zeigt weder Bild noch Ausgangssituation | Fehler | im Code |
| 4 | Üben: „Nächste Frage“ vor dem Prüfen verwirft die Eingabe; danach „0 von 5 Punkten“ und „schon beantwortet“, gezählt wird nichts | Fehler | ja |
| 5 | Doppelklick auf „Nächste Frage“ umgeht die Warnung bei offener Bewertung | Fehler | ja |
| 6 | Üben: „Zurück“ von einer Zufallsaufgabe löscht sie samt Eingabe | Fehler | im Code |
| 7 | „N geübt“ zählt gezogene Fragen (erste Karte ohne Antwort: „1 geübt“) | Fehler | ja |
| 8 | Nach dem Prüfungstag steht im Kopf „-4 Tage bis zur Prüfung“ | Fehler | ja |
| 9 | Nach „Prüfen“ und „Aufgeben“ liegt der Fokus auf der Seite statt beim Urteil | Fehler | ja (Prüfen) |
| 10 | Ebenso nach Start und Abgabe der Simulation und bei Runden im Fehler-Deck | Fehler | ja (Simulation) |
| 11 | Reihenfolge: am oberen oder unteren Rand geht der Fokus verloren | Fehler | ja |
| 12 | „Verwerfen“ einer laufenden Prüfung ohne Rückfrage | störend | ja |
| 13 | Netzplan- und Gantt-Training: leeres „Prüfen“ zählt fürs Tagesziel | störend | ja (Netzplan) |
| 14 | Auswertung: „Benötigte Zeit“ in drei Absätze zerlegt | störend | ja |
| 15 | Rechenweg: richtiges Ergebnis in der letzten Zeile, leeres Ergebnisfeld, kein Hinweis | störend | nein |
| 16 | Offene Bestätigungen gehen beim Neuladen der Auswertung verloren, dort ohne Warnung | störend | nein |
| 17 | Kalkulation, Matrix, Kreuztabelle, Zuordnung: falsche Felder nicht oder nur farbig markiert | störend | nein |
| 18 | Musterlösung M04-106 und M04-012 zeigt rohe Tabellenzeichen | störend | nein |
| 19 | Fragewechsel ohne Fokus und Ansage | störend | nein |
| 20 | Kein Sprunglink; ab 768 px 16 Knöpfe vor dem Inhalt | störend | nein |
| 21 | Felder heißen nur „Zuordnung 1“, „Element 1“ | störend | nein |
| 22 | Bereichswechsel in Üben verwirft eine begonnene Antwort | störend | nein |
| 23 | Doppelklick auf „Nächste Frage“ oder „Weiter“ überspringt eine Frage | störend | nein |

**Geschmack:** Rechen-Generator ohne Taschenrechner und „Zufällig“ immer hell; Datum in „Frühere Durchgänge“ als 2026-12-24; „• 1.“ doppelt bei Reihenfolge; „Richtig wäre“ bei Matrix und Kreuztabelle als Fließtext; Zähler bricht bei 320 px in fünf Zeilen um.

## Ohne Fund
Start und Themenwahl, Markieren und Notiz, offene Frage mit Einzelbestätigung, Prüfung mit Neuladen und Lücken, Tagesserie, Kurzübung, Suche, Glossar, Kurs, Kurzseiten, Spickzettel, Statistik leer und gefüllt, Lernstand sichern und laden, fünf kaputte Dateien abgelehnt.
27 von 28 Fragetypen ganz mit der Tastatur lösbar, kein Feld ohne Namen, Escape gibt den Fokus zurück, je Seite genau eine Hauptüberschrift, kein waagerechtes Rollen bei 320 × 568 und 844 × 390.

## Grenzen
Kein echtes Vorleseprogramm, kein echtes Handy, nur Chromium. Tastatur beim Typ `diagramm` nicht zu Ende geprüft. Abkürzungstraining, Ablauf der Prüfungszeit und Zurückholen einer Sicherung nicht gespielt.
