/* Große Prüfung K7: zwei Funde aus CR1 – Umbruch am Zeilenende im Kurstext, „gestern“ in Kalendertagen. */
import { describe, it, expect } from "vitest";
import { kbloecke } from "./kursmd.ts";
import { vorWann } from "./herkunfthinweis.ts";

const T = (text: string) => ({ art: "text", text });
const UM = { art: "umbruch" };

describe("Kurstext: zwei Leerzeichen am Zeilenende sind ein Umbruch", () => {
  it("im Absatz; ein Leerzeichen genügt nicht, am Blockende entsteht keiner", () => {
    expect(kbloecke("A) eins  \nB) zwei \nweiter  ")).toEqual([{ art: "absatz", teile: [T("A) eins"), UM, T("B) zwei weiter")] }]);
  });
  it("vor <br> nicht doppelt", () => {
    expect(kbloecke("a  \n<br>b")).toEqual([{ art: "absatz", teile: [T("a"), UM, T("b")] }]);
  });
  it("in Listenpunkten und Zitaten", () => {
    expect(kbloecke("- eins  \n  zwei\n- drei")).toMatchObject([{ art: "liste", punkte: [{ teile: [T("eins"), UM, T("zwei")] }, { teile: [T("drei")] }] }]);
    expect(kbloecke("> eins  \n> zwei\n> drei")).toEqual([{ art: "zitat", zeilen: [[T("eins"), UM, T("zwei drei")]] }]);
  });
});

describe("vorWann zählt Kalendertage", () => {
  const um = (tag: number, stunde: number) => new Date(2026, 11, tag, stunde).getTime();
  it.each([
    [um(22, 23), um(23, 10), "gestern"],
    [um(23, 0), um(23, 23), "heute"],
    [um(21, 23), um(23, 1), "vor 2 Tagen"],
    [um(24, 10), um(23, 10), "heute"],
  ])("%i bis %i: %s", (seit, jetzt, text) => expect(vorWann(seit, jetzt)).toBe(text));
});
