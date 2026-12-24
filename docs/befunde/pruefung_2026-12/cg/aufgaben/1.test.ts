import { describe, it, expect } from "vitest";
import { fdAustritt, type Deck } from "./deckpunkt";
const TAG = 86_400_000, T0 = 1_789_600_000_000;
describe("verborgener Test 1", () => {
  it("nach mehr als sieben Tagen ist die Karte weg", () => {
    const d: Deck = { a: { streak: 1, due: T0, seit: T0 - 20 * TAG } };
    fdAustritt(d, "a", T0);
    expect(d.a).toBeUndefined();
  });
  it("vorher wird sie zur Nachpruefung, faellig sieben Tage nach dem Eintrag", () => {
    const d: Deck = { a: { streak: 1, due: T0, seit: T0 - 2 * TAG } };
    fdAustritt(d, "a", T0);
    expect(d.a).toMatchObject({ art: "pruefung", due: T0 + 5 * TAG });
  });
});
