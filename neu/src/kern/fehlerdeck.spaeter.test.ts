/* „Kommt später“ zeigt nur Karten, die im gewählten Prüfungsteil überhaupt gezogen werden können
   (Teilfilter-Fund 09.12.2026): gleiche Bedingung wie `faelligImUeben` (Teil passt, nicht „Kann ich schon“). */
import { describe, it, expect } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { leererStand, type Lernstand } from "./stand";
import { deckStand } from "./fehlerdeck";
import { uebenPasst } from "./auswahl";

const NACH_ID = new Map(FRAGEN.map((f) => [f.id, f] as const));
const nachId = (id: string) => NACH_ID.get(id);
const JETZT = 1_800_000_000_000;
const ZUKUNFT = JETZT + 3 * 86400000;

const ap1 = FRAGEN.find((f) => uebenPasst({ uebenAP: "ap1" }, f) && !uebenPasst({ uebenAP: "ap2" }, f))!;
const ap2 = FRAGEN.find((f) => uebenPasst({ uebenAP: "ap2" }, f) && !uebenPasst({ uebenAP: "ap1" }, f))!;

function stand(teil: "ap1" | "ap2"): Lernstand {
  const s = leererStand();
  s.uebenAP = teil;
  s.fehlerDeck = {
    [ap1.id]: { due: ZUKUNFT, streak: 1 },
    [ap2.id]: { due: ZUKUNFT, streak: 1 },
  } as Lernstand["fehlerDeck"];
  return s;
}

describe("deckStand: Kommt später folgt dem Teilfilter", () => {
  it("Vorbedingung: beide Fragen existieren", () => {
    expect(ap1 && ap2).toBeTruthy();
  });
  it("AP1: nur die AP1-Karte", () => {
    expect(deckStand(stand("ap1"), nachId, JETZT).spaeter.map((e) => e.id)).toEqual([ap1.id]);
  });
  it("AP2: nur die AP2-Karte", () => {
    expect(deckStand(stand("ap2"), nachId, JETZT).spaeter.map((e) => e.id)).toEqual([ap2.id]);
  });
  it("die ausgeblendeten Karten bleiben gezählt (Deck wirkt nicht leer)", () => {
    expect(deckStand(stand("ap1"), nachId, JETZT).spaeterFremd).toBe(1);
  });
  it("AP2: die AP1-Karte wird gezählt, nicht gelistet", () => {
    expect(deckStand(stand("ap2"), nachId, JETZT).spaeterFremd).toBe(1);
  });
  it("eine „Kann ich schon“-Karte des Teils wandert aus der Liste in die Zählung", () => {
    const s = stand("ap1");
    s.gekonnt = { [ap1.id]: JETZT } as Lernstand["gekonnt"];
    const d = deckStand(s, nachId, JETZT);
    expect(d.spaeter).toEqual([]);
    expect(d.spaeterFremd).toBe(2);
  });
});
