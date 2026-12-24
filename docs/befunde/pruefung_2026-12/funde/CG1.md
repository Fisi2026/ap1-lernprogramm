# CG1: Aufbau, Index, Fragen und Aufgaben für den Werkzeugtest CodeGraph (24.12.2026, gmail)

Fester Stand der Kopien: Commit `c727d7dd`, also vor dem Ordner `cg/`. CodeGraph 1.6.7 ließ sich über npm installieren (303 MB, keine Installationsskripte). Nichts davon liegt im Repo.

## Index
| Messung | Ergebnis |
|---|---|
| Dauer | 44,5 s für den Index, 57 s für den ganzen Aufbau mit Klonen und Installation |
| Größe | 69 MB Datenbank; 18.528 Knoten, 71.870 Kanten |
| Dateien | 964, laut Werkzeug: TypeScript 403, TSX 248, JavaScript 232, Python 73, YAML 8 |
| Shell | 0 von 84 `.sh`-Dateien, CodeGraph erfasst sie nicht; ebenso wenig Regeln (`.md`) und Pool (`.json`) |
| Grenze | eine Datei über 4 MB fehlt: `v2/assets/pooldaten-….js` |

**Stört der gebaute Ordner `v2/`?** Kaum. Er stellt 4.170 von 18.528 Knoten (23 %). Bei drei geprüften Namen aus dem Code (`aufgabeVon`, `befehlSchluessel`, ein kurzer Buchstabe `t`) kam kein Treffer aus `v2/`, nur bei der Suche nach dem Buchstaben `e` waren es 8 von 10. In sechs `explore`-Antworten stand `v2/` in höchstens einer Zeile.
Auffällig: Jede der sechs `explore`-Antworten war rund 25.000 Zeichen lang, auch bei einfachen Fragen.

**Richtigkeit an einer Probe:** `callers befehlSchluessel` nannte dieselben Aufrufer in `neu/src` wie `git grep` und ließ reine Kommentare weg.

## Veralteter Index
| Fall | vor `codegraph sync` | nach `sync` |
|---|---|---|
| neue Funktion in einer Datei | „not found“, ohne Hinweis auf den veralteten Index; nur `status` meldet eine geänderte Datei | gefunden, `sync` dauert 3,5 s |
| Wechsel auf `main` (508 Dateien anders) | nennt `neu/src/kern/befehl.ts`, eine Datei, die es dort nicht gibt; `explore` ebenso, ohne Warnung in der gelesenen Ausgabe | richtige Stelle in `bewertung.ts`, `sync` dauert 28,5 s |

Folge: Ohne `sync` nach jedem Zweigwechsel antwortet CodeGraph mit falschen Fundstellen. Das gehört in die Bewertung in CG11.

## Fragen und Aufgaben
- `cg/fragen.json`: 30 Fragen, davon 24 zum Code (je 6: wo, wer ruft auf, Ablauf, was bricht) und 6 Gegenproben (Pool, Regeln, Shell). 13 berühren TSX, 6 `tools/` mit JavaScript oder Python, 6 den Server. 10 leicht, 12 mittel, 8 schwer. Je Paket vier Code-Fragen und eine Gegenprobe.
- Lösungen mit `git grep` und Lesen belegt, nicht mit CodeGraph. Zwei Subagenten prüften sie gegen: 28 bestätigt, 2 ergänzt (Frage 4: Grenzfall `apply_batch.py`; Frage 24: null Nachkommastellen).
- `cg/aufgaben.json`: 3 eingebaute Fehler, 2 Umbauten, 1 Ergänzung. `cg/aufgabe.sh probe`: Bei allen 6 ist der verborgene Test vorher rot und mit der Musterlösung grün, ebenso `tsc` und die betroffenen Tests.
- Bei den drei eingebauten Fehlern werden auch vorhandene Tests rot. Ein Lauf kann den Fehler also über die Testsuite finden; das gilt für beide Arten gleich.
- `cg/wortlaut.md`: fester Wortlaut für alle Läufe.

Kein Lauf mit oder ohne CodeGraph ist bisher gemessen; ob es Tokens spart, zeigen erst CG2 bis CG11.
