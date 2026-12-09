# E094 – Kurs-Verweise anklickbar (A67): Plan und Nutzer-Entscheide V1–V9
**Status:** umgesetzt (v2.14.29, BUILD_LOG 397) · angenommen (09.12.2026, Nutzer, AskUserQuestion im Orchestrator, Konto gmail) · **Quelle:** BUILD_LOG 396, `docs/plaene/PLAN_VERWEISE.md` Abschnitt V

## Kontext
Der Plan `docs/plaene/PLAN_VERWEISE.md` (BUILD_LOG 395) stellte die Fragen V1–V9. Heute ist der Kursverweis auf der Kartenrückseite nur Text
(`Rueckseite.tsx` Z. 9–12, Nutzer-Entscheid 17.09.2026), weil die alte App auf eine `.md` verlinkte, die beim Lerner 404 lieferte.

## Entscheid (Antworten des Nutzers)
1. **V1 Ort** → „Dialog + Bereich (A)“: Dialog über der Karte, dazu eigener Kurs-Bereich `#kurs=X.Y`.
2. **V2 Markdown** → „Eigener Parser (R1)“ (auf `kern/spickzettel.ts` aufbauen, kein neues Paket).
3. **V3 Sprungziel** → „Nur Abschnitt X.Y“ (1611/1611 eindeutig).
4. **V4 Schiene** → „Eintrag in der Schiene“ (dann 15 Einträge; Handy A68 bleibt zurückgestellt).
5. **V5** → „Ja, ablösen“: der Entscheid vom 17.09.2026 „Verweis ist Text, kein Link“ ist **aufgehoben**, sobald der Kurs in der App liegt.
6. **V6** → „Ja“: auch kurs-interne Verweise (34 + Inhaltsverzeichnis) anklickbar.
7. **V7 + V7b** → „Ja, beides“: Änderungen an `0[1-8]_*.md` lösen wie `pool/` ein Release aus; `check.sh doku` lässt sie nicht mehr als Doku
   durch, `tools/ungepusht.py` führt sie als ausgeliefert.
8. **V9** → „Mit Rückfrage“: „Ganzes Modul lesen“ fragt „Die Karte wird verlassen – weiter?“.
9. **V8 Version-Bump** wird erst nach dem Bau gefragt (Riegel in `CLAUDE.md`).

## Folgen
- Bau nach `docs/plaene/PLAN_VERWEISE.md`: T1–T3 parallel, T4 danach; Skill-Regel 7 (Release-Auslöser) beim Bau mit anpassen.
- `aufgaben.json` A67: Entscheide da, Bau offen.
