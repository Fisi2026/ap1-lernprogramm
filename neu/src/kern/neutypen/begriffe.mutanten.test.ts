import { describe, expect, it } from "vitest";
import { istBegriffe, trifftBegriffe } from "./begriffe.ts";

describe("istBegriffe", () => {
  it.each<[unknown, boolean]>([
    [["a"], true], [[["a", "b"]], true], [["a", ["b", "c"]], true],
    [[""], false], [["   "], false], [[5], false], [[null], false], [[{ length: 3 }], false],
    [[["a"]], false], [[[]], false], [[["a", " "]], false], [[["a", 5]], false], [["ok", 5], false],
    [[], false], ["a", false], [{ length: 1 }, false], [undefined, false],
  ])("%j → %s", (x, soll) => expect(istBegriffe(x)).toBe(soll));
});

describe("trifftBegriffe", () => {
  it("alle Pflichtbegriffe noetig", () => {
    expect(trifftBegriffe("Router und Switch", ["Router", "Switch"], "")).toBe(true);
    expect(trifftBegriffe("nur ein Router", ["Router", "Switch"], "")).toBe(false);
    expect(trifftBegriffe("etwas Switch", [["Router", "Switch"]], "")).toBe(true);
  });
  it("ohne Begriffe nie richtig", () => {
    expect(trifftBegriffe("Router", [], "Router")).toBe(false);
    expect(trifftBegriffe("", [], "")).toBe(false);
  });
});
