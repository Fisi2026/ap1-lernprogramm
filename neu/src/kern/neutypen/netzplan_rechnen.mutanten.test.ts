import { describe, expect, it, vi } from "vitest";
import {
  elemente, fehlerDerVorgaenge, felderVon, folgeDauer, folgePfad, folgewerte, gleich, gleicheMenge, lerner,
  netzplanTexte, soll, vorgaenge,
} from "./netzplan_rechnen.ts";

/* A166: `netzplan_rechnen.ts` mit werfender Rechnung. ⛔ HIER laden, nicht im Test: sonst laufen alle nachgeladenen Module IN einem
   Test, und Stryker zaehlt ihre statischen Mutanten als „ueberlebt“ statt „ignoriert“ (`vitest.stryker.config.ts`). */
vi.resetModules();
vi.doMock("../generatoren.ts", () => ({ netzplanBerechne: () => { throw new Error("kaputt"); } }));
const kaputt = await import("./netzplan_rechnen.ts");
vi.doUnmock("../generatoren.ts");
vi.resetModules();

const v = (id: string, dauer: number, ...vorgaenger: string[]) => ({ id, dauer, vorgaenger });
/* A(3) → B(2), C(4) → D(1). A 0/3/0/3, B 3/5/5/7 GP2, C 3/7/3/7, D 7/8/7/8. */
const VORGAENGE = [{ ...v("A", 3), name: "Analyse" }, v("B", 2, "A"), v("C", 4, "A"), v("D", 1, "B", "C")];
const ALLE = ["faz", "fez", "saz", "sez", "gp", "fp"];
const FRAGE = {
  vorgaenge: VORGAENGE, abfrage: { felder: ALLE, kritischerPfad: true, projektdauer: true },
  gewichte: { vorgangSonst: 6, kritischerPfad: 2, projektdauer: 1 },
};
const s = () => soll(FRAGE)!;

describe("vorgaenge lesen", () => {
  it.each<[string, unknown]>([
    ["kein Objekt", null], ["Text", "A"], ["id keine Zeichenkette", { id: 1, dauer: 1, vorgaenger: [] }],
    ["dauer keine Zahl", { id: "X", dauer: "1", vorgaenger: [] }], ["vorgaenger keine Liste", { id: "X", dauer: 1, vorgaenger: "A" }],
    ["vorgaenger mit Zahl", { id: "X", dauer: 1, vorgaenger: ["A", 2] }],
  ])("faellt weg: %s", (_n, kaputt) => {
    expect(vorgaenge({ vorgaenge: [kaputt] })).toEqual([]);
  });
  it("ohne Liste gibt es keine Vorgaenge", () => {
    expect(vorgaenge({})).toEqual([]);
  });
  it("Name: fehlt, leer oder kein Text → id; sonst unveraendert; vorgaenger ist eine Kopie", () => {
    const vor = ["A"];
    const aus = vorgaenge({ vorgaenge: [v("A", 1), { ...v("B", 1), name: "  " }, { ...v("C", 1), name: 5 }, { ...v("D", 1), name: " Test " }, { id: "E", dauer: 1, vorgaenger: vor }] });
    expect(aus.map((x) => x.name)).toEqual(["A", "B", "C", " Test ", "E"]);
    expect(aus[4]?.vorgaenger).toEqual(["A"]);
    expect(aus[4]?.vorgaenger).not.toBe(vor);
  });
});

describe("fehlerDerVorgaenge", () => {
  const f = (...liste: unknown[]) => fehlerDerVorgaenge({ vorgaenge: liste });
  it("gueltig, auch wenn der Vorgaenger erst spaeter in der Liste steht", () => {
    expect(f(v("C", 1, "B"), v("B", 1, "A"), v("A", 1))).toEqual([]);
    expect(f(v("A", 0))).toEqual([]);
  });
  it("leer oder keine Liste", () => {
    expect(f()).toEqual(["vorgaenge (mindestens ein Vorgang)"]);
    expect(fehlerDerVorgaenge({ vorgaenge: 3 })).toEqual(["vorgaenge (mindestens ein Vorgang)"]);
  });
  it.each<[string, unknown[], string]>([
    ["unlesbar", [v("A", 1), { id: "B" }], "vorgaenge (je Vorgang id, dauer, vorgaenger)"],
    ["leere id bei einem von zweien", [v("A", 1), v("  ", 1)], "vorgaenge (id eindeutig, nicht leer)"],
    ["doppelte id", [v("A", 1), v("A", 1)], "vorgaenge (id eindeutig, nicht leer)"],
    ["negative Dauer bei einem", [v("A", 1), v("B", -1)], "vorgaenge (dauer ≥ 0)"],
    ["unendliche Dauer", [v("A", Infinity)], "vorgaenge (dauer ≥ 0)"],
    ["unbekannter Vorgaenger", [v("A", 1), v("B", 1, "X")], "vorgaenge (unbekannter Vorgaenger)"],
    ["auf sich selbst", [v("A", 1), v("B", 1, "B")], "vorgaenge (Vorgaenger doppelt oder auf sich selbst)"],
    ["doppelter Vorgaenger", [v("A", 1), v("B", 1, "A", "A")], "vorgaenge (Vorgaenger doppelt oder auf sich selbst)"],
    ["Zyklus", [v("A", 1, "B"), v("B", 1, "A")], "vorgaenge (Zyklus)"],
  ])("%s", (_n, liste, meldung) => {
    expect(f(...liste)).toEqual([meldung]);
  });
});

describe("soll", () => {
  it("rechnet Knoten, Dauer und kritischen Pfad", () => {
    expect(s().projektdauer).toBe(8);
    expect(s().kritisch).toEqual(["A", "C", "D"]);
    expect(s().knoten.get("A")).toEqual({ faz: 0, fez: 3, saz: 0, sez: 3, gp: 0, fp: 0, nachfolger: ["B", "C"] });
  });
  it("Ueberlauf der Dauer: kein Soll", () => {
    expect(soll({ vorgaenge: [v("A", 1e308), v("B", 1e308, "A")] })).toBeNull();
  });
  it("wirft nie: scheitert die Rechnung, gibt es kein Soll", () => {
    expect(kaputt.soll(FRAGE)).toBeNull();
  });
});

describe("vorgegebene und abgefragte Felder", () => {
  it("Vorgegebenes zaehlt nur als Zahl; anderes wird abgefragt", () => {
    const f = { abfrage: { felder: ["faz", "fez"] }, gegeben: { A: { faz: "0", fez: 3 } } };
    expect(felderVon(f, "A")).toEqual(["faz"]);
    expect(felderVon({ ...f, gegeben: { A: 5 } }, "A")).toEqual(["faz", "fez"]);
  });
  it("ohne brauchbare Abfrage keine Felder", () => {
    expect(felderVon({}, "A")).toEqual([]);
    expect(felderVon({ abfrage: { felder: "faz" } }, "A")).toEqual([]);
  });
});

describe("lerner", () => {
  it("liest nur Zahlen und Zahltexte", () => {
    const l = lerner({ felder: { A: { faz: ["5"], fez: Infinity, saz: "  ", sez: 4 } } });
    expect([l.feld("A", "faz"), l.feld("A", "fez"), l.feld("A", "saz"), l.feld("A", "sez"), l.feld("B", "faz")]).toEqual([null, null, null, 4, null]);
  });
  it("Pfad: nur Texte; fehlend oder leer → null", () => {
    expect(lerner({ kritischerPfad: ["A", 5] }).pfad).toEqual(["A"]);
    expect(lerner({ kritischerPfad: [] }).pfad).toBeNull();
    expect(lerner({}).pfad).toBeNull();
  });
});

describe("folgewerte", () => {
  const folge = (id: string, f: Parameters<typeof folgewerte>[4], felder: unknown = {}, frage: object = FRAGE) =>
    folgewerte(frage as typeof FRAGE, s(), lerner({ felder }), id, f);
  it("aus dem Soll: beide GP-Wege und FP", () => {
    expect(folge("B", "gp")).toEqual([2, 2]);
    expect(folge("B", "fp")).toEqual([2]);
    expect(folge("D", "fp")).toEqual([0]);
  });
  it("FP: kleinstes FAZ der Nachfolger aus den eigenen Werten minus eigenes FEZ", () => {
    expect(folge("A", "fp", { B: { faz: "5" }, C: { faz: "4" } })).toEqual([1]);
    expect(folge("B", "fp", { B: { fez: "6" }, D: { faz: "9" } })).toEqual([3]);
  });
  it("FP am Ende: groesstes eigenes FEZ minus eigenes FEZ", () => {
    expect(folge("D", "fp", { C: { fez: "10" } })).toEqual([2]);
  });
  it("Vorgegebenes geht der eigenen Eingabe vor", () => {
    expect(folge("B", "faz", { A: { fez: "99" } }, { ...FRAGE, gegeben: { A: { fez: 3 } } })).toEqual([3]);
  });
  it("unbekannter Vorgang oder Vorgang ohne Soll → keine Werte", () => {
    expect(folge("X", "faz")).toEqual([]);
    expect(folgewerte(FRAGE, { knoten: new Map(), projektdauer: 0, kritisch: [] }, lerner({}), "B", "faz")).toEqual([]);
  });
});

describe("folgePfad und folgeDauer", () => {
  it("ist GP abgefragt, entscheidet das eigene GP", () => {
    expect(folgePfad(FRAGE, s(), lerner({ felder: { C: { gp: "1" } } }))).toEqual(["A", "D"]);
  });
  it("sonst entscheidet SAZ − FAZ", () => {
    const f = { ...FRAGE, abfrage: { felder: ["faz", "saz"] } };
    expect(folgePfad(f, s(), lerner({}))).toEqual(["A", "C", "D"]);
    expect(folgePfad(f, s(), lerner({ felder: { B: { saz: "3" } } }))).toEqual(["A", "B", "C", "D"]);
  });
  it("die Toleranz ist offen: ein Rest von genau 1e-9 ist nicht mehr kritisch", () => {
    expect(folgePfad(FRAGE, s(), lerner({ felder: { A: { gp: 1e-9 } } }))).toEqual(["C", "D"]);
  });
  it("Dauer ist das groesste eigene FEZ", () => {
    expect(folgeDauer(FRAGE, s(), lerner({ felder: { B: { fez: "11" } } }))).toBe(11);
  });
});

describe("Vergleiche", () => {
  it("gleich mit offener Toleranz", () => {
    expect(gleich(0, 1e-9)).toBe(false);
    expect(gleich(0, 5e-10)).toBe(true);
  });
  it("gleicheMenge braucht jedes Element", () => {
    expect(gleicheMenge(["A", "X"], ["A", "B"])).toBe(false);
    expect(gleicheMenge(["B", "A", "A"], ["A", "B"])).toBe(true);
  });
});

describe("elemente und Texte", () => {
  it.each<[unknown]>([["2"], [Infinity], [undefined]])("Gewicht %s zaehlt 0", (g) => {
    const e = elemente({ ...FRAGE, abfrage: { felder: ["faz"], projektdauer: true }, gewichte: { vorgangSonst: g, projektdauer: g } });
    expect(e.map((x) => x.punkte)).toEqual([0, 0, 0, 0, 0]);
  });
  const KLEIN = { vorgaenge: [{ ...v("A", 3), name: "Analyse" }, v("B", 2, "A")], abfrage: { felder: ["fez"], kritischerPfad: true, projektdauer: true } };
  it("Name und Loesung je Element", () => {
    expect([...netzplanTexte(KLEIN)]).toEqual([
      ["A.fez", { name: "FEZ A (Analyse)", loesung: "3" }],
      ["B.fez", { name: "FEZ B", loesung: "5" }],
      ["kritischerPfad", { name: "Kritischer Pfad", loesung: "A → B" }],
      ["projektdauer", { name: "Projektdauer", loesung: "5" }],
    ]);
  });
  it("ohne Soll (Zyklus) steht ein Strich", () => {
    const kaputt = { ...KLEIN, vorgaenge: [v("A", 1, "B"), v("B", 1, "A")] };
    expect([...netzplanTexte(kaputt).values()].map((t) => t.loesung)).toEqual(["–", "–", "–", "–"]);
  });
});
