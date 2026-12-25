# L-KAT – Lücken gegen den Prüfungskatalog, mit Rang (22.12.2026)

**Ergebnis: 3 echte Lücken und 1 Grenzfall, zusammen höchstens 10 neue Fragen. Sie passen in N1; N2 bis N4 enden mit „keine Lücke“.**

## Wie gemessen
- 120 Stichworte aus den Katalogpunkten der Module 01 bis 07 (`00_Themenuebersicht.md`) gegen die 1.377 Fragen mit `ap1` ab 1.
  Gezählt wurde nur, was die Frage prüft: Fragetext, richtige Antwort, Paare, Musterlösung. Erklärungen und falsche Optionen zählten nicht.
- 33 Punkte hatten höchstens 5 Treffer und wurden am Pool nachgelesen. Zusätzlich gezählt: Fragen je Katalogstelle im Feld `wichtigkeit.grund`.
- Ein Sonnet-Prüfer versuchte, fünf Behauptungen zu widerlegen: zwei bestätigt (Rang 1, DaaS), eine eingeschränkt (Rang 2),
  eine widerlegt (Geräteauswahl), eine als „keine Lücke“ bestätigt (Anonymisierung). Rang 3 hat er selbst gefunden.
- Grenze: Der Katalogtext fehlt in der Cloud. Grundlage ist die Themenübersicht, nicht der Wortlaut.

## Lücken für N1
| Rang | Katalogstelle | Lücke | Beleg | Neue Fragen | Kursstelle |
|---|---|---|---|---|---|
| 1 | T1-04.03 Standard/Individual | Standard- und Individualsoftware vergleichen und im Fall auswählen | 0 Fragen. M01-108, M07-931, M04-022, M01-701 nennen nur das Wort | 3 (Zuordnung, Einfachauswahl im Fall, Freitext mit Begründung) | 4.3, Tabelle und Praxisbeispiel 1 |
| 2 | T1-04.03 Beurteilungskriterien | Kriterien für Software selbst benennen und anwenden: Anpassbarkeit, Updates, Schnittstellen, Folgekosten | Nur für KI-Software (M04-227 bis M04-229). M04-114 vergleicht Lizenzformen; in M02-500 und M02-924 sind die Kriterien vorgegeben | 3 | 4.3, Beurteilungskriterien (Folgekosten fehlen dort, siehe L04) |
| 3 | T1-04.03 Betriebssysteme | Betriebssystem passend zum Bedarf auswählen | 0 Fragen. M04-115 und M04-127 prüfen nur die Aufgaben eines Betriebssystems, M04-312 nur die Lizenz | 3 | 4.3, Betriebssysteme |
| 4 (Grenzfall) | T1-03.01 Cloud, virtuelle Desktops | DaaS gegen eigene virtuelle Desktops oder lokalen PC abwägen | DaaS nur in M03-110; M03-113 und M03-228 behandeln virtuelle Desktops ohne diesen Vergleich | 1 | 3.1, DaaS |

Die Katalogstelle für `wichtigkeit.grund` steht so in `00_Themenuebersicht.md` (4.3 und 3.1). Vorbild für Rang 2 ist M04-228 („ZPA 2024: T1-04.03 …“).

## Geprüft, keine Lücke
- **Hardware-Auswahl (T1-04.02):** Keine Frage trägt diese Katalogstelle, der Stoff ist trotzdem da: M03-617 (begründete Kaufentscheidung), M03-622, M03-627,
  M03-077, M03-117, M03-221, M03-223, M03-227, M03-229. Sie zeigen auf T1-03.
- **Branchensoftware:** M03-200, M03-208, M03-209, M03-210 (ERP, SCM, CRM). Das Wort steht nur in den Erklärungen, darum meldete die Suche 0.
- **Anonymisierung und Pseudonymisierung:** M06-007, M06-108, M06-224.
- **Pay-per-Use, Client-Server, BDSG, ISMS, Promotoren, Erfüllungsort, Blended Learning, IT-Sicherheitsbeauftragter:** je 1 bis 3 Fragen, die den Punkt direkt prüfen.
- **Kundenbefragung, Medienkompetenz, vorhandene Daten auswerten:** Nutzer-Entscheid 06.12.2026, geschlossen.
- **Aktivitäts- und Anwendungsfalldiagramm:** wenige Fragen, wird in RT3 ergänzt. Englisch in E1.
- Die Lückentabelle in `COVERAGE.md` ist vom Juli und überholt; dort offen war nur noch DaaS (Rang 4).

## Themen für die neuen Fälle (G1 bis G3)
Die 9 vorhandenen Fälle behandeln Lastenheft und Lizenzen, Netz und Betriebskosten, Datenpanne, Projektplanung, Angebotsvergleich, Qualität, SLA, WLAN und Pseudocode.
Noch ohne eigenen Fall:

| Paket | Fall 1 | Fall 2 |
|---|---|---|
| G1 | Software auswählen: Standard oder individuell, Kriterien, Betriebssystem, Cloud-Arbeitsplatz | Störung am Arbeitsplatz: Ticket, Support-Ebene, IP-Einstellungen, Konsolenbefehle, Kundengespräch |
| G2 | Schutzbedarf feststellen, Rechner härten, Datensicherung | Einführung begleiten: Widerstände, Schulung, Einweisung, Übergabeprotokoll |
| G3 | Arbeitsplätze ausstatten: Geräteklasse, Ergonomie, Barrierefreiheit, Energiekosten | Auftrag abschließen: Soll-Ist-Vergleich, Nachkalkulation, Zuständigkeit und Vollmacht, Folgeauftrag |

RAID, DMZ, IDS/IPS und Datenbankmodelle gehören in keinen dieser Fälle (nicht AP1).
