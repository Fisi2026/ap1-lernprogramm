import { describe, it, expect } from "vitest";
import { kbloecke, abschnitte, fliess, ankerAbschnitt } from "./kursmd.ts";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const FIX = `# Modul 03 – Test

## Modulübersicht
Vorspann

## 3.1 Erster Abschnitt {#31-erster}
Absatz mit **fett** und \`code\`.
<br>• Zeile zwei mit <strong>stark</strong>

### Unterpunkt
- eins
  - zwei
- drei

1. a
2. b

| A | B |
|---|---|
| 1 | 2 |

\`\`\`
<include> bleibt Text
## keine Ueberschrift
\`\`\`

<details>
<summary>Lösung anzeigen</summary>
**Antwort** hier
- Punkt
</details>

> Zitat eins
> Zitat zwei

## 3.2 Zweiter ohne Anker
Text mit [Sprung](#31-erster) und [böse](javascript:alert(1)).

## Zusammenfassung
Gehört zu keinem Abschnitt.
`;

describe("kursmd – Blöcke", () => {
  const b = kbloecke(FIX);
  const arten = (x: typeof b) => x.map((k) => k.art);

  it("erkennt alle Blockarten", () => {
    const a = abschnitte(FIX).find((x) => x.nummer === "3.1")!;
    const k = kbloecke(a.koerper);
    expect(new Set(arten(k))).toEqual(new Set(["absatz", "ueberschrift", "liste", "tabelle", "code", "details", "zitat"]));
  });

  it("schneidet {#…} ab und vergibt kurs-X-Y nur an H2 mit Nummer", () => {
    const h = b.filter((k) => k.art === "ueberschrift") as Extract<typeof b[number], { art: "ueberschrift" }>[];
    const h31 = h.find((x) => x.id === "kurs-3-1")!;
    expect(JSON.stringify(h31.teile)).not.toContain("{#");
    expect(h.find((x) => x.ebene === 3)!.id).toBeNull();
    expect(h.find((x) => x.teile[0]?.art === "text" && (x.teile[0] as { text: string }).text === "Modulübersicht")!.id).toBeNull();
  });

  it("<details>: Titel aus <summary>, Inhalt als Blöcke", () => {
    const d = b.find((k) => k.art === "details");
    expect(d).toBeTruthy();
    if (d?.art !== "details") throw new Error();
    expect(d.titel).toEqual([{ art: "text", text: "Lösung anzeigen" }]);
    expect(arten(d.kinder)).toEqual(["absatz", "liste"]);
  });

  it("Codeblock: Inhalt bleibt Text, auch <include> und ##", () => {
    const c = b.find((k) => k.art === "code");
    if (c?.art !== "code") throw new Error();
    expect(c.text).toBe("<include> bleibt Text\n## keine Ueberschrift");
  });

  it("Tabelle: Kopf, Trennstrich weg", () => {
    const t = b.find((k) => k.art === "tabelle");
    if (t?.art !== "tabelle") throw new Error();
    expect(t.kopf).toHaveLength(2);
    expect(t.zeilen).toHaveLength(1);
  });

  it("verschachtelte Liste trägt die Ebene", () => {
    const l = b.find((k) => k.art === "liste");
    if (l?.art !== "liste") throw new Error();
    expect(l.punkte.map((p) => p.ebene)).toEqual([0, 1, 0]);
  });

  it("Zitat über mehrere Zeilen = ein Block", () => {
    const z = b.find((k) => k.art === "zitat");
    if (z?.art !== "zitat") throw new Error();
    expect(z.zeilen).toHaveLength(1);   // seit CR2 verbunden, damit Fett ueber den Umbruch gehen darf
  });

  it("<br> und <strong> werden Umbruch / fett", () => {
    const t = fliess("a<br>b <strong>c</strong>");
    expect(t.map((x) => x.art)).toEqual(["text", "umbruch", "text", "fett"]);
  });

  it("Links nur auf #-Ziele; javascript: wird Text", () => {
    const t = fliess("[ok](#31-x) [böse](javascript:alert(1)) [web](https://x.de)");
    expect(t.filter((x) => x.art === "link")).toHaveLength(1);
    expect(JSON.stringify(t)).not.toContain("javascript");
    expect(ankerAbschnitt("#31-x")).toBe("3.1");
    expect(ankerAbschnitt("#oben")).toBeNull();
  });

  it("unbekanntes HTML bleibt Text", () => {
    expect(fliess("<include> x")).toEqual([{ art: "text", text: "<include> x" }]);
  });
});

describe("kursmd – Abschnitte", () => {
  it("zerlegt in X.Y, ohne Übersicht und ohne Schlusskapitel", () => {
    const a = abschnitte(FIX);
    expect(a.map((x) => x.nummer)).toEqual(["3.1", "3.2"]);
    expect(a[0]!.id).toBe("kurs-3-1");
    expect(a[0]!.titel).toBe("Erster Abschnitt");
    expect(a[1]!.koerper).not.toContain("Gehört zu keinem");
    expect(a[0]!.koerper).toContain("## keine Ueberschrift"); // im Codeblock: kein Trenner
  });
});

describe("kursmd – echter Kurs (nur lesen)", () => {
  const wurzel = resolve(__dirname, "../../..");
  const dateien = readdirSync(wurzel).filter((f) => /^0[1-8]_.*\.md$/.test(f)).sort();
  it("42 eindeutige Abschnitts-IDs über alle acht Module", () => {
    expect(dateien).toHaveLength(8);
    const ids = dateien.flatMap((f) => abschnitte(readFileSync(resolve(wurzel, f), "utf8")).map((a) => a.id));
    expect(ids).toHaveLength(42);
    expect(new Set(ids).size).toBe(42);
  });
  it("Zeile für Zeile: jede Zeile landet in einem Block (kein Absturz, kein <details> übrig)", () => {
    for (const f of dateien) {
      const k = JSON.stringify(kbloecke(readFileSync(resolve(wurzel, f), "utf8")));
      expect(k).not.toContain("<details");
      expect(k).not.toContain("</details>");
    }
  });
});
