/* CR2 (grosse Pruefung, 23.12.2026): je Fund des Audits ein Fall, der vor der Behebung rot war. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FRAGEN, frageMitId } from "@/daten/laden";
import type { Frage } from "@/daten/typen";
import { gradeLuecke, gradeRechenassistent, schrittZahl } from "./bewertung";
import { dauerEinheit, lerner } from "./neutypen/netzplan_rechnen";
import { lage, liesZeilen } from "./neutypen/rechenweg_zeile";
import { GENERATOREN } from "./generatoren";
import { wannWieder } from "./fehlerdeck";
import { dateiname } from "./lernstanddatei";
import { fliess, kbloecke, type Fliess, type KBlock } from "./kursmd";
import { pruefeLangform } from "./abktraining";
import { abkuerzungen, begriffe, passendeAbk, passendeBegriffe } from "./glossar";
import { bereite, finde, spickzettelEintraege } from "./suche";
import { gefiltert, sektionen } from "./spickzettel";
import { tipTreffer } from "./glossartip";
import { sendeAusstehende, versandstand, vormerken, zuruecknehmen, type Ablage } from "./meldeversand";
import { nachDemZiehen, ziehe } from "./ziehen";
import { kandidaten, stufeFuer, typVon, uebenPasst } from "./auswahl";
import { themaKey } from "./lernen";
import { leererStand, type Lernstand } from "./stand";

/** Fester Startwert, damit jeder Lauf gleich zieht. */
function mulberry(saat: number): () => number {
  let s = saat;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const frage = (id: string): Frage => frageMitId(id)!;

describe("Bewertung", () => {
  it("Netzplan: die Projektdauer darf ihre Einheit tragen, eine andere nicht", () => {
    expect(lerner({ projektdauer: "14 Tage" }, dauerEinheit(frage("M01-902"))).dauer).toBe(14);
    expect(lerner({ projektdauer: "14 Stunden" }, dauerEinheit(frage("M01-902"))).dauer).toBeNull();
    expect(lerner({ projektdauer: "9 Stunden" }, dauerEinheit(frage("M01-987"))).dauer).toBe(9);
  });
  it("eine Zahl ohne Einheit gilt in der gefragten Einheit, nicht in jeder", () => {
    const raid = ["4000", "4000 gb", "4 tb"];
    expect(gradeLuecke(raid, "4")).toBe(false);
    for (const x of ["4000", "4.000", "4.000 GB", "4 TB"]) expect(gradeLuecke(raid, x), x).toBe(true);
    expect(gradeLuecke(["6 TB"], "6")).toBe(true);
  });
  it("Generatoren nehmen Tausenderpunkt mit Einheit und „Adressen“ an", () => {
    for (const [name, wort] of [["uebertragung", "s"], ["uebertragung", "Sekunden"], ["dhcpbereich", "Adressen"]] as const) {
      let tausender = 0;
      for (let i = 1; i <= 400; i++) {
        const a = GENERATOREN[name]!.fn(mulberry(i));
        const zahl = Number((a.antwort ?? a.antwort2![0]!)[0]);
        if (zahl >= 1000) tausender++;
        const text = `${zahl.toLocaleString("de-DE")} ${wort}`;
        expect(gradeLuecke(a.antwort ?? a.antwort2![0]!, text), text).toBe(true);
      }
      if (name === "uebertragung") expect(tausender).toBeGreaterThan(5);
    }
  });
  it("Subnetz: „14 Hostadressen“ zaehlt wie „14 Hosts“", () => {
    const a = Array.from({ length: 200 }, (_, i) => GENERATOREN.subnetting!.fn(mulberry(i + 1))).find((x) => /Hostadressen sind damit/.test(x.frage ?? ""))!;
    for (const w of ["Hosts", "Adressen", "Hostadressen"]) expect(gradeLuecke(a.antwort2![1]!, `${a.antwort2![1]![0]!} ${w}`), w).toBe(true);
  });
  it("Rechenschritt: „1.500 €/Monat“ ist 1500", () => {
    for (const x of ["1.500 €/Monat", "1.500 € pro Monat", "1.500 € netto", "1.500 €", "1500 EUR im Jahr"]) expect(schrittZahl(x, 1500, "€"), x).toBe(1500);
    expect(schrittZahl("1.500 €/Monat", 1500, "GB")).toBeNaN();
    expect(gradeRechenassistent({ schritte: [{ wert: 5200, einheit: "€" }] }, ["5.200 €/Jahr"])).toBe(true);
  });
  it("Rechenweg: ein Prozentzeichen rechts macht aus 0,0204 die 2,04", () => {
    const art = (z: string) => lage(liesZeilen([z])[0]!, 0).art;
    for (const z of ["2 / 98 = 2,04 %", "3 / 4 = 75 %", "2 / 98 * 100 = 2,04 %"]) expect(art(z), z).toBe("ok");
    for (const z of ["3 / 4 = 75", "3 / 4 = 80 %"]) expect(art(z), z).toBe("abweichend");
  });
});

describe("Ziehung", () => {
  const kontext = (stand: Lernstand, saat: number) => ({
    stand, alle: FRAGEN, nachId: frageMitId, letzteThemen: [], serie: [], heute: 0, rng: mulberry(saat), generatorMoeglich: false,
  });
  const lauf = (s0: Lernstand, n: number, pruefe?: (vor: Lernstand, id: string, neu: boolean) => void): Lernstand => {
    let s = s0;
    for (let i = 0; i < n; i++) {
      const zug = ziehe(kontext(s, i + 1), (f) => uebenPasst(s, f));
      pruefe?.(s, zug.id!, zug.deckNeu);
      s = nachDemZiehen(s, zug, frageMitId(zug.id!));
    }
    return s;
  };
  const thema = themaKey("M07", FRAGEN.find((f) => f.modul === "M07" && f.thema.startsWith("Vertragsarten"))!.thema);

  it("ein kleines Thema loescht nicht, was in den anderen Themen schon dran war", () => {
    const vorher = lauf(leererStand(), 150);
    const fremd = Object.keys(vorher.seen).filter((id) => themaKey(frage(id).modul, frage(id).thema) !== thema);
    const nachher = lauf({ ...vorher, themen: [thema] }, 40);
    expect(fremd.length).toBeGreaterThan(100);
    expect(fremd.filter((id) => !nachher.seen[id])).toEqual([]);
  });
  it("neu gemischt wird erst, wenn wirklich nichts Ungesehenes mehr da ist", () => {
    let neu = 0;
    for (const f of new Map(FRAGEN.filter((x) => x.modul === "M01").map((x) => [x.thema, x])).values()) {
      const s = { ...leererStand(), themen: [themaKey(f.modul, f.thema)] };
      lauf(s, 40, (vor, _id, deckNeu) => {
        if (!deckNeu) return;
        neu++;
        const letzte = vor.lastShown.at(-1);
        expect(kandidaten(vor, FRAGEN).filter((id) => !vor.seen[id] && id !== letzte), f.thema).toEqual([]);
      });
    }
    expect(neu).toBeGreaterThan(10);
  });
  it("eine erfundene Stufe aus einer fremden Datei haelt Ueben nicht an", () => {
    const f = FRAGEN[0]!;
    expect(stufeFuer({ ...leererStand(), levelModus: "manuell", level: 1e9 }, f)).toBe(4);
    expect(typVon(f)).toBeTruthy();
  });
});

describe("Datum", () => {
  const um = (tag: number, h: number) => new Date(2026, 11, tag, h).getTime();
  it("wannWieder zaehlt Kalendertage", () => {
    expect(wannWieder(um(23, 20), um(23, 8))).toBe("heute, 20:00");
    expect(wannWieder(um(24, 9), um(23, 8))).toBe("morgen");
    expect(wannWieder(um(26, 9), um(23, 8))).toBe("in 3 Tagen");
    expect(wannWieder(um(23, 8), um(23, 8))).toBe("jetzt");
  });
  it("die Lernstand-Datei traegt das Datum von hier", () => {
    const nachts = new Date(2026, 11, 23, 0, 30), abends = new Date(2026, 11, 23, 23, 30);
    for (const d of [nachts, abends]) expect(dateiname(d.getTime())).toBe("ap1-lernstand-2026-12-23.json");
  });
});

describe("Kurs-Leser", () => {
  const texte = (t: readonly Fliess[]): string[] => t.flatMap((x) => ("text" in x && x.art !== "code" ? [x.text] : []));
  const ausBlock = (b: KBlock): string[] => {
    if (b.art === "absatz" || b.art === "ueberschrift") return texte(b.teile);
    if (b.art === "zitat") return b.zeilen.flatMap(texte);
    if (b.art === "liste") return b.punkte.flatMap((p) => texte(p.teile));
    if (b.art === "tabelle") return [...b.kopf, ...b.zeilen.flat()].flatMap(texte);
    return b.art === "details" ? [...texte(b.titel), ...b.kinder.flatMap(ausBlock)] : [];
  };
  it("Fett ueber einen Zeilenumbruch, mit Code oder Link darin", () => {
    expect(kbloecke("Das ist **sehr\nwichtig** hier.")).toEqual([{ art: "absatz", teile: [
      { art: "text", text: "Das ist " }, { art: "fett", text: "sehr wichtig" }, { art: "text", text: " hier." }] }]);
    expect(fliess("**`/64` ist die Regel.**")).toEqual([{ art: "fett", text: "/64" }, { art: "fett", text: " ist die Regel." }]);
    expect(fliess("**a** `x` **b**").map((t) => t.art)).toEqual(["fett", "text", "code", "text", "fett"]);
    expect(fliess("**[Kurs](#31-x)**")).toEqual([{ art: "link", text: "Kurs", href: "#31-x", abschnitt: "3.1" }]);
    expect(fliess("Er <em>muss</em>.")[1]).toEqual({ art: "kursiv", text: "muss" });
  });
  it("in keiner Kursdatei bleiben Sternchen oder <em> stehen", () => {
    const wurzel = path.resolve(import.meta.dirname, "../../..");
    const dateien = fs.readdirSync(wurzel).filter((d) => /^0[1-8]_.*\.md$/.test(d));
    expect(dateien).toHaveLength(8);
    for (const d of dateien) {
      const rest = kbloecke(fs.readFileSync(path.join(wurzel, d), "utf8")).flatMap(ausBlock).filter((t) => /\*\*|<\/?em>/.test(t));
      expect(rest, d).toEqual([]);
    }
  });
});

describe("Suche und Lexikon", () => {
  it("die Suchfelder verstehen Umlaute, Bindestriche und doppelte Leerzeichen wie die grosse Suche", () => {
    const b = begriffe(FRAGEN), a = abkuerzungen(), s = sektionen();
    expect(passendeAbk(a, "W-LAN").length).toBe(passendeAbk(a, "WLAN").length);
    expect(passendeAbk(a, "WLAN").length).toBeGreaterThan(0);
    expect(passendeBegriffe(b, "Kaeufermarkt").length).toBeGreaterThan(0);
    expect(gefiltert(s, "kritischer  Weg").length).toBeGreaterThan(0);
    expect(passendeBegriffe(b, "zzqx")).toEqual([]);
  });
  it("die grosse Suche findet zerlegte Umlaute", () => {
    const l = bereite(spickzettelEintraege());
    expect(finde(l, "Schlüssel".normalize("NFD"))).toEqual(finde(l, "Schlüssel"));
    expect(finde(l, "Schlüssel").length).toBeGreaterThan(0);
  });
  it("kein Begriff steht zweimal da, nur mit Klammerzusatz", () => {
    const kern = begriffe(FRAGEN).map((x) => x.term.replace(/\s*\([^)]*\)/g, "").toLowerCase());
    expect(kern.filter((k, i) => kern.indexOf(k) !== i)).toEqual([]);
  });
  it("UG: „haftungsbeschränkt“ allein ist nicht die Langform", () => {
    const lang = (k: string) => abkuerzungen().find((x) => x.kurz === k)!;
    expect(pruefeLangform(lang("UG"), "haftungsbeschränkt")).toBe("unklar");
    expect(pruefeLangform(lang("UG"), "Unternehmergesellschaft")).toBe("richtig");
    expect(pruefeLangform(lang("DMZ"), "demilitarisierte Zone")).toBe("richtig");
  });
  it("kein Tooltip nennt die Loesung", () => {
    for (const id of ["M04-302", "M04-001", "M04-314", "M02-303", "M07-006", "M07-108", "M08-002", "M03-716"]) {
      const verraten = tipTreffer(frage(id), true).map((t) => t.term);
      expect(verraten.filter((t) => /heft|VPN|preis|SLA|Einlinien|Probezeit|Wertsch/i.test(t)), id).toEqual([]);
    }
  });
});

describe("Meldungen", () => {
  const A = { frageId: "M01-001", grund: "Tippfehler", text: "", datum: 1 }, B = { ...A, frageId: "M01-002" };
  const speicher = (voll = false): Ablage => {
    const m = new Map<string, string>();
    return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => { if (voll) throw new Error("voll"); m.set(k, v); } };
  };
  const netz = () => {
    const gesendet: string[] = [];
    const frei: (() => void)[] = [];
    const sende = (_u: string, i: RequestInit) => new Promise<Response>((res) => {
      gesendet.push(String((JSON.parse(String(i.body)) as { frageId: unknown }).frageId));
      frei.push(() => res(new Response("{}", { status: 201 })));
    });
    return { gesendet, frei, sende };
  };
  const warte = () => new Promise((r) => { setTimeout(r, 0); });

  it("zwei Laeufe zugleich senden eine Meldung einmal", async () => {
    const a = speicher(), n = netz();
    vormerken(a, A);
    const beide = [sendeAusstehende(a, n.sende, "t"), sendeAusstehende(a, n.sende, "t")];
    await warte(); n.frei.forEach((f) => f());
    await Promise.all(beide);
    expect(n.gesendet).toEqual(["M01-001"]);
  });
  it("was waehrend des Sendens zurueckgenommen wird, geht nicht hinaus; was dazukommt, schon", async () => {
    const a = speicher(), n = netz();
    vormerken(a, A); vormerken(a, B);
    const lauf = sendeAusstehende(a, n.sende, "t");
    await warte(); zuruecknehmen(a, B.frageId); vormerken(a, { ...B, frageId: "M01-003" });
    n.frei[0]!(); await warte(); n.frei[1]!();
    expect(await lauf).toBe(2);
    expect(n.gesendet).toEqual(["M01-001", "M01-003"]);
  });
  it("bei vollem Speicher geht die Meldung trotzdem hinaus", async () => {
    const a = speicher(true), n = netz();
    vormerken(a, A);
    expect(versandstand(a, A.frageId, 1)).toBe("wartet");
    const lauf = sendeAusstehende(a, n.sende, "t");
    await warte(); n.frei[0]!();
    expect(await lauf).toBe(1);
    expect(versandstand(a, A.frageId, 1)).toBe("gesendet");
  });
});
