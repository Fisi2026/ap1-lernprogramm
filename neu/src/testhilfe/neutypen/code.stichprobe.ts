/* Bedienung des Codefelds: Inhalt ersetzen durch die Musterloesung. `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import { screen } from "@testing-library/react";
import type { NeuStichprobe } from "./vertrag";

export const CODE_STICHPROBE: NeuStichprobe<"code"> = {
  ids: ["M04-988", "M04-989", "M04-990"],
  async bediene(f, nutzer) {
    const feld = await screen.findByLabelText(f.sprache === "sql" ? "Deine SQL-Abfrage" : "Dein Code");
    await nutzer.clear(feld);
    await nutzer.click(feld);
    await nutzer.paste(f.musterloesung);
  },
};
