/* T4: Bedienung des Netzplans ueber Name und Tastatur – Felder „FAZ für Vorgang A“, Haken je Vorgang, „Projektdauer“.
   Die Musterwerte rechnet der Kern (`neuLoesung`); `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import { screen } from "@testing-library/react";
import { neuLoesung } from "@/kern/neutypen/register";
import { istObjekt, istText } from "@/kern/pruefe";
import type { NeuStichprobe } from "./vertrag";

export const NETZPLAN_STICHPROBE: NeuStichprobe<"netzplan"> = {
  ids: ["M01-989", "M01-988", "M01-987"],
  async bediene(f, nutzer) {
    const w = neuLoesung(f).werte;
    const l = istObjekt(w) ? w : {};
    const felder = istObjekt(l.felder) ? l.felder : {};
    for (const [id, kasten] of Object.entries(felder)) {
      if (!istObjekt(kasten)) continue;
      for (const [feld, wert] of Object.entries(kasten)) {
        await nutzer.type(await screen.findByLabelText(`${feld.toUpperCase()} für Vorgang ${id}`), String(wert));
      }
    }
    const pfad = Array.isArray(l.kritischerPfad) ? l.kritischerPfad.filter(istText) : [];
    for (const v of f.vorgaenge) {
      if (!pfad.includes(v.id)) continue;
      const haken = await screen.findByRole("checkbox", { name: v.name && v.name !== v.id ? `Vorgang ${v.id} (${v.name})` : `Vorgang ${v.id}` });
      haken.focus();
      await nutzer.keyboard(" ");
    }
    if (istText(l.projektdauer)) await nutzer.type(await screen.findByLabelText("Projektdauer"), l.projektdauer);
  },
};
