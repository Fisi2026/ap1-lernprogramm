/* X06 (23.12.2026): ZWEITE RECHNUNG. Netzplan, Gantt, Subnetz, Speicher, RAID, Nutzwert mit Zufallswerten, gerechnet auf einem anderen Weg als in
   der App: Wege aufzaehlen statt vorwaerts und rueckwaerts, Adressen abzaehlen statt Formel, ganze Zahlen (BigInt) statt Kommazahlen.
   ⛔ Hier nie eine Rechenfunktion der App benutzen – sonst prueft sie sich selbst. Aus der App kommen nur Aufgabe und Urteil. */
import { describe, it, expect } from "vitest";
import { FRAGEN } from "@/daten/laden";
import { FAELLE } from "@/daten/faelle";
import { ganttBerechne, netzplanBerechne, type NetzplanEingang } from "./generatoren.ts";
import { aufgabeDerArt, bewerteZufall, type Zufallsaufgabe } from "./generator";
import { leererStand } from "./stand";
import { neuUrteile, neuLoesung } from "./neutypen/register.ts";
import type { NeuFrage } from "./neutypen/vertrag.ts";
import { evalFormel } from "./rechenaufgabe.ts";
import { gradeKalkulation, type BewertbareFrage } from "./bewertung.ts";
import { instanziiere } from "./instanz";

const zufall = (s: number) => () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
const rng = zufall(20261223);
const w = (von: number, bis: number) => von + Math.floor(rng() * (bis - von + 1));

/* ------------------------------------------------------------------ Netzplan und Gantt: alle Wege aufzaehlen */
type Plan = { id: string; dauer: number; vorgaenger: string[] }[];
/** Alle vollstaendigen Wege vom ersten bis zum letzten Vorgang. */
function wege(plan: Plan): string[][] {
  const nach = (id: string) => plan.filter((v) => v.vorgaenger.includes(id)).map((v) => v.id);
  const weiter = (weg: string[]): string[][] => { const n = nach(weg.at(-1)!); return n.length ? n.flatMap((x) => weiter([...weg, x])) : [weg]; };
  return plan.filter((v) => !v.vorgaenger.length).flatMap((v) => weiter([v.id]));
}
function vonHand(plan: Plan) {
  const alle = wege(plan), dauer = (ids: string[]) => ids.reduce((n, id) => n + plan.find((v) => v.id === id)!.dauer, 0);
  const gesamt = Math.max(...alle.map(dauer));
  const kasten = plan.map((v) => {
    const durch = alle.filter((x) => x.includes(v.id));
    const faz = Math.max(...durch.map((x) => dauer(x.slice(0, x.indexOf(v.id)))));
    const danach = Math.max(...durch.map((x) => dauer(x.slice(x.indexOf(v.id) + 1))));
    return { id: v.id, faz, fez: faz + v.dauer, saz: gesamt - danach - v.dauer, sez: gesamt - danach, gp: gesamt - danach - v.dauer - faz };
  });
  const fp = (id: string) => { const n = plan.filter((v) => v.vorgaenger.includes(id)).map((v) => kasten.find((k) => k.id === v.id)!.faz); return (n.length ? Math.min(...n) : gesamt) - kasten.find((k) => k.id === id)!.fez; };
  return { gesamt, kasten: kasten.map((k) => Object.assign({}, k, { fp: fp(k.id) })), kritisch: plan.map((v) => v.id).filter((id) => alle.some((x) => x.includes(id) && dauer(x) === gesamt)) };
}
function zufallsplan(): Plan {
  const n = w(1, 9);
  return Array.from({ length: n }, (_, i) => ({ id: String.fromCharCode(65 + i), dauer: w(1, 12), vorgaenger: Array.from({ length: i }, (_x, k) => String.fromCharCode(65 + k)).filter(() => rng() < 0.3) }));
}
const eingang = (p: Plan): NetzplanEingang[] => structuredClone(p);
const netzkasten = (k: { id: string; faz: number; fez: number; saz: number; sez: number; gp: number; fp: number }) => ({ id: k.id, faz: k.faz, fez: k.fez, saz: k.saz, sez: k.sez, gp: k.gp, fp: k.fp });

describe("Netzplan", () => {
  it("die Zweitrechnung selbst: ein Plan aus dem Lehrbuch, von Hand nachgerechnet", () => {
    const r = vonHand([{ id: "A", dauer: 3, vorgaenger: [] }, { id: "B", dauer: 2, vorgaenger: ["A"] }, { id: "C", dauer: 5, vorgaenger: ["A"] }, { id: "D", dauer: 1, vorgaenger: ["B", "C"] }]);
    expect(r.gesamt).toBe(9);
    expect(r.kritisch).toEqual(["A", "C", "D"]);
    expect(r.kasten[1]).toEqual({ id: "B", faz: 3, fez: 5, saz: 6, sez: 8, gp: 3, fp: 3 });
  });
  it("1.000 Zufallspläne: Zeiten, Puffer, kritischer Weg und Dauer", () => {
    for (let i = 0; i < 1000; i++) {
      const plan = zufallsplan(), soll = vonHand(plan), ist = netzplanBerechne(eingang(rng() < 0.5 ? plan : plan.toReversed()));
      expect(ist.projektdauer).toBe(soll.gesamt);
      expect(ist.kritisch.toSorted()).toEqual(soll.kritisch);
      expect(ist.vorgaenge.map(netzkasten).toSorted((a, b) => a.id.localeCompare(b.id))).toEqual(soll.kasten);
    }
  });
  it("300 Aufgaben mit abgefragten Feldern: die Zweitrechnung bekommt alle Punkte, eine falsche Dauer keinen", () => {
    for (let i = 0; i < 300; i++) {
      const plan = zufallsplan(), soll = vonHand(plan);
      const frage = { typ: "netzplan", frage: "x", vorgaenge: plan, abfrage: { felder: ["faz", "fez", "saz", "sez", "gp", "fp"], kritischerPfad: true, projektdauer: true }, gewichte: { vorgangSonst: 1, kritischerPfad: 1, projektdauer: 1 } } as NeuFrage;
      const werte = { felder: Object.fromEntries(soll.kasten.map(({ id, ...k }) => [id, Object.fromEntries(Object.entries(k).map(([f, x]) => [f, String(x)]))])), kritischerPfad: soll.kritisch, projektdauer: String(soll.gesamt) };
      /* Auch kein „Folgefehler“: Den bekaeme die richtige Zweitrechnung, wenn der Sollwert der App falsch waere. */
      expect(neuUrteile(frage, { werte }).filter((u) => !u.vorschlag || u.grund !== undefined)).toEqual([]);
      expect(neuUrteile(frage, { werte: { ...werte, projektdauer: String(soll.gesamt + 1) } }).filter((u) => !u.vorschlag).map((u) => u.id)).toEqual(["projektdauer"]);
    }
  });
  it("300 Aufgaben des Lern-Netzplans: Antworten aus der gezeigten Tabelle", () => {
    for (let i = 0; i < 300; i++) {
      const g = aufgabe("netzplan", i), plan = [...g.frage.matchAll(/^(\w) – .*\(Dauer (\d+), Vorgänger: ([^)]+)\)$/gm)].map((m) => ({ id: m[1]!, dauer: Number(m[2]), vorgaenger: m[3] === "–" ? [] : m[3]!.split(", ") }));
      const soll = vonHand(plan), gefragt = /Gesamtpuffer von Vorgang (\w)/.exec(g.frage)![1];
      loesung(g, [String(soll.gesamt), String(soll.kasten.find((k) => k.id === gefragt)!.gp)]);
    }
  });
});

describe("Gantt (Tag 1 = Start)", () => {
  it("1.000 Zufallspläne: Balken, späteste Lage, Puffer", () => {
    for (let i = 0; i < 1000; i++) {
      const plan = zufallsplan(), soll = vonHand(plan), ist = ganttBerechne(plan.map((v) => Object.assign({ name: v.id }, v)));
      expect([ist.projektdauer, ist.kritisch]).toEqual([soll.gesamt, soll.kritisch]);
      expect(ist.vorgaenge.map((v) => [v.id, v.start, v.ende, v.spStart, v.spEnde, v.puffer])).toEqual(soll.kasten.map((k) => [k.id, k.faz + 1, k.fez, k.saz + 1, k.sez, k.gp]));
    }
  });
});

describe("Bestand: Fragen vom Typ netzplan und gantt", () => {
  const alle = [...FRAGEN, ...FAELLE.flatMap((f) => f.teilaufgaben.map((t, i) => ({ ...t, id: `${f.id}-${String(i)}` })))] as unknown as (NeuFrage & { id: string; vorgaenge: Plan })[];
  it.each(alle.filter((f) => f.typ === "netzplan").map((f) => [f.id, f] as const))("%s", (_id, f) => {
    const soll = vonHand(f.vorgaenge), l = neuLoesung(f).werte as { felder: Record<string, Record<string, string>>; kritischerPfad?: string[]; projektdauer?: string };
    const kasten = (id: string) => soll.kasten.find((k) => k.id === id) as unknown as Record<string, number>;
    for (const [id, felder] of [...Object.entries(l.felder), ...Object.entries((f.gegeben ?? {}) as object)]) for (const [feld, x] of Object.entries(felder as object)) expect(Number(x), `${id}.${feld}`).toBe(kasten(id)[feld]);
    if (l.kritischerPfad) expect(l.kritischerPfad.toSorted()).toEqual(soll.kritisch.toSorted());
    if (l.projektdauer) expect(Number(l.projektdauer)).toBe(soll.gesamt);
  });
  it.each(alle.filter((f) => f.typ === "gantt").map((f) => [f.id, f] as const))("%s", (_id, f) => {
    const soll = vonHand(f.vorgaenge), l = neuLoesung(f).werte as { zeiten?: Record<string, { start: string; ende: string }>; vorgaenger?: Record<string, string[]> };
    for (const [id, t] of Object.entries(l.zeiten ?? {})) { const k = soll.kasten.find((x) => x.id === id)!; expect([id, Number(t.start), Number(t.ende)]).toEqual([id, k.faz + 1, k.fez]); }
    for (const [id, v] of Object.entries(l.vorgaenger ?? {})) expect(v.toSorted()).toEqual(f.vorgaenge.find((x) => x.id === id)!.vorgaenger.toSorted());
  });
});

/* ------------------------------------------------------------------ Rechen-Generator: Zahlen aus dem Fragetext lesen und neu rechnen */
function aufgabe(art: string, i: number): Zufallsaufgabe & { frage: string } {
  const g = aufgabeDerArt(leererStand(), art, zufall(i * 104729 + 17));
  if (!g || typeof g.frage !== "string") throw new Error("keine Aufgabe: " + art);
  return g as Zufallsaufgabe & { frage: string };
}
/** Die Zweitrechnung gilt, und jede Antwort um eins daneben gilt nicht. */
function loesung(g: Zufallsaufgabe & { frage: string }, soll: string[]) {
  expect(bewerteZufall(g, soll), `${g.frage} → ${soll.join(" | ")}`).toEqual(soll.map(() => true));
  const daneben = soll.map((x) => x.replace(/\d+(?=\D*$)/, (z) => String(Number(z) + 1).padStart(z.length, "0")));
  expect(bewerteZufall(g, daneben), `${g.frage} → ${daneben.join(" | ")}`).toEqual(soll.map(() => false));
}
const zahlen = (t: string) => [...t.matchAll(/\d+(?:,\d+)?/g)].map((m) => Number(m[0].replace(",", ".")));
/** Bruch von ganzen Zahlen auf `stellen` gerundet, kaufmaennisch, ohne Kommazahl. */
function teile(z: bigint, n: bigint, stellen: number): string {
  const f = 10n ** BigInt(stellen), q = (2n * z * f + n) / (2n * n), t = String(q).padStart(stellen + 1, "0");
  return stellen ? `${t.slice(0, -stellen)},${t.slice(-stellen)}`.replace(/,?0+$/, "") : t;
}
const jede = (art: string, tun: (g: Zufallsaufgabe & { frage: string }) => void) => { for (let i = 0; i < 400; i++) tun(aufgabe(art, i)); };

/** Adressen eines Netzes wirklich aufzaehlen. */
const nummer = (ip: string) => ip.split(".").reduce((n, x) => n * 256 + Number(x), 0);
const alsIp = (n: number) => [24, 16, 8, 0].map((b) => Math.floor(n / 2 ** b) % 256).join(".");
const netz = (basis: number, praefix: number) => { const l: number[] = []; for (let a = basis; a < basis + 2 ** (32 - praefix); a++) l.push(a); return l; };

describe("Subnetz: Adressen abgezählt", () => {
  it("alle drei Aufgabenarten", () => {
    const arten = new Set<string>();
    jede("subnetting", (g) => {
      const hosts = /mindestens (\d+) Hosts/.exec(g.frage), teilen = /Das Netz ([\d.]+)\/24 .*in (\d+) gleich große/.exec(g.frage), kte = /für das (\d+)\. Subnetz/.exec(g.frage);
      if (hosts) {
        arten.add("maske");
        const p = Array.from({ length: 31 }, (_, i) => 30 - i).find((x) => 2 ** (32 - x) >= 8 && netz(0, x).slice(1, -1).length >= Number(hosts[1]))!;
        loesung(g, [alsIp(nummer("255.255.255.255") - (2 ** (32 - p) - 1)), String(netz(0, p).slice(1, -1).length)]);
        return;
      }
      const p = Array.from({ length: 9 }, (_, i) => 24 + i).find((x) => 256 / netz(0, x).length === Number(teilen![2]))!;
      if (!kte) { arten.add("teilen"); loesung(g, ["/" + String(p), String(netz(0, p).slice(1, -1).length)]); return; }
      arten.add("k-tes");
      const l = netz(nummer(teilen![1]!) + (Number(kte[1]) - 1) * netz(0, p).length, p);
      loesung(g, [alsIp(l[0]!), alsIp(l.at(-1)!)]);
    });
    expect([...arten].sort()).toEqual(["k-tes", "maske", "teilen"]);
  });
  it("DHCP-Bereich: jede Adresse einzeln gezählt", () => {
    jede("dhcpbereich", (g) => {
      const o = [...g.frage.matchAll(/(\d+\.\d+\.\d+\.\d+)(?!\/)/g)].map((m) => nummer(m[1]!)).filter((x) => x % 256 !== 0);
      const bereich: number[] = []; for (let a = o[0]!; a <= o[1]!; a++) bereich.push(a);
      if (g.frage.includes("Split-Scope")) { const s1 = bereich.filter((_, i) => i % 5 < 4).length; loesung(g, [String(s1), String(bereich.length - s1)]); return; }
      const frei = bereich.filter((a) => a < o[2]! || a > o[3]!).length - Number(/gibt es (\d+) Reservierungen/.exec(g.frage)![1]);
      loesung(g, [String(bereich.length), String(frei)]);
    });
  });
});

describe("Speicher und Übertragung: ganze Zahlen", () => {
  it("Übertragungszeit", () => jede("uebertragung", (g) => {
    const m = /Datei von ([\d,]+) GB .* mit (\d+) Mbit/.exec(g.frage)!, zehntel = BigInt(Math.round(Number(m[1]!.replace(",", ".")) * 10));
    loesung(g, [teile(zehntel * 10n ** 8n * 8n, BigInt(m[2]!) * 10n ** 6n, 0)]);
  }));
  it("Datenmengen, alle fünf Arten", () => {
    const arten = new Set<string>();
    jede("datenmengen", (g) => {
      const n = BigInt(zahlen(g.frage)[0]!), G = 10n ** 9n, Gi = 2n ** 30n;
      const [art, soll] = g.frage.startsWith("Ein Speichermodul") ? ["GiB-GB", teile(n * Gi, G, 2)] : g.frage.startsWith("Eine Festplatte") ? ["GB-GiB", teile(n * G, Gi, 2)]
        : g.frage.includes("KiB") ? ["MiB-KiB", teile(n * 2n ** 20n, 2n ** 10n, 0)] : g.frage.includes("Wie viele Mbit") ? ["MB-Mbit", String(n * 8n)] : ["Gbit-Gibit", teile(n * G, Gi, 3)];
      arten.add(art!); loesung(g, [soll!]);
    });
    expect(arten.size).toBe(5);
  });
  it("Zahlensysteme: Stellenwerte einzeln", () => jede("zahlensysteme", (g) => {
    const m = /: (\w+) \(([^)]+)\) = \? \(([^)]+)\)/.exec(g.frage)!, Z = "0123456789ABCDEF";
    const basis = (n: string) => Object.entries({ Dez: 10, Bin: 2, Okt: 8, Hex: 16 }).find(([k]) => n.startsWith(k))![1];
    const von = basis(m[2]!), nach = basis(m[3]!), wert = m[1]!.split("").reduce((s, z) => s * von + Z.indexOf(z), 0);
    const schreibe = (x: number): string => (x < nach ? Z[x]! : schreibe(Math.floor(x / nach)) + Z[x % nach]!);
    expect([bewerteZufall(g, [schreibe(wert)]), bewerteZufall(g, [schreibe(wert + 1)])], g.frage).toEqual([[true], [false]]);
  }));
});

describe("RAID, USV, Netzteil", () => {
  /** Ueberlebt der Verbund, wenn genau diese Platten ausfallen? Aus der Bauart, nicht aus der Formel. */
  const lebt: Record<string, (n: number, weg: ReadonlySet<number>) => boolean> = {
    "RAID 0": (_n, x) => x.size === 0, "RAID 1": (n, x) => x.size < n, "RAID 5": (_n, x) => x.size <= 1, "RAID 6": (_n, x) => x.size <= 2,
    "RAID 10": (n, x) => Array.from({ length: n / 2 }, (_, i) => i).every((i) => !(x.has(2 * i) && x.has(2 * i + 1))),
    "RAID 0+1": (n, x) => [0, 1].some((h) => [...x].every((p) => Math.floor(p / (n / 2)) !== h)),
  };
  /* Nutzbare Platten und Mindestzahl sind Definitionen, sie stehen hier zum zweiten Mal; durchgespielt wird nur der Ausfall. */
  const nutzbar: Record<string, (n: number) => number> = { "RAID 0": (n) => n, "RAID 1": () => 1, "RAID 5": (n) => n - 1, "RAID 6": (n) => n - 2, "RAID 10": (n) => n / 2, "RAID 0+1": (n) => n / 2 };
  const mindestens: Record<string, number> = { "RAID 0": 2, "RAID 1": 2, "RAID 5": 3, "RAID 6": 4, "RAID 10": 4, "RAID 0+1": 4 };
  function schlimmstenfalls(typ: string, n: number): number {
    for (let k = 1; k <= n; k++) for (let m = 0; m < 2 ** n; m++) {
      const weg = new Set(Array.from({ length: n }, (_, i) => i).filter((i) => (m >> i) & 1));
      if (weg.size === k && !lebt[typ]!(n, weg)) return k - 1;
    }
    return n;
  }
  const lies = (g: { frage: string }) => /Ein (RAID [\d+]+)-Verbund besteht aus (\d+) Festplatten mit je (\d+)/.exec(g.frage)!;
  it("Nettokapazität", () => jede("raid", (g) => { const m = lies(g); loesung(g, [String(nutzbar[m[1]!]!(Number(m[2])) * Number(m[3]))]); }));
  it("Kapazität, Ausfälle durchgespielt, Mindestzahl", () => jede("raidk3", (g) => {
    const m = lies(g), n = Number(m[2]);
    loesung(g, [String(nutzbar[m[1]!]!(n) * Number(m[3])), String(schlimmstenfalls(m[1]!, n)), String(mindestens[m[1]!])]);
  }));
  it("USV", () => jede("usv", (g) => {
    const watt = [...g.frage.matchAll(/: (\d+) W/g)].reduce((s, m) => s + BigInt(m[1]!), 0n), res = BigInt(/mit (\d+) % Reserve/.exec(g.frage)![1]!), pf = BigInt(/USV ist 0,(\d)\./.exec(g.frage)![1]!);
    loesung(g, [teile(watt * (100n + res), 100n, 2), teile(watt * (100n + res), 10n * pf, 2)]);
  }));
  it("Netzteil, Größen aus dem Text", () => jede("netzteil", (g) => {
    const liste = g.frage.slice(0, g.frage.indexOf(". Geplant")), watt = [...liste.matchAll(/ (\d+) W(?:,|$)/g)].reduce((s, m) => s + BigInt(m[1]!), 0n), res = BigInt(/mit (\d+) % Reserve/.exec(g.frage)![1]!);
    const groesse = zahlen(/Netzteile mit ([\d, ]+) W/.exec(g.frage)![1]!.replaceAll(", ", " ")).toSorted((a, b) => a - b).find((x) => BigInt(x) * 100n >= watt * (100n + res));
    loesung(g, [teile(watt * (100n + res), 100n, 2), String(groesse)]);
  }));
});

/* ------------------------------------------------------------------ Nutzwert */
describe("Nutzwertanalyse", () => {
  const komma = (hundertstel: number) => String(hundertstel / 100).replace(".", ",");
  it("1.000 Zufallstabellen: Formelauswertung gegen ganze Zahlen; die Tabelle nimmt richtige Werte an und falsche Summen nicht", () => {
    for (let i = 0; i < 1000; i++) {
      const n = w(2, 6), g = Array.from({ length: n - 1 }, () => 5 * w(1, Math.floor(18 / (n - 1)))), p = Array.from({ length: n }, () => w(0, 10));
      g.push(100 - g.reduce((a, b) => a + b, 0));
      const teil = g.map((x, k) => x * p[k]!), summe = teil.reduce((a, b) => a + b, 0);
      expect(evalFormel(g.map((x, k) => `${String(x)}/100*p${String(k)}`).join("+"), Object.fromEntries(p.map((x, k) => ["p" + String(k), x])))).toBeCloseTo(summe / 100, 9);
      const frage = { typ: "kalkulation", zeilen: [...teil, summe].map((x) => [{ v: "K" }, { loesung: [komma(x)] }]) } as unknown as BewertbareFrage;
      const antwort = Object.fromEntries([...teil, summe].map((x, k) => [`${String(k)},1`, komma(x)]));
      expect(gradeKalkulation(frage, antwort)).toBe(true);
      expect(gradeKalkulation(frage, { ...antwort, [`${String(n)},1`]: komma(summe + 5) })).toBe(false);
    }
  });
  /** Gewichte und Punkte je Kriterium aus dem Aufgabentext: „Preis 30 %“, „Monitor A: Preis 7“ oder „beim Preis (Gewichtung 40 %) 7 Punkte“. */
  function liesText(t: string): { g: number[]; p: number[][] } {
    const inline = [...t.matchAll(/(?:beim|bei der) \S+ \(Gewichtung (\d+) %\) (\d+) Punkte/g)];
    if (inline.length) return { g: inline.map((m) => Number(m[1])), p: [inline.map((m) => Number(m[2]))] };
    const gew = [.../Gewichtung: ([^.]+)\./.exec(t)![1]!.matchAll(/(\S+) (\d+) %/g)];
    return { g: gew.map((m) => Number(m[2])), p: [...t.matchAll(/ [AB]: ([^.]+) Punkte\./g)].map((a) => gew.map((m) => Number(new RegExp(`${m[1]!} (\\d+)`).exec(a[1]!)![1]))) };
  }
  it.each(["M02-006", "M02-985", "M02-997"])("%s: Text gelesen, jeder Wert der Lösung nachgerechnet", (id) => {
    const f = FRAGEN.find((x) => x.id === id) as unknown as { frage: string; zwischen: { wert: number }[]; ergebnis: { wert: number } }, { g, p } = liesText(f.frage);
    expect(g.reduce((a, b) => a + b, 0)).toBe(100);
    const nw = p.map((q) => q.reduce((s, x, k) => s + x * g[k]!, 0));
    const soll = p.length === 2 ? [...nw, Math.abs(nw[0]! - nw[1]!)] : [...p[0]!.map((x, k) => x * g[k]!), nw[0]!];
    expect([...f.zwischen, f.ergebnis].map((x) => Math.round(x.wert * 100))).toEqual(soll);
  });
  it("Tabellen im Bestand: Gewicht mal Punkte, Summe unten", () => {
    let n = 0;
    for (const f of FRAGEN as unknown as { id: string; typ: string; kopf?: string[]; zeilen: { v?: string; loesung?: string[] }[][] }[]) {
      if (f.typ !== "kalkulation" || !f.kopf?.[1]?.startsWith("Gewicht")) continue;
      const wert = (c: { v?: string; loesung?: string[] }) => { const t = c.v ?? c.loesung![0]!; return Math.round(Number(t.replace(",", ".").replace(" %", "")) * (t.includes("%") ? 1 : 100)); };
      const reihen = f.zeilen.slice(0, -1).map((z) => [wert(z[1]!), Number(z[2]!.v), wert(z[3]!)] as const), unten = f.zeilen.at(-1)!;
      for (const [g, p, t] of reihen) expect(g * p, f.id).toBe(t);
      expect([wert(unten[1]!), wert(unten[3]!)], f.id).toEqual([reihen.reduce((s, r) => s + r[0], 0), reihen.reduce((s, r) => s + r[2], 0)]);
      n++;
    }
    expect(n).toBeGreaterThanOrEqual(4);
  });
  it("M02-500 mit 200 gezogenen Wertesätzen, Zahlen aus dem Fragetext", () => {
    const f = FRAGEN.find((x) => x.id === "M02-500")!;
    for (let v = 0; v < 200; v++) {
      const q = instanziiere(f, v) as unknown as { frage: string; schritte: { wert: number }[] }, z = zahlen(q.frage);
      const [g, a, b] = [z.slice(0, 3), z.slice(3, 6), z.slice(6, 9)], nw = (p: number[]) => p.reduce((s, x, k) => s + x * g[k]!, 0);
      expect(g.reduce((s, x) => s + x, 0)).toBe(100);
      expect(nw(b)).toBeGreaterThan(nw(a));   // der Text sagt „Vorsprung der besseren Lösung“, gerechnet wird B − A
      expect(q.schritte.map((s) => Math.round(s.wert * 100))).toEqual([nw(a), nw(b), nw(b) - nw(a)]);
    }
  });
});

/* ------------------------------------------------------------------ Speicher-Aufgaben mit gezogenen Werten */
describe("Zehn Speicher- und Übertragungsaufgaben mit je 200 Wertesätzen: das Endergebnis", () => {
  type Werte = Record<string, number>;
  /** Endergebnis als Bruch ganzer Zahlen aus den gezogenen Werten; Rundung wie in der Aufgabe. */
  const ENDE: Record<string, { bruch: (z: Werte) => [number, number]; stellen: number }> = {
    "M03-500": { bruch: (z) => [z.gb! * 8000 * 100, z.bw! * z.nutz! * 3600], stellen: 2 },
    "M03-503": { bruch: (z) => [z.gb! * 8000, z.h! * 3600], stellen: 2 },
    "M03-504": { bruch: (z) => [z.seiten! * z.kb! * 250 * z.jahre! * (100 + z.res!), 100 * 10 ** 6], stellen: 2 },
    "M03-505": { bruch: (z) => [z.n! * z.br! * 86400 * z.tage!, 8 * 10 ** 6], stellen: 2 },
    "M03-533": { bruch: (z) => [z.tagesMB! * z.redundanz! * z.tage!, 1000], stellen: 2 },
    "M03-726": { bruch: (z) => [z.tb! * 10 ** 12, 2 ** 30], stellen: 1 },
    "M03-761": { bruch: (z) => [z.bitrate! * z.dauer!, 8000], stellen: 2 },
    "M03-950": { bruch: (z) => [z.mb! * 8, z.bandbreite!], stellen: 2 },
    "M03-951": { bruch: (z) => [z.breite! * z.hoehe! * z.farbtiefe!, 8000], stellen: 2 },
    "M03-953": { bruch: (z) => [z.gib! * 2 ** 33, 1], stellen: 2 },
  };
  /* M03-500 rundet unterwegs auf ganze Sekunden, das darf das Ergebnis um hoechstens 0,01 Stunden verschieben. */
  it.each(Object.entries(ENDE))("%s", (id, { bruch, stellen }) => {
    const f = FRAGEN.find((x) => x.id === id)!;
    for (let v = 0; v < 200; v++) {
      const q = instanziiere(f, v) as unknown as { frage: string; schritte: { wert: number }[] }, gezogen = Reflect.get(q, "_werte") as Werte, [a, b] = bruch(gezogen);
      const text = q.frage.replace(/(\d)\.(?=\d{3})/g, "$1");
      for (const k of Object.keys((f as unknown as { variablen: object }).variablen)) expect(zahlen(text), `${k} im Text`).toContain(gezogen[k]);
      expect(Math.abs(q.schritte.at(-1)!.wert - Number(teile(BigInt(a), BigInt(b), stellen).replace(",", "."))), q.frage).toBeLessThanOrEqual(id === "M03-500" ? 0.0101 : 1e-9);
    }
  });
});
