/* Test-Fixture „Frage ohne Wissenspunkt“ (E4): Seit die Module Wissenspunkte haben, ersetzt das Punkt-Deck eine Karte
   durch ein Gegenstück. Tests, die eine Karte ohne Punkt brauchen, suchen sie nicht im Pool (nach E4 gibt es keine mehr),
   sondern nehmen dem benutzten Fragen-Objekt das Feld `wissenspunkt` – und stellen es danach wieder her.
   Aufruf auf Dateiebene: `ohnePunkt((f) => f.modul === "M01")`. Kein Produktcode wird berührt. */
import { beforeAll, afterAll } from "vitest";
import { FRAGEN } from "@/daten/laden";
import type { Frage } from "@/daten/typen";

type Mutierbar = { wissenspunkt?: Frage["wissenspunkt"] };

/** Entfernt `wissenspunkt` an den Fragen; die Rückgabe stellt es wieder her. */
function entferneWissenspunkt(fragen: readonly Frage[]): () => void {
  const alt = fragen.map((f) => [f, (f as Mutierbar).wissenspunkt] as const);
  for (const [f] of alt) delete (f as Mutierbar).wissenspunkt;
  return () => { for (const [f, w] of alt) if (w) (f as Mutierbar).wissenspunkt = w; };
}

/** Dateiebene: für die Dauer der Datei haben die Fragen, auf die `wahl` passt, keinen Wissenspunkt. */
export function ohnePunkt(wahl: (f: Frage) => boolean): void {
  let zurueck: (() => void) | undefined;
  beforeAll(() => { zurueck = entferneWissenspunkt(FRAGEN.filter(wahl)); });
  afterAll(() => { zurueck?.(); });
}
