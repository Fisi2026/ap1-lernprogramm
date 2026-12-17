/* Bedienung des Diagramms nur ueber Feldnamen: erst alle Knoten samt Attributen/Methoden, dann die Kanten. `ids` fuellt die
   Leitung bei der Pool-Uebernahme. Eine neue Zeile traegt die erste Art der Palette im Namen („Aktion 3“); wer eine andere Art
   braucht, stellt sie zuerst um – danach heisst die Zeile nach ihrer Art („Entscheidung 3“). */
import { screen } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";
import { leseModell, type Knoten } from "@/kern/neutypen/diagramm_lesen";
import { istNamenlos, kardTitel, paletteVon, type Palette } from "@/kern/neutypen/diagramm_paletten";
import { neuLoesung } from "@/kern/neutypen/register";
import type { NeuStichprobe } from "./vertrag";

/** Waehlt per Element: selectOptions prueft sonst zuerst den value (die Knoten-ID) – vgl. `eingabe.treiber.ts` dropdown. */
async function waehle(nutzer: UserEvent, feld: string, text: string): Promise<void> {
  const el = await screen.findByLabelText(feld) as HTMLSelectElement;
  const ziel = Array.from(el.options).find((o) => o.textContent === text);
  if (!ziel) throw new Error(`Option „${text}“ fehlt in „${feld}“`);
  await nutzer.selectOptions(el, ziel);
}

/** Stellt die Art einer neuen Zeile um und gibt den Zeilennamen danach zurueck. */
async function mitArt(nutzer: UserEvent, arten: ReadonlyMap<string, { titel: string }>, art: string, nr: number): Promise<string> {
  const standard = arten.values().next().value?.titel ?? "", titel = arten.get(art)?.titel ?? art;
  if (arten.size > 1 && titel !== standard) {
    const el = await screen.findByLabelText(`${standard} ${nr}: Art`) as HTMLSelectElement;
    await nutzer.selectOptions(el, art);
  }
  return `${titel} ${nr}`;
}

/** Der Text, den die Auswahl „von/nach“ fuer einen Knoten zeigt (wie `DiagrammZeilen` ihn bildet). */
function auswahlText(p: Palette, vorgabe: readonly Knoten[], eigen: readonly Knoten[]): Map<string, string> {
  const titel = (k: Knoten) => p.knoten.get(k.art)?.titel ?? "";
  return new Map([...vorgabe.map((k) => [k.id, k.name.trim() || `${titel(k)} (vorgegeben)`] as const),
    ...eigen.map((k, i) => [k.id, k.name.trim() || `${titel(k)} ${i + 1}${istNamenlos(p, k.art) ? "" : " (ohne Namen)"}`] as const)]);
}

export const DIAGRAMM_STICHPROBE: NeuStichprobe<"diagramm"> = {
  ids: ["M04-957", "M04-958", "M04-959", "M04-871", "M04-872", "M04-873"],
  async bediene(f, nutzer) {
    const p = paletteVon(f.palette), m = leseModell(neuLoesung(f).werte);
    if (!p) throw new Error(`Palette „${f.palette}“ unbekannt`);
    /* `type` liest „[“ und „{“ als Tasten-Syntax – verdoppelt sind sie Zeichen (Wächter „[sonst]“, pruefer 16.12.). */
    const tippe = async (name: string, text: string | undefined) => { if (text) await nutzer.type(await screen.findByLabelText(name), text.replace(/[[{]/g, "$&$&")); };
    for (const [i, k] of m.knoten.entries()) {
      const name = await mitArt(nutzer, p.knoten, k.art, i + 1);
      await tippe(`${name}: Name`, k.name);
      for (const l of p.knoten.get(k.art)?.listen ?? []) for (const [j, e] of (k[l.feld] ?? []).entries()) {
        await tippe(`${name}, ${l.titel} ${j + 1}: Name`, e.name);
        if (e.schluessel) await nutzer.click(await screen.findByLabelText(`${name}, ${l.titel} ${j + 1}: Schlüssel`));
      }
    }
    const text = auswahlText(p, leseModell(f.vorgabe ?? {}).knoten, m.knoten);
    for (const [i, k] of m.kanten.entries()) {
      const name = await mitArt(nutzer, p.kanten, k.art, i + 1);
      await waehle(nutzer, `${name}: von`, text.get(k.von) ?? "");
      await waehle(nutzer, `${name}: nach`, text.get(k.nach) ?? "");
      await tippe(`${name}: Name`, k.name);
      await tippe(`${name}: ${kardTitel(p, k.art)} bei „von“`, k.kard?.[0]);
      await tippe(`${name}: ${kardTitel(p, k.art)} bei „nach“`, k.kard?.[1]);
    }
  },
};
