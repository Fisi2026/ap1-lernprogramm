/* K3 (V1bb, 27.12.2026): Jeder Klick auf „trifft zu“ in der Auswertung bewertete dieselbe Antwort mehrfach neu (gemessen 1,2 bis 1,7 s).
   Dieselbe Liste mit derselben Eingabe und Musterlösung wird nur einmal gerechnet; alles andere schon. */
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type * as begriffe from "./begriffe.ts";
import type * as liste1 from "./punkteliste.ts";

const zaehler = vi.hoisted(() => ({ n: 0 }));
vi.mock("./begriffe.ts", async (orig) => {
  const echt = await orig<typeof begriffe>();
  return { ...echt, trifftBegriffe: (...a: Parameters<typeof echt.trifftBegriffe>) => { zaehler.n++; return echt.trifftBegriffe(...a); } };
});

/* Der Pool laedt die Module schon vor dieser Datei; ohne frisches Laden griffe der Zaehler nicht. */
let PUNKTELISTE: typeof liste1.PUNKTELISTE;
beforeAll(async () => { vi.resetModules(); ({ PUNKTELISTE } = await import("./punkteliste.ts")); });

const liste = () => ({ punkte: [
  { id: "p1", text: "Die Daten werden verschlüsselt.", punkte: 1, begriffe: ["verschlüsselt"] },
  { id: "p2", text: "Es gibt eine Sicherung.", punkte: 1, begriffe: ["Sicherung"] },
] });
const gerechnet = (tu: () => unknown) => { const vor = zaehler.n; tu(); return zaehler.n - vor; };
const A = "Die Daten sind verschlüsselt. Dazu kommt noch Strom.", M = "Muster";

beforeEach(() => { zaehler.n = 0; });

describe("PUNKTELISTE.bewerte merkt sich das Ergebnis", () => {
  it("dieselbe Eingabe rechnet nicht neu und ergibt dasselbe, eine geänderte schon", () => {
    const l = liste();
    const erst = PUNKTELISTE.bewerte(l, A, M);
    expect(zaehler.n).toBeGreaterThan(0);
    expect(erst.map((u) => u.vorschlag)).toEqual([true, false]);
    expect(gerechnet(() => expect(PUNKTELISTE.bewerte(l, A, M)).toEqual(erst))).toBe(0);
    expect(gerechnet(() => expect(PUNKTELISTE.bewerte(l, A + " Es gibt eine Sicherung.", M).map((u) => u.vorschlag)).toEqual([true, true]))).toBeGreaterThan(0);
    expect(gerechnet(() => PUNKTELISTE.bewerte(l, A, "Anderes Muster"))).toBeGreaterThan(0);
    expect(gerechnet(() => PUNKTELISTE.bewerte(liste(), A, M))).toBeGreaterThan(0);
  });

  it("eine Liste von Nennungen und derselbe Text mit Zeilenumbruch bleiben unterscheidbar", () => {
    const l = { ...liste(), nennungen: 1 };
    expect(PUNKTELISTE.bewerte(l, ["Strom\nSicherung ist da"], M)[1]?.vorschlag).toBe(true);
    expect(PUNKTELISTE.bewerte(l, "Strom\nSicherung ist da", M)[1]?.vorschlag).toBe(false);
  });

  it("wer das Ergebnis verändert, verändert das gemerkte nicht", () => {
    const l = liste();
    const erst = PUNKTELISTE.bewerte(l, A, M);
    erst[0]!.vorschlag = false;
    erst.pop();
    expect(PUNKTELISTE.bewerte(l, A, M).map((u) => u.vorschlag)).toEqual([true, false]);
  });

  it("behält je Liste nur die letzten Eingaben", () => {
    const l = liste();
    PUNKTELISTE.bewerte(l, A, M);
    for (let i = 0; i < 20; i++) PUNKTELISTE.bewerte(l, `${A} ${String(i)}`, M);
    expect(gerechnet(() => PUNKTELISTE.bewerte(l, `${A} 19`, M))).toBe(0);
    expect(gerechnet(() => PUNKTELISTE.bewerte(l, A, M))).toBeGreaterThan(0);
  });
});
