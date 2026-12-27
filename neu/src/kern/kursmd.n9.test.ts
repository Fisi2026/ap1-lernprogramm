/* N9 (26.12.2026): weitere Tests gegen ueberlebende Stryker-Mutanten in `kursmd.ts` – Grenzen der Zeilenmuster
   (Einrückung, Leerraum, Zeichen mitten in der Zeile). Erwartet wird, was ein Leser des Kurses sehen soll. */
import { describe, expect, it } from "vitest";
import { abschnitte, ankerAbschnitt, fliess, kbloecke, spaltenbreiten, type KBlock } from "./kursmd.ts";

const T = (text: string) => ({ art: "text", text });
const absatz = (text: string) => ({ art: "absatz", teile: [T(text)] });
const arten = (q: string) => kbloecke(q).map((b) => b.art);
const punkte = (b: KBlock | undefined) => {
  if (b?.art !== "liste") throw new Error("keine Liste: " + JSON.stringify(b));
  return b.punkte;
};

describe("Fließtext", () => {
  it("Code, fremder Link, Umbruch im Fetten", () => {
    expect(fliess("a `b` c")).toEqual([T("a "), { art: "code", text: "b" }, T(" c")]);
    expect(fliess("[x](http://y)")).toEqual([T("x")]);
    expect(fliess("**a<br>b**")).toEqual([{ art: "fett", text: "a" }, { art: "umbruch" }, { art: "fett", text: "b" }]);
  });
  it("Anker zählt nur am Anfang", () => {
    expect(ankerAbschnitt("x#31-a")).toBeNull();
  });
});

describe("Überschrift", () => {
  it("Anker und Leerraum am Ende gehören nicht zum Text", () => {
    expect(kbloecke("## 3.1 Netz   ")).toEqual([{ art: "ueberschrift", ebene: 2, teile: [T("3.1 Netz")], id: "kurs-3-1" }]);
    expect(kbloecke("# Netz {#a}")).toEqual([{ art: "ueberschrift", ebene: 1, teile: [T("Netz")], id: null }]);
  });
  it("Rauten mitten im Satz sind Text", () => {
    expect(kbloecke("Taste ## drücken")).toEqual([absatz("Taste ## drücken")]);
  });
});

describe("Tabelle", () => {
  it("Kopf und Zeilen ohne Leerraum und ohne Randstriche", () => {
    const soll = [{ art: "tabelle", kopf: [[T("A")], [T("B")]], zeilen: [[[T("1")], [T("2")]]] }];
    expect(kbloecke("  | A | B |\n|---|---|\n| 1 | 2 |")).toEqual(soll);
    expect(kbloecke("|A|B\n|-|-\n|1|2")).toEqual(soll);
  });
  it("Spaltenbreite bei Zeilen mit fehlenden Zellen", () => {
    expect(spaltenbreiten([[{ art: "text", text: "ab" }], [{ art: "text", text: "c" }]], [[[{ art: "text", text: "abcd" }]]])).toEqual(["4ch", "1ch"]);
  });
});

describe("Codeblock", () => {
  it("eingerückter Zaun, Sprache, Leerzeichen nach dem Zaun", () => {
    expect(kbloecke("  ```bash  \nls\n  ```  \nx")).toEqual([{ art: "code", sprache: "bash", text: "ls" }, absatz("x")]);
    expect(kbloecke("``` sql\na\nb\n```")).toEqual([{ art: "code", sprache: "sql", text: "a\nb" }]);
  });
  it("Zaun mit zwei Wörtern dahinter öffnet nicht", () => {
    expect(arten("``` a b")).toEqual(["absatz"]);
    expect(arten("siehe ```")).toEqual(["absatz"]);
  });
  it("nur eine reine Zaunzeile schließt", () => {
    expect(kbloecke("```\na ```\n```b\n```")).toEqual([{ art: "code", sprache: "", text: "a ```\n```b" }]);
  });
});

describe("Aufklappkasten", () => {
  const kasten = (titel: string, ...kinder: unknown[]) => ({ art: "details", titel: titel ? [T(titel)] : [], kinder });
  it("Titel in derselben Zeile, mit und ohne Leerzeichen, mit Attribut", () => {
    for (const kopf of ["<details><summary>T</summary>", "<details> <summary>T</summary>", "<details open><summary>T</summary>"])
      expect(kbloecke(`${kopf}\nx\n</details>`)).toEqual([kasten("T", absatz("x"))]);
  });
  it("Titel in eingerückter Zeile, Inhalt ohne Zusätze", () => {
    expect(kbloecke("<details>\n  <summary>T</summary>\nx\ny\n</details>")).toEqual([kasten("T", absatz("x y"))]);
  });
  it("ohne summary bleibt jede Zeile einmal stehen", () => {
    expect(kbloecke("<details>\na\n\nb\n</details>")).toEqual([kasten("", absatz("a"), absatz("b"))]);
  });
  it("<summary> mitten im Satz ist kein Titel", () => {
    expect(kbloecke("<details>\nsiehe <summary> dort\n</details>")).toEqual([kasten("", absatz("siehe <summary> dort"))]);
  });
  it("Kasten im Kasten", () => {
    expect(kbloecke("<details>\n<details>\nx\n</details>\ny\n</details>\nz")).toEqual([kasten("", kasten("", absatz("x")), absatz("y")), absatz("z")]);
  });
  it("Text hinter der öffnenden Marke oder davor: kein Kasten", () => {
    expect(arten("<details> und mehr")).not.toContain("details");
    expect(arten("Marke <details>")).toEqual(["absatz"]);
  });
});

describe("Zitat", () => {
  it("„>“ mitten in der Folgezeile verlängert das Zitat nicht", () => {
    expect(kbloecke("> a\nb > c")).toEqual([{ art: "zitat", zeilen: [[T("a")]] }, absatz("b > c")]);
    expect(kbloecke(">c")).toEqual([{ art: "zitat", zeilen: [[T("c")]] }]);
  });
  it("leere Zitatzeile mit Leerzeichen erzeugt keinen Umbruch", () => {
    const b = kbloecke("> a\n>   \n> b")[0];
    if (b?.art !== "zitat") throw new Error("kein Zitat");
    expect(b.zeilen[0]!.map((t) => t.art)).toEqual(["text"]);
  });
});

describe("Liste", () => {
  it("Ebenen mit Leerzeichen und Tabulator (Tab = 4)", () => {
    expect(punkte(kbloecke("- a\n  - b\n    - c")[0]).map((p) => p.ebene)).toEqual([0, 1, 2]);
    expect(punkte(kbloecke("- a\n\t- b")[0]).map((p) => p.ebene)).toEqual([0, 2]);
  });
  it("Leerzeile vor Punkt oder eingerückter Zeile hält die Liste", () => {
    expect(punkte(kbloecke("- a\n\n- b")[0])).toHaveLength(2);
    for (const einzug of [" ", "  ", "    "])
      expect(kbloecke(`- a\n\n${einzug}b`)).toEqual([{ art: "liste", geordnet: false, start: 1, punkte: [{ ebene: 0, teile: [T("a b")] }] }]);
  });
  it("Leerzeile vor Text oder anderer Listenart beendet sie", () => {
    expect(arten("- a\n\nText dazu")).toEqual(["liste", "absatz"]);
    expect(arten("- a\n\n1. b")).toEqual(["liste", "liste"]);
  });
  it("nicht eingerückter Text gehört nicht zum Punkt", () => {
    expect(arten("- a\nText dazu")).toEqual(["liste", "absatz"]);
  });
  it("eine Zahl mit Punkt im Text macht den Strich nicht zur Nummer", () => {
    expect(punkte(kbloecke("- siehe 3. Kapitel")[0])).toEqual([{ ebene: 0, teile: [T("siehe 3. Kapitel")] }]);
  });
  it("gemischt: eingerückte Nummer unter Strich behält ihre Nummer", () => {
    expect(punkte(kbloecke("- a\n  2. b")[0]).map((p) => p.nummer)).toEqual([null, 2]);
  });
  it("Startnummer auch eingerückt und zweistellig", () => {
    expect(kbloecke("  12. a")[0]).toMatchObject({ art: "liste", geordnet: true, start: 12 });
  });
  it("``` oder <details> mitten in einer Fortsetzungszeile beendet die Liste nicht", () => {
    for (const wort of ["```", "<details>", "</details>"])
      expect(arten(`- a\n  siehe ${wort} dort`)).toEqual(["liste"]);
  });
});

describe("Trenner und Zeilen", () => {
  it("drei Striche, eingerückt und mit Leerzeichen dahinter", () => {
    for (const z of ["---", "  ---", "---  ", "-----"]) expect(arten(z)).toEqual(["trenner"]);
    for (const z of ["-", "--- a", "a ---"]) expect(arten(z)).not.toContain("trenner");
  });
  it("Windows- und alte Mac-Zeilenenden trennen Zeilen", () => {
    expect(arten("# a\r\nb")).toEqual(["ueberschrift", "absatz"]);
    expect(arten("# a\rb")).toEqual(["ueberschrift", "absatz"]);
  });
  it("Leerzeilen am Ende erzeugen keinen leeren Absatz", () => {
    expect(kbloecke("a\n\n   \n")).toEqual([absatz("a")]);
  });
});

describe("Abschnitte", () => {
  it("Zaun eingerückt, Titel ohne Leerraum am Ende", () => {
    expect(abschnitte("## 3.1 A   \n  ```\n## 3.2 nein\n  ```")).toEqual([
      { nummer: "3.1", id: "kurs-3-1", titel: "A", koerper: "  ```\n## 3.2 nein\n  ```" },
    ]);
    expect(abschnitte("## 3.1 A\r\nx\r\n")[0]!.koerper).toBe("x\n");
  });
});

describe("Ränder, die oben fehlen", () => {
  it("Kennung nur an Ebene 2 mit Nummer am Anfang", () => {
    for (const q of ["## Zu 3.1 Netz", "### 3.1 Netz"]) expect(kbloecke(q)[0]).toMatchObject({ id: null });
  });
  it("offener Codeblock endet am Textende", () => {
    expect(kbloecke("```\na")).toEqual([{ art: "code", sprache: "", text: "a" }]);
  });
  it("innerer Kasten mit Attribut zählt mit", () => {
    expect(arten("<details>\n<details open>\nx\n</details>\ny\n</details>")).toEqual(["details"]);
  });
  it("Titel ohne schließende Marke und mit Leerraum darin", () => {
    for (const s of ["<summary>T", "<summary> T </summary>"])
      expect(kbloecke(`<details>\n${s}\nx\n</details>`)).toEqual([{ art: "details", titel: [T("T")], kinder: [absatz("x")] }]);
  });
  it("eine Zeile nur aus Leerzeichen zählt als Leerzeile", () => {
    expect(punkte(kbloecke("- a\n   \n- b")[0])).toHaveLength(2);
  });
  it("Abschnitte: mehrere Leerzeichen nach ##, alte Mac-Zeilenenden", () => {
    expect(abschnitte("##   3.1 A\rx")).toEqual([{ nummer: "3.1", id: "kurs-3-1", titel: "A", koerper: "x" }]);
  });
  it("Abschnitte: ``` und ## mitten in der Zeile wirken nicht", () => {
    expect(abschnitte("## 3.1 A\nsiehe ``` hier\nsiehe ## 3.9 Z\n## 3.2 B").map((a) => a.nummer)).toEqual(["3.1", "3.2"]);
  });
});
