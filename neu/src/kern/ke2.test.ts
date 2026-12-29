/* KE2 (24.12.2026): Funde der Endpruefung im Kern – Nummern in `docs/befunde/pruefung_2026-12/fuer_c.md`. */
import { describe, expect, it } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { befehlSchluessel } from "./befehl.ts";
import { gradeKalkulation, kalkulationsZelle, konsoleZeilen, type BewertbareFrage } from "./bewertung.ts";
import * as gantt from "./gantt.ts";
import * as netzplan from "./netzplan.ts";
import { FELDER } from "./neutypen/felder.ts";
import { normAdresse } from "./neutypen/felder_adresse.ts";
import { GANTT } from "./neutypen/gantt.ts";
import { NETZPLAN } from "./neutypen/netzplan.ts";
import { RECHENWEG } from "./neutypen/rechenweg.ts";
import type { NeuFrage, NeuTyp } from "./neutypen/vertrag.ts";
import { ohneTage } from "./zahlen.ts";

const frage = (id: string): NeuFrage => FRAGEN.find((f) => f.id === id) as unknown as NeuFrage;
const summe = (t: NeuTyp, f: NeuFrage, w: unknown): number => t.bewerte(f, w).reduce((n, e) => n + (e.vorschlag ? e.punkte : 0), 0);
/** Jeden Text der Musterantwort umschreiben. */
const jeder = (x: unknown, wie: (s: string) => string): unknown =>
  JSON.parse(JSON.stringify(x), (_k, v: unknown) => (typeof v === "string" && /^\d/.test(v) ? wie(v) : v));

describe("EP1-2: Zeit mit Einheit", () => {
  it.each(["Tag %", "am Tag %", "%. Tag", "% Tage"])("Gantt M01-905: „%s“ zählt voll", (form) => {
    const f = frage("M01-905");
    expect(summe(GANTT, f, jeder(GANTT.loesung(f), (s) => form.replaceAll("%", s)))).toBe(GANTT.maximum(f));
  });
  it.each(["Stunde %", "% Wochen", "Tag % oder 9"])("Gantt M01-905: „%s“ zählt nicht", (form) => {
    const f = frage("M01-905");
    expect(summe(GANTT, f, jeder(GANTT.loesung(f), (s) => form.replaceAll("%", s)))).toBe(0);
  });
  it("Netzplan M01-989 in Tagen, M01-904 in Stunden; die jeweils andere Einheit bleibt falsch", () => {
    for (const [id, ja, nein] of [["M01-989", "Tage", "Stunden"], ["M01-904", "Stunden", "Tage"]] as const) {
      const f = frage(id), muster = NETZPLAN.loesung(f) as Record<string, unknown>;
      expect(summe(NETZPLAN, f, jeder(muster, (s) => `${s} ${ja}`))).toBeCloseTo(NETZPLAN.maximum(f), 6);
      expect(summe(NETZPLAN, f, { ...(jeder(muster, (s) => `${s} ${nein}`) as object), kritischerPfad: [] })).toBe(0);
    }
  });
  it("beide Trainings lesen Tage, andere Einheiten nicht", () => {
    for (const t of ["3 Tage", "Tag 3", "3. Tag", "3"]) { expect(gantt.normZahl(t)).toBe("3"); expect(netzplan.normZahl(t)).toBe("3"); }
    expect(ohneTage("3 Stunden")).toBe("3 Stunden");
    expect(netzplan.normZahl("3 Wochen")).not.toBe("3");
  });
  it("„Arbeitstage“ zählen wie „Tage“: Rechenweg, Netzplan, Gantt und beide Trainings", () => {
    for (const id of ["M07-119", "M01-980", "M01-981"]) {
      const f = frage(id), muster = RECHENWEG.loesung(f) as { zeilen: string[]; ergebnis: string };
      const mit = (e: string): number => summe(RECHENWEG, f, { ...muster, ergebnis: e });
      const zahl = /[0-9]+/.exec(muster.ergebnis)![0];
      expect(mit(`${zahl} Arbeitstage`), id).toBe(RECHENWEG.maximum(f));
      expect(mit(`${zahl} Werktage`), id).toBeLessThan(RECHENWEG.maximum(f));   // dazu zählt meist auch der Samstag
      expect(mit(`${zahl} Stunden`), id).toBeLessThan(RECHENWEG.maximum(f));
    }
    const n = frage("M01-989"), g = frage("M01-905");
    expect(summe(NETZPLAN, n, jeder(NETZPLAN.loesung(n), (s) => `${s} Arbeitstage`))).toBeCloseTo(NETZPLAN.maximum(n), 6);
    expect(summe(GANTT, g, jeder(GANTT.loesung(g), (s) => `Arbeitstag ${s}`))).toBe(GANTT.maximum(g));
    for (const t of ["3 Arbeitstage", "Arbeitstag 3", "3. Arbeitstag"]) { expect(gantt.normZahl(t)).toBe("3"); expect(netzplan.normZahl(t)).toBe("3"); }
    for (const t of ["3 Werktage", "3 Kalendertage"]) expect(ohneTage(t)).toBe(t);
  });
  /* Nutzer-Hinweis 28.12.2026: In Gesetzen und Verträgen zählt die Art der Tage. Unterscheidet eine Frage sie, darf „Arbeitstage“ nicht still als „Tage“ gelten. */
  it("keine Frage mit getippten Tagen unterscheidet Arbeits-, Werk- und Kalendertage", () => {
    const inTagen = FRAGEN.filter((f) => f.typ === "netzplan" || /"einheit":"(?:(?:arbeits)?tag(?:en?)?|d)"/i.test(JSON.stringify(f)) ||
      ((f.typ === "kalkulation" || f.typ === "trace") && /"(?:FAZ|FEZ|SAZ|SEZ|GP|FP)"|in (?:arbeits)?tagen|\((?:arbeits)?tage\)/i.test(JSON.stringify(f))));
    expect(inTagen.length).toBeGreaterThan(10);
    expect(inTagen.filter((f) => /(?:werk|kalender|arbeits)tag|frist/i.test(JSON.stringify(f))).map((f) => f.id)).toEqual([]);
  });
});

describe("EP1-3, Z429: Einheit in der Kalkulation", () => {
  const f = (id: string) => frage(id) as unknown as BewertbareFrage;
  const muster = (id: string, wie: (s: string, r: number) => string): Record<string, string> => Object.fromEntries((f(id).zeilen ?? []).flatMap((row, r) =>
    (row as Array<{ loesung?: string[] }>).flatMap((z, c) => (z.loesung ? [[`${String(r)},${String(c)}`, wie(z.loesung[0]!, r)]] : []))));
  it("M01-503: „5 Tage“ zählt, „5 Stunden“ nicht", () => {
    expect(gradeKalkulation(f("M01-503"), muster("M01-503", (s) => `${s} Tage`))).toBe(true);
    expect(gradeKalkulation(f("M01-503"), muster("M01-503", (s) => `${s} Stunden`))).toBe(false);
  });
  it("M03-050: „1,33 Stunden“ in der Stunden-Zeile zählt, Sekunden dort nicht", () => {
    const zeile = (f("M03-050").zeilen ?? []).findIndex((r) => JSON.stringify(r).includes("Übertragungsdauer in Stunden"));
    expect(gradeKalkulation(f("M03-050"), muster("M03-050", (s, r) => (r === zeile ? `${s} Std.` : s)))).toBe(true);
    expect(gradeKalkulation(f("M03-050"), muster("M03-050", (s, r) => (r === zeile ? `${s} Sekunden` : s)))).toBe(false);
  });
});

describe("Kalkulation: Wort hinter der Zahl, das keine verlangte Einheit ist (Gegenprüfung)", () => {
  it.each([["M03-050", "4.800", "4800 Mbit"], ["M03-050", "4.800", "4800 Mbit/s"], ["M03-050", "480.000", "480000 Mbit/s"], ["M03-050", "1,33", "1,33 Mbit/s"],
    ["M03-942", "288", "288 Tage"], ["M03-942", "86,40", "86,40 Monat"], ["M03-943", "440", "440 Jahr"], ["M03-055", "22.800", "22800 Jahre"],
    ["M03-055", "28.800", "28800 Platz"], ["M03-940", "1.500,00", "1500 Jahre"], ["M01-503", "2", "2 GP"]])("%s: %s als „%s“ zählt nicht", (id, soll, eingabe) => {
    const f = frage(id) as unknown as BewertbareFrage;
    const stellen = (f.zeilen ?? []).flatMap((row, r) => (row as Array<{ loesung?: string[] }>).flatMap((z, c) => (z.loesung?.[0] === soll ? [[r, c] as const] : [])));
    expect(stellen.length).toBeGreaterThan(0);
    for (const [r, c] of stellen) { expect(kalkulationsZelle(f, r, c, soll)).toBe(true); expect(kalkulationsZelle(f, r, c, eingabe)).toBe(false); }
  });
  it("kWh in der kWh-Zeile, Mbit in der Mbit-Zeile zählen", () => {
    const z = (id: string, r: number, c: number, e: string) => kalkulationsZelle(frage(id) as unknown as BewertbareFrage, r, c, e);
    const mbit = (frage("M03-050") as unknown as BewertbareFrage).zeilen!.findIndex((r) => JSON.stringify(r).includes("Tagesmenge in Mbit"));
    expect(z("M03-050", mbit, 1, "480.000 Mbit")).toBe(true);
    const kwh = (frage("M03-943") as unknown as BewertbareFrage).zeilen!.findIndex((r) => JSON.stringify(r).includes("pro Jahr (kWh)"));
    expect(z("M03-943", kwh, 1, "440,00 kWh")).toBe(true);
  });
});

describe("Netzplan und Felder: kein Punkt ohne Leistung", () => {
  it("EP1-4: überall derselbe Wert bringt keine Folgefehler, ein echter Folgefehler bleibt", () => {
    const f = frage("M01-904"), l = NETZPLAN.loesung(f) as { felder: Record<string, Record<string, string>> };
    const nullen = { felder: jeder(l.felder, () => "0"), kritischerPfad: Object.keys(l.felder) };
    expect(NETZPLAN.bewerte(f, nullen).some((e) => e.grund?.startsWith("Folgefehler"))).toBe(false);
    const [erster] = Object.keys(l.felder);
    const fast = { ...nullen, felder: { ...(nullen.felder as typeof l.felder), [erster!]: { ...(nullen.felder as typeof l.felder)[erster!], fp: "1" } } };
    expect(NETZPLAN.bewerte(f, fast).some((e) => e.grund?.startsWith("Folgefehler"))).toBe(false);
    const versetzt = { ...l, felder: { ...l.felder, [erster!]: { ...l.felder[erster!], faz: "1" } } };
    expect(NETZPLAN.bewerte(f, versetzt).filter((e) => !e.vorschlag).length).toBeLessThan(NETZPLAN.bewerte(f, versetzt).length / 2);
  });
  it("EP1-5: M06-997 ohne Sicherungsart gibt nichts; ein unbekannter Name bleibt zum Bestätigen offen", () => {
    const f = frage("M06-997");
    expect(summe(FELDER, f, { zeilen: [{ 1: 0 }, { 1: 1 }] })).toBe(0);
    const offen = FELDER.bewerte(f, { zeilen: [{ 0: "Spiegeln", 1: 0 }] }).filter((e) => e.grund !== undefined);
    expect(offen.map((e) => [e.vorschlag, e.sicher])).toEqual([[false, false], [false, false]]);
    expect(summe(FELDER, f, { zeilen: [{ 0: "Vollsicherung", 1: 0 }, { 0: "inkrementell", 1: 1 }] })).toBe(4);
    const delta = FELDER.bewerte(f, { zeilen: [{ 0: "Vollsicherung", 1: 0 }, { 0: "Delta Backup", 1: 2 }] });
    expect(delta.filter((e) => e.id.startsWith("d")).map((e) => e.sicher)).toEqual([false, false]);
  });
  it("EP1-16: „Port 53“ und „53/UDP“ sind 53; „53/8“, „Port“ und „99999“ sind kein Port", () => {
    for (const t of ["Port 53", "53/UDP", "53 tcp", "0053"]) expect(normAdresse("port", t)).toBe("53");
    for (const t of ["53/8", "Port", "99999", "5 oder 3"]) expect(normAdresse("port", t)).toBeNull();
  });
});

describe("Konsole", () => {
  it("EP1-6: in Windows-Aufgaben zählt „ping -n 4“, „ping -c 4“ nicht", () => {
    for (const [id, i, ziel] of [["M04-911", -1, "8.8.8.8"], ["M04-052", 0, "127.0.0.1"], ["M04-052", 1, "192.168.10.1"], ["M04-052", 2, "www.example.com"]] as const) {
      const f = frage(id) as unknown as BewertbareFrage;
      const nr = i < 0 ? f.aufgaben!.findIndex((a) => JSON.stringify(a).includes("ping -4 8.8.8.8")) : i;
      const zeile = (b: string) => konsoleZeilen(f, f.aufgaben!.map(() => b))[nr];
      expect([zeile(`ping ${ziel}`), zeile(`ping -n 4 ${ziel}`), zeile(`ping -n 2 ${ziel}`), zeile(`ping -c 4 ${ziel}`)]).toEqual([true, true, true, false]);
    }
  });
  it("DL1: Anführungszeichen um ein einfaches Argument zählen nicht, um Platzhalter, Variablen und Text mit Leerzeichen schon", () => {
    expect(befehlSchluessel('mv "bericht.txt" "/home/user/projekt/"')).toBe(befehlSchluessel("mv bericht.txt /home/user/projekt"));
    for (const a of ["*.log", "$PWD", "zwei Worte"]) expect(befehlSchluessel(`echo "${a}"`)).not.toBe(befehlSchluessel(`echo ${a}`));
    expect(befehlSchluessel('rm "a b"')).not.toBe(befehlSchluessel("rm a b"));
  });
});

describe("Rechenweg", () => {
  const w = (zeilen: string[], ergebnis: string) => RECHENWEG.bewerte({ typ: "rechenweg", einheit: "W", zwischen: [{ id: "z", wert: 652.17, punkte: 1 }],
    ergebnis: { id: "e", wert: 652.17, punkte: 2 } } as unknown as NeuFrage, { zeilen, ergebnis });
  it("EV1, EP2-2: „600 W / 0,92 = 652,17 W“ ist eine Rechnung, keine Umrechnung", () => {
    expect(w(["600 W / 0,92 = 652,17 W"], "652,17 W").every((e) => e.vorschlag && e.sicher)).toBe(true);
    expect(w(["600 W / 0,92 = 562,17 W"], "1").some((e) => e.vorschlag)).toBe(false);
  });
  it("EA4-15: richtiges Ergebnis nur im Weg, Feld leer: gleiche Punkte, aber ein Hinweis", () => {
    const e = w(["600 / 0,92 = 652,17"], "").find((x) => x.id === "e")!;
    expect(e.vorschlag).toBe(false);
    expect(e.grund).toMatch(/Ergebnisfeld ist leer/);
    expect(w(["600 / 0,92 = 600"], "").find((x) => x.id === "e")!.grund ?? "").not.toMatch(/leer/);
  });
});
