/* E1 „Geführter Einstieg“ (07.12.2026): die Rechnung hinter dem Einstieg – Vorbelegung, Mehrfachwahl,
   Suchfeld, Auswahl als ODER-Menge und der 2-h-Timer beim Neuladen auf #ueben. */
import { describe, it, expect } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { leererStand } from "./stand";
import { inAuswahl, uebenUndAuswahl, uebenPasst, istWirtschaft } from "./auswahl";
import {
  auswahlAus, auswahlInStand, auswahlKurz, auswahlLeer, umschalten, gebieteImTeil, themenJeGebiet, vorschlaege,
  weiterUeben, merkeAuswahlZeit, WEITER_MS,
} from "./einstieg";

describe("Vorbelegung und Stand", () => {
  it("auswahlAus liest die letzte Wahl; auswahlInStand schreibt sie zurück (Hin und zurück gleich)", () => {
    const s = { ...leererStand(), uebenAP: "ap1", gebiete: ["A2"], themen: ["M01|X"], wirtschaftNur: true };
    const a = auswahlAus(s);
    expect(a).toEqual({ teil: "ap1", gebiete: ["A2"], themen: ["M01|X"], wirtschaft: true });
    const zurueck = auswahlInStand(leererStand(), a);
    expect(auswahlAus(zurueck)).toEqual(a);
    a.gebiete.push("A3");
    expect(zurueck.gebiete).toEqual(["A2"]);   // Kopie, kein geteiltes Feld
  });
  it("leer = nichts gewählt", () => {
    expect(auswahlLeer(auswahlAus(leererStand()))).toBe(true);
    expect(auswahlLeer({ teil: "beide", gebiete: [], themen: [], wirtschaft: true })).toBe(false);
  });
  it("umschalten nimmt hinzu und wieder heraus", () => {
    let a = auswahlAus(leererStand());
    a = umschalten(a, "gebiet", "A1");
    a = umschalten(a, "thema", "M01|X");
    a = umschalten(a, "wirtschaft", "wirtschaft");
    expect(a).toMatchObject({ gebiete: ["A1"], themen: ["M01|X"], wirtschaft: true });
    a = umschalten(umschalten(a, "gebiet", "A1"), "wirtschaft", "wirtschaft");
    expect(a).toMatchObject({ gebiete: [], wirtschaft: false });
  });
});

describe("Gebiete und Themen", () => {
  it("AP1 bietet nur A-Gebiete, AP2 nur B-Gebiete, beide alle – Klausur nie", () => {
    expect(gebieteImTeil("ap1").every((g) => g.id.startsWith("A"))).toBe(true);
    expect(gebieteImTeil("ap2").every((g) => g.id.startsWith("B"))).toBe(true);
    expect(gebieteImTeil("beide").length).toBe(gebieteImTeil("ap1").length + gebieteImTeil("ap2").length);
  });
  it("themenJeGebiet: jedes Thema genau einmal, Schlüssel „Modul|Thema“", () => {
    const alle = Object.values(themenJeGebiet()).flat();
    expect(new Set(alle.map((t) => t.key)).size).toBe(alle.length);
    for (const t of alle) expect(t.key).toBe(`${t.modul}|${t.thema}`);
  });
});

describe("Suchfeld", () => {
  const ueberall = () => 1;
  it("leer: keine Vorschläge; ein Thema ist über seinen Namensanfang findbar", () => {
    expect(vorschlaege("  ", "beide", ueberall)).toEqual([]);
    const t = themenJeGebiet().A1![0]!;
    const v = vorschlaege(t.thema.slice(0, 4), "beide", ueberall, 500);
    expect(v.some((x) => x.key === t.key)).toBe(true);
  });
  it("Gebiet per Kennung findbar; nur Einträge mit Fragen", () => {
    expect(vorschlaege("A1", "ap1", ueberall).some((x) => x.art === "gebiet" && x.key === "A1")).toBe(true);
    expect(vorschlaege("A1", "ap1", () => 0)).toEqual([]);
  });
  it("AP2 bietet kein „Wirtschaft (AP1)“ und keine A-Gebiete", () => {
    expect(vorschlaege("wirtschaft", "ap2", ueberall, 500).some((x) => x.art === "wirtschaft")).toBe(false);
    expect(vorschlaege("A1", "ap2", ueberall, 500).some((x) => x.key === "A1")).toBe(false);
  });
});

describe("Auswahl als ODER-Menge", () => {
  const s = (extra: object) => ({ ...leererStand(), ...extra });
  it("nichts gewählt = alles", () => {
    expect(FRAGEN.every((f) => inAuswahl(s({}), f))).toBe(true);
  });
  it("Wirtschaft + Gebiet: eine Frage passt, wenn sie im Gebiet ODER Wirtschaft ist", () => {
    const st = s({ gebiete: ["B2"], wirtschaftNur: true });
    const passend = FRAGEN.filter((f) => inAuswahl(st, f));
    expect(passend.every((f) => f.gebiet === "B2" || istWirtschaft(f))).toBe(true);
    expect(passend.some((f) => f.gebiet === "B2")).toBe(true);
    expect(passend.some((f) => istWirtschaft(f))).toBe(true);
  });
  it("uebenUndAuswahl = Teil ∧ Auswahl", () => {
    const st = s({ uebenAP: "ap1", gebiete: ["A2"] });
    for (const f of FRAGEN) expect(uebenUndAuswahl(st, f)).toBe(uebenPasst(st, f) && inAuswahl(st, f));
  });
});

describe("Neuladen auf #ueben: 2-h-Timer (Nutzer-Entscheid 07.12.2026)", () => {
  const t0 = 1_800_000_000_000;
  it("binnen 2 h weiter, ab 2 h neue Auswahl; ohne Zeit oder Zeit in der Zukunft: Einstieg", () => {
    expect(weiterUeben(t0, t0)).toBe(true);
    expect(weiterUeben(t0, t0 + WEITER_MS - 1)).toBe(true);
    expect(weiterUeben(t0, t0 + WEITER_MS)).toBe(false);
    expect(weiterUeben(0, t0)).toBe(false);
    expect(weiterUeben(t0 + 1000, t0)).toBe(false);
    expect(WEITER_MS).toBe(2 * 60 * 60 * 1000);
  });
  it("„Start“ merkt die Zeit im Stand (Feld auswahlZeit), ohne den Rest zu ändern", () => {
    const vorher = { auswahlZeit: 0, level: 3 };
    const nachher = merkeAuswahlZeit(vorher, t0);
    expect(nachher).toEqual({ auswahlZeit: t0, level: 3 });
    expect(vorher.auswahlZeit).toBe(0);
    expect(weiterUeben(nachher.auswahlZeit, t0 + 1)).toBe(true);
  });
});

describe("auswahlKurz (A68, Handy-Zeile über dem Filter)", () => {
  it("leer, bis drei Einträge, ab vier „+ n weitere“", () => {
    const a = { teil: "beide" as const, gebiete: [] as string[], themen: [] as string[], wirtschaft: false };
    expect(auswahlKurz(a)).toBe("alles im Teil");
    expect(auswahlKurz({ ...a, gebiete: ["A3", "B1"] })).toBe("A3, B1");
    expect(auswahlKurz({ ...a, wirtschaft: true, themen: ["M01|Netze"] })).toBe("Wirtschaft, Netze");
    expect(auswahlKurz({ ...a, gebiete: ["A1", "A2"], wirtschaft: true })).toBe("A1, A2, Wirtschaft");
    expect(auswahlKurz({ ...a, gebiete: ["A1", "A2"], wirtschaft: true, themen: ["M02|X", "M03|Y"] }))
      .toBe("A1, A2, Wirtschaft + 2 weitere");
  });
});
