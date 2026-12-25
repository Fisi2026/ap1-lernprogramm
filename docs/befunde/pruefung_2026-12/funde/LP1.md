# LP1 – Lernplan und Fortschritt, Rechenseite (22.12.2026)

**Ergebnis:** Die Rechnung für Lernplan, Stärken, Verlauf und geschätzte Punkte steht und ist getestet. In der App ist davon noch nichts zu sehen, die Oberfläche baut LP2.

| Frage des Lerners | Funktion (`neu/src/kern/lernplan.ts`) | Regel |
|---|---|---|
| Was heute? | `tagesvorschlag` | fällige Karten, dann Themen mit weniger als drei Antworten, dann bis zu zwei schwache, Rest gemischt. Zusammen genau das, was zum Tagesziel fehlt. Eine Simulation kommt zusätzlich, alle 14 Tage, in den letzten zwei Wochen alle 4 |
| Reicht mein Tempo? | `tempo` | Ziel: vor der Prüfung drei Antworten in jedem der 68 AP1-Themen, dazu jede Fehlerkarte einmal in der Woche |
| Wo bin ich stark? | `staerken` | Grenzen der vorhandenen Ampel (unter 60, über 80 %). Unter drei Antworten kein Urteil |
| Werde ich besser? | `wochen`, `entwicklung` | Antworten je Kalenderwoche. In Themen mit zehn Antworten die ersten fünf gegen die letzten fünf |
| Wie viele Punkte wären es? | `geschaetztePunkte` | eine Spanne, die das Ergebnis in 8 von 10 Fällen enthalten soll. Erst ab 100 Antworten und der Hälfte des Stoffs |

Der Lernplan war am 15.07.2026 gestrichen; der Entscheid vom 22.12.2026 („Bauen erlaubt“) geht vor. Kein neues Feld im Lernstand, alte Stände laden unverändert.

## Warum das Ziel „drei Antworten je Thema“ heißt
Alle rund 1.400 AP1-Fragen bis zum Termin zu sehen, ist unrealistisch. Gemessen mit gedachten Lernern (70 % richtig, 60 Tage gewöhnliches Üben):

| Fragen am Tag | gesehene Fragen | Themen mit mindestens einer Frage |
|---|---|---|
| 20 (zwei Läufe) | 340 und 380 | 61 und 64 |
| 40 (ein Lauf) | 734 | 67 |

Der Vorschlag nennt deshalb gezielt die Themen, die das gewöhnliche Üben auslässt, darunter Subnetting (siehe GW1).

## Wie gut ist die Punktschätzung?
- Probe mit 300 gedachten Lernern, die je eine echte Simulation der App schreiben: In 86 % lag das Ergebnis in der Spanne, im Mittel 0,1 Punkte daneben. Die Spanne ist rund 33 Punkte breit, also grob.
- **Grenze:** Echte Prüfungsergebnisse gibt es nicht. Wie stark Üben von der Prüfung abweicht (8 Punkte) und die Simulation von der Prüfung (6 Punkte), ist angenommen. Der Weg mit eingerechneten Simulationen ist nur nachgerechnet, nicht an Lernern erprobt.
- Eine Simulation mit 0 % zählt nicht, sie gilt als leer abgegeben.

## Für LP2
- Reihenfolge: `planThemen(stand, FRAGEN)`, `planKarten(stand, frageMitId, jetzt)`, dann die übrigen Funktionen damit.
- Die Schätzung immer als Spanne zeigen, nie nur die Mitte, mit dem Satz, dass sie auf Übung beruht und keine Zusage ist. Bei `zu-wenig` den Grund nennen.
- Bei `entwicklung` mit `deutlich: false` „kein klarer Unterschied“ schreiben.
- Der Vorschlag rechnet nach jeder Antwort neu. Als „noch offen heute“ beschriften, nicht als festen Plan.
- Themen starten: `themen` im Lernstand wie im Einstieg, mit der Zahl `n` als Ziel. Prüfen, ob Subnetting dabei wirklich Fragen liefert (keine auf Stufe 1).
- Alles gilt nur für die AP1, auch wenn „Nur AP2“ eingestellt ist. Das muss dastehen.

## Prüfung
- 29 neue Tests. 19 eingebaute Fehler: 18 sofort erkannt, der letzte nach einem zusätzlichen Test.
- Feste Werte der Schätzung mit einer eigenen Rechnung in Python verglichen.
- Alle Tests in `neu/` grün (4.102, 2 übersprungen), gemessen vor dem letzten zusätzlichen Test; Typprüfung und oxlint sauber.
- Gegenprüfung (Sonnet) nannte sieben Punkte, alle behoben: Das Tempo sprang am 15. Tag vor der Prüfung von 15 auf 204 Fragen; „reicht“ passte nicht zum Tagesvorschlag; eine leer abgegebene Simulation drückte die Schätzung auf 1 Punkt; Themen, die ganz auf „Kann ich schon“ stehen, wurden weiter geplant; viele eingebaute Fehler blieben unbemerkt; Zufall sah wie Fortschritt aus; ein beschädigter Zähler ergab keine Zahl. Die korrigierte Fassung ist nicht noch einmal gegengeprüft.
- Nicht gelaufen: der volle `check.sh`. `v2/` ist nicht neu gebaut, beides macht KX2.
