/* A160: Ladefehler erkennen und hoechstens einmal je Fassung selbst neu laden. */
import { describe, it, expect } from "vitest";
import { istLadefehler, selbstNeuLaden, NEU_GELADEN_SCHLUESSEL, type KleinSpeicher } from "./ladefehler";

function speicher(): KleinSpeicher & { daten: Map<string, string> } {
  const daten = new Map<string, string>();
  return { daten, getItem: (k) => daten.get(k) ?? null, setItem: (k, v) => { daten.set(k, v); } };
}

describe("istLadefehler", () => {
  it.each([
    ["Failed to fetch dynamically imported module: https://x/assets/Simulation-abc.js", true],
    ["error loading dynamically imported module: https://x/a.js", true],
    ["Importing a module script failed.", true],
    ["Unable to preload CSS for /assets/index-1.css", true],
    ["Sabotage in Frage M03-907", false],
    ["Failed to fetch", false],
    ["", false],
  ])("%s -> %s", (text, soll) => {
    expect(istLadefehler(new Error(text))).toBe(soll);
    expect(istLadefehler(text)).toBe(soll);
  });
  it("kein Error, kein Text -> nein", () => {
    expect(istLadefehler(undefined)).toBe(false);
    expect(istLadefehler({ message: "Failed to fetch dynamically imported module" })).toBe(false);
  });
});

describe("selbstNeuLaden", () => {
  it("einmal je Fassung, danach nicht mehr; neue Fassung darf wieder", () => {
    const s = speicher();
    expect(selbstNeuLaden(s, "2.14.39", false)).toBe(true);
    expect(s.daten.get(NEU_GELADEN_SCHLUESSEL)).toBe("2.14.39");
    expect(selbstNeuLaden(s, "2.14.39", false)).toBe(false);
    expect(selbstNeuLaden(s, "2.14.40", false)).toBe(true);
  });
  it("nie waehrend eines Durchgangs, nie ohne Speicher – und vermerkt dann nichts", () => {
    const s = speicher();
    expect(selbstNeuLaden(s, "2.14.39", true)).toBe(false);
    expect(s.daten.size).toBe(0);
    expect(selbstNeuLaden(null, "2.14.39", false)).toBe(false);
  });
  it("gesperrter Speicher wirft nicht und laedt nicht", () => {
    const kaputt: KleinSpeicher = { getItem: () => { throw new Error("gesperrt"); }, setItem: () => { throw new Error("gesperrt"); } };
    expect(selbstNeuLaden(kaputt, "2.14.39", false)).toBe(false);
  });
});
