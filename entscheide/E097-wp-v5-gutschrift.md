# E097 – A130 WP V5: Gutschrift an alle Karten eines Wissenspunkts
**Status:** angenommen (10.12.2026, Nutzer, AskUserQuestion im Orchestrator Leitung 30, Konto gmail; beide Antworten = „(Empfohlen)“) · **Quelle:** `docs/plaene/PLAN_BEWERTUNG.md` Abschnitt R2 (Zeile 114), `_to_delete/helfer/a130_d.md` Nr. 2 und Nr. 6, BUILD_LOG 398

## Kontext
Der Bau D (A130, Deck-Regeln R2/R3) schrieb die Gutschrift an alle Fehler-Karten desselben Wissenspunkts nur beim
Gegenstück-Zug mit `deckFuer`. R2 im Plan sagt dagegen: „Ein Treffer schreibt **allen** Karten desselben Punkts gut (WP V5).“
Offen waren zwei Fragen (pruefer-Bericht D, `a130_d.md` Nr. 2 und Nr. 6), vor der Rückfrage gemessen.

## Entscheid (Antworten des Nutzers)
1. **Nr. 2 „Wann schreibt ein Treffer gut?“** → **bei jedem Treffer**: ein richtiger Zug auf eine Frage eines Wissenspunkts
   schreibt allen Fehler-Karten dieses Punkts gut, auch ohne `deckFuer` (Tagesserie, Regelfall, Markiert) – wie R2.
2. **Nr. 6 „Was ändert sich an den anderen Karten?“** → **nur gut/gez buchen**: die anderen Karten des Punkts erhalten die
   Gutschrift (`gut`, `gez`, `seit`), behalten aber `streak` und `due` – nicht fällige Karten rücken nicht weiter.
3. **Nachfrage 10.12.2026 (Leitung 31, AskUserQuestion, „(Empfohlen)“):** „Kann ich schon“ ohne echte Antwort schreibt den
   anderen Karten des Punkts **wie ein Treffer** gut (`gekonnt.ts` bucht es „wie eine richtige Antwort“); die 7-Tage-Regel bleibt.

## Folgen
- Umsetzung: `kern/verbuchen.ts` (`schreibeAnderenGut` bei jedem Treffer aus `bucheDeck`), `kern/deckpunkt.ts` (`fdPunktNurGut`,
  gut ≥ Ziel → Austritt), neu `schirme/bucheMitPunkt.ts` (Tagesserie, Markiert, Üben), Tests `deck.a130.test.ts`,
  `bucheMitPunkt.test.ts`; die 7-Tage-Regel (E096 F7/F12) bleibt Austrittsbedingung.
- BUILD_LOG 398 und `aufgaben.json` A130: WP-V5-Fragen erledigt.
