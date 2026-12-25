/* CR1 (23.12.2026): der Kursleser hatte im Nachtlauf 51022223153 den schlechtesten Wert (57 %). Erwartet wird hier, was ein Leser
   des Kurses sehen soll (Markdown-Regel), von Hand hingeschrieben, nicht aus dem Leser abgeleitet. */
import { describe, it, expect } from "vitest";
import { abschnitte, ankerAbschnitt, fliess, kbloecke, type KBlock } from "./kursmd.ts";

const T = (text: string) => ({ art: "text", text });
const absatz = (text: string) => ({ art: "absatz", teile: [T(text)] });
const liste = (b: KBlock | undefined) => {
  if (b?.art !== "liste") throw new Error("keine Liste: " + JSON.stringify(b));
  return b;
};

describe("Fließtext", () => {
  it("Code steht ohne Striche, der Text davor und danach genau einmal", () => {
    expect(fliess("Mit `ping` prüfen")).toEqual([T("Mit "), { art: "code", text: "ping" }, T(" prüfen")]);
    expect(fliess("`ping`")).toEqual([{ art: "code", text: "ping" }]);
    expect(fliess("`<br>` bleibt")).toEqual([{ art: "code", text: "<br>" }, T(" bleibt")]);
  });
  it("fremder Link wird reiner Text, Sprungziel bleibt Link", () => {
    expect(fliess("[Seite](https://x.de)")).toEqual([T("Seite")]);
    expect(fliess("[leer]()")).toEqual([T("leer")]);
    expect(fliess("[Netz](#31-netz)")).toEqual([{ art: "link", text: "Netz", href: "#31-netz", abschnitt: "3.1" }]);
  });
  it("Abschnittsanker nur am Anfang des Ziels", () => {
    expect(ankerAbschnitt("#teil#31-x")).toBeNull();
    expect(ankerAbschnitt("#311-x")).toBeNull();
  });
  it("kursiv und fett aus HTML, Fett mit Code und Link darin", () => {
    expect(fliess("<em>nur</em>")).toEqual([{ art: "kursiv", text: "nur" }]);
    expect(fliess("**`/64` ist fest**")).toEqual([{ art: "fett", text: "/64" }, { art: "fett", text: " ist fest" }]);
    expect(fliess("**siehe [Netz](#31-netz)**")).toEqual([{ art: "fett", text: "siehe " }, { art: "link", text: "Netz", href: "#31-netz", abschnitt: "3.1" }]);
  });
});

describe("Überschrift", () => {
  it("id nur an Ebene 2 und nur mit Nummer am Anfang; Anker und Leerraum fallen weg", () => {
    expect(kbloecke("##   3.1 Netz   {#31-netz}  ")).toEqual([{ art: "ueberschrift", ebene: 2, teile: [T("3.1 Netz")], id: "kurs-3-1" }]);
    expect(kbloecke("### 3.1 Netz")).toEqual([{ art: "ueberschrift", ebene: 3, teile: [T("3.1 Netz")], id: null }]);
    expect(kbloecke("## Zu 3.1 Netz")).toEqual([{ art: "ueberschrift", ebene: 2, teile: [T("Zu 3.1 Netz")], id: null }]);
  });
  it("Raute mitten im Satz ist keine Überschrift", () => {
    expect(kbloecke("Taste # drücken")).toEqual([absatz("Taste # drücken")]);
  });
});

describe("Tabelle", () => {
  it("Zellen ohne Rand, Trennzeile weg, leere Zelle bleibt an ihrem Platz", () => {
    expect(kbloecke("  | A | B |  \n  |---|---|\n  | 1 |  |\n| 2 | drei vier |")).toEqual([
      { art: "tabelle", kopf: [[T("A")], [T("B")]], zeilen: [[[T("1")], []], [[T("2")], [T("drei vier")]]] },
    ]);
  });
  it("ohne Randstriche am Ende geht keine Zelle verloren", () => {
    expect(kbloecke("| A | B\n|---|---\n| 1 | 2")).toEqual([{ art: "tabelle", kopf: [[T("A")], [T("B")]], zeilen: [[[T("1")], [T("2")]]] }]);
  });
});

describe("Codeblock", () => {
  it("Sprache, Inhalt mit Einzug, danach geht es normal weiter", () => {
    expect(kbloecke("```bash  \nip a\n  ls\n```  \nText")).toEqual([{ art: "code", sprache: "bash", text: "ip a\n  ls" }, absatz("Text")]);
    expect(kbloecke("  ``` sql\nSELECT 1\n  ```")).toEqual([{ art: "code", sprache: "sql", text: "SELECT 1" }]);
    expect(kbloecke("```\nx\n```")).toEqual([{ art: "code", sprache: "", text: "x" }]);
  });
  it("Zaun mitten in der Zeile oder mit Text dahinter schließt nicht", () => {
    expect(kbloecke("```\na ```\n```b\n``` c\nd\n```")).toEqual([{ art: "code", sprache: "", text: "a ```\n```b\n``` c\nd" }]);
  });
  it("Zaun mitten im Satz öffnet nicht", () => {
    expect(kbloecke("Zaun: ```")).toEqual([absatz("Zaun: ```")]);
  });
  it("offener Block endet am Textende, ohne zusätzliche Zeile", () => {
    expect(kbloecke("```\na\nb")).toEqual([{ art: "code", sprache: "", text: "a\nb" }]);
  });
});

describe("Aufklappkasten", () => {
  it("Kurzform in einer Zeile: Titel und Inhalt", () => {
    expect(kbloecke("<details open><summary> Lösung </summary>\n42\n</details>\nDanach")).toEqual([
      { art: "details", titel: [T("Lösung")], kinder: [absatz("42")] }, absatz("Danach"),
    ]);
  });
  it("Titel in eigener, eingerückter Zeile; was davor steht, bleibt Inhalt", () => {
    expect(kbloecke("<details>\nVorab\n  <summary>Tipp</summary>\nInhalt eins\n\nInhalt zwei\n</details>")).toEqual([
      { art: "details", titel: [T("Tipp")], kinder: [absatz("Vorab Inhalt eins"), absatz("Inhalt zwei")] },
    ]);
  });
  it("Titel ohne schließende Marke", () => {
    expect(kbloecke("<details>\n<summary>Tipp\nInhalt\n</details>")).toEqual([{ art: "details", titel: [T("Tipp")], kinder: [absatz("Inhalt")] }]);
  });
  it("ohne Titel leer, kein erfundener Text, erste Zeile bleibt", () => {
    expect(kbloecke("<details>\nNur Inhalt\n</details>")).toEqual([{ art: "details", titel: [], kinder: [absatz("Nur Inhalt")] }]);
  });
  it("Kasten im Kasten: der innere schließt den äußeren nicht", () => {
    expect(kbloecke("<details class=\"a\">\n<summary>Außen</summary>\n<details class=\"b\">\n<summary>Innen</summary>\ntief\n</details>\nnoch außen\n</details>\nDanach")).toEqual([
      { art: "details", titel: [T("Außen")], kinder: [{ art: "details", titel: [T("Innen")], kinder: [absatz("tief")] }, absatz("noch außen")] },
      absatz("Danach"),
    ]);
  });
  it("offener Kasten endet am Textende", () => {
    expect(kbloecke("<details>\n<summary>T</summary>\nx")).toEqual([{ art: "details", titel: [T("T")], kinder: [absatz("x")] }]);
  });
  it("das Wort mitten im Satz öffnet keinen Kasten", () => {
    expect(kbloecke("Marke <details>")).toEqual([absatz("Marke <details>")]);
  });
});

describe("Zitat", () => {
  it("Zeichen und ein Leerzeichen weg, auch ohne Leerzeichen, „>“ im Text bleibt", () => {
    expect(kbloecke("> a > b\n>c\nText")).toEqual([{ art: "zitat", zeilen: [[T("a > b c")]] }, absatz("Text")]);
    expect(kbloecke("5 > 3")).toEqual([absatz("5 > 3")]);
  });
});

describe("Liste", () => {
  it("Punkt, Stern und Nummer: Zeichen weg, der Rest unverändert", () => {
    expect(kbloecke("- a - b\n*  c")).toEqual([{ art: "liste", geordnet: false, start: 1, punkte: [{ ebene: 0, teile: [T("a - b")] }, { ebene: 0, teile: [T("c")] }] }]);
    expect(kbloecke("10. zehn\n11. elf")).toEqual([{ art: "liste", geordnet: true, start: 10, punkte: [{ ebene: 0, teile: [T("zehn")] }, { ebene: 0, teile: [T("elf")] }] }]);
    expect(liste(kbloecke("  3. Stufe 7. Klasse")[0])).toMatchObject({ start: 3, punkte: [{ teile: [T("Stufe 7. Klasse")] }] });
  });
  it("Ebene zählt ab der ersten Zeile: zwei Leerzeichen je Stufe, ein Tabulator rückt auch ein", () => {
    expect(liste(kbloecke("  - a\n    - b\n      - c\n- d")[0]).punkte.map((p) => p.ebene)).toEqual([0, 1, 2, 0]);
    expect(liste(kbloecke("- a\n\t- b")[0]).punkte[1]!.ebene).toBeGreaterThan(0);
  });
  it("eingerückte Zeile setzt den letzten Punkt fort, auch Fett über den Umbruch", () => {
    expect(liste(kbloecke("- eins\n- zwei\n   geht weiter")[0]).punkte.map((p) => p.teile)).toEqual([[T("eins")], [T("zwei geht weiter")]]);
    expect(liste(kbloecke("- **fett\n  bleibt**")[0]).punkte[0]!.teile).toEqual([{ art: "fett", text: "fett bleibt" }]);
  });
  it("nicht eingerückter Text beendet die Liste", () => {
    expect(kbloecke("- eins\nText dazu")).toEqual([{ art: "liste", geordnet: false, start: 1, punkte: [{ ebene: 0, teile: [T("eins")] }] }, absatz("Text dazu")]);
  });
  it("Leerzeile hält die Liste, wenn ein Punkt oder eine eingerückte Zeile folgt", () => {
    expect(liste(kbloecke("- eins\n\n- zwei")[0]).punkte).toHaveLength(2);
    expect(liste(kbloecke("1. eins\n   \n2. zwei")[0]).punkte).toHaveLength(2);
    expect(liste(kbloecke("- eins\n\n  weiter")[0]).punkte).toHaveLength(1);
  });
  it("Leerzeile beendet sie, wenn Text, eine andere Listenart oder nichts folgt", () => {
    expect(kbloecke("- eins\n\nText dazu").map((b) => b.art)).toEqual(["liste", "absatz"]);
    expect(kbloecke("- eins\n\n1. zwei").map((b) => b.art === "liste" && b.geordnet)).toEqual([false, true]);
    expect(kbloecke("- eins\n")).toHaveLength(1);
  });
  it("Kasten unter einem Punkt wird ein eigener Block", () => {
    expect(kbloecke("- eins\n  <details>\n  <summary>T</summary>\n  x\n  </details>").map((b) => b.art)).toEqual(["liste", "details"]);
    expect(liste(kbloecke("- eins\n  siehe <details> dort")[0]).punkte[0]!.teile).toEqual([T("eins siehe <details> dort")]);
  });
});

describe("Absatz und Trenner", () => {
  it("Zeilen werden mit einem Leerzeichen verbunden, vor <br> keines", () => {
    expect(kbloecke("  eins\nzwei\n<br>drei")).toEqual([{ art: "absatz", teile: [T("eins zwei"), { art: "umbruch" }, T("drei")] }]);
  });
  it("Trenner: ab drei Striche, auch eingerückt; im Text oder mit Text dahinter nicht", () => {
    expect(kbloecke("a\n\n---\n\n  -----  \nb").map((b) => b.art)).toEqual(["absatz", "trenner", "trenner", "absatz"]);
    expect(kbloecke("a ---")).toEqual([absatz("a ---")]);
    expect(kbloecke("--- a")).toEqual([absatz("--- a")]);
    expect(kbloecke("--")).toEqual([absatz("--")]);
  });
  it("Leerzeilen erzeugen nichts, jede Zeilenende-Art zählt gleich", () => {
    expect(kbloecke("\n  \n\t\na\n\n")).toEqual([absatz("a")]);
    expect(kbloecke("")).toEqual([]);
    for (const e of ["\n", "\r\n", "\r"]) expect(kbloecke(["a", "", "b"].join(e))).toEqual([absatz("a"), absatz("b")]);
  });
});

describe("Abschnitte", () => {
  it("Nummer, id, Titel und Körper genau, jede Zeilenende-Art", () => {
    const soll = [
      { nummer: "3.1", id: "kurs-3-1", titel: "Netz", koerper: "a\n\nb" },
      { nummer: "3.2", id: "kurs-3-2", titel: "Kabel", koerper: "c" },
    ];
    for (const e of ["\n", "\r\n", "\r"])
      expect(abschnitte(["Vorspann", "##   3.1   Netz  {#31-netz} ", "a", "", "b", "## 3.2 Kabel", "c"].join(e))).toEqual(soll);
  });
  it("Raute-Nummer mitten in der Zeile trennt nicht, Ebene 3 auch nicht", () => {
    expect(abschnitte("## 3.1 Netz\nsiehe ## 3.2 Kabel\n### 3.3 Tiefer\nx")).toEqual([
      { nummer: "3.1", id: "kurs-3-1", titel: "Netz", koerper: "siehe ## 3.2 Kabel\n### 3.3 Tiefer\nx" },
    ]);
  });
  it("Zaun nur am Zeilenanfang (auch eingerückt) schaltet den Codemodus", () => {
    expect(abschnitte("## 3.1 A\nWort ``` mitten\n## 3.2 B\nx").map((a) => a.nummer)).toEqual(["3.1", "3.2"]);
    expect(abschnitte("## 3.1 A\n  ```\n## 3.2 nein\n  ```\n## 3.3 C").map((a) => a.nummer)).toEqual(["3.1", "3.3"]);
  });
  it("ohne Abschnitt leer", () => {
    expect(abschnitte("# Modul\nText")).toEqual([]);
  });
});
