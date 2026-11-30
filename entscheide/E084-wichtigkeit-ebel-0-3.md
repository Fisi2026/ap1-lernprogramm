# E084 – Wichtigkeit je Frage: Ebel 0–3 je Prüfungsteil
**Status:** angenommen (30.11.2026, Nutzer, AskUserQuestion) · **Quelle:** BUILD_LOG 324, `docs/befunde/QUALITAET_M05.md`

## Kontext
E083 ließ die Skala offen: In M05 wurden probeweise beide Kandidaten je Frage und Teil vergeben (Ebel 0–3 und 1–5).
Gemessen an den 59 verbleibenden M05-Fragen (ein Beurteiler, beide Werte zugleich vergeben): Ebel nutzt 1–3 (0 kam
in M05 nicht vor); 1–5 trennt bei AP1 35 % der Paare mit gleichem Ebel-Wert, fast nur innerhalb „essenziell“ (3/4/5),
bei AP2 6,4 %, und erzeugt bei AP1 6 gegenläufige Paare (Ebel höher, 1–5 niedriger).

## Entscheid
Wichtigkeit je Frage und je Teil (AP1, AP2) nach Ebel 0–3: 3 essenziell, 2 wichtig, 1 ergänzend, 0 im Teil nicht
relevant. „Fraglich“ heißt Löschliste, nicht Skalenwert. Dazu: M05 wird bereinigt (14 gelöscht, 10 geändert), Release v2.13.3.

## Folgen
A27 (Kern-Umbau) baut das Pool-Feld mit Werten 0–3 je Teil; die M05-Werte liegen in der Befunddatei bereit. Die
übrigen Module (A28) vergeben nur noch Ebel. Grenze: die Streuung ist an einem Beurteiler gemessen, nicht an mehreren.
