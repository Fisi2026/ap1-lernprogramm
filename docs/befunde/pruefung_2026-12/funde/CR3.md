# CR3 – Audit der Oberfläche `schirme`, `fragetypen`, `huelle` (23.12.2026)

Rund 9.000 Zeilen nach `code_pruefliste.md` gelesen, von drei Prüfern mit getrenntem Bereich, die Simulation eigens. Jeder Fund durch Ausführen nachgestellt.
Breitprobe: 1.747 Fragen und Teilaufgaben in je 7 Zuständen gezeichnet, kein Absturz, keine Musterantwort rot. Eine von außen ausnutzbare Lücke wurde nicht gefunden (eigenes Paket SI1).

## Behoben: falsch gezählt oder verloren
| Bereich | Mangel |
|---|---|
| Üben | Beantwortete Karte war nach „Zurück“ und „Zur aktuellen“ wieder offen und zählte doppelt; bei offener Karte war die Eingabe weg |
| Üben | Auswahl erschöpft: alte Karte blieb stehen, jeder Klick auf „Kann ich schon“ zählte weiter |
| Üben | „Kann ich schon“ konnte dieselbe Frage sofort wieder ziehen; ein Doppelklick traf auch die nächste, ungesehene Frage |
| Tagesserie | Nach einem Bereichswechsel zählte die beantwortete Karte noch einmal („6 von 5 richtig“); eine leere Serie blieb leer |
| Simulation | Die Selbstbewertung änderte den Eintrag einer anderen, später gebuchten Prüfung (zweiter Tab; Verdacht aus CR2) |
| Simulation | Nach einem Ruhezustand stand als Zeit der letzte Tick (1 statt 90 Minuten) |
| Rechenaufgaben | Alle 40 Fragen mit wechselnden Zahlen zeigten beim Üben immer dieselben Zahlen |
| Selbsteinschätzung | Nach der Buchung ließ sich die Anzeige noch umstellen, gebucht blieb das Alte |
| Lernstand laden | Bei zwei Dateien nacheinander konnte die zuerst gewählte gewinnen |

## Behoben: Anzeige und Bedienung
Pseudocode und Tabellen im Fragetext stehen wieder in Zeilen (20 Fragen) · Breite der Lücke verriet die Länge der Lösung · M03-472: nur die richtige Schicht war ausführlich benannt ·
„Punkt oder Komma ist egal“ stimmte bei drei Nachkommastellen nicht · Lückentext stand in der Simulation doppelt · Gebiet des anderen Prüfungsteils begrenzte die Auswahl unsichtbar ·
„Noch nichts markiert“ trotz Markierungen im anderen Teil · „Zurück“ im Kurs verließ die App · Link auf den offenen Kursabschnitt tat nichts · Gantt-Legende „Blau“ bei hellem Balken ·
Fokus nach Gantt und Abkürzungsrunde · Rechner kam mit „1e-7“ nicht weiter · Diagramm: Multiplizität blieb nach Artwechsel hängen, Hinweis ohne Haken ·
„Nicht jeder Begriff kommt vor“, „Lücke 1“, „1 Tage“, Leertext im Fehler-Deck, Tageszeile nach Mitternacht · Doppelte Meldung, Meldungsliste mit altem Filter ·
Update-Hinweis fehlte, wenn die Fassung schon installiert wurde · „Zur Startseite“ auf der abgestürzten Startseite.

Dazu rund 45 veraltete Kommentare berichtigt.

## Gegenprüfung (Sonnet)
Wechselnde Zahlen: 42 Fragen mit je 4.000 Versuchen, jede Musterlösung zählt als richtig, keine Platzhalter. Keine Doppelbuchung mehr gefunden. Vier Einwände:
- zwei Prüfungen mit gleicher Zeit verwechselten den Verlaufseintrag: behoben (Platz im Verlauf statt Zeit)
- geprüfte, noch nicht eingeschätzte Karte war nach dem Blättern wieder änderbar: behoben, auch in der Tagesserie
- Update-Hinweis konnte auf eine überholte Fassung zeigen: behoben, ohne eigenen Test
- Gantt-Farben im hellen Aussehen: entfällt, die App hat nur ein dunkles

16 der 17 neuen Tests waren am alten Stand rot; der siebzehnte (ausgeblendete Frage kommt wieder) war dort vom Zufall abhängig und ist danach verschärft. Im Browser bei 390 und 1280 px geprüft: Pseudocode, Lückentext, Gantt; Doppelklick zählte in 25 Versuchen nie doppelt.
Voller `check.sh`: **ALLES GRÜN**, Baum b25d25c5a495, `v2/` neu gebaut.

## Bewusst gelassen
- Kopfzahl „heute x/20“ rechnet nach Mitternacht erst beim nächsten Zeichnen neu (`fuer_c.md`).
- Nach „Zurück“ und „Zur aktuellen“ fehlen an der beantworteten Karte „Ähnliche Aufgabe“ und „Nicht mehr zeigen“.
- Mehrere kleine Punkte sind im Audit nachgestellt, haben aber keinen eigenen Test (in `aenderungen.txt` als „im Audit nachgestellt“).
