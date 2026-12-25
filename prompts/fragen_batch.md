# Agent-Vorlage: neue Fragen schreiben

Auftrag an den Agenten:
> Lies `prompts/fragen_batch.md` und schreibe danach [ANZAHL] Fragen vom Typ [TYP] zu [THEMA], IDs ab [ID], Prüfungsteil [AP1/AP2], als Array nach [DATEI].json.

Gearbeitet wird im Repo, Fragen kommen in eine eigene Datei, nie direkt nach `pool/`. Braucht ein Agent Shell für die Selbstprüfung und hat keine, fährt die Leitung Schritt 5.

## Vorgehen
1. Lesen: `regeln/pool.md` Abschnitt 9 (Regeln und Fehler, die schon vorkamen), `SCHEMA.md` (Felder), der Kursabschnitt zum Thema.
2. `node tools/pool_query.js suche <Motiv>`: Gibt es die Frage schon? Zwei vorhandene Fragen desselben Typs als Muster ansehen.
3. Schreiben, Rechnungen mit einem Skript nachrechnen. Englische Texte wie deutsche prüfen; Zitate in der Erklärung stehen wörtlich im Text.
4. Selbst gegenlesen: Frage ohne Lösung lösen, Optionen ohne Frage lesen, jede falsche Option einzeln als Aussage prüfen, Optionen paarweise auf Widerspruch.
5. `node tools/fragenwerkstatt.js --batch [DATEI].json` (bei AP2 `--teil AP2`): kein FEHLER; zu jedem LESEN ein Satz, warum es bleibt.
6. Antworten: Anzahl, IDs, Ergebnis der Prüfung, offene Annahmen, höchstens 10 Zeilen.

## Regeln
- **Firma:** eine zur Aufgabe passende, erfundene Firma mit Umlauten; keine echten Personen, Produkte nur, wenn sie der Stoff sind.
- **Teil:** Was nicht zur AP1 gehört, steht in `SCHEMA.md` unter „AP1 oder AP2“. `wichtigkeit` {ap1, ap2, grund}: AP1-Fragen brauchen `ap1` ab 1 und im `grund` die Katalogstelle (Beginn „ZPA 2024: T1-“ und die Nummer, Muster in vorhandenen Fragen zum selben Stoff); ohne diese Stelle die Frage nicht schreiben, sondern melden. AP2-Fragen haben `ap1` 0.
- **Wissenspunkt:** `wissenspunkt` {id, naehe}, die `id` aus `pool/wissenspunkte/`.
- **Erklärung lang:** erste Zeile Kernsatz, dann mindestens zwei Zeilen mit „• “, letzte Zeile „Merke: …“, sonst nichts dazwischen.
- **Thema:** ein Schlüssel von `THEMA_RELEVANZ` in `neu/src/kern/tabellen/gebiete.ts`; `gebiet` nach `THEMA_GEBIET` dort, nie raten.
- **mc:** genau 4 Optionen, eine richtig, jede falsche mit Erklärung, `""` an der Stelle der richtigen. Längen: `regeln/pool.md` Abschnitt 3.
- **mehrfach:** 4 bis 6 Optionen, 2 bis 4 richtige; möglichst nicht genau eine falsche von fünf; auch hier jede falsche mit Erklärung, `""` bei den richtigen.
- **Offene Antwort:** immer `punkteliste`; drei richtige Antworten in eigenen Worten und zwei falsche durch die Bewertung schicken.
- **Recht, Norm, Zahl, Frist, Version:** nie aus dem Gedächtnis. Fundstelle nachschlagen und nennen, sonst die Frage ohne die Zahl stellen. (21.07.2026: vier erfundene Rechtsaussagen in einem Stapel, gemeldet war „Unsicherheiten: keine“.)
- **Keine zwei Optionen, die sich ausschließen und beide als falsch gelten.** Eine von beiden wäre dann richtig.
- **Keine Meinung als richtig oder falsch** („ist ideal“, „lohnt sich“), nur prüfbare Aussagen.
- **Bild:** Zonen genau auf den gezeichneten Kästen, für alle Kästen eine Zone, eine davon richtig; danach rendern und ansehen (`python3 tools/svg_bilder.py --id <ID>` nach dem Eintragen).
- **Tipp** ab Stufe 3: Denkweg oder Formel, höchstens 160 Zeichen, nie die Lösung (die Werkstatt prüft ihn mit).

## Danach macht die Leitung
Ein zweiter Agent löst jede Frage, ohne Lösung und Erklärung zu sehen. Dann fachlich prüfen, als Textblock eintragen (`regeln/pool.md` Abschnitt 9), Suiten und `check.sh`.
