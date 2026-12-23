/* ============================================================================
   ZAEHLEN IM LERNSTAND (CK1, 23.12.2026): die Statistikzeile und der Tageszaehler.
   Beides stand gleichlautend in `verbuchen`, `generator`, `gantt`, `netzplan` und `abktraining`.
   ⚠️ Beide aendern den Stand an Ort und Stelle: erst kopieren (`jsonKopie`), dann zaehlen.
   ============================================================================ */
import type { Lernstand } from "./stand";
import { dayKey } from "./lernen.ts";

/** Zaehlt eine Antwort unter `schluessel` (Modul, Feinthema, `GEN:…` oder `ABK:…`). */
export function zaehleAntwort(stand: Lernstand, schluessel: string, richtig: boolean): void {
  const e = (stand.statistik[schluessel] ??= { richtig: 0, gesamt: 0 });
  e.gesamt++;
  if (richtig) e.richtig++;
}

/** Zaehlt eine Antwort fuer den Tag von `jetzt`. */
export function zaehleHeute(stand: Lernstand, jetzt: number): void {
  const tag = dayKey(jetzt);
  stand.dailyCounts[tag] = (stand.dailyCounts[tag] ?? 0) + 1;
}
