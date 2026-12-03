/* „Kann ich schon“ – Randfaelle aus dem Mutationstest (A74/N44, 03.12.2026, kern/gekonnt.ts):
   Tag der Buchung aus `jetzt`, Reihenfolge nach Zeitpunkt auch bei Werten in fremder Form,
   und der Praefix `GEN:` als einzige Tuer zu den Rechenaufgaben-Arten. */
import { describe, it, expect } from "vitest";
import { FRAGEN, frageMitId } from "@/daten/laden";
import { leererStand, type Lernstand } from "./stand";
import { tagVon } from "./tagesserie";
import { GENERATOREN } from "./generatoren.ts";
import { ueberspringe, gekonnteIds, gekonnteArten, verwaisteGekonnte, genSchluessel, istArtGekonnt } from "./gekonnt";

const nachId = (id: string) => frageMitId(id);
const [A, B, C] = Object.keys(GENERATOREN) as [string, string, string];
const mit = (gekonnt: Record<string, unknown>): Lernstand => ({ ...leererStand(), gekonnt } as Lernstand);

describe("ueberspringe bucht am Tag von `jetzt`, nicht am Tag der Uhr", () => {
  it("Tageszaehler unter tagVon(jetzt)", () => {
    const f = FRAGEN[0]!;
    const frueher = Date.UTC(2020, 0, 15, 12, 0, 0);
    expect(Object.keys(ueberspringe(leererStand(), f, f.id, frueher).dailyCounts)).toEqual([tagVon(frueher)]);
  });
});

describe("Reihenfolge: zuletzt ausgeblendet zuerst, ein Wert in fremder Form zaehlt als 0", () => {
  it("gekonnteIds: Text-Wert sortiert hinter jeden Zeitpunkt", () => {
    const [x, y] = FRAGEN;
    expect(gekonnteIds(mit({ [x!.id]: "999", [y!.id]: 5 }), nachId)).toEqual([y!.id, x!.id]);
  });
  it("gekonnteArten: drei Arten nach Zeitpunkt absteigend, nicht nach Einfuegereihenfolge", () => {
    const s = mit({ [genSchluessel(A)]: 1, [genSchluessel(B)]: 3, [genSchluessel(C)]: 2 });
    expect(gekonnteArten(s)).toEqual([B, C, A]);
  });
  it("gekonnteArten: Text-Wert sortiert hinter jeden Zeitpunkt", () => {
    expect(gekonnteArten(mit({ [genSchluessel(A)]: "999", [genSchluessel(B)]: 5 }))).toEqual([B, A]);
  });
});

describe("Feld gekonnt fehlt oder hat fremde Form: wie leer", () => {
  it("ohne Feld: nichts gekonnt, nichts verwaist", () => {
    const s = { ...leererStand() } as Record<string, unknown>;
    delete s.gekonnt;
    const t = s as unknown as Lernstand;
    expect(gekonnteArten(t)).toEqual([]);
    expect(verwaisteGekonnte(t, nachId)).toEqual([]);
    expect(istArtGekonnt(t, A)).toBe(false);
  });
  it("Text statt Objekt: seine Zeichen-Indizes sind keine Eintraege", () => {
    const t = { ...leererStand(), gekonnt: "abc" } as unknown as Lernstand;
    expect(verwaisteGekonnte(t, nachId)).toEqual([]);
    expect(gekonnteIds(t, nachId)).toEqual([]);
  });
});

describe("Nur der Praefix GEN: macht einen Schluessel zur Rechenaufgaben-Art", () => {
  it("genSchluessel setzt genau GEN: davor", () => {
    expect(genSchluessel(A)).toBe("GEN:" + A);
  });
  it("Artname ohne Praefix ist keine Art, sondern verwaist", () => {
    const s = mit({ [A]: 1 });
    expect(gekonnteArten(s)).toEqual([]);
    expect(verwaisteGekonnte(s, nachId)).toEqual([A]);
    expect(istArtGekonnt(s, A)).toBe(false);
  });
  it("fremder Praefix gleicher Laenge vor einem Artnamen ist keine Art", () => {
    const s = mit({ ["XYZ:" + A]: 1 });
    expect(gekonnteArten(s)).toEqual([]);
    expect(verwaisteGekonnte(s, nachId)).toEqual(["XYZ:" + A]);
  });
});
