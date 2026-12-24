# Endprüfung vor dem Livegang: Checkliste (Paket EP0, 22.12.2026)

Für EP1 (PC), EP2 (Handy), EV1 (alt gegen neu), LG1 (Livegang). Jeder Punkt bekommt ein Ergebnis: `ok`, `Fehler` (Zeile mit Auslöser und Wirkung), `nicht gemessen` (mit Grund).
Nur den lokal gebauten Stand prüfen, nie die Live-Adresse; EV1 baut `origin/main` lokal dazu. Vorher `build_kurs.py`, `build_spick.py` und den Bau laufen lassen (AUFTRAG.md Abschnitt 11).
Bilder nicht ins Repo. EP1 und EP2 zweimal: mit leerem Lernstand und mit mehr als 30 Antworten (Tor `CONFIG.gate`).

**Abbruch** (Ampel Rot): falsche Bewertung einer richtigen Antwort, Verlust von Lernstand, weiße Seite, offene Lücke, roter Test. Alles andere ist höchstens Gelb.

## A. Jeder Bereich (EP1, EP2)
Je Bereich: öffnen, neu laden, Zurück-Taste, Hauptaktion, leerer Zustand, Konsole ohne Fehler, kein waagerechtes Scrollen der Seite.

| Bereich | Zusätzlich prüfen | EP1 | EP2 |
|---|---|---|---|
| Startseite | Zahlen stimmen nach einer Antwort; nächster Schritt führt wirklich dorthin | Fehler: 21 | |
| Üben | Filter einzeln und kombiniert, null Treffer, Tipp auf und zu, Frage überspringen | Fehler: 20 | |
| Klausurvorbereitung | seit 28.11.2026 ausgeblendet: Sie darf nirgends auftauchen | ok, Texte nennen sie noch | |
| Tagesserie | Abbruch in der Mitte, Fortsetzen, Tageswechsel | Fehler: 13 | |
| Fehler-Deck | falsche Antwort kommt hinein, richtige bringt sie weiter, leeres Deck | ok | |
| Markierte Fragen | setzen, entfernen, nach Neuladen noch da | ok | |
| Prüfungssimulation | Uhr 90 Minuten, Ablauf der Zeit, Abgabe mit Lücken, Rückfrage beim Verlassen, Neuladen mittendrin, keine Tipps, Note | Fehler: 9, 10 | |
| Übungsprüfungen (PA1) | jeder der drei Sätze startet, Summe 100, Ergebnis wie in der Simulation | ok | |
| Rechen-Generator, Netzplan, Gantt | je drei Aufgaben mit richtiger und falscher Eingabe, eine von Hand nachgerechnet | Fehler: 1, 2 | |
| Glossar, Spickzettel, Kurs | Suche mit Umlaut und ohne Treffer, Sprung aus einer Erklärung landet an der richtigen Stelle, neue Kurzseiten | Fehler: 23 | |
| Statistik | leer, vor und nach dem Tor, Summe gleich der Zahl der Antworten | Fehler: 11, 12, 22 | |
| Einstellungen | Lernstand sichern, löschen, laden: vorher und nachher gleich; kaputte und fremde Datei wird abgelehnt, der alte Stand bleibt | Fehler: 26 (klein) | |
| Melden | nur gegen die lokale Kopie: senden, ohne Netz senden, später nachholen | Fehler: 14 | |
| Neu aus dieser Prüfung | jede Zeile mit Art `app` in `aenderungen.txt` einmal benutzen | 199 ok, 4 Fehler, 31 nicht gemessen | |

## B. Jeder Fragetyp (EP1, EP2)
Je Typ eine Frage mit **richtig**, **teilweise** (wo es Teilpunkte gibt), **falsch** und **leer**: Urteil, Punkte, Erklärung, richtige Lösung sichtbar, Weiter-Knopf. Beispiel-ID aus dem Pool.
Zusätzlich je Typ, der tippen lässt: Komma und Punkt, Tausenderpunkt, Einheit, Leerzeichen, Groß- und Kleinschreibung.

| Typ | Fragen im Pool | Beispiel | EP1 | EP2 |
|---|---|---|---|---|
| baukasten | 26 | M01-505 | ok | |
| beschriftung | 27 | M01-511 | ok | |
| bild | 30 | M01-002 | Fehler: 3 | |
| code | 3 | M04-988 | Fehler: 15 | |
| diagramm | 6 | M04-871 | Fehler: 17, 24 | |
| dropdown | 126 | M01-003 | ok | |
| erklaeren | 85 | M01-012 | Fehler: 15 | |
| fehlersuche | 29 | M01-504 | ok | |
| felder | 6 | M02-990 | Fehler: 5, 16 | |
| freitext | 62 | M01-007 | Fehler: 15 | |
| gantt | 3 | M01-984 | Fehler: 2 | |
| hotspot | 36 | M01-471 | ok | |
| kalkulation | 23 | M01-503 | Fehler: 3, 15, 25 | |
| konsole | 24 | M04-052 | Fehler: 6, 15 | |
| kreuztabelle | 17 | M06-052 | ok | |
| lueckentext | 20 | M02-207 | ok | |
| matrix | 25 | M01-051 | ok | |
| mc | 561 | M01-001 | ok | |
| mehrfach | 136 | M01-123 | ok | |
| mtf | 18 | M07-217 | ok | |
| netzplan | 3 | M01-987 | Fehler: 2, 4, 8 | |
| rechenassistent | 27 | M01-500 | ok | |
| rechenweg | 92 | M01-008 | ok | |
| reihenfolge | 29 | M01-211 | ok | |
| struktogramm | 3 | M04-973 | ok | |
| szenario2 | 34 | M01-506 | ok | |
| trace | 24 | M01-050 | ok | |
| zuordnung | 144 | M01-005 | ok | |

Spalte EP1: Stand 29d66822, 24.12.2026; die Nummern stehen in `funde/EP1.md`.

## C. Bedienung und Zugang (EP1, EP2)
| Nr. | Prüfpunkt | Beleg |
|---|---|---|
| C1 | Ganze Übungsrunde nur mit der Tastatur; Fokus immer sichtbar, sinnvolle Reihenfolge, nie gefangen, Sprunglink geht | P7 |
| C2 | 320 px breit und 400 % Vergrößerung ohne waagerechtes Scrollen; hoch und quer; große Schrift | P7 |
| C3 | Genau eine Hauptüberschrift je Seite, keine übersprungene Stufe; Seitentitel nennt den Bereich | P7 |
| C4 | Jedes Feld beschriftet; Fehler und Ergebnis werden angesagt; Farbe ist nie der einzige Hinweis auf richtig oder falsch | P7 |
| C5 | `axe.js` und `rauch.js` grün. Das reicht nicht: Werkzeuge fanden in einer großen Auswertung nur 57 % der Probleme | P8 |
| C6 | Auswahl der Seiten: häufige Wege, jeder Seitentyp, ganze Abläufe von Anfang bis Ende, dazu 10 % zufällig gezogen (Startwert notieren) | P6 |
| C7 | Handy (EP2): untere Leiste verdeckt nichts, Bildschirmtastatur verdeckt weder Feld noch Knopf, Ziehen geht mit dem Finger oder hat einen Ersatz | P3 |

## D. Tempo und Offline (EP2, Messwerte aus A7 übernehmen)
| Nr. | Prüfpunkt | Beleg |
|---|---|---|
| D1 | Größter Inhalt sichtbar nach höchstens 2,5 s, Reaktion höchstens 200 ms, Verschiebung höchstens 0,1. Die Grenzen gelten für echte Nutzer (75 von 100 Aufrufen); ein Laborwert ist nur ein Hinweis | P5 |
| D2 | Nach dem ersten Besuch ohne Netz: Start, Üben, Simulation, Kurs | P3 |
| D3 | **Update:** alte Fassung (`origin/main`) offen lassen, neue ausliefern: Hinweis erscheint, nach dem Umschalten läuft nur die neue, nichts gemischt, Lernstand noch da | P4 |
| D4 | Dasselbe mit zwei offenen Fenstern und während einer laufenden Simulation: kein erzwungenes Neuladen | P4 |
| D5 | Alte Zwischenspeicher sind nach dem Update weg | P4 |
| D6 | Netz bricht beim Laden ab: verständliche Meldung und ein Weg zurück, keine weiße Seite; Wiederholungen mit wachsendem Abstand | P2 |

## E. Alt gegen neu (EV1)
1. Beide Fassungen lokal, gleiche Fragen, gleiche Eingaben, gleicher Startwert: Urteil und Punkte je Fragetyp vergleichen.
2. Jede Abweichung einer Zeile in `aenderungen.txt` zuordnen. Ohne Zeile: klären, sonst Fehler.
3. Lernstand alt → neu und neu → alt laden: Fehler-Deck, Statistik, Markierungen, Verlauf, Einstellungen, Notizen.
4. Gelöschte Fragen (alle Zeilen `geloescht`) im alten Lernstand: kein Absturz, Zahlen bleiben sinnvoll.
5. Alte Adressen und direkte Links auf eine Frage gehen noch.

## F. Livegang (LG1)
| Nr. | Prüfpunkt | Beleg |
|---|---|---|
| F1 | Der Bau ist wiederholbar: zweimal gebaut, gleiches `v2/` | P1 |
| F2 | Reihenfolge wie `DEPLOY.md`: Migration, Version mit 0 % Verkehr, Rauchtest, Freigabe, Zeitplan | P9, P10 |
| F3 | Migrationen vertragen auch den alten Code. Der Rückweg setzt nur den Code zurück, nicht die Datenbank | P9 |
| F4 | Kein Aufteilen des Verkehrs nach Prozent: Ein Gerät kann dabei Dateien aus zwei Fassungen bekommen. Kleine Schritte entstehen hier durch mehrere kleine PRs | P10, Folgerung |
| F5 | Rückweg vorher aufschreiben: Kennung der jetzigen Version, Befehl, wer ihn ausführt. Die Geräte müssen danach auch den alten Service Worker wieder übernehmen (D3 rückwärts) | P4, P9 |
| F6 | Vor einer Migration den aktuellen Datenbank-Merker notieren. Zurücksetzen überschreibt die ganze Datenbank, auch neue Meldungen | P11 |
| F7 | Jede größere neue Funktion lässt sich einzeln zurücknehmen (eigener PR) | P2 |
| F8 | Sicherheit: Ergebnis von SI1 bis SI3 und EA2 liegt vor, Liste in `code_pruefliste.md` Abschnitt 5 abgehakt | P12 |
| F9 | Zeitpunkt: nicht kurz vor der Prüfung und nicht, wenn danach niemand hinschaut | P1 |

**Erste sieben Tage:** täglich Fehlerberichte, Meldungen von Lernern und den Live-Wächter (`live.yml`) lesen. **Zurück**, sobald ein Fall aus „Abbruch“ oben auftritt oder dieselbe neue
Fehlermeldung von mehreren Geräten kommt. Der Rückweg darf nie einen Lernstand kosten: Ist E3 „neu → alt“ nicht `ok`, steht das vor der Entscheidung in `livegang.md`.

## Quellen (abgerufen am 22.12.2026)
- P1 Google SRE, Launch Coordination Checklist (Liste um 2005): https://sre.google/sre-book/launch-checklist/
- P2 Google SRE, Reliable Product Launches: https://sre.google/sre-book/reliable-product-launches/
- P3 web.dev, PWA-Checkliste, 19.09.2024: https://web.dev/pwa-checklist
- P4 web.dev, Update einer PWA: https://web.dev/learn/pwa/update
- P5 web.dev, Grenzwerte der Core Web Vitals, Stand 07.05.2025: https://web.dev/articles/defining-core-web-vitals-thresholds
- P6 W3C, WCAG-EM 2.0, 23.07.2026: https://www.w3.org/TR/2026/NOTE-wcag-em-2-20260723/
- P7 DWP (britische Behörde), Basic accessibility checks: https://accessibility-manual.dwp.gov.uk/tools-and-resources/basic-accessibility-checks
- P8 Deque, Automated Accessibility Coverage Report (57,38 % von knapp 300.000 Problemen; Anbieter von axe): https://accessibility.deque.com/hubfs/Accessibility-Coverage-Report.pdf
- P9 Cloudflare, Rollbacks, 19.11.2026: https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/index.md
- P10 Cloudflare, Gradual Deployments, 30.11.2026: https://developers.cloudflare.com/workers/versions-and-deployments/gradual-deployments/index.md
- P11 Cloudflare, D1 Time Travel, 08.12.2026: https://developers.cloudflare.com/d1/reference/time-travel/index.md
- P12 OWASP Top 10:2025: https://top10.owasp.org/2025/0x00_2025-Introduction/
