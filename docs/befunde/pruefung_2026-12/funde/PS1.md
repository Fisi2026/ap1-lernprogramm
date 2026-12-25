# PS1 – Übungsprüfung 1 (23.12.2026)

**Ergebnis:** `pool/sets/uebung_1.json` mit 41 vorhandenen Fragen, keine neue. PS2 und PS3 sind im selben Zug entstanden, damit keine Frage in zwei Sätzen steht.

## Format (gilt für alle drei Sätze)
`name`, `dauerMin` 90, `aufgaben[]` mit `nr`, `titel`, `punkte`, `ids[]`. Punkte 25, 25, 26, 24 wie `AP1_AUFGABEN`. `FALL-11a` ist die erste Teilaufgabe (in der Simulation `FALL-11-t0`).
Jede Aufgabe beginnt mit einem Szenario, danach folgen Einzelfragen. Nicht jede Teilaufgabe eines Falls ist dabei, weil manche eine andere verrät oder Stoff außerhalb der AP1 prüft.

## Inhalt
| Aufgabe | Fall | Einzelfragen |
|---|---|---|
| 1 | FALL-11 Störung am Arbeitsplatz | Netzplan, Bezugskalkulation, Scrum, Nutzwertanalyse, Englisch |
| 2 | FALL-10 Software auswählen | Lastenheft, Lizenzen, Kontrollstruktur, Aktivitätsdiagramm, Ergonomie |
| 3 | FALL-14 Arbeitsplätze ausstatten | Übertragungsdauer, OSI, Linux-Konsole, DHCP-Ausfall, Switch und Router, Amortisation |
| 4 | FALL-12 Empfangsrechner einer Praxis | DSGVO-Auskunft, PDCA, Konventionalstrafe, Abnahme, Soll-Ist |

## Prüfung
- `pruef_saetze.mjs` (neu, mit Gegenprobe): IDs vorhanden, Teil AP1, Typ, richtige Aufgabe, Summe 100, keine Frage doppelt in den drei Sätzen, Zeit unter 90 Minuten. Alles grün.
- Zeit: 83 Minuten nach den Richtzeiten der App, etwa 70 nach Schätzung des Prüfers. Echte Prüflinge sind nicht gemessen.
- Gegenprüfung (Sonnet) hat alle 41 Fragen gelöst: alle Lösungen bestätigt, 1 Hinweis. FALL-11d verriet die Lösung von c, behoben.
- Die App kennt die Sätze noch nicht, das macht PA1.
