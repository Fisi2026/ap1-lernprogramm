import { describe, it, expect } from "vitest";
import { zerlegeVerweis, type Teil } from "./verweis";

const ziele = (t: Teil[]) => t.flatMap((x) => (x.art === "ziel" ? [`${x.modul}/${x.abschnitt}`] : []));
const zusammen = (t: Teil[]) => t.map((x) => x.text).join("");

describe("zerlegeVerweis", () => {
  it("einfache Form: Ziel + Resttext", () => {
    const t = zerlegeVerweis("Modul 03, Abschnitt 3.1 – Topologie bewerten");
    expect(t).toEqual([
      { art: "ziel", modul: "03", abschnitt: "3.1", text: "Modul 03, Abschnitt 3.1" },
      { art: "text", text: " – Topologie bewerten" },
    ]);
  });
  it("Liste mit „und“ und mit Komma", () => {
    expect(ziele(zerlegeVerweis("Modul 03, Abschnitt 3.1 und 3.3, Netzteile"))).toEqual(["03/3.1", "03/3.3"]);
    expect(ziele(zerlegeVerweis("Modul 03, Abschnitt 3.1, 3.3 und 3.4, Ergonomie"))).toEqual(["03/3.1", "03/3.3", "03/3.4"]);
  });
  it("Plural „Abschnitte“", () => {
    expect(ziele(zerlegeVerweis("Modul 05, Abschnitte 5.1 und 5.2"))).toEqual(["05/5.1", "05/5.2"]);
  });
  it("mehrere Module in einem Verweis", () => {
    const s = "Modul 06, Abschnitt 6.4; DHCP siehe Modul 04, Abschnitt 4.5";
    expect(ziele(zerlegeVerweis(s))).toEqual(["06/6.4", "04/4.5"]);
    expect(zusammen(zerlegeVerweis(s))).toBe(s);
  });
  it("Modul ohne Abschnitt bleibt Text", () => {
    expect(zerlegeVerweis("Modul 03")).toEqual([{ art: "text", text: "Modul 03" }]);
  });
  it("Modul ≠ Abschnittsnummer → Text, kein Link", () => {
    expect(ziele(zerlegeVerweis("Modul 03, Abschnitt 4.5"))).toEqual([]);
    // Liste: Glied aus anderem Modul bricht die Liste ab
    expect(ziele(zerlegeVerweis("Modul 03, Abschnitt 3.1 und 4.5"))).toEqual(["03/3.1"]);
  });
  it("„Modul 3“ ohne führende Null, Groß/Klein", () => {
    expect(ziele(zerlegeVerweis("Modul 3, Abschnitt 3.2"))).toEqual(["03/3.2"]);
    expect(ziele(zerlegeVerweis("siehe modul 03, abschnitt 3.2"))).toEqual(["03/3.2"]);
  });
  it("Modul 08", () => {
    expect(ziele(zerlegeVerweis("Modul 08, Abschnitt 8.9"))).toEqual(["08/8.9"]);
  });
  it("Zahl im Titel nach dem Gedankenstrich ist kein Ziel", () => {
    expect(ziele(zerlegeVerweis("Modul 04, Abschnitt 4.1 – Version 4.2 und 4.3"))).toEqual(["04/4.1"]);
    expect(ziele(zerlegeVerweis("Modul 03, Abschnitt 3.1, Cloud 3.2"))).toEqual(["03/3.1"]);
  });
  it("X.Y.Z ist kein Ziel", () => {
    expect(ziele(zerlegeVerweis("Modul 03, Abschnitt 3.1.2"))).toEqual([]);
  });
  it("Teile ergeben zusammengesetzt die Eingabe", () => {
    for (const s of [
      "Modul 03, Abschnitt 3.1 und 3.3 – Strukturierte Verkabelung",
      "Modul 03, Abschnitt 3.1, 3.3 und 3.4, Ergonomie",
      "Modul 01, Abschnitt 1.1 - Gantt",
      "kein Verweis",
      "",
    ]) expect(zusammen(zerlegeVerweis(s))).toBe(s);
  });
  it("Text ohne Verweis → ein Textteil, leer → keine Teile", () => {
    expect(zerlegeVerweis("nichts")).toEqual([{ art: "text", text: "nichts" }]);
    expect(zerlegeVerweis("")).toEqual([]);
  });
});
