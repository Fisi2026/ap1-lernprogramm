/* Bedienung der Feldertabelle: jedes Feld ueber seinen Namen „Spalte, Zeile n“. `ids` fuellt die Leitung bei der Pool-Uebernahme.
   T2: `mehrfach` = Haekchen in der Gruppe des Feldes, `adresse` = erste Loesung tippen; `zeilenFrei` = die n punktstaerksten
   Soll-Zeilen in Tabellen-Reihenfolge (wie `FELDER.loesung`). */
import { screen, within } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";
import type { FrageVon } from "@/daten/typen";
import type { NeuStichprobe } from "./vertrag";

type Frage = FrageVon<"felder">;
type Zelle = Frage["zeilen"][number][number];

async function fuelle(z: Zelle, name: string, nutzer: UserEvent): Promise<void> {
  if (!("art" in z)) return;
  const feld = await screen.findByLabelText(name);
  if (z.art === "auswahl") await nutzer.selectOptions(feld, z.optionen[z.loesungIndex] ?? "");
  else if (z.art === "mehrfach") for (const i of z.loesungIndizes) await nutzer.click(within(feld).getByRole("checkbox", { name: z.optionen[i] ?? "" }));
  else if (z.art === "zahl") await nutzer.type(feld, String(z.loesung[0]).replace(".", ","));
  else if (z.art === "text") await nutzer.type(feld, z.muster);
  else await nutzer.type(feld, z.loesung[0] ?? "");
}
const punkte = (zeile: readonly Zelle[]): number => zeile.reduce((n, z) => n + ("art" in z ? z.punkte : 0), 0);

export const FELDER_STICHPROBE: NeuStichprobe<"felder"> = {
  ids: ["M06-999", "M02-990", "M06-998", "M04-995", "M04-992", "M06-997"],
  async bediene(f, nutzer) {
    const name = (r: number, c: number) => `${f.spalten[c] || `Spalte ${c + 1}`}, Zeile ${r + 1}`;
    if (f.zeilenFrei === true) {
      const wahl = f.zeilen.map((zeile, i) => ({ i, p: punkte(zeile) })).sort((a, b) => b.p - a.p || a.i - b.i)
        .slice(0, f.nennungen ?? 0).map((x) => x.i).sort((a, b) => a - b);
      for (const [r, i] of wahl.entries()) for (const [c, z] of (f.zeilen[i] ?? []).entries()) await fuelle(z, name(r, c), nutzer);
      return;
    }
    for (const [r, zeile] of f.zeilen.entries()) for (const [c, z] of zeile.entries()) await fuelle(z, name(r, c), nutzer);
  },
};
