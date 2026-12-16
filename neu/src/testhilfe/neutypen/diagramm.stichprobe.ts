/* Bedienung des Diagramms nur ueber Feldnamen: erst alle Knoten samt Attributen, dann die Kanten. `ids` fuellt die Leitung
   bei der Pool-Uebernahme. */
import { screen } from "@testing-library/react";
import { leseModell } from "@/kern/neutypen/diagramm_lesen";
import { paletteVon } from "@/kern/neutypen/diagramm_paletten";
import { neuLoesung } from "@/kern/neutypen/register";
import type { NeuStichprobe } from "./vertrag";

export const DIAGRAMM_STICHPROBE: NeuStichprobe<"diagramm"> = {
  ids: ["M04-957", "M04-958", "M04-959"],
  async bediene(f, nutzer) {
    const p = paletteVon(f.palette), m = leseModell(neuLoesung(f).werte);
    const tippe = async (name: string, text: string | undefined) => { if (text) await nutzer.type(await screen.findByLabelText(name), text); };
    for (const [i, k] of m.knoten.entries()) {
      const art = p?.knoten.get(k.art), name = `${art?.titel} ${i + 1}`;
      await tippe(`${name}: Name`, k.name);
      for (const l of art?.listen ?? []) for (const [j, e] of (k[l.feld] ?? []).entries()) {
        await tippe(`${name}, ${l.titel} ${j + 1}: Name`, e.name);
        if (e.schluessel) await nutzer.click(await screen.findByLabelText(`${name}, ${l.titel} ${j + 1}: Schlüssel`));
      }
    }
    const benannt = new Map([...(f.vorgabe?.knoten ?? []), ...m.knoten].map((k) => [k.id, k.name]));
    for (const [i, k] of m.kanten.entries()) {
      const name = `${p?.kanten.get(k.art)?.titel} ${i + 1}`;
      await nutzer.selectOptions(await screen.findByLabelText(`${name}: von`), benannt.get(k.von) ?? "");
      await nutzer.selectOptions(await screen.findByLabelText(`${name}: nach`), benannt.get(k.nach) ?? "");
      await tippe(`${name}: Name`, k.name);
      await tippe(`${name}: Kardinalität bei „von“`, k.kard?.[0]);
      await tippe(`${name}: Kardinalität bei „nach“`, k.kard?.[1]);
    }
  },
};
