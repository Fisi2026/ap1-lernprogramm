# E085 – Wirkung der Wichtigkeit je Teil: Ziehung, „Nur AP2“, Bereitschaft, Wächter
**Status:** angenommen (30.11.2026, Nutzer, AskUserQuestion) · **Quelle:** BUILD_LOG 326

## Kontext
E084 legte die Skala fest (Ebel 0–3 je Teil), A27 sollte sie in Ziehung und Score wirksam machen. Gemessen am 30.11.:
`THEMA_RELEVANZ` (`neu/src/kern/tabellen/gebiete.ts`) nutzt schon 1–3, Ebel ist also direkt vergleichbar; „Nur AP2“ zog
nur `pruefungsteil == AP2` (263 Fragen); die Statistik speichert Treffer nur je Thema (`T:modul:thema`, `kern/stand.ts`),
nicht je Frage; 8 der 59 bewerteten M05-Fragen haben keine Katalogstelle (`docs/befunde/QUALITAET_M05.md`).

## Entscheid
Vier Wahlen, alle wie empfohlen: (1) bei „Beide“ zählt der höhere Wert, max(ap1, ap2); (2) „Nur AP2“ zieht bewertete
Fragen mit ap2 ≥ 1 mit, Wert 0 im Teil heißt dort nie; (3) Bereitschaft je Teil, Themengewicht = Mittel der
Fragengewichte im Teil (unbewertet: alte Relevanz im Teil des Gebiets), Startseite zeigt den eingestellten Teil
(„Beide“: AP1 und AP2), Statistik beide; (4) `grund` immer Pflicht („nicht im Katalog: <Begriff>“ ohne Stelle),
ap1 = ap2 = 0 ist ein Wächter-Befund.

## Folgen
Regeln allein in `neu/src/kern/wichtigkeit.ts`; Querregeln in `tools/wichtigkeit.py` (Wächter 4e19). Unbewertete Fragen
behalten die alte Regel, bis A28 sie bewertet. Abweichung zur alten App in `auswahl.gleichheit.test.ts` und
`lernen.gleichheit.test.ts` benannt (E60). Kein neues Lernstand-Format; der Verlauf zählt weiter.
