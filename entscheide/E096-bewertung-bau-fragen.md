# E096 – A130 Bau der Bewertung: Nutzer-Fragen F1–F13
**Status:** angenommen (09.12.2026, Nutzer, AskUserQuestion im Orchestrator Leitung 24, Konto gmail) · **Quelle:** `docs/plaene/PLAN_BEWERTUNG.md` Abschnitte 7 und 9.4, BUILD_LOG 397

## Kontext
Der Opus-Plan A130 (`docs/plaene/PLAN_BEWERTUNG.md`) führt die in E095 gewählten Vorschläge zu den Regeln R1–R6 zusammen und
stellte 13 Fragen, je mit gemessener Empfehlung. Zu F1 fragte der Nutzer zuerst, wie die Quote mit den Wissenspunkten
zusammenwirkt; erklärt wurde: das Deck führt Karten je Wissenspunkt (R2, WP V5), F1 regelt nur, wie oft ein Deck-Platz beim
Üben drankommt (R1), Nachprüfungen haben einen eigenen gedeckelten Platz (R3).

## Entscheid (Antworten des Nutzers)
1. **F1 Deck-Quote** → Stufen-Quote: > 10 fällige → jede 3. Ziehung, 1–10 → jede 5., 0 → keine; endgültige Zahl nach Sim-Gleis S.
2. **F2** → Nachprüfungen **nicht** in der Kopfzahl „Fehler-Deck fällig“; eigene kleine Zahl im Deck-Schirm.
3. **F3** → Vorgabe `uebenAP: "ap1"` für **alle** Lernstände, auch bestehende mit „beide“ (gegen die Empfehlung „nur neue“;
   Preis: wer bewusst „Beide“ wählte, wird umgestellt – der Bau zeigt die Umstellung einmal sichtbar an, angenommen).
4. **F4** → Prüfungsdatum **24.02.2027 bestätigt**; die App belegt es vor.
5. **F5** → Simulationsnote aus **Aufgabenpunkten** (`simulation.ts` `jeAufgabe`).
6. **F6** → erst Längenwächter auf Rang-Fenster, dann MC-Inhaltsrunde modulweise.
7. **F7** → 7-Tage-Regel gilt auch für Karten im Deck, ab dem nächsten Treffer (fehlendes `seit` = ab Umstellung).
8. **F8** → `STAND_VERSION` 4 mit Migrationsschritt 3→4.
9. **F9** → späte Wiederholung (ZI V4) nur für mc/mehrfach/mtf und einmal je Frage.
10. **F10** → aus der Simulation ins Fehler-Deck erst unter ½ der Punkte.
11. **F11** → eine Schwelle > 10 auch für die Tagesserie.
12. **F12** → 7 Tage Abstand ab dem Eintrag (`seit`).
13. **F13** → Generator fest 1 von 4 im Zyklus.
14. **Nachtrag 09.12.2026 (Leitung 26, AskUserQuestion):** **keine dritte Stufe** „> 30 fällig → jede 2.“ – F1 bleibt > 10 → jede 3., 1–10 → jede 5., als exakte Rate. Beleg `docs/bewertung/2026-12-09_sim_a130.md` Befund 4 (20/Tag: Abdeckung 53,9 statt 39,9 %, kein Thema ungesehen); Stufe 2 der Sim misst am D-Code nach.

## Folgen
- Bau nach `PLAN_BEWERTUNG.md` Abschnitt 6 (Wellen) und 9 (verbindliche Korrekturen); F3 ändert R4: der Schritt 3→4 setzt
  `uebenAP` auf `"ap1"` auch für bestehende Stände.
- Prüfungsdatum: `regeln`/Memory von „ca. 24.02.2027“ auf bestätigt nachziehen.
