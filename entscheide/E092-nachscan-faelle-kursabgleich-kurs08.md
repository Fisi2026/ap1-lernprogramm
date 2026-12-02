# E092 – Nachscan N1–N3, FALL-02-e, Kurs-Abgleich F1–F4 (Kurs 08 wird angelegt); Pakete 1–3; Release v2.14.11
**Status:** angenommen (02.12.2026, Nutzer, AskUserQuestion, Konto gmail) · **Quelle:** BUILD_LOG 351

## Kontext
Die Nachtläufe vom 01./02.12. (BUILD_LOG 349, 350) haben nur umgesetzt, was einer entschiedenen Fehlerklasse entsprach, und den Rest
mit gemessener Empfehlung gesammelt: `docs/befunde/NACHSCAN_KLASSEN.md` („Für den Nutzer“ N1–N3), `docs/befunde/QUALITAET_FAELLE.md`
(N1 FALL-02-e) und `docs/befunde/KURS_ABGLEICH.md` (F1–F4). Vor der Rückfrage nachgemessen: M06-627 nennt im eigenen `grund`
„T2 Z. 1551–1582“; M08-615 steht auf ap1 0; M07-404 hat genau eine Eingabe mit 8 Schreibweisen (passt 1:1 ins `lueckentext`-Format
wie M03-311); Kurs 05 Z. 79 „Planung 10 €“ gegen Tabelle 1 €; Kurs 07 Z. 1098 „Cross-Selling … (Upsell …)“; Kurs 7.7 Z. 1004 ohne
Kundenbindung.

## Entscheid
1. **N1:** M06-627 (Netz-Firewall-Regelwerk) → AP2 (ap1 0, Gebiet B2); M06-626 (OSI-Zuordnung) bleibt AP1.
2. **N2:** M08-615 Fragetext „gilt für die tarifgebundenen Betriebe einer Branche“ (§§ 3, 4 TVG).
3. **N3:** M07-404 Typ `konsole` → `lueckentext`, Inhalt und Wichtigkeit bleiben.
4. **FALL-02-e:** auf AP1-Tiefe umschreiben (privater Adressbereich nach RFC 1918, /24 statt kleinstes Subnetz).
5. **F1:** alle Fachfehler im Lehrtext als ein Kurs-Paket (KA16, KA17, KA23, KB16, KC7, KC10, KC19, KC20) und KB17 (M04-319, hier ist
   der Pool zu eng).
6. **F2:** fehlende Begriffe im Verweisziel → Kurs ergänzen, nicht Fragen kürzen (Lehre B106).
7. **F3:** M07-016 → Kurs 7.7 „Nutzen“ um Kundenbindung/Nachfolgeaufträge ergänzen; Pflicht-Gruppe bleibt.
8. **F4:** **Kurs 08 (WiSo) wird angelegt.** Das hebt den Entscheid vom 24.08. („M08 hat ABSICHTLICH keine Kursdatei“,
   `regeln/pool.md`) auf.
9. **Pakete:** Paket 1 jetzt = Pool (1–5 Pool-Teil, Leitung) ‖ Kurs F1+F3 (Worktree-Sitzung Sonnet), ein `check.sh`, ein Commit,
   **Patch-Release v2.14.11**. Paket 2 = F2 je Kursdatei parallel. Paket 3 = Kurs 08 mit Opus-Plan.

## Abweichung bei der Umsetzung (Leitung, gemessen)
- **KB17 / M04-319:** Die Empfehlung „Option 2 → denselben Pool ohne Abgleich“ hätte dieselbe Aussage wie Option 4 ergeben (zwei
  gleichbedeutende Distraktoren). Stattdessen nennt der Fragetext jetzt „keine Failover-Funktion, gleichen ihre Leases nicht ab“;
  damit ist Split-Scope eindeutig richtig. Option 2 wurde „kalter Ersatz mit demselben Bereich, von Hand eingeschaltet“; Bereich
  .2–.127 (Gateway .1, Kurs 04 Z. 200); Failover mit gemeinsamem Bereich steht in der Erklärung (Kurs 04 Z. 647–651).

## Folgen
- `regeln/pool.md`: Zeile „M08 hat ABSICHTLICH keine Kursdatei“ verweist auf E092; bis Paket 3 gibt es weiter keine Kursdatei 08.
- `aufgaben.json`: A55/A56/A57 erledigt bzw. auf Paket 2/3 umgestellt.
