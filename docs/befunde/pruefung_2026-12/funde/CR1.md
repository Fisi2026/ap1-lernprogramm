# CR1 – Fehlende Tests im Kern (23.12.2026)

**Ergebnis:** 93 neue Tests in `cr1.test.ts` und `kursmd.mutanten.test.ts`. Kein App-Code geändert, 2 App-Mängel gefunden (`fuer_c.md`).

- **Grundlage:** überlebende Fehler aus dem Nachtlauf 51022223153 (Stand `main` 36c9110a), 1.347 Stück. Das Artefakt `mutation-json` war diesmal ladbar.
- **Nachweis:** Stryker lief nicht. Für elf Dateien wurden die dort genannten Fehler einzeln in eine Kopie eingebaut und nur die neuen Tests gefahren:

| Datei | gefangen | bleibt | Stelle inzwischen geändert |
|---|---|---|---|
| `kursmd.ts` | 110 | 39 | 35 |
| `einstieg.ts` | 35 | 7 | 0 |
| `verbuchen.ts` | 21 | 10 | 0 |
| `fehlerdeck.ts` | 20 | 3 | 1 |
| `startseite.ts` | 12 | 2 | 0 |
| `herkunfthinweis.ts` | 9 | 4 | 0 |
| `rechenaufgabe.ts` | 7 | 23 | 0 |
| `auswahl.ts` | 5 | 23 | 0 |
| `kennzahlen.ts` | 3 | 8 | 0 |
| `zahlen.ts` | 2 | 19 | 0 |
| `bewertung.ts` | 0 | 60 | 2 |
| **zusammen** | **224** | **198** | **38** |

- Zwei Tests kamen danach dazu (Gewicht der Themen, Karte ohne Bestand) und sind nicht mitgezählt.
- **Was bleibt:** Durchgesehen sind die Listen, nicht jeder Einzelfall bewiesen. Meist ändert der eingebaute Fehler nichts Sichtbares (Vorgabewert, den ein späterer
  Schritt verwirft; Absicherung gegen Werte, die der Typ ausschließt). `bewertung.ts` und `zahlen.ts` sind mit den vorhandenen Tests ausgereizt: Die neuen halten Regeln fest, fangen dort aber fast nichts Neues.
- **Neu seit dem Nachtlauf** und ohne eigene Tests: `tipverrat.ts` und `suchform.ts` haben jetzt welche.
- **Nicht bearbeitet:** `generatoren.ts` (73), `neutypen/rechenweg*.ts` (126), `diagramm_vergleich.ts` (41), `lernstandort.ts` (34), `rechner.ts` (33) und kleinere. Für sie gibt es viele gezielte Tests; die Listen wurden nur gelesen.
  Die Vergleichsaufzeichnung GV1 deckt Bewertung und Generatoren zusätzlich ab.
- **Gegenprüfung (Sonnet):** 13 Anmerkungen. Übernommen: vier Erwartungen an den Kursleser gestrichen, die einen Fehler festgeschrieben hätten, fünf Tests vom Fragenbestand gelöst, ein wirkungsloser gelöscht, zwei ergänzt.

Den neuen Mutationswert zeigt erst der Nachtlauf nach dem Livegang.
