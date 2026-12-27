/* U1 (Nutzer-Entscheid 25.12.2026, Nr. 13): Fallaufgaben einzeln üben. Die Teile baut `fallTeile` (`pruefung.ts`), dieselben
   Karten wie in der Simulation. Gemerkt wird je Teil das LETZTE Ergebnis (`stand.fallTeile`, Teil-Kennung -> 1 richtig,
   0 falsch), dazu zaehlt die Antwort fuer den Tag. ⛔ Kein Fehler-Deck (die Ziehung findet diese Kennungen nie) und keine
   Statistik je Thema: Bereitschaft und Schaetzung bleiben, wie sie sind. */
import type { Fall } from "@/daten/faelle";
import type { SimKarte } from "@/daten/typen";
import type { Lernstand } from "./stand";
import { fallTeile } from "./pruefung.ts";
import { istSimKarte } from "./simulation.ts";
import { jsonKopie } from "./kopie.ts";
import { zaehleHeute } from "./zaehlen.ts";

type MitFallTeilen = Pick<Lernstand, "fallTeile">;

export const fallKarten = (fall: Fall): SimKarte[] => fallTeile(fall).filter(istSimKarte);

export interface Fallfortschritt { richtig: number; beantwortet: number; gesamt: number }

export function fallFortschritt(stand: MitFallTeilen, fall: Fall): Fallfortschritt {
  const werte = fallKarten(fall).map((k) => stand.fallTeile[k.id]);
  return { richtig: werte.filter((w) => w === 1).length, beantwortet: werte.filter((w) => w !== undefined).length, gesamt: werte.length };
}

export function fortschrittText({ richtig, beantwortet, gesamt }: Fallfortschritt): string {
  if (beantwortet === 0) return "noch nicht geübt";
  return richtig === gesamt ? "alle richtig" : `${richtig} von ${gesamt} richtig`;
}

/** Was noch nicht richtig ist; ist alles richtig, der ganze Fall. */
export function offeneTeile(stand: MitFallTeilen, fall: Fall): SimKarte[] {
  const alle = fallKarten(fall);
  const offen = alle.filter((k) => stand.fallTeile[k.id] !== 1);
  return offen.length > 0 ? offen : alle;
}

export function bucheFallTeil(stand: Lernstand, id: string, korrekt: boolean, jetzt: number): Lernstand {
  const s = jsonKopie(stand);
  s.fallTeile[id] = korrekt ? 1 : 0;
  zaehleHeute(s, jetzt);
  return s;
}
