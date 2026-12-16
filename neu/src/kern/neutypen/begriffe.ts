/* G0 (16.12.2026, PLAN_IHK_TYPEN 4.1): DIE BEGRIFFSREGEL der neuen Typen = die Pflichtbegriffe von `gradeTeilpunkte`
   (Synonyme, Tippfehler, Verneinung). Alle Eintraege muessen treffen, eine innere Liste sind Alternativen. */
import { gradeTeilpunkte } from "../freitext.ts";
import { istText, listeAus } from "../pruefe.ts";

export type Begriffe = Array<string | string[]>;

const nichtLeer = (x: unknown): x is string => istText(x) && x.trim() !== "";
const istEintrag = (x: unknown): x is string | string[] => nichtLeer(x) || (Array.isArray(x) && x.length >= 2 && listeAus(nichtLeer)(x));

/** Eine nicht leere Liste aus Begriffen und Alternativlisten (mindestens zwei Alternativen, wie im Schema). */
export function istBegriffe(x: unknown): x is Begriffe {
  return Array.isArray(x) && x.length > 0 && listeAus(istEintrag)(x);
}

/** ⚠️ Nicht `stufe` nehmen: die ist schon ab einer Schwelle „richtig“. */
export function trifftBegriffe(text: string, begriffe: Begriffe, muster: string): boolean {
  const b = gradeTeilpunkte(text, { schluesselbegriffe: { pflicht: begriffe }, musterloesung: muster });
  return b.pflichtGesamt > 0 && b.pflichtTreffer === b.pflichtGesamt;
}
