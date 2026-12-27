/* N9 (26.12.2026): Tests gegen ueberlebende Stryker-Mutanten in `einstieg.ts` – Vorbelegung ohne Felder,
   Reihenfolge und Rang der Vorschläge, der 2-h-Timer ohne gemerkte Zeit. */
import { describe, expect, it } from "vitest";
import { leererStand } from "./stand";
import { auswahlAus, themenJeGebiet, umschalten, vorschlaege, weiterUeben } from "./einstieg";

const eins = () => 1;
const namen = (q: string, max = 500) => vorschlaege(q, "beide", eins, max).map((v) => v.name);

describe("Vorbelegung und Umschalten", () => {
  it("fehlende Listen im Stand werden leer", () => {
    const s = { ...leererStand(), gebiete: undefined, themen: undefined } as unknown as ReturnType<typeof leererStand>;
    const a = auswahlAus(s);
    expect(a.gebiete).toEqual([]);
    expect(a.themen).toEqual([]);
  });
  it("Abwählen nimmt nur den einen Eintrag heraus", () => {
    const a = { teil: "beide" as const, gebiete: ["A1", "A2", "A3"], themen: [], wirtschaft: false };
    expect(umschalten(a, "gebiet", "A2").gebiete).toEqual(["A1", "A3"]);
  });
});

describe("Themen je Gebiet", () => {
  it("nach Themenname sortiert, bei gleichem Namen nach Modul", () => {
    for (const liste of Object.values(themenJeGebiet())) {
      const soll = [...liste].sort((x, y) => x.thema.localeCompare(y.thema, "de") || x.modul.localeCompare(y.modul));
      expect(liste.map((t) => t.key)).toEqual(soll.map((t) => t.key));
    }
    expect(themenJeGebiet().B2!.filter((t) => t.thema === "Netzwerktopologien").map((t) => t.modul)).toEqual(["M03", "M04"]);
  });
});

describe("Vorschläge: Rang und Reihenfolge", () => {
  it("Namensanfang vor Wortanfang vor Wortmitte, je Rang alphabetisch; sonst nichts", () => {
    expect(namen("schutz")).toEqual([
      "Schutzziele (CIA)",
      "BSI-Grundschutz & Schutzbedarf",
      "Arbeitsschutz & Arbeitszeit",
      "DSGVO & Datenschutz",
      "IT-Sicherheit und Datenschutz-Vorfall",
    ]);
  });
  it("höchstens `max` Einträge, die besten zuerst", () => {
    expect(namen("schutz", 2)).toEqual(["Schutzziele (CIA)", "BSI-Grundschutz & Schutzbedarf"]);
  });
  it("Leerraum um den Suchtext stört nicht", () => {
    expect(namen("  schutzz ")).toEqual(["Schutzziele (CIA)"]);
  });
  it("Treffer am Anfang des Zusatzes (Gebietskennung) zählt, auch bei Themen", () => {
    const v = vorschlaege("a4", "ap1", eins, 500);
    expect(v.map((x) => x.key).sort()).toEqual(
      ["A4", ...themenJeGebiet().A4!.map((t) => t.key)].sort(),
    );
    expect(v.find((x) => x.art === "thema" && x.name === "Change Management")).toEqual(
      { art: "thema", key: "M07|Change Management", name: "Change Management", zusatz: "A4 · M07" },
    );
  });
  it("Wirtschaft gibt es in AP1 und „beide“ als eigenen Eintrag", () => {
    const soll = { art: "wirtschaft", key: "wirtschaft", name: "Wirtschaft (AP1)", zusatz: "quer" };
    expect(vorschlaege("wirtschaft (", "ap1", eins)).toEqual([soll]);
    expect(vorschlaege("quer", "beide", eins)).toEqual([soll]);
  });
  it("AP2 schlägt keine Themen aus AP1-Gebieten vor", () => {
    expect(vorschlaege("subnetting", "ap2", eins)).toEqual([]);
    expect(vorschlaege("subnetting", "ap1", eins)).toHaveLength(1);
  });
});

describe("2-h-Timer", () => {
  it("ohne gemerkte Zeit (0) nie weiter, auch kurz nach dem Nullpunkt", () => {
    expect(weiterUeben(0, 1000)).toBe(false);
    expect(weiterUeben(-5, 1000)).toBe(false);
  });
});
