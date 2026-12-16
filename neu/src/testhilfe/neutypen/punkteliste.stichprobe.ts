/* T1 (PLAN_IHK_TYPEN 4.1): Bedienung einer `freitext`-Frage mit Punkteliste – je Nennungsfeld der Text eines der
   n punktstaerksten Kernpunkte (die Musterantwort), ohne `nennungen` alle Kernpunkte ins Textfeld.
   `ids` fuellt die Leitung bei der Pool-Uebernahme (Daten erst nach G1 und G2, 2.7). */
import { screen } from "@testing-library/react";
import { PUNKTELISTE } from "@/kern/neutypen/punkteliste";
import type { NeuStichprobe } from "./vertrag";

export const PUNKTELISTE_STICHPROBE: NeuStichprobe<"freitext"> = {
  ids: ["M06-995", "M06-996", "M01-996"],
  async bediene(f, nutzer) {
    const loesung = PUNKTELISTE.loesung(f.punkteliste);
    if (f.punkteliste?.nennungen === undefined) {
      await nutzer.type(await screen.findByLabelText("Deine Antwort"), loesung.join(" "));
      return;
    }
    for (const [i, text] of loesung.entries()) await nutzer.type(await screen.findByLabelText(`Nennung ${i + 1}`), text);
  },
};
