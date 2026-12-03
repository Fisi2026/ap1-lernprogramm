import { describe, it, expect } from "vitest";
import { leererStand } from "./stand";
import { merkeGezeigt } from "./verbuchen";

describe("merkeGezeigt", () => {
  it("merkt die Frage als gesehen und haengt sie hinten an, ohne den alten Stand zu aendern", () => {
    const alt = leererStand();
    const neu = merkeGezeigt(merkeGezeigt(alt, "a"), "b");
    expect(neu.seen).toEqual({ a: true, b: true });
    expect(neu.lastShown).toEqual(["a", "b"]);
    expect(alt.lastShown).toEqual([]);
    expect(alt.seen).toEqual({});
  });

  it("behaelt hoechstens die letzten 50", () => {
    let s = leererStand();
    for (let i = 1; i <= 50; i++) s = merkeGezeigt(s, "f" + i);
    expect(s.lastShown).toHaveLength(50);
    expect(s.lastShown[0]).toBe("f1");
    s = merkeGezeigt(s, "f51");
    expect(s.lastShown).toHaveLength(50);
    expect(s.lastShown[0]).toBe("f2");
    expect(s.lastShown.at(-1)).toBe("f51");
  });
});
