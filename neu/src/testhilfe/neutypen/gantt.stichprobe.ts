/* T7: Bedienung des Gantt ueber Name und Tastatur – „Start, Zeile n“/„Ende, Zeile n“, je Zeile die Gruppe „Vorgänger, Zeile n“.
   Die Musterwerte rechnet der Kern (`neuLoesung`); `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import { screen, within } from "@testing-library/react";
import { neuLoesung } from "@/kern/neutypen/register";
import { istObjekt, istText } from "@/kern/pruefe";
import type { NeuStichprobe } from "./vertrag";

export const GANTT_STICHPROBE: NeuStichprobe<"gantt"> = {
  ids: ["M01-986", "M01-985", "M01-984"],
  async bediene(f, nutzer) {
    const w = neuLoesung(f).werte;
    const l = istObjekt(w) ? w : {};
    const zeiten = istObjekt(l.zeiten) ? l.zeiten : {};
    const deps = istObjekt(l.vorgaenger) ? l.vorgaenger : {};
    for (const [r, v] of f.vorgaenge.entries()) {
      const z = zeiten[v.id];
      if (istObjekt(z)) {
        for (const [feld, spalte] of [["start", "Start"], ["ende", "Ende"]] as const) {
          await nutzer.type(await screen.findByLabelText(`${spalte}, Zeile ${r + 1}`), String(z[feld]));
        }
      }
      const liste = deps[v.id];
      if (!Array.isArray(liste)) continue;
      const gruppe = within(await screen.findByRole("group", { name: `Vorgänger, Zeile ${r + 1}` }));
      for (const p of liste.filter(istText)) {
        const name = f.vorgaenge.find((x) => x.id === p)?.name;
        const haken = gruppe.getByRole("checkbox", { name: name && name !== p ? `${p} ${name}` : p });
        haken.focus();
        await nutzer.keyboard(" ");
      }
    }
  },
};
