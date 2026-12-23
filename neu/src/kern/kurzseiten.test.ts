/* KS5: Kurzseiten zerlegen und fuer die App vorbereiten – an kleinen Texten und am echten Bestand (`kurz/*.md`). */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { KURZSEITEN } from "@/schirme/kurzmodul";
import { KURS } from "./tabellen/kurs.ts";
import { abschnitte, kbloecke, type KBlock } from "./kursmd";
import { findeZiel, kurzseiten, zerlege } from "./kurzseiten";
import { bereite, finde, kurzEintraege } from "./suche";

const ORDNER = path.resolve(__dirname, "../../../kurz");
const quelle = (id: string) => fs.readFileSync(path.join(ORDNER, /^\d/.test(id) ? `kurz_${id}.md` : `kurz_99_${id}.md`), "utf8");
const flach = (b: KBlock[]): KBlock[] => b.flatMap((x) => (x.art === "details" ? [x, ...flach(x.kinder)] : [x]));

const PROBE = [
  "# Kurzseite 03 – Probe", "", "Vorspann", "", "## 3.2 Größe und Maß (Kurs 3.2 und 4.2)", "", "Text → bleibt", "",
  "```", "## kein Thema", "1. a → b", "- [ ] roh", "```", "", "**Frag dich ab**", "1. Was? → Das → und das", "2. Ohne Pfeil", "",
  "1. Schritt → später", "", "### Teil (gebraucht in Kurs 4.1)", "- [ ] prüfen [Text](https://www.ihk.de/a/b.pdf).", "", "## Ohne Verweis (Kurs)", "Ende",
].join("\r\n");

describe("zerlege", () => {
  const s = zerlege("03", PROBE);
  it("Titel, Vorspann und Themen; Codebloecke trennen nicht", () => {
    expect([s.titel, s.name, s.kopf]).toEqual(["Kurzseite 03 – Probe", "Kurzseite 03", "Vorspann"]);
    expect(s.abschnitte.map((a) => [a.id, a.titel])).toEqual([["groesse-und-mass", "3.2 Größe und Maß"], ["ohne-verweis-kurs", "Ohne Verweis (Kurs)"]]);
    expect(s.abschnitte[0]!.koerper).toContain("```\n## kein Thema\n1. a → b\n- [ ] roh\n```");
  });
  it("der Kursverweis wird zur Zeile mit Links, auch unter Zwischenueberschriften", () => {
    const k = s.abschnitte[0]!.koerper;
    expect(k.startsWith("Ausführlich: [Kurs 3.2](#32-kurs) und [Kurs 4.2](#42-kurs)\n")).toBe(true);
    expect(k).toContain("### Teil\n\nAusführlich: [Kurs 4.1](#41-kurs)\n☐".replace("☐", "- ☐ prüfen Text (ihk.de)."));
  });
  it("nur unter „Frag dich ab“ wird die Antwort am ersten Pfeil aufklappbar", () => {
    const k = s.abschnitte[0]!.koerper;
    expect(k).toContain("<details>\n<summary>1. Was?</summary>\n\nDas → und das\n\n</details>\n2. Ohne Pfeil");
    expect(k).toContain("Text → bleibt");
    expect(k).toContain("\n1. Schritt → später\n");
    expect(k.match(/<details>/g)).toHaveLength(1);
  });
});

describe("findeZiel", () => {
  it("Seite, Thema, beides falsch", () => {
    const s = [zerlege("03", PROBE)];
    expect(findeZiel(s, "03")).toEqual({ seite: s[0], abschnitt: null, da: true });
    expect(findeZiel(s, "03/groesse-und-mass")).toEqual({ seite: s[0], abschnitt: "groesse-und-mass", da: true });
    expect(findeZiel(s, "03/nix")).toEqual({ seite: s[0], abschnitt: null, da: false });
    expect(findeZiel(s, "44")).toEqual({ seite: null, abschnitt: null, da: false });
    expect(findeZiel(s, "")).toEqual({ seite: null, abschnitt: null, da: false });
  });
});

describe("Bestand", () => {
  it("jede Datei in kurz/ ist eine Seite, in fester Reihenfolge", () => {
    expect(KURZSEITEN.map((s) => s.id)).toEqual(["01", "02", "03", "04", "05", "06", "07", "08", "formeln", "pruefungstag"]);
    expect(fs.readdirSync(ORDNER).filter((n) => n.endsWith(".md"))).toHaveLength(KURZSEITEN.length);
    expect(KURZSEITEN.map((s) => s.name).slice(7)).toEqual(["Kurzseite 08", "Formelsammlung", "Prüfungstag"]);
    expect(kurzseiten({})).toEqual([]);
  });
  it.each(KURZSEITEN.map((s) => [s.id, s] as const))("%s: kein Thema fehlt, Sprungziele eindeutig, Kursverweise treffen", (id, s) => {
    const md = quelle(id);
    expect(s.titel).not.toBe("");
    expect(s.abschnitte).toHaveLength(md.match(/^## /gm)!.length);
    expect(new Set(s.abschnitte.map((a) => a.id)).size).toBe(s.abschnitte.length);
    for (const a of s.abschnitte) expect(a.id, a.titel).toMatch(/^[a-z][a-z0-9-]+$/);
    const alles = [s.kopf, ...s.abschnitte.map((a) => a.koerper)].join("\n");
    const da = new Set(Object.values(KURS).flatMap((k) => abschnitte(k).map((a) => a.nummer)));
    const ziele = [...alles.matchAll(/\[Kurs (\d\.\d)\]/g)].map((m) => m[1]!);
    expect(ziele.filter((z) => !da.has(z))).toEqual([]);
    expect(s.abschnitte.map((a) => a.titel).filter((t) => /Kurs \d/.test(t))).toEqual([]);
    expect(alles).not.toMatch(/^#+ .*Kurs \d|\[ \]|\]\(http/m);
  });
  it("jede Selbstfrage mit Pfeil ist zugeklappt, und der Pfeil steht nicht mehr in der Frage", () => {
    for (const s of KURZSEITEN) {
      const fragen = [...quelle(s.id).matchAll(/\*\*Frag dich ab\*\*\r?\n((?:\d+\. .+(?:\r?\n|$))+)/g)].flatMap((m) => m[1]!.trim().split(/\r?\n/));
      const auf = s.abschnitte.flatMap((a) => flach(kbloecke(a.koerper))).filter((b) => b.art === "details");
      expect(auf, s.id).toHaveLength(fragen.length);
      for (const b of auf) {
        expect(b.titel.map((t) => ("text" in t ? t.text : "")).join("")).toMatch(/^\d+\. [^→]+[?.!“)]$/);
        expect(b.kinder.length).toBeGreaterThan(0);
      }
    }
    expect(KURZSEITEN[2]!.abschnitte.some((a) => a.koerper.includes("<details>"))).toBe(true);
  });
  it("Suche: jedes Thema ist ueber seinen Titel zu finden und fuehrt auf ein Ziel, das es gibt", () => {
    const e = kurzEintraege(KURZSEITEN);
    const b = bereite(e);
    expect(new Set(e.map((x) => x.key)).size).toBe(e.length);
    for (const s of KURZSEITEN) for (const a of s.abschnitte) {
      expect(finde(b, a.titel.replace(/^\d+\. /, "")).some((x) => x.ziel === `${s.id}/${a.id}`), a.titel).toBe(true);
    }
    expect(finde(b, "Aufgaben mit je 20 bis 30 Punkten")[0]!.ziel).toBe("pruefungstag");
    for (const x of e) {
      expect(findeZiel(KURZSEITEN, x.ziel).da, x.ziel).toBe(true);
      expect(x.marke).toMatch(/^(Kurzseite 0\d|Formelsammlung|Prüfungstag)$/);
      expect(x.text).not.toMatch(/\*\*|<\/?(details|summary)/);
    }
  });
});
