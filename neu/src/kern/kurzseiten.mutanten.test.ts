/* N9 (26.12.2026): Tests gegen ueberlebende Mutanten in `kurzseiten.ts` – Sprungziel, Kursverweis, Aufklapper,
   Codebloecke, Kaestchen, Links und Seitenname an kleinen Texten. */
import { describe, expect, it } from "vitest";
import { kurzseiten, zerlege } from "./kurzseiten";

const seite = (...zeilen: string[]) => zerlege("03", zeilen.join("\n"));
const kopf = (...zeilen: string[]) => seite(...zeilen).kopf;
const kennung = (titel: string) => seite(`## ${titel}`).abschnitte[0]!.id;
const klappe = (frage: string, antwort: string) => `<details>\n<summary>${frage}</summary>\n\n${antwort}\n\n</details>`;

describe("Sprungziel", () => {
  it.each([
    ["Teil zwei", "teil-zwei"],
    ["3.2 und 3.3 Netze", "netze"],
    ["A & B", "a-b"],
    ["Thema (neu)", "thema-neu"],
  ])("„%s“ wird „%s“", (titel, soll) => { expect(kennung(titel)).toBe(soll); });
});

describe("Kursverweis", () => {
  it("im Thema: Zeile mit Links, Leerzeile, dann der Text", () => {
    const a = seite("## Netz (Kurs 3.1 und 4.2)", "Text").abschnitte[0]!;
    expect([a.titel, a.koerper]).toEqual(["Netz", "Ausführlich: [Kurs 3.1](#31-kurs) und [Kurs 4.2](#42-kurs)\n\nText"]);
  });
  it("unter einer Zwischenueberschrift", () => {
    expect(kopf("### Teil (Kurs 4.1)", "x")).toBe("### Teil\n\nAusführlich: [Kurs 4.1](#41-kurs)\nx");
  });
  it("ohne Verweis kommt keine Zeile dazu", () => {
    expect(kopf("### Teil", "x")).toBe("### Teil\nx");
    expect(seite("## Netz", "Text").abschnitte[0]!.koerper).toBe("Text");
  });
  it("### mitten in der Zeile ist keine Ueberschrift", () => {
    expect(kopf("Siehe ### Teil (Kurs 3.1)")).toBe("Siehe ### Teil (Kurs 3.1)");
  });
});

describe("Frag dich ab", () => {
  it("jede Nummer mit Pfeil wird zugeklappt, auch zweistellige; Leerzeichen hinter der Marke stoeren nicht", () => {
    expect(kopf("**Frag dich ab**  ", "1. Was ist das? → Ein Netz", "10. Und das? → Auch"))
      .toBe(`**Frag dich ab**  \n\n${klappe("1. Was ist das?", "Ein Netz")}\n${klappe("10. Und das?", "Auch")}`);
  });
  it("die erste andere Zeile beendet die Fragen", () => {
    expect(kopf("**Frag dich ab**", "1. a → b", "Kapitel 2. folgt", "1. c → d"))
      .toBe(`**Frag dich ab**\n\n${klappe("1. a", "b")}\nKapitel 2. folgt\n1. c → d`);
  });
  it("ohne die Marke wird auch eine Nummer ganz am Anfang nicht zugeklappt", () => {
    expect(kopf("1. a → b")).toBe("1. a → b");
  });
  it("eine Leerzeile allein beginnt keine Fragen", () => {
    expect(kopf("x", "", "1. a → b")).toBe("x\n\n1. a → b");
  });
});

describe("Codebloecke", () => {
  it.each(["```", "  ```"])("im Block (%s) bleibt alles roh", (zaun) => {
    const block = [zaun, "- [ ] roh", "> a", zaun];
    expect(kopf("x", ...block, "- [ ] echt")).toBe(["x", ...block, "- ☐ echt"].join("\n"));
  });
  it("``` mitten in der Zeile oeffnet keinen Block", () => {
    expect(kopf("Tippe ``` ein", "- [ ] a")).toBe("Tippe ``` ein\n- ☐ a");
  });
  it.each(["```", "  ```"])("im Block (%s) trennt ## kein Thema", (zaun) => {
    expect(seite(zaun, "## roh", zaun, "## Echt").abschnitte.map((a) => a.titel)).toEqual(["Echt"]);
  });
  it("``` mitten in der Zeile verschluckt kein Thema", () => {
    expect(seite("Tippe ``` ein", "## Echt").abschnitte.map((a) => a.titel)).toEqual(["Echt"]);
  });
});

describe("Zeilen", () => {
  it("Kaestchen nur am Zeilenanfang, auch eingerueckt", () => {
    expect(kopf("x", "  - [ ] a", "Schreibe - [ ] so")).toBe("x\n  - ☐ a\nSchreibe - [ ] so");
  });
  it("jede Zitatzeile bekommt einen harten Umbruch, andere Zeilen nicht", () => {
    expect(kopf("> a", "b")).toBe("> a  \nb");
  });
  it("Links nach draussen werden zu Titel und Seite, mit und ohne www", () => {
    expect(kopf("[Die IHK](https://www.ihk.de/a/b) und [BSI](https://bsi.bund.de/x.pdf)")).toBe("Die IHK (ihk.de) und BSI (bsi.bund.de)");
  });
  it("Leerraum am Anfang und Ende faellt weg", () => {
    expect(kopf("", "a", "")).toBe("a");
  });
});

describe("Seite", () => {
  it("ohne Titelzeile: Titel leer, Name ist die Kennung, Text unveraendert im Vorspann", () => {
    const s = zerlege("x", "Text");
    expect([s.titel, s.name, s.kopf]).toEqual(["", "x", "Text"]);
  });
  it("eine Seite mit Nummer heisst Kurzseite", () => {
    expect(zerlege("03", "# Netze").name).toBe("Kurzseite 03");
  });
  it("Name ist das erste Wort des Titels; eine Ziffer hinten in der Kennung macht keine Kurzseite daraus", () => {
    expect(zerlege("blatt2", "# Formelsammlung – AP1").name).toBe("Formelsammlung");
  });
  it("Leerzeichen hinter Ueberschriften fallen weg", () => {
    const s = seite("# Titel  ", "## Thema  ");
    expect([s.titel, s.abschnitte[0]!.titel]).toEqual(["Titel", "Thema"]);
  });
  it("auch Zeilenenden nur mit Wagenruecklauf werden gelesen", () => {
    expect(zerlege("03", "# T\r## A\rx").abschnitte.map((a) => [a.titel, a.koerper])).toEqual([["A", "x"]]);
  });
  it("## mitten in der Zeile ist kein Thema", () => {
    expect(seite("Siehe ## oben").abschnitte).toEqual([]);
  });
  it("die Seiten kommen in Dateireihenfolge, mit Kennung aus dem Dateinamen", () => {
    expect(kurzseiten({ "k/kurz_02.md": "b", "k/kurz_01.md": "a" }).map((s) => [s.id, s.kopf])).toEqual([["01", "a"], ["02", "b"]]);
  });
});
