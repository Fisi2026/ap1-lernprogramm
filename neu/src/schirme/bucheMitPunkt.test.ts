/* A130 WP V5 (Nutzer-Entscheid 10.12.2026 „Bei jedem Treffer“): `bucheMitPunkt` gibt `frageZu` mit, und JEDER
   Schirm, der Pool-Fragen ueber `lernstand.buche` bucht, nutzt es. Sabotage: `frageZu` im Helfer weglassen, oder
   in Tagesserie/Markiert wieder `buche={lernstand.buche}` setzen. */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { frageMitId } from "@/daten/laden";
import { leererStand, type Lernstand } from "@/kern/stand";
import { verbuche } from "@/kern/verbuchen";
import { bucheMitPunkt } from "./bucheMitPunkt";

const JETZT = 1_800_000_000_000;

function mitStand(start: Lernstand) {
  let s = start;
  const buche = (f: Parameters<typeof verbuche>[1], k: boolean, o?: Parameters<typeof verbuche>[3]) => {
    s = verbuche(s, f, k, { heute: JETZT, ...o });
  };
  return { buche, stand: () => s };
}

describe("bucheMitPunkt (WP V5)", () => {
  it("ein Treffer ohne Optionen schreibt der Fehler-Karte desselben Wissenspunkts gut (nur gut/gez)", () => {
    const frage = frageMitId("M05-011")!;
    expect(frage.wissenspunkt?.id).toBe(frageMitId("M05-112")?.wissenspunkt?.id);
    const h = mitStand({ ...leererStand(), fehlerDeck: { "M05-112": { streak: 0, due: 5, seit: 1 } } });
    bucheMitPunkt(h.buche)(frage, true);
    expect(h.stand().fehlerDeck["M05-112"]).toEqual({ streak: 0, due: 5, seit: 1, gut: 1, gez: ["M05-011"] });
  });

  it("mit `deckFuer` bucht das Gegenstueck seine Karte voll (Rhythmus), die andere nur gut/gez", () => {
    const h = mitStand({
      ...leererStand(),
      fehlerDeck: { "M05-101": { streak: 0, due: 5, seit: 1 }, "M05-112": { streak: 0, due: 5, seit: 1 } },
    });
    bucheMitPunkt(h.buche, "M05-101")(frageMitId("M05-011")!, true, { keinFehlerDeck: false });
    expect(h.stand().fehlerDeck["M05-101"]).toMatchObject({ gut: 1, streak: 1 });
    expect(h.stand().fehlerDeck["M05-112"]).toEqual({ streak: 0, due: 5, seit: 1, gut: 1, gez: ["M05-011"] });
  });

  it("Tagesserie, Rundenlauf (Markiert, Fehler-Deck, Kurzübung) und Ueben buchen ueber `bucheMitPunkt`, kein Schirm reicht `lernstand.buche` roh durch", () => {
    const lies = (d: string) => readFileSync(path.resolve(__dirname, d), "utf8");
    for (const d of ["Markiert.tsx", "Fehlerdeck.tsx", "Einstieg.tsx"]) {
      expect(lies(d), d).toMatch(/<Rundenlauf lernstand=/);
      expect(lies(d), d).not.toMatch(/lernstand\.buche/);
    }
    for (const d of ["Tagesserie.tsx", "Rundenlauf.tsx", "Ueben.tsx"]) {
      expect(lies(d), d).toMatch(/bucheMitPunkt\(lernstand\.buche/);
      expect(lies(d), d).not.toMatch(/buche=\{lernstand\.buche\}/);
    }
  });
});
