/* UE1: Abkuerzungen trainieren – am ganzen Lexikon gemessen, nicht an Beispielen. */
import { describe, expect, it } from "vitest";
import { abkuerzungen } from "./glossar";
import { ABKUERZUNGEN } from "./tabellen/abkuerzungen";
import { VERWANDT, ABK_RUNDE, abkGewicht, abkRunde, auswahlZu, bucheAbk, pruefeLangform } from "./abktraining";
import { leererStand, pruefe } from "./stand";
import { anzahlBeantwortet } from "./ziehen";
import { dayKey } from "./lernen";

const LISTE = abkuerzungen();
const eintrag = (k: string) => LISTE.find((a) => a.kurz === k)!;
function saat(n: number): () => number {
  let x = n;
  return () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648);
}

describe("pruefeLangform", () => {
  it("jede Langform des Lexikons gilt als richtig, je Bedeutung und ohne Klammer", () => {
    for (const a of LISTE) {
      for (const teil of a.lang.split(" · ")) {
        expect([a.kurz, pruefeLangform(a, teil)]).toEqual([a.kurz, "richtig"]);
        expect([a.kurz, pruefeLangform(a, teil.replace(/\([^)]*\)/, ""))]).toEqual([a.kurz, "richtig"]);
      }
    }
  });
  it("keine Langform gilt fuer ein anderes Kuerzel (alle Paare)", () => {
    const faelle: string[] = [];
    for (const a of LISTE) for (const b of LISTE) {
      if (a !== b && b.lang.split(" · ").some((t) => pruefeLangform(a, t) === "richtig")) faelle.push(`${b.kurz} gilt fuer ${a.kurz}`);
    }
    expect(faelle).toEqual([]);
  });
  it("Schreibweise und kleine Tippfehler stoeren nicht", () => {
    expect(pruefeLangform(eintrag("DHCP"), "dynamic host configuraton protocol")).toBe("richtig");
    expect(pruefeLangform(eintrag("DBMS"), "Datenbankmanagementsystem")).toBe("richtig");
    expect(pruefeLangform(eintrag("FAZ"), "fruehester Anfangszeitpunkt")).toBe("richtig");
    expect(pruefeLangform(eintrag("PK"), "Primärschlüssel")).toBe("richtig");
    expect(pruefeLangform(eintrag("AP"), "Abschlussprüfung")).toBe("richtig");
  });
  it("Unbekanntes heisst unklar, nie falsch; leer bleibt leer", () => {
    expect(pruefeLangform(eintrag("MFA"), "Multi-Faktor-Authentifizierung")).toBe("unklar");
    expect(pruefeLangform(eintrag("GiB"), "Kibibyte")).toBe("unklar");
    expect(pruefeLangform(eintrag("IPv6"), "Internet Protocol Version 4")).toBe("unklar");
    expect(pruefeLangform(eintrag("LAN"), "Local Network")).toBe("unklar");
    expect(pruefeLangform(eintrag("LAN"), " - ")).toBe("leer");
  });
});

describe("auswahlZu", () => {
  it("jede Auswahl: vier verschiedene, die richtige dabei, keine verwandte, keine in der Erklaerung genannte", () => {
    const rng = saat(7);
    let mit = 0;
    for (const a of LISTE) for (let i = 0; i < 20; i++) {
      const o = auswahlZu(LISTE, a, rng);
      if (!o) continue;
      mit++;
      expect(new Set(o).size).toBe(4);
      expect(o).toContain(a.kurz);
      for (const k of o) {
        expect(new RegExp(`(^|[^\\p{L}\\p{N}])${k.replace("/", "\\/")}([^\\p{L}\\p{N}]|$)`, "u").test(a.def), `${k} steht in der Erklaerung von ${a.kurz}`).toBe(false);
        if (k !== a.kurz) {
          expect(eintrag(k).kat).toBe(a.kat);
          expect(VERWANDT.some((g) => g.includes(k) && g.includes(a.kurz)), `${a.kurz} neben ${k}`).toBe(false);
        }
      }
    }
    /* Fast alle Eintraege haben eine Auswahl; ohne sie bleibt die Langform. */
    expect(mit / 20).toBeGreaterThan(200);
  });
  it("die richtige Antwort steht nicht immer an derselben Stelle", () => {
    const rng = saat(3);
    const stellen = new Set(Array.from({ length: 60 }, () => auswahlZu(LISTE, eintrag("DNS"), rng)!.indexOf("DNS")));
    expect(stellen.size).toBe(4);
  });
  it("die Erklaerung nennt das Kuerzel selbst: keine Auswahl", () => {
    expect(auswahlZu(LISTE, eintrag("DIN"))).toBeNull();
    expect(auswahlZu(LISTE, eintrag("AP"))).toBeNull(); // „AP1, AP2“
  });
  it("VERWANDT nennt nur Kuerzel, die es gibt", () => {
    const da = new Set(ABKUERZUNGEN.map((a) => a.kurz));
    expect(VERWANDT.flat().filter((k) => !da.has(k))).toEqual([]);
  });
});

describe("abkRunde und bucheAbk", () => {
  it("zehn verschiedene Kuerzel, beide Arten", () => {
    const r = abkRunde(leererStand(), LISTE, saat(5));
    expect(r).toHaveLength(ABK_RUNDE);
    expect(new Set(r.map((x) => x.eintrag.kurz)).size).toBe(ABK_RUNDE);
    expect(new Set(r.map((x) => x.art))).toEqual(new Set(["lang", "bedeutung"]));
  });
  it("kurze und leere Liste enden, statt zu haengen", () => {
    expect(abkRunde(leererStand(), LISTE.slice(0, 3), saat(1))).toHaveLength(3);
    expect(abkRunde(leererStand(), [], saat(1))).toEqual([]);
  });
  it("oft Falsches wiegt mehr als sicher Gekonntes", () => {
    const st = { statistik: { "ABK:DNS": { richtig: 0, gesamt: 8 }, "ABK:TCP": { richtig: 8, gesamt: 8 } } };
    expect(abkGewicht(st, "DNS")).toBeGreaterThan(2.5 * abkGewicht(st, "TCP"));
    expect(abkGewicht(st, "UDP")).toBe(3);
  });
  it("bucht eigene Zeile und Tag, sonst nichts; der Stand laesst sich wieder laden", () => {
    const vorher = leererStand();
    const jetzt = 1_800_000_000_000;
    const s = bucheAbk(bucheAbk(vorher, "DNS", true, jetzt), "DNS", false, jetzt);
    expect(s.statistik).toEqual({ "ABK:DNS": { richtig: 1, gesamt: 2 } });
    expect(s).toEqual({ ...vorher, statistik: s.statistik, dailyCounts: { [dayKey(jetzt)]: 2 } });
    expect(vorher.statistik).toEqual({});
    expect(anzahlBeantwortet(s)).toBe(0);
    const geladen = pruefe(JSON.parse(JSON.stringify(s)) as Record<string, unknown>);
    expect(geladen.stand).toEqual(s);
  });
});
