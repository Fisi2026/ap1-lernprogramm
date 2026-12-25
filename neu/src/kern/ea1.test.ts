/* EA1 (24.12.2026): Funde der frischen Pruefer im Kern, jeder vorher rot. */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { gradeDropdownText, gradeLueckeTolerant, schrittZahl } from "./bewertung";
import { tipTreffer } from "./glossartip";
import { fliess, kbloecke } from "./kursmd";
import { zerlege } from "./kurzseiten";
import { beantwortet } from "./simmerker";
import type { Lauf } from "./simablauf";
import { istVerneinungstippfehler } from "./tippfehler";

const frage = (id: string) => FRAGEN.find((f) => f.id === id)!;

describe("Bewertung", () => {
  it("„Kerne“ ist kein verschriebenes „keine“, „kiene“ schon", () => {
    for (const w of ["kern", "kerne", "kernen", "kerns"]) expect(istVerneinungstippfehler(w), w).toBe(false);
    expect(istVerneinungstippfehler("kiene")).toBe(true);
  });
  it.each([["21,6 Stunden", 21.6, "Minuten"], ["1,42 h", 1.42, "Minuten"], ["2 Wochen", 2, "Tage"], ["3 min", 3, "Sekunden"]])("%s ist im falschen Zeitmaß falsch", (e, soll, einheit) => {
    expect(schrittZahl(e, soll, einheit)).toBeNaN();
  });
  it.each([["21,6 min", 21.6, "Minuten"], ["8.760 Stunden pro Jahr", 8760, "Stunden"], ["43.200 Minuten im Monat", 43200, "Minuten"], ["8.760 kWh pro Jahr", 8760, "kWh"],
    ["1.250 € jährlich", 1250, "EUR"], ["1.250 € pro Jahr", 1250, "EUR"], ["5 Tage", 5, "Tag"], ["100 Mbit pro Sekunde", 100, "Mbit/s"]])("%s wird gelesen", (e, soll, einheit) => {
    expect(schrittZahl(e, soll, einheit)).toBe(soll);
  });
  it("eine Lösung nur aus Zeichen nimmt kein leeres Feld", () => {
    const f = { luecken: [{ optionen: ["*", "#"], loesung: 0 }] };
    expect(gradeDropdownText(f, ["*"])).toBe(true);
    for (const e of ["", "?", "%"]) expect(gradeDropdownText(f, [e]), e).toBe(false);
  });
  it("„symmetrischen“ ist kein Schreibfehler von „asymmetrischen“", () => {
    expect(gradeLueckeTolerant(["asymmetrischen"], "symmetrischen")).toBe(false);
    expect(gradeLueckeTolerant(["asymmetrischen"], "asymmetrsichen")).toBe(true);
  });
});

it("Wahr/Falsch: keine Tooltips, sie beantworten die Aussagen", () => {
  for (const id of ["M04-920", "M03-930"]) expect(tipTreffer(frage(id), true), id).toEqual([]);
});

describe("Lehrtext", () => {
  it("Formeln der Kurzseiten stehen je in einer Zeile", () => {
    const s = zerlege("formeln", "# F\n## A\n> **a = b**\n> **c = d**\n\nText");
    const zitat = kbloecke(s.abschnitte[0]!.koerper)[0]!;
    expect(zitat.art === "zitat" && zitat.zeilen[0]!.map((t) => t.art)).toEqual(["fett", "umbruch", "fett"]);
  });
  it("Fett in Kursiv zeigt keine Sternchen", () => {
    expect(fliess("*„**A**lle **P**riester\"*")).toEqual([
      { art: "kursiv", text: "„" }, { art: "fett", text: "A" }, { art: "kursiv", text: "lle " }, { art: "fett", text: "P" }, { art: "kursiv", text: "riester\"" }]);
    expect(fliess("**a** und *b* und 2 * 3 **c**").map((t) => ("text" in t ? t.text : ""))).toEqual(["a", " und ", "b", " und 2 * 3 ", "c"]);
    for (const t of ["Maske *.txt und **x**: *.log", "(*) und **x** (*)"]) expect(fliess(t).some((x) => x.art === "kursiv"), t).toBe(false);
  });
  it("Codeblock unter einem Listenpunkt ist ein eigener Block", () => {
    expect(kbloecke("- **Array:** fest\n  ```\n  int a;\n  ```\n\n- **Liste:** dynamisch").map((b) => b.art)).toEqual(["liste", "code", "liste"]);
  });
});

it("ein geleertes Feld zählt nicht als beantwortet", () => {
  const lauf = { fragen: [{}, {}, {}], antworten: { 0: { text: "" }, 1: "x" } } as unknown as Lauf;
  expect(beantwortet(lauf)).toBe(1);
});
