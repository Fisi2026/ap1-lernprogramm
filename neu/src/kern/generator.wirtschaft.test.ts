/* WiSo/Wirtschaft-Runde 07.12.2026 (pruefer-Befund): der Reiter „Wirtschaft (AP1)“ setzt `wirtschaftNur`.
   Eingestreute Zufallsaufgaben muessen den Schwerpunkt achten; der Rechen-Generator-Schirm (`arten`) nicht. */
import { describe, it, expect } from "vitest";
import { arten, zufallsaufgabe } from "./generator.ts";
import { istWirtschaftsThema } from "./auswahl.ts";
import { GENERATOREN } from "./generatoren.ts";
import { leererStand, type Lernstand } from "./stand";

describe("Zufallsaufgaben im Schwerpunkt Wirtschaft", () => {
  const stand = (extra: Partial<Lernstand>): Lernstand => ({ ...leererStand(), ...extra });

  it("gemessen: keine Generator-Art liegt in WIRTSCHAFT_THEMEN", () => {
    expect(Object.values(GENERATOREN).filter((g) => istWirtschaftsThema(g.modul, g.thema))).toEqual([]);
  });

  it("mit wirtschaftNur wird nichts eingestreut, ohne schon", () => {
    for (let i = 0; i < 20; i++) expect(zufallsaufgabe(stand({ wirtschaftNur: true }))).toBeNull();
    expect(zufallsaufgabe(stand({ wirtschaftNur: false }))).not.toBeNull();
  });

  it("E1 (ODER): Wirtschaft + ein Gebiet mit Generator-Arten streut dessen Arten ein", () => {
    const g = ["A1", "A2", "A3", "A4", "A5", "B1", "B2"].find((x) => arten(stand({ gebiete: [x] })).length > 0)!;
    expect(g).toBeTruthy();
    const erlaubt = arten(stand({ gebiete: [g] }));
    const z = zufallsaufgabe(stand({ wirtschaftNur: true, gebiete: [g] }));
    expect(z).not.toBeNull();
    expect(erlaubt).toContain(z!.generatorArt);
  });

  it("die Artenliste des Rechen-Generators bleibt vom Schwerpunkt unberuehrt", () => {
    expect(arten(stand({ wirtschaftNur: true }))).toEqual(arten(stand({ wirtschaftNur: false })));
  });
});
