/* U4: wann gefragt wird und was nach dem Prüfen dasteht; die Knöpfe zeichnet `Sicherheit.tsx`. */
import type { Frage } from "@/daten/typen";
import { istAutomatischBewertbar } from "@/kern/bewertung";
import { kartenBewerterTyp } from "@/kern/kartenablauf";
import type { Sicherheitswahl } from "@/kern/uebenablauf";
import { istUnterricht } from "@/kern/verbuchen";

export type { Sicherheitswahl };

/** Nur wo die App urteilt: Bei offenen Fragen schätzt sich der Lerner ohnehin selbst ein. */
export const fragtSicherheit = (frage: Frage, an: boolean): boolean =>
  an && !istUnterricht(frage) && istAutomatischBewertbar(kartenBewerterTyp(frage));

/** Der Satz unter dem Urteil – `null`, wenn die Wahl nichts ändert. */
export function sicherheitsText(wahl: Sicherheitswahl, richtig: boolean): string | null {
  if (wahl === "geraten" && richtig) return "Du hast geraten. Die Frage kommt in einigen Tagen noch einmal.";
  if (wahl === "sicher" && !richtig) return "Du warst dir sicher. Lies die Erklärung deshalb genau.";
  return null;
}
