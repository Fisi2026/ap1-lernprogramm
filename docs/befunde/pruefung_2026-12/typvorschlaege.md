# Vorschläge: anderer Fragetyp

Nicht umgesetzt, der Nutzer entscheidet. Je Vorschlag: ID, alter und neuer Typ, Grund, fertige Fassung.

## M06-543 (P05): `erklaeren` → `felder`
**Grund:** Begriffe und Zeiten stehen schon in der Frage. Wer RPO und RTO vertauscht, bekommt heute trotzdem alle Punkte vorgeschlagen (gemessen, `funde/P05.md`). Felder prüfen die Zuordnung sicher.
**Preis:** Der Lerner wählt aus, statt selbst zu erklären.

**Fertige Fassung** (Ausgangslage und Anforderungen bleiben wörtlich wie bisher, 4 Punkte):
Frage am Ende: „Ordnen Sie jedem Wiederherstellungsziel die Bedeutung und die passende Anforderung der Geschäftsführung zu.“

| Ziel | Bedeutung (Auswahl, je 1 Punkt) | Vorgabe (Auswahl, je 1 Punkt) |
|---|---|---|
| Recovery Point Objective (RPO) | höchstens hinnehmbarer Datenverlust, gemessen als Zeit seit der letzten Sicherung | höchstens 1 Stunde |
| Recovery Time Objective (RTO) | höchstens hinnehmbare Ausfallzeit bis zum Wiederanlauf | höchstens 4 Stunden |

Weitere Auswahl bei „Bedeutung“: „Dauer eines einzelnen Sicherungslaufs“; bei „Vorgabe“: „höchstens 15 Minuten“. Erklärung wie bisher.

## M04-106 (Z309): `freitext` zu `lueckentext`
Grund: Die Begriffsliste prüft weder Reihenfolge noch überzählige Werte. „7, 4, 1, -2, Finaler Wert: -2“ bekommt volle Punkte.
Neue Fassung, gleiches Pseudoprogramm: „Führen Sie einen Schreibtischtest durch. In der Schleife werden nacheinander die Werte ___ ausgegeben (mit Komma trennen). Der finale Wert ist ___.“
Lücke 1: 7, 4, 1 · 7,4,1 · 7 4 1. Lücke 2: 1. Erklärung und Tipp wie bisher.
