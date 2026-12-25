# ST1 – Stichprobe 1 von 4

**Verfahren:** `stichprobe.js` zog einmalig 200 IDs (Startwert 2026) aus 1.211 Fragen ohne Eintrag in `aenderungen.txt`; Fälle sind nicht dabei.
Ein Sonnet-Subagent löste die 50 Fragen dieses Pakets nur mit Frage, Bild und gemischten Antworten, ohne Lösung, Erklärung und Verweis.
Danach Vergleich Zeile für Zeile, Gegenprüfung der Änderungen durch einen zweiten Subagenten.

**Ergebnis:** 50 von 50 Antworten stimmen mit der Lösung überein, keine Lösung geändert. 1 echter Fehler (2 %), 2 kleine Mängel.

| ID | Befund | Folge |
|---|---|---|
| M03-707 | Echter Fehler: Ellenbogen im Bild rund 57 Grad, Lösung 90 Grad | Bild berichtigt |
| M06-972 | Klein: ohne Maßstab strittig; ein Satz der Erklärung zu weit | Frage und Erklärung berichtigt |
| M06-110 | Klein: Meldepflicht im Beispiel zu weit | „unverschlüsselter“ ergänzt, siehe `offen.md` |
| M04-734 | ISO 9241-110 mit Namen der Fassung 2006 | bleibt, Entscheid E090 |
| M06-997 | Drei Zeilen bei „nenne zwei“ | kein Mangel, `nennungen: 2` begrenzt die Eingabe (`felder.ts`) |

**Grenze:** Geprüft hat eine KI. Fachlich falsche Lösungen, die sie selbst glaubt, findet dieser Weg nicht. Ausgewertet wird erst nach ST4 über alle 200.
