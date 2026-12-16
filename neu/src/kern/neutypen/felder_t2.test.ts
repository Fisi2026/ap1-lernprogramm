/* T2 (16.12.2026, PLAN_IHK_TYPEN 4.2): mehrfach, adresse, zeilenFrei – richtig, falsch, gleichwertig anders, leer, kaputt. */
import { describe, expect, it } from "vitest";
import { FELDER } from "./felder.ts";
import { normAdresse } from "./felder_adresse.ts";
import { MAX_FREI, zuordnung } from "./felder_zuordnung.ts";
import { neuFalsch, neuGrade, neuLoesung, neuMaximum, neuUrteile } from "./register.ts";
import { anteil } from "./vorschlag.ts";

const befunde = (f: Record<string, unknown>): string[] => {
  const aus: string[] = [];
  FELDER.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); });
  return aus;
};
const fest = (z: Record<string, unknown>) => ({ typ: "felder", spalten: ["A", "B"], zeilen: [[{ fest: "x" }, z]] });
const urteil = (z: Record<string, unknown>, wert: unknown) => neuUrteile(fest(z), { werte: { f: wert } })[0];

describe("normAdresse", () => {
  it.each([
    ["ipv4", " 192.168.010.001 ", "192.168.10.1"], ["ipv4", "0.0.0.0", "0.0.0.0"], ["ipv4", "256.1.1.1", null], ["ipv4", "1.2.3", null],
    ["ipv4", "1.2.3.4.5", null], ["ipv4", "10.0.0.0/8", null], ["ipv4", "1.2.3.4x", null], ["ipv4", "1234.1.1.1", null],
    ["ipv6", "2001:DB8::1", "2001:db8:0:0:0:0:0:1"], ["ipv6", "2001:0db8:0000:0000:0000:0000:0000:0001", "2001:db8:0:0:0:0:0:1"],
    ["ipv6", "::", "0:0:0:0:0:0:0:0"], ["ipv6", "fe80::", "fe80:0:0:0:0:0:0:0"], ["ipv6", "::ffff:192.168.0.1", "0:0:0:0:0:ffff:c0a8:1"],
    ["ipv6", "1::2::3", null], ["ipv6", "1:2:3:4:5:6:7", null], ["ipv6", "1:2:3:4:5:6:7:8:9", null], ["ipv6", "1:2:3:4::5:6:7:8", null],
    ["ipv6", "12345::", null], ["ipv6", "g::1", null], [":::", ":::", null], ["ipv6", ":::", null], ["ipv6", "1.2.3.4", null], ["ipv6", "1.2.3.4::1", null], ["ipv6", "1.2.3.4::", null], ["ipv6", "1:2:3:4:5:6:1.2.3.4", "1:2:3:4:5:6:102:304"],
    ["cidr", "10.0.0.0 / 8", "10.0.0.0/8"], ["cidr", "192.168.1.0/24", "192.168.1.0/24"], ["cidr", "1.2.3.4/33", null], ["cidr", "1.2.3.4/024", null],
    ["cidr", "2001:db8::/32", "2001:db8:0:0:0:0:0:0/32"], ["cidr", "2001:db8::/129", null], ["cidr", "1.2.3.4", null], ["cidr", "/24", null],
    ["mac", "00-1A-2b-3C-4d-5E", "00:1a:2b:3c:4d:5e"], ["mac", "001a.2b3c.4d5e", "00:1a:2b:3c:4d:5e"], ["mac", "001A2B3C4D5E", "00:1a:2b:3c:4d:5e"],
    ["mac", "00:1a-2b:3c:4d:5e", null], ["mac", "00:1a:2b:3c:4d", null], ["mac", "00:1a:2b:3c:4d:5g", null],
    ["port", "443", "443"], ["port", "0443", "443"], ["port", "65535", "65535"], ["port", "65536", null], ["port", "4 43", "443"], ["port", "-1", null], ["port", "1e3", null],
  ])("%s „%s“ → %s", (format, ein, aus) => expect(normAdresse(format, ein)).toBe(aus));
  it("Kaputtes ist null", () => {
    expect(normAdresse("ipv4", 1)).toBeNull();
    expect(normAdresse("ipv4", "  ")).toBeNull();
    expect(normAdresse("x", "1.2.3.4")).toBeNull();
  });
});

describe("adresse", () => {
  const ok = { id: "f", art: "adresse", punkte: 1, format: "ipv6", loesung: ["2001:db8::1", "fe80::1"] };
  it("gleichwertige Schreibweise richtig, andere Adresse falsch, beides sicher", () => {
    expect(befunde(fest(ok))).toEqual([]);
    expect(urteil(ok, "2001:0DB8:0:0::1")).toMatchObject({ vorschlag: true, sicher: true });
    expect(urteil(ok, "FE80::0001")).toMatchObject({ vorschlag: true, sicher: true });
    expect(urteil(ok, "2001:db8::2")).toMatchObject({ vorschlag: false, sicher: true });
    expect(urteil(ok, "Adresse 2001:db8::1")).toMatchObject({ vorschlag: false, sicher: true });
    expect(urteil(ok, "")).toMatchObject({ vorschlag: false, sicher: true });
    expect(urteil(ok, 5)).toMatchObject({ vorschlag: false, sicher: true });
  });
  it("prueft Format und Loesungen", () => {
    for (const x of [{ format: "ipx" }, { format: undefined }, { loesung: [] }, { loesung: ["1.2.3.4"] }, { loesung: "fe80::1" }])
      expect(befunde(fest({ ...ok, ...x })), JSON.stringify(x)).toHaveLength(1);
    expect(befunde(fest({ ...ok, format: "port", loesung: ["443", "0443"] }))).toEqual([]);
  });
});

describe("mehrfach", () => {
  const ok = { id: "f", art: "mehrfach", punkte: 2, optionen: ["A", "B", "C", "D"], loesungIndizes: [2, 0] };
  it("nur die genaue Menge zaehlt, Reihenfolge und Doppelte nicht", () => {
    expect(befunde(fest(ok))).toEqual([]);
    expect(urteil(ok, [0, 2])).toMatchObject({ vorschlag: true, sicher: true });
    expect(urteil(ok, [2, 0, 2])).toMatchObject({ vorschlag: true, sicher: true });
    expect(urteil(ok, [0])).toMatchObject({ vorschlag: false, sicher: true });
    expect(urteil(ok, [0, 1, 2])).toMatchObject({ vorschlag: false, sicher: true });
    for (const leer of [[], "0,2", ["0"], [0.5], undefined]) expect(urteil(ok, leer)).toMatchObject({ vorschlag: false, sicher: true });
  });
  it("prueft optionen und loesungIndizes", () => {
    for (const x of [{ optionen: ["A"] }, { optionen: ["A", "A"] }, { loesungIndizes: [] }, { loesungIndizes: [0, 0] }, { loesungIndizes: [4] },
      { loesungIndizes: [-1] }, { loesungIndizes: [0.5] }, { loesungIndizes: 0 }])
      expect(befunde(fest({ ...ok, ...x })), JSON.stringify(x)).toHaveLength(1);
  });
  it("falsch ist nie leer und nie die Loesung", () => {
    for (const l of [[0], [1], [0, 1], [3]]) {
      const f = fest({ ...ok, loesungIndizes: l });
      const w = neuFalsch(f).werte;
      expect(neuUrteile(f, { werte: w })[0]?.vorschlag).toBe(false);
      expect(Object.values(w as Record<string, number[]>)[0]?.length).toBeGreaterThan(0);
      expect(neuGrade(f, neuLoesung(f))).toBe(true);
    }
  });
});

const FREI = {
  typ: "felder", spalten: ["Maßnahme", "Port"], zeilenFrei: true, nennungen: 2, zeilen: [
    [{ id: "m1", art: "text", punkte: 1, begriffe: ["Firewall"], muster: "Firewall" }, { id: "p1", art: "adresse", punkte: 1, format: "port", loesung: ["443"] }],
    [{ id: "m2", art: "text", punkte: 1, begriffe: ["VPN"], muster: "VPN" }, { id: "p2", art: "adresse", punkte: 1, format: "port", loesung: ["1194"] }],
    [{ id: "m3", art: "text", punkte: 2, begriffe: ["Verschlüsselung"], muster: "Verschlüsselung" }, { id: "p3", art: "adresse", punkte: 1, format: "port", loesung: ["22"] }],
  ],
};
const ids = (u: ReturnType<typeof neuUrteile>, nur: (x: (typeof u)[number]) => boolean) => u.filter(nur).map((x) => x.id);

describe("zeilenFrei", () => {
  it("Maximum = n punktstaerkste Zeilen; Musterantwort erreicht es, falsche nicht; Frage unveraendert", () => {
    const vorher = JSON.stringify(FREI);
    expect(befunde(FREI)).toEqual([]);
    expect(neuMaximum(FREI)).toBe(5);
    expect(neuLoesung(FREI).werte).toEqual({ zeilen: [{ 0: "Firewall", 1: "443" }, { 0: "Verschlüsselung", 1: "22" }] });
    expect(neuGrade(FREI, neuLoesung(FREI))).toBe(true);
    expect(neuGrade(FREI, neuFalsch(FREI))).toBe(false);
    expect(JSON.stringify(FREI)).toBe(vorher);
  });
  it("jede Lerner-Zeile findet ihre Soll-Zeile, egal in welcher Reihenfolge", () => {
    const u = neuUrteile(FREI, { werte: { zeilen: [{ 1: "1194", 0: "VPN-Tunnel" }, { 0: "Firewall", 1: "443" }] } });
    expect(ids(u, (x) => x.vorschlag)).toEqual(["m1", "p1", "m2", "p2"]);
    expect(u.find((x) => x.id === "m2")?.grund).toBe("zu deiner Zeile 1");
    expect(u.find((x) => x.id === "m3")?.grund).toBeUndefined();
    expect(anteil(u, { m1: true, m2: true }, neuMaximum(FREI))).toBe(0.8);
  });
  it("dieselbe Nennung zweimal zaehlt einmal; eine Zeile ueber n hinaus zaehlt nicht", () => {
    const zweimal = neuUrteile(FREI, { werte: { zeilen: [{ 0: "Firewall", 1: "443" }, { 0: "Firewall", 1: "443" }] } });
    expect(ids(zweimal, (x) => x.vorschlag)).toEqual(["m1", "p1"]);
    const drei = neuUrteile(FREI, { werte: { zeilen: [{ 0: "x" }, { 0: "y" }, { 0: "VPN", 1: "1194" }] } });
    expect(ids(drei, (x) => x.vorschlag)).toEqual([]);
  });
  it("Zuordnung nach Punkten: die Zeile mit mehr Treffern gewinnt", () => {
    /* Lerner-Zeile 1 trifft Port 22 (Zeile 3), Lerner-Zeile 2 trifft Text und Port von Zeile 3 – Zeile 3 geht an Lerner-Zeile 2. */
    const u = neuUrteile(FREI, { werte: { zeilen: [{ 0: "Firewall", 1: "22" }, { 0: "Verschlüsselung", 1: "22" }] } });
    expect(ids(u, (x) => x.vorschlag)).toEqual(["m1", "m3", "p3"]);
  });
  it("falsch ist sicher falsch, auch wenn die Zuordnung ueber Kreuz gehen koennte (pruefer 16.12.)", () => {
    const wahl = (i: number) => ({ id: "w" + i, art: "auswahl", punkte: 1, optionen: ["a", "b"], loesungIndex: i });
    const zahl = (id: string, l: number) => ({ id, art: "zahl", punkte: 1, loesung: [l] });
    for (const f of [
      { ...FREI, zeilen: [[wahl(0)], [wahl(1)]], spalten: ["W"] },
      { ...FREI, zeilen: [[zahl("a", 1)], [zahl("b", 9)]], spalten: ["Z"] },
    ]) {
      expect(befunde(f)).toEqual([]);
      expect(neuGrade(f, neuFalsch(f))).toBe(false);
      expect(neuUrteile(f, neuFalsch(f)).every((u) => !u.vorschlag)).toBe(true);
      expect(neuGrade(f, neuLoesung(f))).toBe(true);
    }
  });
  it("eine Zeile ohne Treffer geht an die punktstaerkste freie Soll-Zeile (pruefer 16.12.)", () => {
    const f = { ...FREI, nennungen: 1 };
    const u = neuUrteile(f, { werte: { zeilen: [{ 0: "Zugangskontrolle" }] } });
    expect(u.find((x) => x.id === "m3")?.grund).toBe("zu deiner Zeile 1");
    expect(anteil(u, { m3: true }, neuMaximum(f))).toBeCloseTo(2 / 3);   // Text 2 von 3 P. der Zeile, Port leer
  });
  it("leer und kaputt: alles sicher falsch, ohne Grund", () => {
    for (const w of [undefined, {}, { zeilen: 5 }, { zeilen: [null, {}] }, { zeilen: [{ 0: " ", 1: "" }] }]) {
      const u = neuUrteile(FREI, { werte: w });
      expect(u).toHaveLength(6);
      expect(u.every((x) => !x.vorschlag && x.sicher && x.grund === undefined)).toBe(true);
    }
  });
  it("prueft nennungen und gleiche Spalten", () => {
    expect(befunde({ ...FREI, nennungen: 4 })).toHaveLength(1);
    expect(befunde({ ...FREI, nennungen: 0 })[0]).toMatch(/^nennungen/);
    expect(befunde({ ...FREI, nennungen: undefined })[0]).toMatch(/^nennungen/);
    expect(befunde({ ...FREI, zeilenFrei: false })).toHaveLength(1);
    expect(befunde({ ...FREI, zeilenFrei: "ja" })[0]).toBe("zeilenFrei");
    const anders = { ...FREI, zeilen: [FREI.zeilen[0], [FREI.zeilen[1]![0], { id: "p2", art: "adresse", punkte: 1, format: "ipv4", loesung: ["1.2.3.4"] }]] };
    expect(befunde(anders)).toHaveLength(1);
    const mitFest = { ...FREI, zeilen: [[{ fest: "a" }, FREI.zeilen[0]![1]], [{ fest: "b" }, FREI.zeilen[1]![1]]] };
    expect(befunde(mitFest).length).toBeGreaterThan(0);
    const viele = { ...FREI, zeilen: Array.from({ length: MAX_FREI + 1 }, (_, i) => [
      { id: "m" + i, art: "text", punkte: 1, begriffe: ["a"], muster: "a" }, { id: "p" + i, art: "adresse", punkte: 1, format: "port", loesung: ["1"] }]) };
    expect(befunde(viele)).toHaveLength(1);
  });
});

describe("zuordnung", () => {
  it("findet das beste Paar statt des gierigen", () => {
    /* gierig naehme fuer Zeile 0 die Soll-Zeile 0 (3 P.), Zeile 1 ginge leer aus; besser 2 + 3 */
    expect(zuordnung([[3, 2], [3, 0]], 2)).toEqual([1, 0]);
  });
  it("Gleichstand: fruehere Soll-Zeile; mehr Zeilen als Soll: -1", () => {
    expect(zuordnung([[0, 0], [0, 0]], 2)).toEqual([0, 1]);
    expect(zuordnung([[1], [1]], 1)).toEqual([0, -1]);
    expect(zuordnung([], 3)).toEqual([]);
    expect(zuordnung([[1]], -2)).toEqual([-1]);
    expect(zuordnung([[0, 0], [0, 0]], 2, [1, 0])).toEqual([1, 0]);
    expect(zuordnung([[0, 0]], 2, [1, 1])).toEqual([0]);   // kaputte Folge: Vorgabe
  });
});
