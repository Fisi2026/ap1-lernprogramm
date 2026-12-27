# Restfehler, Auswertung über Z8, Z9 und Z10 (K2, 27.12.2026)
**Ergebnis:** In 300 Zufallsfragen ist **keine Lösung falsch**. 24 Fragen (8 %) haben einen echten Mangel, 20 davon in der Bewertung von offenen oder getippten Antworten. Alle 36 eingebauten Fehler wurden gefunden.

Grundlage: `restfehler.json` (Startwert 2027, nach Typ geschichtet, 1.765 Fragen und Fall-Teile), alle drei Drittel vollständig. Einzelheiten je Drittel in `Z8.md`, `Z9.md`, `Z10.md`.

## 1. Eingebaute Fehler
| Art | Z8 | Z9 | Z10 | gefunden |
|---|---|---|---|---|
| falsche Lösung | 3 | 3 | 3 | 9 von 9 |
| zweite vertretbare Antwort | 3 | 3 | 3 | 9 von 9 |
| falsche Erklärung | 3 | 3 | 3 | 9 von 9 |
| Bewertung lehnt Richtiges ab | 3 | 3 | 3 | 9 von 9 |
| Summe | 12 | 12 | 12 | **36 von 36** |

36 von 36 heißt: Die Prüfer finden Fehler dieser Art mit 95 % Sicherheit in mindestens 90 % der Fälle, nicht in allen.

## 2. Echte Mängel in 300 Fragen, nach Schwere
| Schwere | Z8 | Z9 | Z10 | Summe | Anteil |
|---|---|---|---|---|---|
| falsche Lösung | 0 | 0 | 0 | **0** | 0 % |
| zweite Lösung oder Lesart vertretbar | 0 | 0 | 3 | 3 | 1,0 % |
| Bewertung lehnt Richtiges ab | 6 | 9 | 3 | 18 | 6,0 % |
| Bewertung gibt für einen Irrtum volle Punkte | 2 | 0 | 0 | 2 | 0,7 % |
| nur Text | 0 | 1 | 0 | 1 | 0,3 % |
| Summe | 8 | 10 | 6 | **24** | 8,0 % |

Fehlalarme: 6 (Z8 4, Z9 1, Z10 1). Von den 24 Mängeln meldeten beide Prüfer 5, nur A 3, nur B 16.

## 3. Hochrechnung auf den Bestand
Spanne: 95 % nach Clopper-Pearson, ohne Abzug für den endlichen Bestand (dadurch eher zu weit). Stand vor den Behebungen in K2.
| Mangel | erwartet in 1.765 | Spanne |
|---|---|---|
| falsche Lösung | 0 | 0 bis 18 (einseitig) |
| zweite Lösung oder Lesart | 18 | 4 bis 51 |
| Bewertung lehnt Richtiges ab | 106 | 63 bis 164 |
| Bewertung gibt für einen Irrtum volle Punkte | 12 | 1 bis 42 |
| nur Text | 6 | 0 bis 33 |
| alle zusammen | 141 | 92 bis 206 |

**Getrennt nach Typ**, denn die Mängel verteilen sich sehr ungleich:
| Typ | mit Mangel | Anteil | erwartet | Spanne |
|---|---|---|---|---|
| offene Antworten (`freitext`, `erklaeren`) | 19 von 26 | 73 % | 112 von 153 | 80 bis 135 |
| alle übrigen Typen | 5 von 274 | 1,8 % | 29 von 1.612 | 10 bis 68 |

Die fünf übrigen: M04-538 (`rechenassistent`), M04-987 (`konsole`), M04-990 (`code`), FALL-14b und M08-205 (`mc`).

## 4. Was das heißt
- Eine falsche Lösung ist unwahrscheinlich, aber nicht ausgeschlossen: Bis zu 18 im ganzen Bestand wären mit der Messung noch vereinbar.
- Bei offenen Antworten lehnt die App bei rund drei von vier Fragen irgendeine übliche richtige Formulierung ganz oder teilweise ab. Der Anteil zählt Fragen, nicht Antworten: Die meisten richtigen Antworten zählen trotzdem. Der Lerner kann den Punkt selbst bestätigen; das Ergebnis heißt bis dahin „vorläufig“.
- K2 behebt nur die gefundenen Fragen. Die rund 90 übrigen offenen Fragen mit vermutetem Mangel bleiben unberührt. Das gehört in den Bericht an den Nutzer.

## 5. Grenzen
- Die Mängel in der Bewertung sah fast nur B, weil nur B sie gemessen hat. Der Anteil hängt davon ab, wie viele Schreibweisen ein Prüfer probiert.
- Bewertung von Tabellen (`kalkulation`, `trace`) und Rechenassistenten wurde hier nur teilweise gemessen, das deckt Z7 ab.
- Prüfer und Verfasser sind Sprachmodelle und können denselben Irrtum teilen. Dagegen steht Z11 (Lösungen ausgeführt, keine falsch).
