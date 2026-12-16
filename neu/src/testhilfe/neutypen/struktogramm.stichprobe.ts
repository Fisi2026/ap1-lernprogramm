/* Bedienung des Struktogramms: Block fuer Block einfuegen, Text waehlen, an seinen Platz schieben – Vorgegebenes bleibt
   stehen. `ids` fuellt die Leitung bei der Pool-Uebernahme. */
import { screen } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";
import { ARTEN, leseSoll, norm, type Knoten, type SollKnoten } from "@/kern/neutypen/struktogramm_baum";
import { startBaum, vorsatz } from "@/kern/neutypen/struktogramm_bearbeiten";
import type { NeuStichprobe } from "./vertrag";

interface Ort { name: string; vor: string }

async function setzeBlock(nutzer: UserEvent, s: SollKnoten, ort: Ort, nummer: string, bausteine: readonly string[]) {
  await nutzer.selectOptions(await screen.findByLabelText("Einfügen in"), ort.name);
  if (s.art !== "fall") await nutzer.selectOptions(screen.getByLabelText("Art des neuen Blocks"), ARTEN.get(s.art)?.titel ?? "");
  await nutzer.click(screen.getByRole("button", { name: "Einfügen" }));
  if (bausteine.includes(s.text)) await nutzer.selectOptions(screen.getByLabelText(`Baustein, Block ${nummer}`), s.text);
  else await nutzer.type(screen.getByLabelText(`Eigener Text, Block ${nummer}`), s.text);
}

/** `ist` ist das Spiegelbild dessen, was in der Eingabe an dieser Stelle steht. */
async function fuelle(nutzer: UserEvent, soll: readonly SollKnoten[], ist: Knoten[], ort: Ort, bausteine: readonly string[]) {
  for (const [i, s] of soll.entries()) {
    let da = ist[i];
    if (!da || da.art !== s.art || norm(da.text) !== norm(s.text)) {
      await setzeBlock(nutzer, s, ort, ort.vor + (ist.length + 1), bausteine);
      for (let p = ist.length; p > i; p--) await nutzer.click(screen.getByRole("button", { name: `Block ${ort.vor}${p + 1} nach oben` }));
      da = { art: s.art, text: s.text, zweige: s.zweige.map(() => []) };
      ist.splice(i, 0, da);
    }
    const nummer = ort.vor + (i + 1);
    for (const [j, z] of s.zweige.entries()) {
      const unter = { name: `Block ${nummer}: ${ARTEN.get(s.art)?.zweige[j]?.[1]}`, vor: vorsatz(nummer, s.art, j) };
      await fuelle(nutzer, z, da.zweige[j] ?? [], unter, bausteine);
    }
  }
}

export const STRUKTOGRAMM_STICHPROBE: NeuStichprobe<"struktogramm"> = {
  ids: ["M04-973", "M04-974", "M05-973"],
  bediene: (f, nutzer) =>
    fuelle(nutzer, leseSoll(f.soll) ?? [], startBaum(f.vorgabe), { name: "Oberste Ebene", vor: "" }, f.bausteine),
};
