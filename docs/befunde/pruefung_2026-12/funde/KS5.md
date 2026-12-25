# KS5 – Kurzseiten, Formelsammlung und Prüfungstag in der App (23.12.2026)

**Ergebnis:** Neuer Bereich „Kurzseiten“ (Schiene, am Handy unter „Mehr“) mit allen zehn Dateien aus `kurz/`. Die Suche findet sie auch.

| Wo | Was der Lerner sieht |
|---|---|
| Übersicht | Kurzseiten 01 bis 08, Formelsammlung, Prüfungstag |
| Seite | Knöpfe zu den Themen, je Thema ein Link in den passenden Kursabschnitt |
| „Frag dich ab“ | die Antwort ist zugeklappt |

## Technik
- `schirme/kurzmodul.ts` liest `kurz/*.md` beim Bau direkt ein. Es gibt keine Abschrift und keinen eigenen Bau-Befehl; Abschnitt 5 im Auftrag bleibt darum unverändert.
- Mehrere Themen tragen dieselbe Kursnummer. Die Sprungziele kommen deshalb aus dem Titel, ein Test hält sie eindeutig.
- Links nach draußen (Quellen beim Prüfungstag) zeichnet die App nicht; dort steht die Seite in Klammern. Die volle Adresse steht nur in der Datei.
- Der Text (165 KB, gepackt 64 KB) lädt erst beim Öffnen. Startpaket gepackt 172 KB, Grenze 190 KB.

## Prüfung
- Alle Tests in `neu/` grün (4272, 2 übersprungen), Typprüfung, oxlint und Architektur sauber.
- 13 eingebaute Fehler, alle erkannt.
- Browser bei 390 und 1280 px: alle zehn Seiten gemessen, nichts ragt ohne eigenen Rollbereich heraus. Beim Ansehen gefunden und behoben: Die Seite sprang an „Zurück“ und „Alle Kurzseiten“ vorbei.
- Gegenprüfung (Sonnet) nannte 7 Punkte, kein verlorener Inhalt außer den Link-Adressen. Fünf behoben: zweiter Klick auf dasselbe Thema, Quellenadressen, Seitenkopf in der Suche, Kurs-Link in neuem Tab, schwacher Test. Die berichtigte Fassung ist nicht noch einmal gegengeprüft.
- Bewusst offen: Nach einem Kurs-Link führt „Zurück“ zum Thema aus der Adresse, nicht zur Lesestelle. Fokus nach „Alle Kurzseiten“ steht in `fuer_c.md` (A5).
- Nicht gelaufen: der volle `check.sh`; `v2/` ist nicht neu gebaut. Beides macht KX2.
