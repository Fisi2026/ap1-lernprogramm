# Befund P4 (zp-aussehen) – Aussehen, Sprache, Bedienung

## Zusammenfassung
- Im Browser (Live-Seite, `#frage=ID`, bucht nicht): **250/250** bei 1280×800 und 1024×768 dunkel (vor und nach „Aufgeben“), **250/250** bei 390 px im hellen Design. Automatisch gemessen, nicht 250-mal angesehen.
- Bilder: alle 23 Bild-/Hotspot-/Beschriftungsfragen als Übersicht angesehen (9 hotspot, 6 beschriftung, 8 bild) – alle zeichnen vollständig; im dunklen Design liegen sie auf hellem Grund und sind lesbar (M01-991 auf der echten Seite bestätigt). Einzige Schwäche: kleine Diagrammschrift.
- Darstellung: 0 Seitenüberlauf (alle drei Breiten), 0 Konsolenfehler, 0 nicht ladende Fragen. Dunkel (1280) Kontrast nur bei 7 Rechenfragen unter 4,5.
- Sprache: **nur 25/250 ganz gelesen** (Block M03-994 … M04-594). Für die übrigen 225 nur Skript: Doppelwörter, Satzzeichen, Wörter, die im Pool genau einmal vorkommen (1320, gelesen). Grammatik dort NICHT geprüft.
- Tastatur: 21 Typen je 1 Frage – kein anklickbares Element ohne Fokusmöglichkeit (gemessen per DOM, Tab-Reihenfolge nicht durchgespielt).
- Funde: Schwere 1: 0 · Schwere 2: 0 · Schwere 3: 14 Zeilen (6 Tippfehler, 8 für den Nutzer). Keine Lösung betroffen, daher kein `pruefer`.
- Prüfregeln-Vorschläge: (a) alte Rechtschreibung als Wortliste (numerier, plazier, daß); (b) SVG-Schrift: kleinste gerenderte Größe bei 1024 px ≥ 9 px.

## Funde

| ID | Prüfung | Schwere | Befund | Beleg | Vorschlag (alt → neu) | Klasse |
|---|---|---|---|---|---|---|
| M03-930 | Sprache | 3 | alte Schreibung | `erklaerungLang` | „numeriert Segmente“ → „nummeriert Segmente“ | tippfehler |
| M04-206 | Sprache | 3 | Grammatik | `musterloesung`, letzter Punkt | „wird MitarbeiterID als Fremdschlüssel gespeichert, die auf die Mitarbeiter-Tabelle verweist“ → „…, der auf die Mitarbeiter-Tabelle verweist“ | tippfehler |
| M04-106 | Sprache | 3 | Komma fehlt | `erklaerungKurz` | „Die while-Schleife läuft solange x > 2.“ → „Die while-Schleife läuft, solange x > 2.“ | tippfehler |
| M04-051 | Sprache | 3 | schiefer Satz (nicht der Test fällt auf) | `erklaerungLang`, 1. Punkt | „Ein Test mit Beispieldaten fällt also nicht auf.“ → „Bei einem Test mit Beispieldaten fällt der Fehler also nicht auf.“ | tippfehler |
| M04-514 | Sprache | 3 | Abkürzung ohne Leerzeichen | `erklaerungKurz` | „z.B.“ → „z. B.“ | tippfehler |
| M04-108 | Sprache | 3 | Abkürzung ohne Punkt | `erklaerungLang` | „-2 Mrd bis +2 Mrd.“ → „-2 Mrd. bis +2 Mrd.“ | tippfehler |
| M04-205 | Verständlichkeit | 3 | ungelenke Fragestellung | `frage` | „…repräsentiert der Primärschlüssel einer Tabelle welche zwei Eigenschaften?“ → „Welche zwei Eigenschaften hat der Primärschlüssel einer Tabelle?“ | frage-nutzer |
| M04-206 | Bedienung | 3 | „Zeichnen Sie ein Mini-ER-Modell“, Antwort ist aber ein Textfeld | `frage` | „Zeichnen Sie“ → „Beschreiben Sie“ | frage-nutzer |
| M01-481, M01-486 | Bild, 1024 px | 3 | Diagrammschrift ca. 5,7 px (1280: 7,3–7,6 px). Vergrößern-Knopf funktioniert (M01-481 geprüft, 918 px) | SVG-Messung; Screenshot M01-481 | Schrift im SVG größer | frage-nutzer |
| M05-009, M02-117, M08-335, M04-591, M01-054 | Bild, 1024 px | 3 | Diagrammschrift 7,1–8,9 px | SVG-Messung | wie oben | frage-nutzer |
| M01-510, M02-943, M03-314, M03-941, M07-942, M01-050 | Darstellung | 3 | Tabelle/Diagramm nur mit Querscrollen: 1280 px M01-510 (66 px), M02-943 (31), M03-314 (88); 1024 px bis 210 px (M03-314), dazu M03-941, M07-942, M01-050 | scrollWidth − clientWidth | Spalten umbrechen lassen | frage-nutzer |
| M01-501, M01-513, M01-539, M02-535, M03-727, M03-908, M07-760 | Kontrast | 3 | Einheiten-Beschriftungen („Tag“, „Punkte“) in Rechenfeldern: 2,3–2,6 dunkel, 1,9–2,0 hell (Soll 4,5) | Farbmessung; nicht per Screenshot bestätigt | Farbe der Einheit ohne Zusatz-Abschwächung | frage-nutzer |
| App (81 der 250) | Kontrast hell | 3 | Zeile „Diese Bedienhilfe nicht mehr z…“ 4,3 statt 4,5 | Farbmessung | etwas dunkler | frage-nutzer |
| App | dunkles Design | 3 | Bildlaufleiste der Karte erscheint hell/weiß | Screenshot M07-219, 1280 dunkel | `color-scheme: dark` setzen (Ursache angenommen) | frage-nutzer |

## Ohne Fund
- Schmal (390 px, hell): kein waagrechter Seitenüberlauf, nichts ragt rechts hinaus (innen scrollende Bereiche nicht gezählt).
- Sehr lange Texte (größte Karten: M02-313 ca. 3300 Zeichen, M06-621, M03-790, M03-848): nichts abgeschnitten (kein `overflow:hidden`-Verlust gemessen).
- Hotspot-Klickflächen (M01-510, M03-052, M03-702, M03-970, M03-975, M05-701, M03-982, M01-991, M03-994): liegen im Bild, kleinste 26×24 px.
- SVG-Texte: keine Überlappung, nichts außerhalb des Bildrands (Rechteck-Messung).

## Nicht geprüft
- Sprache von 225/250 Fragen (nur Skript, s. o.). Rest-Textblöcke erzeugt `scratchpad/dump.js` (je 25 Fragen) – eigener Durchgang nötig.
- Kontrast innerhalb von SVG-Bildern; Kontrast nach dem Auflösen im hellen Design nur automatisch.
- Tab-Reihenfolge/Bedienung per Tastatur von Hand; Screenreader.
