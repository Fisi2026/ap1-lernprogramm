/* Bedienung der Feldertabelle: jedes Feld ueber seinen Namen „Spalte, Zeile n“. `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import { screen } from "@testing-library/react";
import type { NeuStichprobe } from "./vertrag";

export const FELDER_STICHPROBE: NeuStichprobe<"felder"> = {
  ids: [],
  async bediene(f, nutzer) {
    for (const [r, zeile] of f.zeilen.entries()) for (const [c, z] of zeile.entries()) {
      if (!("art" in z)) continue;
      const feld = await screen.findByLabelText(`${f.spalten[c] || `Spalte ${c + 1}`}, Zeile ${r + 1}`);
      if (z.art === "auswahl") await nutzer.selectOptions(feld, z.optionen[z.loesungIndex] ?? "");
      else if (z.art === "zahl") await nutzer.type(feld, String(z.loesung[0]).replace(".", ","));
      else if (z.art === "text") await nutzer.type(feld, z.muster);
    }
  },
};
