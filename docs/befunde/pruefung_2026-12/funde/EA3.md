# EA3: frische Prüfer über Fachinhalt, Kurs und Prüfungssätze (24.12.2026)

Elf Prüfer (Opus) mit getrenntem Kontext, ohne Berichte und Begründungen: drei Übungsprüfungen, alle übrigen neuen Fragen, Kurs 01 bis 08 mit Kurzseiten, Formelsammlung, Prüfungstag und Themenübersicht, Glossar mit Abkürzungen und Spickzettel.
Ein Sonnet-Prüfer hat die Änderungen und die nicht umgesetzten Funde gegengelesen.

**Ergebnis:** kein schwerer Fehler. 175 Fragen blind gelöst, alle 175 Lösungen stimmen. 20 Funde: 10 im Kurs behoben (11 Stellen, alle klein oder mittel), 1 an Spur C (Glossar), 5 nach `offen.md`, 4 widerlegt.

| Geprüft | Umfang | Funde |
|---|---|---|
| Übungsprüfung 1, 2, 3 | 41, 41 und 39 Fragen, je 100 Punkte | 3, 1, 3 |
| übrige neue Fragen | 54, Zufallszahlen durchgerechnet | 0 |
| Kurs 01, 02, Themenübersicht | ganz | 3 |
| Kurs 03, Formelsammlung | ganz | 1 |
| Kurs 04 | ganz | 4 |
| Kurs 05, 06 | ganz | 2 (an drei Stellen berichtigt) |
| Kurs 07, Prüfungstag | ganz | 2 |
| Kurs 08 | ganz | 0 |
| Glossar und Abkürzungen | 144 neue oder geänderte Einträge, 139 übrige, Spickzettel ganz | 1 |

## Behoben (Einzelheiten in `aenderungen.txt`)
- Kurs 06: Redundanz und Ersatzgerät standen unter „vermeiden oder übertragen“, sind aber Vermindern. Stündliche Snapshots brauchen für ein RPO von 1 h eine Kopie auf einem anderen System.
- Kurs 07: Nach Rüge und verweigerter Abnahme ist die Nutzung allein in der Regel keine Abnahme. Bei vorbehaltenen Mängeln geht die Beweislast nicht über.
- Kurs 04: `ss -tuln` zeigt nur lauschende Ports; `ping` gibt keine Uhrzeit aus; IntelliJ hat kostenlose Grundfunktionen; Open Source ist nur „meist“ ohne Lizenzkosten.
- Kurs 01 und Themenübersicht: zerrissenes Wort, fehlender Fragenkomplex 01.

Die Gegenprüfung widersprach an einer Stelle (Austausch des alten Switches ist Vermindern, nicht Vermeiden) und wollte einen Satz zur fiktiven Abnahme; beides ist eingearbeitet.

## Widerlegt
- Fehlende Teile bei FALL-09, FALL-03 und FALL-08 in den Übungsprüfungen: Die App zeigt das Szenario bei jedem Teil und zählt die Buchstaben neu (`uebungssatz.ts`, `Simulation.tsx`).
- M04-915: `cd /var/log/` und `chmod 0755` werden wie die hinterlegten Befehle gelesen (nachgestellt mit `befehlSchluessel`).
- Rückfrage zu M03-507 (Rundung): Folgeschritte rechnen mit dem gerundeten Wert (`rechneAufgabe`).

## Grenzen
- Die Websuche lieferte nur Titel und Adressen. Gesetze, Normen und Fristen sind deshalb überwiegend aus Fachwissen geprüft, nicht am Wortlaut.
- Die Prüfer sind eine KI, keine Ausbilder. Übrige alte Fragen waren nicht Teil dieses Pakets (vierte Runde).
- Zeit der Übungsprüfungen nur geschätzt: 83, 66 und 73 Minuten nach den Richtwerten der App, die Prüfer schätzten 80 bis 95 Minuten für Satz 1.
- Probebau des Kurses und 160 Tests grün, danach verworfen; den Bau macht KE2.
