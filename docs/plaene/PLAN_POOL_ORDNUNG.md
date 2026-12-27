# Plan: Ordnung der Pool-Dateien

Stand 22.12.2026, Paket PO1 der großen Prüfung. **Umgesetzt am 26.12.2026** (Folgeplan P1, Nutzer-Entscheid 25.12.2026, Messwerte in `docs/befunde/folge_2026-12/funde/P1.md`).
Offen für die Leitung: nach dem Merge die Kennung des Squash-Commits in `.git-blame-ignore-revs` eintragen (Abschnitt 5). Die Zahlen unten sind der Stand vor dem Umbau.

## 1. Heute (gemessen auf `pruefung/2026-12`, Commit 73f927b)
- 24 Fragendateien und eine Falldatei, zusammen 1.672 Fragen und 15 Fälle.
- 8 Moduldateien `pool_m01` bis `pool_m08` enthalten 1.421 Fragen (85 %).
- 15 Zusatzdateien enthalten die übrigen 251 Fragen (15 %). Sie heißen nach Anlass oder Fragetyp (`k3_a`, `g2`, `transfer`, `mtf` …), 13 davon mischen mehrere Module.
- `pool_m09_unterricht.json` ist leer (`[]`).
- 15 der 24 Fragendateien sind nicht nach ID sortiert.
- `apply_batch.py --write` sortiert beim Speichern und schreibt neu. Schon ohne neue Frage ergäbe das heute zum Beispiel 5.576 Vergleichszeilen (alt und neu gezählt) in `pool_m08.json`, 5.304 in `pool_m03.json` und 1.968 in `pool_m01.json`. Darum gilt die Regel, Fragen von Hand als Text einzufügen (`regeln/pool.md` Abschnitt 1).

## 2. Vorschlag
1. Je Modul eine Datei `pool_m01.json` bis `pool_m08.json`, dazu `pool_faelle.json`. Die 15 Zusatzdateien und die leere M09-Datei entfallen.
2. In jeder Datei nach ID sortiert, geschrieben wie `apply_batch.py` (Einzug 2, Umlaute im Klartext, Zeilenende am Schluss).
3. Eine Prüfung in einer vorhandenen Suite hält das fest: Dateiname passt zum Modul, IDs aufsteigend, Form wie beim Schreiben.

`pool/sets/` und `pool/wissenspunkte/` bleiben, wie sie sind.

## 3. Probe in einer Wegwerf-Kopie
| Gemessen | vorher | nachher |
|---|---|---|
| Fragendateien | 24 | 8 |
| Fragen, Fälle, Teilaufgaben | 1.672 / 15 / 75 | gleich |
| Prüfsumme über alle Fragen, nach ID sortiert | 7ab67068… | gleich |
| vitest | 4.065 grün, 0 rot | 4.065 grün, 0 rot |
| `didaktik`, `matrix`, `gantt`, `freitext`, `wirtschaft` | nicht gefahren | grün |
| `validate_pool.js`, `wissenspunkte_pruefen.py`, `wichtigkeit.py` | nicht gefahren | grün |
| Fragenpaket der App, gepackt | 1.062.141 Byte | 1.059.621 Byte |

Der Lerner merkt nichts: Die App sortiert beim Laden selbst nach ID (`neu/src/daten/laden.ts` Zeile 55). Schneller wird sie dadurch auch nicht.
Nicht gefahren: der volle `check.sh`.

## 4. Nutzen
- Die ID sagt, in welcher Datei eine Frage steht. Heute stimmt das bei 15 % der Fragen nicht, man muss suchen (`regeln/belege/git.md`, Lehre vom 08.09.).
- Werkzeuge dürfen wieder schreiben: Eine geänderte Frage ergibt nur noch die Zeilen dieser Frage. Das Einfügen von Hand und seine Fehler entfallen.
- Neue Fragen haben genau einen Platz.

## 5. Risiko und Gegenmittel
| Risiko | Gegenmittel |
|---|---|
| Jede gleichzeitige Arbeit am Pool gerät in Konflikt: rund 23.000 Zeilen kommen dazu und fallen weg | erst nach dem Livegang der großen Prüfung, wenn kein Zweig mit Pool-Änderungen offen ist |
| Der Umbau lässt sich kaum lesen | eigener Commit nur mit dem Umbau; Beweis ist die gleiche Prüfsumme, nicht das Durchlesen |
| `git blame` zeigt für verschobene Zeilen den Umbau | Kennung des Squash-Commits auf `main` in eine neue Datei `.git-blame-ignore-revs` eintragen, geht erst nach dem Merge in einem zweiten PR; frühere Änderungen einer Frage über den Verlauf der alten Dateien suchen |
| Größere Dateien (M03: 395 Fragen) | die Zusatzdateien machen nur 15 % aus, `pool_query.js` liest ohnehin nach ID |
| Zwei gleichzeitige Sitzungen fügen an derselben Stelle ein | bleibt wie bisher: `pool/*.json` schreibt nur die Leitung (`regeln/git.md`), sonst getrennte ID-Bereiche wie bei Klausur 3 |
| Alter Code nennt Dateinamen | nur `tools/klausur_k3/set_bauen.py` Zeile 54 liest `pool_m_k3_*.json`. Ohne diese Dateien baut es den Satz ohne Meldung neu, dann fehlen 129 Fragen. Der Satz ist fertig gebaut; das Skript vorher ins Archiv legen oder auf den ID-Bereich umstellen |
| Node-Werkzeuge sehen die Fragen in anderer Reihenfolge (`tools/pool_laden.js` sortiert nicht) | die fünf Suiten und drei Prüfwerkzeuge blieben in der Probe grün; der volle `check.sh` zeigt den Rest |
| Neue M09-Fragen finden keine Datei (`fragenwerkstatt.js`, `apply_batch.py --pool`) | M09 ist leer und gesperrt; wer es wieder öffnet, legt die Datei neu an. Sonst die leere Datei behalten |

## 6. Ablauf, wenn der Nutzer zustimmt
1. Livegang abwarten, offene Zweige auf Pool-Änderungen prüfen.
2. Prüfsumme über alle Fragen notieren.
3. Zusammenführen und sortieren. `konsolidiere.py` im Wurzelordner tat das schon einmal, schreibt aber mit Einzug 1 und löscht die Quelldateien nicht; vorher auf Einzug 2 und Schluss-Zeilenende umstellen.
4. Prüfsumme vergleichen, voller `check.sh`, Bau `v2/`.
5. Prüfung aus Abschnitt 2 Nr. 3 ergänzen und mit einer absichtlich vertauschten Frage zeigen, dass sie rot wird.
6. Anleitungen nachziehen: `regeln/pool.md` Abschnitt 1.

Rückweg: den einen Commit zurücknehmen, solange danach keine Frage geändert wurde.

## 7. Geprüfte Alternativen
- **Nichts tun:** kostet nichts, die Handarbeit beim Einfügen bleibt.
- **Nur sortieren, Zusatzdateien behalten:** löst das Umformatieren, nicht das Suchen. Gleich viele Konflikte, halber Nutzen.
- **Eine Datei je Frage:** kleinste Konflikte, aber 1.672 Dateien, und Lader, Bau sowie viele Werkzeuge müssten sich ändern. Nicht gemessen, nicht empfohlen.

**Empfehlung:** umsetzen, aber erst nach dem Livegang.
