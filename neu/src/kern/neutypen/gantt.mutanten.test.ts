import { describe, expect, it, vi } from "vitest";
import { achse, GANTT, gegebene, lerner, soll } from "./gantt.ts";

/* A166: `gantt.ts` mit werfender Rechnung. ⛔ HIER laden, nicht im Test: sonst laufen alle nachgeladenen Module IN einem
   Test, und Stryker zaehlt ihre statischen Mutanten als „ueberlebt“ statt „ignoriert“ (`vitest.stryker.config.ts`). */
vi.resetModules();
vi.doMock("../generatoren.ts", () => ({ ganttBerechne: () => { throw new Error("kaputt"); } }));
const kaputt = await import("./gantt.ts");
vi.doUnmock("../generatoren.ts");
vi.resetModules();

type F = Record<string, unknown>;
const v = (id: string, dauer: number, ...vorgaenger: string[]) => ({ id, name: id, dauer, vorgaenger });
/* A 1–3, B 4–5, C 4–7, D 8–8. */
const VORGAENGE = [v("A", 3), v("B", 2, "A"), v("C", 4, "A"), v("D", 1, "B", "C")];
const FRAGE = {
  zeitachse: { von: 1, bis: 8, einheit: "Tag" }, vorgaenge: VORGAENGE,
  abfrage: { balken: true, abhaengigkeiten: true }, gewichte: { balken: 1, abhaengigkeit: 1 },
};
const ZYKLUS = { ...FRAGE, vorgaenge: [v("A", 1, "B"), v("B", 1, "A")] };
const befunde = (f: F): string[] => {
  const aus: string[] = [];
  GANTT.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const urteil = (werte: unknown, id: string, frage: F = FRAGE) => GANTT.bewerte(frage, werte).find((u) => u.id === id);
const zeit = (start: unknown, ende: unknown) => ({ start, ende });

describe("gantt – lesen", () => {
  it("Achse: Grundwerte fuer Fehlendes und Unbrauchbares, gedeckelt", () => {
    const grund = { von: 1, bis: 1, einheit: "Tag" };
    expect(achse({})).toEqual(grund);
    expect(achse({ zeitachse: { von: Infinity, bis: Infinity, einheit: 3 } })).toEqual(grund);
    expect(achse({ zeitachse: { von: "3", bis: "9" } })).toEqual(grund);
    expect(achse({ zeitachse: { von: 0, bis: 999, einheit: "Woche" } })).toEqual({ von: 0, bis: 366, einheit: "Woche" });
  });
  it("gegeben: nur Texte", () => {
    expect([...gegebene({ gegeben: ["A", 5] })]).toEqual(["A"]);
    expect([...gegebene({})]).toEqual([]);
  });
  it("angekreuzte Vorgaenger: ohne Doppel, ohne sich selbst und Unbekannte", () => {
    expect(lerner(FRAGE, { vorgaenger: { B: ["A", "A", "B", "X", 5] } }).vorgaenger("B")).toEqual(["A"]);
  });
  it("Zeiten: nur Zahlen und Zahltexte", () => {
    const l = lerner(FRAGE, { zeiten: { B: zeit(["4"], Infinity) } });
    expect([l.start("B"), l.ende("B")]).toEqual([null, null]);
  });
});

describe("gantt – soll und Punkte", () => {
  it("366 Tage sind erlaubt, ein Vorgang mit Dauer 0 macht alles ungueltig", () => {
    expect(soll({ vorgaenge: [v("A", 366)] })?.get("A")).toEqual({ start: 1, ende: 366 });
    expect(soll({ vorgaenge: [v("A", 1), v("B", 0)] })).toBeNull();
  });
  it("wirft nie: scheitert die Rechnung, gibt es kein Soll", () => {
    expect(kaputt.soll(FRAGE)).toBeNull();
  });
  it.each<[unknown]>([[0.3], ["1"]])("Gewicht %s zaehlt 0", (g) => {
    expect(urteil({}, "B.balken", { ...FRAGE, gewichte: { balken: g } })?.punkte).toBe(0);
  });
  it("ohne Soll ist jedes Element sicher falsch", () => {
    expect(urteil({}, "A.balken", ZYKLUS)).toEqual({ id: "A.balken", punkte: 1, sicher: true, vorschlag: false });
  });
});

describe("gantt – Urteile", () => {
  it("ein nicht angekreuztes Paar ist falsch", () => {
    expect(urteil({}, "B.nach.A")?.vorschlag).toBe(false);
  });
  it("ein Balken mit nur einem Wert ist falsch", () => {
    expect(urteil({ zeiten: { B: { start: "4" } } }, "B.balken")?.vorschlag).toBe(false);
    expect(urteil({ zeiten: { B: { ende: "5" } } }, "B.balken")?.vorschlag).toBe(false);
  });
  it("ein falsches Kreuz hebt nur richtige Kreuze auf, nicht fehlende", () => {
    expect(urteil({ vorgaenger: { D: ["B", "A"] } }, "D.nach.B")?.vorschlag).toBe(false);
  });
  it("ein Vorgang ohne Vorgaenger folgt auch aus falsch angekreuzten nicht", () => {
    const werte = { zeiten: { A: zeit("6", "8"), B: zeit("4", "5") }, vorgaenger: { A: ["B"] } };
    expect(urteil(werte, "A.balken")?.vorschlag).toBe(false);
  });
  it("von einem vorgegebenen Vorgaenger zaehlt das Soll, nicht die eigene Eingabe", () => {
    const werte = { zeiten: { A: zeit("3", "5"), B: zeit("6", "7") }, vorgaenger: { B: ["A"] } };
    expect(urteil(werte, "B.balken", { ...FRAGE, gegeben: ["A"] })?.vorschlag).toBe(false);
    expect(urteil(werte, "B.balken")?.vorschlag).toBe(true);
  });
});

describe("gantt – falsche Antwort", () => {
  it("leert die Zeile des ersten Paares und laesst die anderen", () => {
    const f = { ...FRAGE, abfrage: { balken: false, abhaengigkeiten: true } };
    expect(GANTT.falsch(f)).toEqual({ vorgaenger: { B: [], C: ["A"], D: ["B", "C"] } });
  });
  it("setzt den ersten Balken auf Tag 1000", () => {
    const f = { ...FRAGE, abfrage: { balken: true } };
    expect((GANTT.falsch(f) as { zeiten: F }).zeiten.A).toEqual({ start: "1000", ende: "1000" });
  });
  it("ohne Elemente bleibt das Muster; ohne Soll gibt es keine", () => {
    expect(GANTT.falsch({ ...FRAGE, abfrage: {} })).toEqual({});
    expect(GANTT.falsch(ZYKLUS)).toBeUndefined();
  });
});

describe("gantt – pruefe meldet genau", () => {
  it("die Grundfrage ist gueltig, auch wenn die Achse genau am Projektende aufhoert", () => {
    expect(befunde(FRAGE)).toEqual([]);
  });
  it("Dauer und Rechenbarkeit", () => {
    const b = befunde({ ...FRAGE, vorgaenge: [v("A", 1), v("B", 0)] });
    expect(b).toContain("vorgaenge (dauer ganze Zahl von 1 bis 366)");
    expect(b).toContain("vorgaenge (nicht rechenbar)");
  });
  it("Abfrage", () => {
    expect(befunde({ ...FRAGE, abfrage: undefined })).toContain("abfrage");
    const b = befunde({ ...FRAGE, abfrage: { balken: "ja", abhaengigkeiten: 1 } });
    expect(b).toContain("abfrage.balken (Wahrheitswert)");
    expect(b).toContain("abfrage.abhaengigkeiten (Wahrheitswert)");
  });
  const achseMit = (a: F, vorgaenge = VORGAENGE) =>
    befunde({ ...FRAGE, vorgaenge, zeitachse: { ...FRAGE.zeitachse, ...a } }).filter((x) => x.startsWith("zeitachse"));
  it("Achse: von und Einheit", () => {
    expect(achseMit({ von: 2 })).toEqual(["zeitachse.von (0 oder 1)"]);
    expect(achseMit({ einheit: " " })).toEqual(["zeitachse.einheit (nicht leer)"]);
  });
  it("Achse: bis ist eine ganze Zahl von 1 bis 366", () => {
    const falsch = ["zeitachse.bis (ganze Zahl bis 366)"];
    expect(achseMit({ bis: 8.5 })).toEqual(falsch);
    expect(achseMit({ bis: "10" })).toEqual(falsch);
    expect(achseMit({ bis: 366 })).toEqual([]);
    expect(achseMit({ bis: 1 }, [v("A", 1)])).toEqual([]);
    expect(achseMit({ bis: 0 }, [v("A", 1)])).toContain(falsch[0]);
    expect(achseMit({ bis: 900 })).toEqual(falsch);
  });
  it("Gewichte", () => {
    expect(befunde({ ...FRAGE, gewichte: { ...FRAGE.gewichte, x: 1 } })).toEqual(["gewichte (nur balken und abhaengigkeit)"]);
    const f = { ...FRAGE, abfrage: { balken: false, abhaengigkeiten: true } };
    expect(befunde(f)).toEqual(["gewichte.balken (> 0, Vielfaches von 0,5, genau wenn abgefragt)"]);
  });
});
