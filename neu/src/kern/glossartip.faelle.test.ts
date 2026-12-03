/* A74 (N44): gebaute Grenzfälle für die Tooltip-Regel – je Fall die Mutation, die er fängt
   (Stryker, `glossartip.ts` vorher 78,6 %). Die Begriffe stehen in `tabellen/glossar.ts`; geprüft
   wird hier zuerst, dass sie dort stehen, sonst liefe ein Fall ins Leere. */
import { describe, it, expect } from "vitest";
import type { Frage } from "@/daten/typen";
import * as GLOSSAR from "./tabellen/glossar.ts";
import { tipTreffer, tipTeile, leakText, type Treffer } from "./glossartip";

const TIPS = (GLOSSAR as { GLOSSAR_TIPS: Record<string, string> }).GLOSSAR_TIPS;
const bau = (f: Record<string, unknown>) => ({ id: "X-1", modul: "M01", thema: "T", typ: "mc", ...f }) as unknown as Frage;
const terme = (f: Frage) => tipTreffer(f, true).map((t) => t.term);

describe("Voraussetzung", () => {
  it("die benutzten Begriffe stehen im Glossar", () => {
    for (const b of ["DHCP", "DNS", "VLAN", "OSI", "OSI-Modell"]) expect(TIPS[b], b).toBeTypeOf("string");
  });
});

describe("tipTreffer – Grenzfälle", () => {
  it("ohne Frage oder ohne Text: keine Treffer", () => {
    expect(tipTreffer(null as unknown as Frage, true)).toEqual([]);
    expect(tipTreffer(bau({ frage: 42 }), true)).toEqual([]);
    expect(tipTreffer(bau({ frage: undefined }), true)).toEqual([]);
    /* ein Nicht-Text, dessen Textform einen Begriff enthielte: exec() würde ihn sonst finden */
    expect(tipTreffer(bau({ frage: ["DNS"] }), true)).toEqual([]);
  });
  it("Stelle, Begriff und Definition stimmen genau", () => {
    const t = tipTreffer(bau({ frage: "Wozu dient DNS?" }), true);
    expect(t).toEqual([{ start: 11, end: 14, term: "DNS", def: TIPS.DNS }]);
  });
  it("Begriff am Textanfang: Stelle 0", () => {
    expect(tipTreffer(bau({ frage: "DNS löst Namen auf." }), true)).toEqual([{ start: 0, end: 3, term: "DNS", def: TIPS.DNS }]);
  });
  it("Groß-/Kleinschreibung im Text egal, Stelle bleibt", () => {
    const t = tipTreffer(bau({ frage: "Was macht dns?" }), true);
    expect(t.map((x) => [x.term, x.start, x.end])).toEqual([["DNS", 10, 13]]);
  });
  it("drei getrennte Begriffe: genau zwei, die längsten, nach Textstelle sortiert", () => {
    /* Liste: längster zuerst → DHCP, VLAN (je 4) vor DNS (3). */
    expect(terme(bau({ frage: "DNS, dann DHCP und VLAN." }))).toEqual(["DHCP", "VLAN"]);
  });
  it("zwei getrennte Begriffe: beide, nach Textstelle sortiert – auch wenn der spätere zuerst gewählt wird", () => {
    const t = tipTreffer(bau({ frage: "Erst DNS, dann DHCP." }), true);
    expect(t.map((x) => x.term)).toEqual(["DNS", "DHCP"]);
    expect(t.map((x) => x.start)).toEqual([5, 15]);
  });
  it("überlappender kürzerer Begriff wird verworfen", () => {
    expect(terme(bau({ frage: "Das OSI-Modell hat sieben Schichten." }))).toEqual(["OSI-Modell"]);
  });
  it("Leak-Schutz unabhängig von der Schreibweise in der Option", () => {
    expect(terme(bau({ frage: "Was macht DHCP?", optionen: ["dhcp vergibt Adressen"] }))).toEqual([]);
    expect(terme(bau({ frage: "Was macht DHCP?", antwort: "DHCP" }))).toEqual([]);
    expect(terme(bau({ frage: "Was macht DHCP?", antwort2: ["x", "Dhcp"] }))).toEqual([]);
    expect(terme(bau({ frage: "Was macht DHCP?", loesungen: ["DHCP"] }))).toEqual([]);
  });
});

describe("leakText – jedes Feld", () => {
  it("ohne Lösungsfelder leer", () => {
    expect(leakText(bau({ frage: "x" }))).toBe("");
  });
  it("Optionen: nur Texte", () => {
    expect(leakText(bau({ frage: "x", optionen: ["A", 5, null, "B"] }))).toBe("a  b");
  });
  it("leere Musterlösung zählt nicht mit", () => {
    expect(leakText(bau({ frage: "x", optionen: ["A"], musterloesung: "" }))).toBe("a");
  });
  it("antwort auch als 0, aber nicht als null", () => {
    expect(leakText(bau({ frage: "x", antwort: 0 }))).toBe("0");
    expect(leakText(bau({ frage: "x", antwort: null }))).toBe("");
    expect(leakText(bau({ frage: "x", antwort: "Ja" }))).toBe("ja");
  });
  it("antwort2 und loesungen als Listen, in fester Reihenfolge", () => {
    expect(leakText(bau({ frage: "x", antwort2: ["X", 1] }))).toBe("x  1");
    expect(leakText(bau({ frage: "x", loesungen: ["L", 2] }))).toBe("l  2");
    expect(leakText(bau({ frage: "x", antwort2: "kein Array", loesungen: "auch nicht" }))).toBe("");
    expect(leakText(bau({ frage: "x", optionen: ["O"], musterloesung: "M", antwort: "A", antwort2: ["Z"], loesungen: ["L"] })))
      .toBe("o  m  a  z  l");
  });
});

describe("tipTeile – Grenzfälle", () => {
  const tr = (start: number, end: number): Treffer => ({ start, end, term: "T", def: "D" });
  it("Treffer am Anfang und am Ende: kein leeres Stück", () => {
    const a = tr(0, 2), b = tr(4, 6);
    expect(tipTeile("abXYcd", [a, b])).toEqual([
      { text: "ab", treffer: a }, { text: "XY" }, { text: "cd", treffer: b },
    ]);
  });
  it("unsortierte Treffer werden nach Stelle geordnet, die Eingabe bleibt unverändert", () => {
    const a = tr(1, 2), b = tr(3, 4), c = tr(5, 6);
    const ein = [c, a, b];
    expect(tipTeile("0a1b2c7", ein)).toEqual([
      { text: "0" }, { text: "a", treffer: a }, { text: "1" }, { text: "b", treffer: b },
      { text: "2" }, { text: "c", treffer: c }, { text: "7" },
    ]);
    expect(ein).toEqual([c, a, b]);
  });
  it("leerer Text ohne Treffer: keine Stücke", () => {
    expect(tipTeile("", [])).toEqual([]);
  });
});
