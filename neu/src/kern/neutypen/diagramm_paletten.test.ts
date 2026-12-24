/* T8b (16.12.2026, PLAN_IHK_TYPEN 4.8): die Paletten usecase, aktivitaet, klasse – Daten, Pruefung, Vergleich (namenlose Knoten). */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import BATCH from "../../../../tools/batches/neu_diagramm_paletten.json";
import { DIAGRAMM } from "./diagramm.ts";
import { elemente } from "./diagramm_lesen.ts";
import { PALETTEN_NAMEN, istNamenlos, kardTitel, paletteVon } from "./diagramm_paletten.ts";
import { normName, vergleiche } from "./diagramm_vergleich.ts";
import { istLeer, kuerze } from "./diagramm_zeilen.ts";
import { neuFalsch, neuGrade, neuLoesung, neuMaximum, neuUrteile } from "./register.ts";

const [UU, UA, UK] = BATCH as unknown as Array<Record<string, unknown>>;
const befunde = (f: Record<string, unknown>): string[] => { const aus: string[] = []; DIAGRAMM.pruefe(f, (feld, ok) => { if (!ok) aus.push(feld); }); return aus; };
const kurz = (f: Record<string, unknown>, knoten: unknown[], kanten: unknown[] = []) =>
  Object.fromEntries(neuUrteile(f, { werte: { knoten, kanten } }).map((u) => [u.id, (u.vorschlag ? "✓" : "✗") + (u.sicher ? "" : "?")]));
const alle = (f: Record<string, unknown>, z: string) => Object.fromEntries(elemente(f).map((e) => [e.id, z]));

describe("diagramm_paletten: Daten", () => {
  it("vier Paletten; jede Kante verbindet nur Arten ihrer Palette, die erste Art ist eine benannte", () => {
    expect(PALETTEN_NAMEN).toEqual(["er", "usecase", "aktivitaet", "klasse"]);
    for (const n of PALETTEN_NAMEN) {
      const p = paletteVon(n);
      expect(p).toBeDefined();
      if (!p) continue;
      expect(istNamenlos(p, p.knoten.keys().next().value ?? "")).toBe(false);
      for (const k of p.kanten.values()) for (const [von, nach] of k.erlaubt) expect([p.knoten.has(von), p.knoten.has(nach)]).toEqual([true, true]);
    }
    const a = paletteVon("aktivitaet");
    expect(a?.kanten.get("fluss")?.erlaubt.some(([von, nach]) => von === "ende" || nach === "start")).toBe(false);
    expect(kardTitel(paletteVon("klasse") ?? { knoten: new Map(), kanten: new Map() }, "assoziation")).toBe("Multiplizität");
    expect(kardTitel(paletteVon("er") ?? { knoten: new Map(), kanten: new Map() }, "beziehung")).toBe("Kardinalität");
  });
  it("das Schema kennt genau dieselben Paletten und Arten", () => {
    const schema = readFileSync(new URL("../../../../tools/schema/neutypen/diagramm.js", import.meta.url), "utf8");
    const liste = (name: string): string[] => JSON.parse((new RegExp(`const ${name} = (\\[[^\\]]*\\]);`).exec(schema)?.[1] ?? "[]").replace(/\s+/g, " "));
    const p = PALETTEN_NAMEN.map((n) => paletteVon(n));
    expect(liste("PALETTEN")).toEqual(PALETTEN_NAMEN);
    expect(new Set(liste("KNOTEN_ARTEN"))).toEqual(new Set(p.flatMap((x) => Array.from(x?.knoten.keys() ?? []))));
    expect(new Set(liste("KANTEN_ARTEN"))).toEqual(new Set(p.flatMap((x) => Array.from(x?.kanten.keys() ?? []))));
  });
});

describe("diagramm_paletten: Beispielfragen", () => {
  it("Musterantwort voll und sicher, falsche nicht, Pruefung ohne Befund", () => {
    for (const f of [UU, UA, UK]) {
      if (!f) throw new Error("Batch unvollstaendig");
      expect(befunde(f)).toEqual([]);
      expect(neuGrade(f, neuLoesung(f))).toBe(true);
      expect(neuUrteile(f, neuLoesung(f)).every((u) => u.sicher)).toBe(true);
      expect(neuUrteile(f, neuFalsch(f)).some((u) => u.vorschlag)).toBe(false);
    }
    expect([UU, UA, UK].map((f) => neuMaximum(f ?? {}))).toEqual([5.5, 9, 8]);
  });
  it("Titel: namenlose Knoten heissen nach dem Vorgaenger, Klassen-Kanten nach der Multiplizitaet", () => {
    const titel = (f: Record<string, unknown>) => Object.fromEntries(elemente(f).map((e) => [e.id, e.titel]));
    expect(titel(UA ?? {})).toMatchObject({ e1: "Entscheidung nach „Bestellung erfassen“", z1: "Zusammenführung nach „Entscheidung“",
      x1: "Endknoten nach „Synchronisation“", f1: "Kontrollfluss Bestellung erfassen – Entscheidung" });
    expect(titel(UK ?? {})["r3.kard"]).toBe("Multiplizität Kunde – Fahrzeug");
    expect(titel(UK ?? {})["k1.meth0"]).toBe("Methode mietpreisBerechnen() (Fahrzeug)");
  });
});

/* Die Musterantwort von UA mit eigenen Lerner-ids: namenlose Knoten muessen ueber ihre Nachbarn gefunden werden. */
const n = (id: string, art: string, name = "") => ({ id, art, name });
const f = (von: string, nach: string, name?: string) => ({ von, nach, art: "fluss", ...(name && { name }) });
const UA_KNOTEN = [n("q1", "entscheidung", "Betrag?"), n("q2", "aktion", "Freigabe einholen"), n("q3", "zusammenfuehrung"),
  n("q4", "teilung"), n("q5", "aktion", "Bestellung senden"), n("q6", "aktion", "Budget buchen"), n("q7", "synchronisation"), n("q8", "ende")];
const UA_KANTEN = [f("v2", "q1"), f("q1", "q2", "[Betrag ≥ 500,01 €]"), f("q1", "q3", "[Betrag ≤ 500 €]"), f("q2", "q3"), f("q3", "q4"),
  f("q4", "q5"), f("q4", "q6"), f("q5", "q7"), f("q6", "q7"), f("q7", "q8")];

describe("diagramm_paletten: Aktivitaet (namenlose Knoten)", () => {
  it("andere ids, Reihenfolge und freie Bezeichnung: alles zugeordnet; abweichender Waechter nur zu bestaetigen", () => {
    expect(kurz(UA ?? {}, [...UA_KNOTEN].reverse(), UA_KANTEN)).toEqual({ ...alle(UA ?? {}, "✓"), f2: "✓?" });
    expect(kurz(UA ?? {}, UA_KNOTEN, UA_KANTEN.map((k, i) => (i === 1 ? f("q1", "q2", "[ja]") : k)))).toEqual(alle(UA ?? {}, "✓"));
  });
  it("Vergleichszeichen bleiben: „> 500“ ist nicht „≤ 500“", () => {
    expect(normName("[Betrag > 500 €]")).toBe("betraggt500");
    expect(normName("Betrag >= 1000")).toBe(normName("Betrag ≥ 1000"));
    expect(normName("Betrag ≤ 500")).not.toBe(normName("Betrag > 500"));
    /* Vertauschte Waechter: beide Kanten stimmen, ihre Bedingungen nicht – seit KZ3 kein Vorschlag mehr (Z432: 9 von 9 Punkten). */
    const vertauscht = UA_KANTEN.map((k, i) => (i === 1 ? f("q1", "q2", "Betrag <= 500 €") : i === 2 ? f("q1", "q3", "Betrag > 500 €") : k));
    expect(kurz(UA ?? {}, UA_KNOTEN, vertauscht)).toMatchObject({ f2: "✗?", f3: "✗?" });
  });
  it("nacheinander statt parallel: Teilung und Synchronisation fehlen, Knoten mit anderen Nachbarn nur zu bestaetigen", () => {
    const knoten = UA_KNOTEN.filter((k) => k.id !== "q4" && k.id !== "q7");
    const kanten = [...UA_KANTEN.slice(0, 4), f("q3", "q5"), f("q5", "q6"), f("q6", "q8")];
    /* z1 hat einen anderen Nachfolger, das Ende einen anderen Vorgaenger: zugeordnet, aber nicht sicher. Die eigenen
       Kanten ohne Gegenstueck stehen als Hinweis da – deshalb ist auch das Fehlende nur „wohl falsch“ (2.2). */
    expect(kurz(UA ?? {}, knoten, kanten)).toMatchObject({ e1: "✓", a1: "✓", f1: "✓", f4: "✓?", z1: "✓?", x1: "✓?", t1: "✗?", s1: "✗?", f5: "✗?" });
    /* Ohne die eigenen Ersatz-Kanten bleibt nichts offen: Fehlendes ist sicher falsch. */
    expect(kurz(UA ?? {}, UA_KNOTEN.slice(0, 3), UA_KANTEN.slice(0, 4))).toMatchObject({ e1: "✓", z1: "✓", t1: "✗", s1: "✗", x1: "✗", f5: "✗" });
  });
  it("zwei gleich vernetzte Entscheidungen: keine sicher zugeordnet, eine uebrige erscheint als Hinweis", () => {
    const knoten = [...UA_KNOTEN, n("q9", "entscheidung")];
    const kanten = [...UA_KANTEN, f("v2", "q9"), f("q9", "q2")];
    const v = vergleiche(UA ?? {}, { knoten, kanten });
    expect(v.urteile.find((u) => u.id === "e1")?.sicher).toBe(false);
    expect(v.offen.some((o) => o.startsWith("Entscheidung"))).toBe(true);
  });
  it("Pruefung: namenlose Arten ohne Namen, benannte mit; vorgegebener Start ohne Namen ist gueltig", () => {
    const soll = UA?.soll as { knoten: Array<Record<string, unknown>> };
    expect(befunde({ ...UA, soll: { ...soll, knoten: soll.knoten.map((k) => (k.id === "e1" ? Object.assign({}, k, { name: ["Betrag?"] }) : k)) } })).toContain("e1.name");
    expect(befunde({ ...UA, vorgabe: { knoten: [n("v1", "start", "Start"), n("v2", "aktion", "Bestellung erfassen")], kanten: [f("v1", "v2")] } }))
      .toContain("vorgabe.knoten (art, name)");
    expect(befunde({ ...UA, vorgabe: { knoten: [n("v1", "ende"), n("v2", "aktion", "Bestellung erfassen")], kanten: [f("v1", "v2")] } }))
      .toContain("vorgabe.kanten (art, von, nach)");
  });
});

describe("diagramm_paletten: Use-Case und Klasse", () => {
  it("Use-Case: Generalisierung ist gerichtet, Assoziation nicht", () => {
    const knoten = [n("a", "anwendungsfall", "Medium zurückgeben"), n("b", "anwendungsfall", "Ausweis prüfen"),
      n("c", "akteur", "Bibliothekar"), n("d", "anwendungsfall", "Gebühren verwalten")];
    const kante = (von: string, nach: string, art: string) => ({ von, nach, art });
    const richtig = [kante("a", "v1", "assoziation"), kante("v2", "b", "include"), kante("a", "b", "include"),
      kante("c", "v1", "generalisierung"), kante("d", "c", "assoziation")];
    expect(kurz(UU ?? {}, knoten, richtig)).toEqual(alle(UU ?? {}, "✓"));
    const verkehrt = richtig.map((k) => (k.art === "generalisierung" ? kante("v1", "c", "generalisierung") : k));
    expect(kurz(UU ?? {}, knoten, verkehrt)).toMatchObject({ r4: "✗?", k3: "✓" });
  });
  it("Klasse: Methoden mit und ohne Klammern, Vererbung gerichtet, Multiplizitaet in Richtung der Soll-Kante", () => {
    const knoten = [
      { ...n("a", "klasse", "Fahrzeug"), attribute: [{ name: "Kennzeichen" }, { name: "Tagespreis" }], methoden: [{ name: "mietpreisberechnen" }] },
      { ...n("b", "klasse", "PKW"), attribute: [{ name: "Sitzplätze" }] },
      { ...n("c", "klasse", "Transporter"), attribute: [{ name: "Ladevolumen" }], methoden: [{ name: "ladeflaecheReservieren()" }] }];
    const kanten = [{ von: "b", nach: "a", art: "vererbung" }, { von: "c", nach: "a", art: "vererbung" },
      { von: "a", nach: "v1", art: "assoziation", name: "mietet", kard: ["*", "0..1"] }];
    /* BR3 (22.12.2026): „*“ ist in UML die Kurzform von „0..*“ (vorher galt es als Abweichung). „1..*“ bleibt etwas anderes. */
    expect(kurz(UK ?? {}, knoten, kanten)).toEqual(alle(UK ?? {}, "✓"));
    expect(kurz(UK ?? {}, knoten, kanten.map((k) => (k.art === "assoziation" ? Object.assign({}, k, { kard: ["1..*", "0..1"] }) : k)))).toMatchObject({ "r3.kard": "✗?" });
    expect(kurz(UK ?? {}, knoten, kanten.map((k) => (k.art === "assoziation" ? Object.assign({}, k, { kard: ["0..*", "0..1"] }) : k)))).toEqual(alle(UK ?? {}, "✓"));
  });
});

describe("diagramm_paletten: Gegenpruefung (pruefer 16.12.)", () => {
  it("allein uebrig, ohne Nachbarn: zugeordnet, aber nie sicher", () => {
    expect(kurz(UA ?? {}, [n("q8", "ende")], [])).toMatchObject({ x1: "✓?" });
  });
  it("ohne Zusammenfuehrung: Entscheidung und Teilung haben andere Nachbarn – nicht sicher, egal in welcher Runde", () => {
    const knoten = UA_KNOTEN.filter((k) => k.id !== "q3");
    const kanten = [f("v2", "q1"), f("q1", "q2", "ja"), f("q1", "q4"), f("q4", "q5"), f("q4", "q6"), f("q5", "q7"), f("q6", "q7"), f("q7", "q8")];
    expect(kurz(UA ?? {}, knoten, kanten)).toMatchObject({ e1: "✓?", t1: "✓?", z1: "✗?" });
  });
  it("Pruefung: Listen, die die Art nicht kennt, sind ein Befund", () => {
    const soll = UK?.soll as { knoten: Array<Record<string, unknown>>; kanten: unknown[] };
    const uu = UU?.soll as { knoten: Array<Record<string, unknown>>; kanten: unknown[] };
    expect(befunde({ ...UU, soll: { ...uu, knoten: uu.knoten.map((k) => Object.assign({}, k, { methoden: [{ name: ["x"] }] })) } }))
      .toContain("knoten (nur Listen ihrer Art)");
    expect(befunde(UK ?? {})).toEqual([]);
    expect(soll.knoten.length).toBe(3);
  });
  it("Pruefung: doppelte Auswahltexte in „von“/„nach“ sind ein Befund – ueber alle Arten (Nutzer-Entscheid 17.12.)", () => {
    const feld = "name (Auswahltexte in „von“/„nach“ eindeutig)";
    for (const f0 of [UU, UA, UK]) expect(befunde(f0 ?? {})).toEqual([]);
    /* zwei namenlose Vorgaben derselben Art: beide hiessen „Startknoten (vorgegeben)“ */
    const va = UA?.vorgabe as { knoten: unknown[]; kanten: unknown[] };
    expect(befunde({ ...UA, vorgabe: { ...va, knoten: [...va.knoten, n("v3", "start")] } })).toContain(feld);
    /* Akteur heisst wie ein vorgegebener Anwendungsfall – die Pruefung je Art sieht das nicht */
    const uu = UU?.soll as { knoten: Array<Record<string, unknown>>; kanten: unknown[] };
    const gleich = { ...UU, soll: { ...uu, knoten: uu.knoten.map((k) => (k.id === "k3" ? Object.assign({}, k, { name: ["Medium ausleihen"] }) : k)) } };
    expect(befunde(gleich)).toContain(feld);
    expect(befunde(gleich).filter((b) => b.startsWith("name (je"))).toEqual([]);
    /* auch zwei eigene Knoten verschiedener Art mit gemeinsamem Synonym */
    const syn = { ...UU, soll: { ...uu, knoten: uu.knoten.map((k) => (k.id === "k3" ? Object.assign({}, k, { name: ["Bibliothekar", "Rückgabe"] }) : k)) } };
    expect(befunde(syn)).toContain(feld);
  });
});

describe("diagramm_zeilen: namenlose Arten in der Eingabe", () => {
  it("eine neue Kantenzeile, deren Art umgestellt wurde, bleibt stehen", () => {
    const m = { knoten: [], kanten: [{ von: "", nach: "", art: "generalisierung" }] };
    expect(kuerze(m, "anwendungsfall", "assoziation").kanten).toHaveLength(1);
    expect(kuerze({ knoten: [], kanten: [{ von: "", nach: "", art: "assoziation" }] }, "anwendungsfall", "assoziation").kanten).toHaveLength(0);
  });
  it("eine neue Zeile, deren Art umgestellt wurde, bleibt stehen; ohne Vorgabe-Art wie bisher", () => {
    const m = { knoten: [n("n1", "entscheidung")], kanten: [] };
    expect(kuerze(m, "aktion").knoten).toHaveLength(1);
    expect(kuerze({ knoten: [n("n1", "aktion")], kanten: [] }, "aktion").knoten).toHaveLength(0);
    expect(kuerze(m).knoten).toHaveLength(0);
    expect(istLeer(m, "aktion")).toBe(false);
    expect(istLeer(m)).toBe(true);
  });
});
