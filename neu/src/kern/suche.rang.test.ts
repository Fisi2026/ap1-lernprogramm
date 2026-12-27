/* N9 (26.12.2026): ein einzelnes Zeichen zaehlt nur als ganzes Wort (Kopfkommentar von `suche.ts`), auch neben einem zweiten
   Suchwort. Vorher traf „c backup“ jedes „Cloud Backup“, weil `rang` den Wortanfang vor dem ganzen Wort pruefte. */
import { describe, expect, it } from "vitest";
import { bereite, finde, type Eintrag } from "./suche";

const e = (titel: string, text = ""): Eintrag => ({ quelle: "glossar", key: titel, titel, text, ziel: "", marke: "" });
const treffer = (x: Eintrag, suche: string, notiz?: string) => finde(bereite([x]), suche, notiz === undefined ? undefined : () => notiz).length;

describe("einzelne Zeichen in der Suche", () => {
  it("der Anfang eines Worts reicht nicht: im Titel, im Text und in der Notiz", () => {
    expect(treffer(e("x", "Cloud Backup"), "c backup")).toBe(0);
    expect(treffer(e("Cloud Backup"), "c backup")).toBe(0);
    expect(treffer(e("Backup"), "c backup", "Cloud")).toBe(0);
  });
  it("als ganzes Wort wird es gefunden: im Titel, im Text und in der Notiz", () => {
    expect(treffer(e("x", "Laufwerk C und Backup"), "c backup")).toBe(1);
    expect(treffer(e("Klasse C Netz"), "c netz")).toBe(1);
    expect(treffer(e("Backup"), "c backup", "Laufwerk C")).toBe(1);
  });
});
