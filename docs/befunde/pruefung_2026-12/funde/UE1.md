# UE1 – Üben, Rechenseite (22.12.2026)

**Ergebnis:** Die Rechnung für vier Übungswege steht und ist getestet. In der App ist davon noch nichts zu sehen, die Oberfläche baut UE2.

| Weg | Funktion | Regel |
|---|---|---|
| Fehlerdeck nach Thema | `deckNachThema`, `themenRunde` (`kern/uebungsrunde.ts`) | Karten nach Modul und Thema, die meisten fälligen zuerst. Geübt wird wie bisher mit einer anderen Frage zum selben Wissenspunkt |
| Ähnliche Aufgabe | `aehnlicheAufgabe` (ebenda) | andere Frage zum selben Wissenspunkt, erst Kern, dann Rand, möglichst gleiche Schwierigkeit; nie zuletzt Gezeigtes |
| Kurzübung | `baueKurzuebung` (ebenda) | gewöhnliche Übungszüge, bis fünf Minuten nach den Richtzeiten je Fragetyp voll sind; keine Aufgabe über zwei Minuten; aus dem ganzen Prüfungsteil |
| Abkürzungen trainieren | `kern/abktraining.ts` | zehn Kürzel je Runde: Langform tippen oder zur Erklärung das Kürzel wählen; oft Falsches kommt häufiger |

## Für UE2
- Buchen: `bucheMitPunkt(buche, karte.fuer)`, sonst bekommt die Karte im Fehlerdeck keine Gutschrift. Beim Zeigen `merkeGezeigt` rufen, sonst wiederholt sich die Kurzübung.
- `themenRunde` kann kürzer sein als die Zahl der fälligen Karten oder leer: Ohne freie andere Frage wartet eine Karte. Das muss der Schirm sagen.
- Langform: `unklar` nie als falsch zeigen, sondern Lösung daneben und den Lerner entscheiden lassen („Multi-Faktor-Authentifizierung“ steht nicht im Lexikon und stimmt).
- Abkürzungen stehen hinter dem Tor (`abkuerzungenFrei`), dort denselben Hinweis zeigen wie im Glossar. Gebucht wird mit `bucheAbk`: eigene Zeile und Tageszähler, keine Wirkung auf Bereitschaft und Fehlerdeck.
- Der Satz „Wiederholt wird nur beim Üben, nicht hier“ im Fehlerdeck stimmt dann nicht mehr. Ein Nutzer-Entscheid dagegen war nicht zu finden, nur ein Kommentar im Code.

## Prüfung
- 27 neue Tests. Acht eingebaute Fehler: alle erkannt, einer davon erst nach einem zusätzlichen Test.
- Alle Tests in `neu/` grün (4.060, 2 übersprungen), gemessen vor den drei Korrekturen unten; danach liefen die betroffenen Dateien, Typprüfung und oxlint neu. Der volle `check.sh` lief nicht (Kontroll-Paket).
- Gegenprüfung des Codes (Sonnet) fand drei Fehler, alle behoben und mit Test belegt: dieselbe Fehlerdeck-Karte kam in einer Kurzübung zweimal; eine schon geübte Karte kam in der Themenrunde selbst noch einmal; die Erklärung zu „AP“ verriet ihr Kürzel durch „AP1“.
- Gegenprüfung des Lexikons (Sonnet, alle 224 Einträge): 14 mehrdeutige oder grenzwertige Paare gemeldet, alle stehen nie zusammen in einer Auswahl (`VERWANDT`). Neue Einträge dort mitprüfen.
- Kein neues Feld im Lernstand, alte Stände laden unverändert.
