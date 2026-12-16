/* T3: Bedienung des Rechenwegs – Musterweg Zeile fuer Zeile ins Feld „Rechenweg“, dann das Ergebnis. `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import { screen } from "@testing-library/react";
import type { NeuStichprobe } from "./vertrag";

/** user-event liest `{` und `[` als Tasten. */
const woertlich = (s: string): string => s.replace(/[{[]/g, (c) => c + c);
const zahl = (n: number): string => String(n).replace(".", ",");

export const RECHENWEG_STICHPROBE: NeuStichprobe<"rechenweg"> = {
  ids: ["M01-998", "M07-998", "M02-998"],
  async bediene(f, nutzer) {
    const zeilen = f.musterweg ?? f.zwischen.map((s) => zahl(s.wert));
    if (zeilen.length > 0) {
      await nutzer.click(await screen.findByLabelText("Rechenweg"));
      await nutzer.keyboard(zeilen.map(woertlich).join("{Enter}"));
    }
    await nutzer.type(await screen.findByLabelText(/^Ergebnis/), zahl(f.ergebnis.wert) + (f.einheit ? " " + woertlich(f.einheit) : ""));
  },
};
