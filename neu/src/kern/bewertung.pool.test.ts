/* Zugprobe Paket 2 (Nutzer-Entscheid 10.12.2026): POOLWEITER BEWERTUNGSTEST. Jede Lösungszelle mit Zahl
   (lueckentext, dropdown-Freitext, trace, kalkulation, rechenassistent) wird mit den echten Bewertern gefragt:
     tippbar   – die hinterlegte Lösung, mit deutscher Tastatur getippt, gilt als richtig
     ohnePunkt – Zahl ab 1.000 ohne Tausenderpunkt gilt
     einheit   – Zahl mit der EIGENEN Einheit (Rechenschritt-Feld `einheit`) gilt
     gekuerzt  – „35“ gilt nicht für 35.000
   RATSCHE: ALTLAST nennt die am 11.12.2026 gemessenen Verstöße und darf nur SCHRUMPFEN – ein neuer Verstoß ist rot. */
import { describe, it, expect } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { instanziiere } from "./instanz";
import { gradeLuecke, gradeLueckeTolerant, gradeKalkulation, gradeRechenassistent, dropdownAkzeptiert, zahlMitEinheit } from "./bewertung";

type Art = "tippbar" | "ohnePunkt" | "einheit" | "gekuerzt";
interface Zelle { ort: string; loesungen: string[]; einheit: string; richtig: (e: string) => boolean }

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- Testzugriff auf Pool-Felder je Typ
type Roh = any;

function zellen(f: Roh): Zelle[] {
  const aus: Zelle[] = [];
  const zelle = (ort: string, loesungen: unknown[], richtig: Zelle["richtig"], einheit = "") =>
    aus.push({ ort: f.id + "#" + ort, loesungen: loesungen.map(String), einheit, richtig });
  if (f.typ === "lueckentext") (f.luecken as unknown[][]).forEach((l, i) => zelle("l" + i, l, (e) => gradeLueckeTolerant(l, e)));
  if (f.typ === "dropdown") (f.luecken as unknown[]).forEach((l, i) => {
    const a = dropdownAkzeptiert(l);
    zelle("l" + i, a, (e) => gradeLuecke(a, e));
  });
  if (f.typ === "trace") (f.zeilen as unknown[][]).forEach((z, r) => z.forEach((c, s) => zelle(r + "," + s, [c], (e) => gradeLuecke([String(c)], e))));
  if (f.typ === "kalkulation") (f.zeilen as Roh[][]).forEach((z, r) => z.forEach((c, s) => {
    if (c && Array.isArray(c.loesung)) zelle(r + "," + s, c.loesung, (e) => gradeKalkulation({ zeilen: [[c]] } as Roh, { "0,0": e }));
  }));
  if (f.typ === "rechenassistent") (f.schritte as Roh[]).forEach((s, i) => {
    const loesungen = typeof s.wert === "number" ? [s.wert.toLocaleString("de-DE", { maximumFractionDigits: s.dezimalen ?? 2 })] : s.loesung;
    zelle("s" + i, loesungen, (e) => gradeRechenassistent({ schritte: [s] } as Roh, [e]), String(s.einheit ?? ""));
  });
  return aus;
}

/** Was eine deutsche Tastatur ohne Sonderzeichen-Menü hergibt. */
const tippe = (s: string) => s.replace(/[−–—]/g, "-").replace(/×/g, "x").replace(/→/g, "->").replace(/≤/g, "<=").replace(/≥/g, ">=")
  .replace(/[„“”]/g, "\"").replace(/[‚‘’]/g, "'").replace(/…/g, "...").replace(/\u00a0|\u202f|\u2009/g, " ");
const TASTATUR = /^[\x20-\x7EäöüÄÖÜß€§°²³µ´]*$/;

function verstoesse(alle: Zelle[]): Record<Art, string[]> {
  const aus: Record<Art, Set<string>> = { tippbar: new Set(), ohnePunkt: new Set(), einheit: new Set(), gekuerzt: new Set() };
  for (const z of alle) {
    if (!z.loesungen.some((l) => TASTATUR.test(tippe(l)) && z.richtig(tippe(l)))) aus.tippbar.add(z.ort);
    const zahlen = z.loesungen.map((l) => zahlMitEinheit(l)).filter((x) => x !== null);
    for (const { wert, einheit } of zahlen) {
      if (!Number.isInteger(wert) || Math.abs(wert) < 1000) continue;
      /* Jahreszahlen, Portnummern u. ä. werden nie mit Punkt geschrieben – geprüft wird nur die Eingabe OHNE Punkt. */
      if (!z.richtig(String(wert) + (einheit && !z.einheit ? " " + einheit : ""))) aus.ohnePunkt.add(z.ort);
      const kurz = String(Math.trunc(wert / 1000));
      if (wert % 1000 === 0 && !z.loesungen.includes(kurz) && z.richtig(kurz)) aus.gekuerzt.add(z.ort);
    }
    if (z.einheit) {
      const nackt = z.loesungen[0]!;
      if (!z.richtig(nackt + " " + z.einheit)) aus.einheit.add(z.ort);
    }
  }
  return { tippbar: [...aus.tippbar].sort(), ohnePunkt: [...aus.ohnePunkt].sort(), einheit: [...aus.einheit].sort(), gekuerzt: [...aus.gekuerzt].sort() };
}

const ALTLAST: Record<Art, readonly string[]> = {
  tippbar: [],
  ohnePunkt: [],
  /* Rechenschritte, die „Zahl + eigene Einheit“ ablehnen (App-Code bewertung.ts, nicht Pool). */
  einheit: ["M02-535#s0", "M02-535#s1", "M03-531#s2", "M03-532#s0", "M03-532#s1", "M03-533#s1", "M03-727#s2", "M03-760#s1", "M03-908#s0",
    "M03-951#s3", "M03-952#s0", "M03-953#s0", "M06-542#s0", "M06-542#s2", "M07-536#s0", "M07-543#s0"],
  gekuerzt: [],
};

describe("Paket 2: jede Zahl-Lösung des Pools durch den echten Bewerter", () => {
  const alle = FRAGEN.flatMap((f) => zellen(instanziiere(f)));
  const ist = verstoesse(alle);

  it("Grundmenge ist da (sonst wäre alles still grün)", () => {
    expect(alle.length).toBeGreaterThan(400);
    expect(alle.filter((z) => z.loesungen.some((l) => (zahlMitEinheit(l)?.wert ?? 0) >= 1000)).length).toBeGreaterThan(20);
  });
  for (const art of Object.keys(ALTLAST) as Art[]) {
    it(art + ": kein neuer Verstoß", () => {
      expect(ist[art].filter((o) => !ALTLAST[art].includes(o))).toEqual([]);
    });
    it(art + ": ALTLAST enthält nur noch echte Verstöße (Ratsche nachziehen)", () => {
      expect(ALTLAST[art].filter((o) => !ist[art].includes(o))).toEqual([]);
    });
  }
  it("GEGENPROBE: ein Bewerter, der nur den Wortlaut nimmt und „35“ durchlässt, fällt auf", () => {
    const boese: Zelle = { ort: "X#0", loesungen: ["35.000"], einheit: "€", richtig: (e) => e === "35" };
    expect(verstoesse([boese])).toEqual({ tippbar: ["X#0"], ohnePunkt: ["X#0"], einheit: ["X#0"], gekuerzt: ["X#0"] });
  });
});
