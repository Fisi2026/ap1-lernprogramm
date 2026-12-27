/* N31: DER LERNSTAND DES NEUBAUS - Schluessel, Schema, Pruefung, Kette, Sicherung.
   Ersetzt `stand.gleichheit.test.ts` und `parallelbetrieb.jsdom.test.ts` (beide bewiesen
   das gemeinsame Format mit der alten App, das es seit E17 nicht mehr gibt). */
import { describe, it, expect } from "vitest";
import {
  LS_SCHLUESSEL, DEFEKT_SCHLUESSEL, ALT_SCHLUESSEL, STAND_VERSION, SCHEMA, MIGRATIONEN,
  leererStand, migriere, pruefe, lade, speichere, sicherungen, INHALT, siebe,
} from "./stand";
import type { Migration } from "./stand";

/** Ein Speicher zum Anfassen; `sperre` laesst setItem fuer einen Schluessel werfen. */
function ablage(start: Record<string, string> = {}, sperre?: string) {
  const m = new Map(Object.entries(start));
  return {
    m,
    get length() { return m.size; },
    clear: () => m.clear(),
    key: (i: number) => [...m.keys()][i] ?? null,
    getItem: (k: string) => (m.has(k) ? m.get(k)! : null),
    removeItem: (k: string) => { m.delete(k); },
    setItem: (k: string, v: string) => { if (k === sperre) throw new Error("voll"); m.set(k, v); },
  } as unknown as Storage & { m: Map<string, string> };
}
const JETZT = Date.UTC(2026, 8, 22, 20, 0, 0);
const roh = (s: unknown) => s as Record<string, unknown>;

describe("Schluessel und Fassung (E17)", () => {
  it("eigener Schluessel, Fassung 6 (seit U1, Fallaufgaben einzeln üben)", () => {
    expect(LS_SCHLUESSEL).toBe("fisi_ap1_stand");
    expect(DEFEKT_SCHLUESSEL).toBe("fisi_ap1_stand_defekt");
    expect(STAND_VERSION).toBe(6);
  });
  it("liest ap1v2_state NICHT und laesst ihn unberuehrt", () => {
    const alt = JSON.stringify({ version: 5, seen: { "M01-001": 1 }, level: 3 });
    const sp = ablage({ [ALT_SCHLUESSEL]: alt });
    const r = lade(sp, JETZT);
    expect(r.befund).toBe("leer");
    expect(r.stand.seen).toEqual({});
    expect(speichere(r.stand, sp)).toBe(true);
    expect(sp.getItem(ALT_SCHLUESSEL)).toBe(alt);
  });
});

describe("Das Schema (E25)", () => {
  it("leererStand und SCHEMA kennen genau dieselben Felder", () => {
    expect(Object.keys(leererStand()).sort()).toEqual(Object.keys(SCHEMA).sort());
  });
  it("die acht ungelesenen Felder der alten App sind weg", () => {
    const weg = ["m09Historie", "m09UsedIds", "fokusZu", "ap2Themen", "fokus", "farbsymbole", "onboardingDone", "schriftStufe"];
    for (const f of weg) expect(Object.keys(SCHEMA)).not.toContain(f);
    expect(Object.keys(SCHEMA)).toHaveLength(48);   // 39 + gekonnt (25.11.2026) + auswahlZeit (07.12.2026) + themaVerlauf, geprueft, genSerie (A130) + pruefungsform (426) + fallTeile (U1) + letztePruefung (U2) + sicherheitAn (U4)
  });
  it("der leere Stand besteht die eigene Pruefung ohne Reparatur", () => {
    const p = pruefe(roh(leererStand()));
    expect(p.reparaturen).toEqual([]);
    expect(p.stand).toEqual(leererStand());
  });
  it("liefert bei jedem Aufruf frische Behaelter", () => {
    const a = leererStand(); const b = leererStand();
    a.seen.x = 1;
    expect(b.seen).toEqual({});
  });
});

describe("Die Pruefung beim Laden (E25/E28)", () => {
  it("ein Feld der falschen Art wird zur Vorgabe - und genannt", () => {
    const p = pruefe(roh({ ...leererStand(), seen: "kaputt", tagesziel: null, markiert: { "M01-001": 1 } }));
    expect(p.stand.seen).toEqual({});
    expect(p.stand.tagesziel).toBe(20);
    expect(p.stand.markiert).toEqual({ "M01-001": 1 });
    expect(p.reparaturen).toHaveLength(2);
    expect(p.reparaturen.join()).toContain("„seen“");
    expect(p.reparaturen.join()).toContain("„tagesziel“");
  });
  it("jede Art weist Unsinn zurueck - an jedem Feld", () => {
    const UNSINN: Record<string, unknown> = {
      objekt: [1], objektOderNull: [1], liste: "x", zahl: "1", ganz: 1.5, text: 5, textOderNull: 7, janein: "ja",
    };
    const s: Record<string, unknown> = {};
    for (const [f, art] of Object.entries(SCHEMA)) s[f] = f === "version" ? 1 : UNSINN[art];
    const p = pruefe(s);
    expect(p.reparaturen).toHaveLength(47);
    expect(p.stand).toEqual(leererStand());
  });
  it("ein unbekanntes Feld wird verworfen und gemeldet, ein fehlendes gemeldet", () => {
    const s: Record<string, unknown> = { ...leererStand(), einFeldAusDerZukunft: 1 };
    delete s.statistik;
    const p = pruefe(s);
    expect(Object.keys(p.stand)).not.toContain("einFeldAusDerZukunft");
    expect(p.reparaturen).toEqual(["Feld „statistik“ fehlte – Vorgabe gesetzt", "Unbekanntes Feld „einFeldAusDerZukunft“ verworfen"]);
  });
  it("mehrere fehlende Felder ergeben EINE Meldung", () => {
    const p = pruefe({ version: 1, level: 2 });
    expect(p.reparaturen).toHaveLength(1);
    expect(p.reparaturen[0]).toMatch(/^46 Felder fehlten – Vorgabe gesetzt: seen, lastShown, /);
    expect(p.stand).toEqual({ ...leererStand(), level: 2 });
  });
  it("rev muss eine ganze Zahl ab 0 sein", () => {
    for (const rev of [-1, 1.5, "3"]) expect(pruefe(roh({ ...leererStand(), rev })).stand.rev).toBe(0);
    expect(pruefe(roh({ ...leererStand(), rev: 7 })).stand.rev).toBe(7);
  });
});

describe("Die Kette der Migrationen", () => {
  const KETTE: Record<number, Migration> = {
    1: (s) => ({ ...s, a: 1 }),
    2: (s) => ({ ...s, b: (s.a as number) + 1 }),
  };
  it("laeuft jeden Schritt in Reihenfolge und setzt die Fassung", () => {
    const w = migriere({ version: 1 }, KETTE, 3);
    expect(w.schritte).toEqual([1, 2]);
    expect(w.stand).toEqual({ version: 3, a: 1, b: 2 });
    expect(w.fehlt).toBeUndefined();
  });
  it("beginnt bei der gespeicherten Fassung, nicht bei 1", () => {
    expect(migriere({ version: 2, a: 5 }, KETTE, 3).stand).toEqual({ version: 3, a: 5, b: 6 });
  });
  it("bricht bei einem fehlenden Schritt ab und nennt ihn", () => {
    const w = migriere({ version: 1 }, { 1: KETTE[1]! }, 3);
    expect(w.fehlt).toBe(2);
    expect(w.schritte).toEqual([1]);
    expect(w.stand.b).toBeUndefined();
  });
  it("veraendert den gelesenen Stand nicht", () => {
    const s = { version: 1 };
    migriere(s, KETTE, 3);
    expect(s).toEqual({ version: 1 });
  });
  it("2 -> 3: auswahlZeit kommt als 0 dazu, ein vorhandener Wert bleibt; danach meldet pruefe nichts", () => {
    const { auswahlZeit: _weg, ...alt } = leererStand();
    const w = migriere({ ...alt, version: 2 });
    expect(w.schritte).toEqual([2, 3, 4, 5]);
    expect(w.stand.auswahlZeit).toBe(0);
    expect(pruefe(w.stand).reparaturen).toEqual([]);
    expect(migriere({ version: 2, auswahlZeit: 5 }).stand.auswahlZeit).toBe(5);
  });
  it("3 -> 4: neue Felder leer, uebenAP auf ap1 (auch bei beide/ap2), Datum nur wenn leer; danach meldet pruefe nichts", () => {
    const { themaVerlauf: _a, geprueft: _b, genSerie: _c, fallTeile: _d, letztePruefung: _e, ...alt } = leererStand();
    for (const ap of ["beide", "ap2", "ap1"]) {
      const w = migriere({ ...alt, version: 3, uebenAP: ap, pruefungsdatum: "" });
      expect(w.schritte).toEqual([3, 4, 5]);
      expect(w.stand.uebenAP).toBe("ap1");
      expect(w.stand.pruefungsdatum).toBe("2027-02-24");
      expect(w.stand.themaVerlauf).toEqual({});
      expect(w.stand.geprueft).toEqual({});
      expect(w.stand.genSerie).toEqual({});
      expect(pruefe(w.stand).reparaturen).toEqual([]);
    }
    expect(migriere({ ...alt, version: 3, pruefungsdatum: "2027-03-01" }).stand.pruefungsdatum).toBe("2027-03-01");
    expect(migriere({ ...alt, version: 3, themaVerlauf: { "M01|x": [1] } }).stand.themaVerlauf).toEqual({ "M01|x": [1] });
  });
  it("ein Stand der Fassung 3 laedt ueber lade() ohne Reparatur-Meldung", () => {
    const { themaVerlauf: _a, geprueft: _b, genSerie: _c, fallTeile: _d, letztePruefung: _e, ...alt } = leererStand();
    const sp = new Map<string, string>();
    const speicher = { getItem: (k: string) => sp.get(k) ?? null, setItem: (k: string, v: string) => void sp.set(k, v) } as unknown as Storage;
    speicher.setItem(LS_SCHLUESSEL, JSON.stringify({ ...alt, version: 3, uebenAP: "beide", pruefungsdatum: "", level: 3 }));
    const r = lade(speicher, 0);
    expect(r.reparaturen).toEqual([]);
    expect(r.gewandert).toEqual([3, 4, 5]);
    expect(r.stand.level).toBe(3);
    expect(r.stand.uebenAP).toBe("ap1");
    expect(sp.has("fisi_ap1_stand_defekt")).toBe(false);
  });
  it("neuer Stand: uebenAP ap1, Pruefungsdatum 24.02.2027 (F3/F4)", () => {
    expect(leererStand().uebenAP).toBe("ap1");
    expect(leererStand().pruefungsdatum).toBe("2027-02-24");
    expect(STAND_VERSION).toBe(6);
  });
  it("Inhaltsregeln der neuen Felder: kaputte Eintraege fallen einzeln weg, gute bleiben", () => {
    const p = pruefe(roh({
      ...leererStand(),
      themaVerlauf: { a: [0, 1, 1], b: [2], c: ["x"] },
      geprueft: { "M01-001": 5, "M01-002": "x" },
      genSerie: { dhcp: 3, ip: -1 },
      fehlerDeck: {
        a: { streak: 0, due: 1, art: "pruefung", seit: 7 },
        b: { streak: 0, due: 1, art: "fehler" },
        c: { streak: 0, due: 1, art: "komisch" },
        d: { streak: 0, due: 1, seit: "x" },
        e: { streak: 0, due: 1 },
      },
    }));
    expect(Object.keys(p.stand.themaVerlauf)).toEqual(["a"]);
    expect(p.stand.geprueft).toEqual({ "M01-001": 5 });
    expect(p.stand.genSerie).toEqual({ dhcp: 3 });
    expect(Object.keys(p.stand.fehlerDeck)).toEqual(["a", "b", "e"]);
    expect(p.stand.fehlerDeck.a).toEqual({ streak: 0, due: 1, art: "pruefung", seit: 7 });
  });
  it("die echte Kette hat fuer JEDE Fassung unter STAND_VERSION einen Schritt", () => {
    for (let v = 1; v < STAND_VERSION; v++) expect(MIGRATIONEN[v], `Schritt ${v}`).toBeTypeOf("function");
    expect(migriere(roh(leererStand())).schritte).toEqual([]);
  });
});

describe("A130 F3/F4: Wanderung 3 -> 4 stellt um und sagt es", () => {
  const v3 = (teil: Record<string, unknown>) => {
    const s: Record<string, unknown> = { ...leererStand(), version: 3, ...teil };
    delete s.themaVerlauf; delete s.geprueft; delete s.genSerie; delete s.fallTeile; delete s.letztePruefung;
    return JSON.stringify(s);
  };
  it("„Beide“ wird „AP1“, leeres Datum wird belegt – beides gemeldet, aber KEINE Reparatur, keine Sicherung", () => {
    const sp = ablage({ [LS_SCHLUESSEL]: v3({ uebenAP: "beide", pruefungsdatum: "" }) });
    const r = lade(sp, JETZT);
    expect(r.reparaturen).toEqual([]);
    expect(r.gesichert).toBe(false);
    expect(r.stand.uebenAP).toBe("ap1");
    expect(r.stand.pruefungsdatum).toBe("2027-02-24");
    expect(r.stand.themaVerlauf).toEqual({});
    expect(r.umgestellt).toHaveLength(2);
    expect(r.umgestellt[0]).toContain("„Beide“");
    expect(r.umgestellt[1]).toContain("24.02.2027");
  });
  it("ein selbst gesetztes Datum bleibt; steht schon AP1, wird nichts gemeldet", () => {
    const r = lade(ablage({ [LS_SCHLUESSEL]: v3({ uebenAP: "ap1", pruefungsdatum: "2027-03-01" }) }), JETZT);
    expect(r.stand.pruefungsdatum).toBe("2027-03-01");
    expect(r.umgestellt).toEqual([]);
  });
  it("ein Stand der Fassung 5 und ein neuer Stand melden nichts (die Anzeige kommt einmal)", () => {
    const sp = ablage();
    speichere(leererStand(), sp);
    expect(lade(sp, JETZT).umgestellt).toEqual([]);
    expect(lade(ablage(), JETZT).umgestellt).toEqual([]);
  });
});

describe("Laden und Schreiben", () => {
  it("ein Rundlauf verliert nichts und meldet nichts", () => {
    const s = { ...leererStand(), seen: { "M01-001": { n: 2 } }, level: 3, rev: 4, panelOffen: { rechner: true } };
    const sp = ablage();
    expect(speichere(s, sp)).toBe(true);
    const r = lade(sp, JETZT);
    expect(r).toMatchObject({ befund: "gelesen", reparaturen: [], gesichert: false, schreibenErlaubt: true });
    expect(r.stand).toEqual(s);
    expect(sp.getItem(DEFEKT_SCHLUESSEL)).toBeNull();
  });
  it("ein leerer Speicher ist leer, nicht kaputt", () => {
    expect(lade(ablage(), JETZT)).toMatchObject({ befund: "leer", schreibenErlaubt: true });
  });
  it("ein fehlender oder werfender Speicher: unlesbar und NICHT schreiben", () => {
    expect(lade(undefined, JETZT)).toMatchObject({ befund: "unlesbar", schreibenErlaubt: false });
    const wirft = { getItem: () => { throw new Error("blockiert"); } } as unknown as Storage;
    expect(lade(wirft, JETZT)).toMatchObject({ befund: "unlesbar", schreibenErlaubt: false });
  });
});

describe("Die Sicherung (E26)", () => {
  it("kaputtes JSON wird gesichert, bevor weitergearbeitet wird", () => {
    const sp = ablage({ [LS_SCHLUESSEL]: "{kaputt" });
    const r = lade(sp, JETZT);
    expect(r).toMatchObject({ befund: "unlesbar", gesichert: true, schreibenErlaubt: true });
    expect(r.stand).toEqual(leererStand());
    expect(sicherungen(sp)).toEqual([{ zeit: "2026-09-22T20:00:00.000Z", grund: "unlesbar", roh: "{kaputt" }]);
    expect(sp.getItem(LS_SCHLUESSEL)).toBe("{kaputt");
  });
  it("auch ein JSON, das kein Objekt ist (Liste, Zahl, null)", () => {
    for (const t of ["[1]", "3", "null"]) {
      const sp = ablage({ [LS_SCHLUESSEL]: t });
      expect(lade(sp, JETZT)).toMatchObject({ befund: "unlesbar", gesichert: true });
      expect(sicherungen(sp)[0]?.roh).toBe(t);
    }
  });
  it("haengt an und ueberschreibt nie; derselbe Text zweimal wird einmal abgelegt", () => {
    const sp = ablage({ [LS_SCHLUESSEL]: "{a" });
    lade(sp, JETZT); lade(sp, JETZT);
    sp.setItem(LS_SCHLUESSEL, "{b");
    lade(sp, JETZT + 1000);
    expect(sicherungen(sp).map((x) => x.roh)).toEqual(["{a", "{b"]);
  });
  it("klappt die Sicherung nicht, wird NICHT geschrieben", () => {
    const sp = ablage({ [LS_SCHLUESSEL]: "{kaputt" }, DEFEKT_SCHLUESSEL);
    expect(lade(sp, JETZT)).toMatchObject({ befund: "unlesbar", gesichert: false, schreibenErlaubt: false });
  });
  it("ein reparierter Stand wird ebenfalls gesichert - das kaputte Feld ist sonst weg", () => {
    const t = JSON.stringify({ ...leererStand(), seen: "kaputt" });
    const sp = ablage({ [LS_SCHLUESSEL]: t });
    const r = lade(sp, JETZT);
    expect(r).toMatchObject({ befund: "gelesen", gesichert: true, schreibenErlaubt: true });
    expect(r.reparaturen).toHaveLength(1);
    expect(sicherungen(sp)).toEqual([{ zeit: "2026-09-22T20:00:00.000Z", grund: "repariert", roh: t }]);
  });
  it("ein Stand aus einer NEUEREN Fassung: bekannte Felder lesen, Original sichern", () => {
    const t = JSON.stringify({ ...leererStand(), version: 9, level: 4, neuesFeld: [1] });
    const sp = ablage({ [LS_SCHLUESSEL]: t });
    const r = lade(sp, JETZT);
    expect(r.stand.level).toBe(4);
    expect(r.stand.version).toBe(STAND_VERSION);
    expect(r.reparaturen[0]).toContain("neueren Fassung (v9)");
    expect(r.gesichert).toBe(true);
  });
  it("ein fremder Inhalt unter dem Sicherungsschluessel geht nicht verloren", () => {
    const sp = ablage({ [LS_SCHLUESSEL]: "{x", [DEFEKT_SCHLUESSEL]: "irgendwas" });
    lade(sp, JETZT);
    expect(sicherungen(sp).map((x) => x.roh)).toEqual(["irgendwas", "{x"]);
  });
});

/* E62 (27.09.2026): `pruefe` prueft bei zwoelf Feldern auch den INHALT und verwirft einzelne Eintraege. */
describe("Der Inhalt der Felder (E62)", () => {
  /** Ein Stand in genau der Form, in der die App schreibt – an JEDEM geprueften Feld ein Eintrag. */
  const echt = () => ({
    ...leererStand(),
    lastShown: ["M01-001", "M02-003"], simUsedIds: ["M03-001"], gebiete: ["A2"], themen: ["M01|Projekt"],
    module: ["M01"],
    antworten: [{ richtig: true }, { richtig: false }],
    statistik: { M01: { richtig: 3, gesamt: 4 }, "T:M01:Projekt": { richtig: 1, gesamt: 1 }, "GEN:gantt": { richtig: 0, gesamt: 2 } },
    dailyCounts: { "2026-09-27": 12 },
    themaLevel: { "M01|Projekt": 2 },
    themaTrack: { "M01|Projekt": [true, false] },
    fehlerDeck: { "M01-001": { streak: 1, due: JETZT } },
    simHistorie: [{ datum: "2026-09-27", prozent: 62, note: 3, punkte: 62, gesamt: 100, zeitSek: 900 }],
  });

  it("ein Stand in der Form der App geht unveraendert durch und meldet nichts", () => {
    const s = echt();
    const p = pruefe(roh(s));
    expect(p.reparaturen).toEqual([]);
    expect(p.stand).toEqual(s);
  });

  it("die Regeln decken genau die siebzehn Felder, deren Inhalt die App liest (gekonnt seit 25.11.2026)", () => {
    expect(Object.keys(INHALT).sort()).toEqual([
      "antworten", "dailyCounts", "fallTeile", "fehlerDeck", "gebiete", "gekonnt", "genSerie", "geprueft", "lastShown", "module", "simHistorie",
      "simUsedIds", "statistik", "themaLevel", "themaTrack", "themaVerlauf", "themen",
    ]);
  });

  it("je Feld: NUR der kaputte Eintrag faellt, die guten bleiben – und es wird gemeldet", () => {
    const kaputt: Record<string, unknown> = {
      lastShown: 7, simUsedIds: null, gebiete: { a: 1 }, themen: 3, module: false,
      antworten: { richtig: "ja" },
      statistik: { richtig: "3", gesamt: 4 },
      dailyCounts: -1,
      themaLevel: "2",
      themaTrack: [true, 1],
      fehlerDeck: { streak: 1 },
      simHistorie: { datum: "2026-09-27" },
    };
    for (const [feld, schlecht] of Object.entries(kaputt)) {
      const s = echt() as unknown as Record<string, unknown>;
      const gut = s[feld];
      const mit = Array.isArray(gut) ? [...gut, schlecht] : { ...(gut as object), KAPUTT: schlecht };
      const p = pruefe({ ...s, [feld]: mit });
      expect((p.stand as unknown as Record<string, unknown>)[feld], feld).toEqual(gut);
      expect(p.reparaturen, feld).toEqual([`Feld „${feld}“: 1 Eintrag in unbekannter Form – verworfen`]);
    }
  });

  it("E3: Deck-Eintrag ohne gut/gez laedt ohne Reparatur; mit den Feldern verlustfrei; kaputte Felder fallen", () => {
    expect(STAND_VERSION).toBe(6);
    const ohne = echt();
    expect(pruefe(roh(ohne)).reparaturen).toEqual([]);
    const mit = { ...echt(), fehlerDeck: { "M05-101": { streak: 1, due: JETZT, gut: 1.5, gez: ["M05-011", "M05-003"] } } };
    const p = pruefe(roh(JSON.parse(JSON.stringify(mit))));
    expect(p.reparaturen).toEqual([]);
    expect(p.stand).toEqual(mit);
    for (const schlecht of [{ gut: "1" }, { gez: "M05-011" }, { gez: [1] }]) {
      const q = pruefe(roh({ ...echt(), fehlerDeck: { "M05-101": { streak: 1, due: JETZT, ...schlecht } } }));
      expect(q.stand.fehlerDeck, JSON.stringify(schlecht)).toEqual({});
      expect(q.reparaturen).toHaveLength(1);
    }
  });

  it("was nur angezeigt wird, verwirft keinen Durchgang (simHistorie: nur prozent zaehlt)", () => {
    const e = { prozent: 58, note: "3", datum: 20260927 };
    expect(pruefe(roh({ ...leererStand(), simHistorie: [e] })).stand.simHistorie).toEqual([e]);
  });

  it("siebe: Reihenfolge und Schluessel bleiben, Zaehlung stimmt", () => {
    expect(siebe([1, "a", 2, null, 3], (v) => typeof v === "number")).toEqual({ wert: [1, 2, 3], verworfen: 2 });
    expect(siebe({ b: 1, a: "x", c: 2 }, (v) => typeof v === "number")).toEqual({ wert: { b: 1, c: 2 }, verworfen: 1 });
  });

  it("⛔ beim LADEN wird vor der Verwerfung der Rohtext gesichert (E26)", () => {
    const text = JSON.stringify({ ...echt(), lastShown: ["M01-001", 5, 6] });
    const sp = ablage({ [LS_SCHLUESSEL]: text });
    const r = lade(sp, JETZT);
    expect(r.stand.lastShown).toEqual(["M01-001"]);
    expect(r.reparaturen).toEqual(["Feld „lastShown“: 2 Einträge in unbekannter Form – verworfen"]);
    expect(r).toMatchObject({ gesichert: true, schreibenErlaubt: true });
    expect(sicherungen(sp)).toEqual([{ zeit: "2026-09-22T20:00:00.000Z", grund: "repariert", roh: text }]);
  });
});
