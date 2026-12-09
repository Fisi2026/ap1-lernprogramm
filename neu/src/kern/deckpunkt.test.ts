/* E3 (08.12.2026, PLAN_E3_DECK_WISSENSPUNKTE §4/§5, Test 2): die Ziehung einer faelligen Deck-Karte mit Wissenspunkt.
   Gegen den echten Pool (M05, Punkte aus pool/pool_m05.json). Gemessen 08.12.: M05-qm-grundbegriffe hat kern
   M05-011/101/112/122 und rand M05-003/705/951; M05-122, 705, 951 liegen im Thema „QM-Prozesse“, die uebrigen in
   „QM-Begriffe & Normen“. */
import { describe, it, expect } from "vitest";
import { FRAGEN, frageMitId, nachPunkt, punktTitel } from "@/daten/laden";
import { leererStand, type Lernstand } from "./stand";
import { deckKandidat, faelligeAusDeck, ziehe, type Ziehkontext } from "./ziehen";
import { zieheFuerUeben, uebenSchritt, UEBEN_START } from "./uebenablauf";
import { uebenUndAuswahl } from "./auswahl";
import { setzeGekonnt } from "./gekonnt";
import type { Frage } from "@/daten/typen";
import { ohnePunkt } from "@/testhilfe/ohnepunkt";
/* Fixture „Frage ohne Wissenspunkt“: M04-001/-002 verlieren den Punkt, egal wann M04 echte Punkte bekommt. */
ohnePunkt((f) => f.id === "M04-001" || f.id === "M04-002");

const HEUTE = 1_800_000_000_000;
const KERN = ["M05-011", "M05-101", "M05-112", "M05-122"];
const RAND = ["M05-003", "M05-705", "M05-951"];
const alle = () => true;

function rngAus(saat: number): () => number {
  let x = saat;
  return () => ((x = (x * 1103515245 + 12345) % 2147483648) / 2147483648);
}

function stand(deck: string[], mehr: Partial<Lernstand> = {}): Lernstand {
  const fd: Lernstand["fehlerDeck"] = {};
  for (const id of deck) fd[id] = { streak: 0, due: HEUTE - 1000 };
  return { ...leererStand(), uebenAP: "ap1", fehlerDeck: fd, ...mehr };
}

function kontext(s: Lernstand, mehr: Partial<Ziehkontext> = {}): Ziehkontext {
  return {
    stand: s, alle: FRAGEN, nachId: frageMitId, letzteThemen: [], serie: [], heute: HEUTE,
    punktDeck: true, nachPunkt, ...mehr,
  };
}

/** Alle Kandidaten, die ueber viele Wuerfe vorkommen. */
function kandidaten(k: Ziehkontext, karte: string, passt: (f: Frage) => boolean = alle): Set<string | null> {
  const rng = rngAus(3);
  const m = new Set<string | null>();
  for (let i = 0; i < 200; i++) m.add(deckKandidat(k, passt, karte, rng));
  return m;
}

describe("Pool: Punkte sind geladen", () => {
  it("nachPunkt und punktTitel lesen die Punkt-Liste", () => {
    expect(nachPunkt("M05-qm-grundbegriffe").map((f) => f.id).sort()).toEqual([...KERN, ...RAND].sort());
    expect(punktTitel("M05-qm-grundbegriffe")).toBe("Qualität, QM und QS");
    expect(nachPunkt("gibt-es-nicht")).toEqual([]);
    expect(punktTitel("gibt-es-nicht")).toBeUndefined();
  });
});

describe("deckKandidat (E3 §4)", () => {
  it("Gegenstueck statt Original, erst kern", () => {
    const k = kontext(stand(["M05-705"]));
    expect(kandidaten(k, "M05-705")).toEqual(new Set(KERN));
  });

  it("rand erst, wenn kein kern frei ist", () => {
    /* die vier kern-Fragen haben eigene Deck-Eintraege → ausgeschlossen */
    const k = kontext(stand(["M05-705", ...KERN]));
    expect(kandidaten(k, "M05-705")).toEqual(new Set(["M05-003", "M05-951"]));
  });

  it("ohne gez, ohne gekonnte, ohne die letzten 10", () => {
    let s = stand(["M05-705"], { lastShown: ["M05-101"] });
    s.fehlerDeck["M05-705"]!.gez = ["M05-011"];
    s = setzeGekonnt(s, "M05-112", HEUTE);
    expect(kandidaten(kontext(s), "M05-705")).toEqual(new Set(["M05-122"]));
  });

  it("jedes Gegenstueck erfuellt die Auswahl (Thema QM-Prozesse)", () => {
    const s = stand(["M05-705"], { themen: ["M05|QM-Prozesse"] });
    const passt = (f: Frage) => uebenUndAuswahl(s, f);
    expect(kandidaten(kontext(s), "M05-705", passt)).toEqual(new Set(["M05-122"]));
  });

  it("Karte gekonnt → null", () => {
    const s = setzeGekonnt(stand(["M05-705"]), "M05-705", HEUTE);
    expect(deckKandidat(kontext(s), alle, "M05-705")).toBeNull();
  });

  it("kein Gegenstueck → null: die Karte wartet, das Original kommt nie", () => {
    let s = stand(["M05-705"]);
    for (const id of [...KERN, "M05-003", "M05-951"]) s = setzeGekonnt(s, id, HEUTE);
    const k = kontext(s);
    expect(deckKandidat(k, alle, "M05-705")).toBeNull();
    expect(faelligeAusDeck(k, alle)).not.toContain("M05-705");
    /* fuenfter Zug = Fehler-Deck-Takt: die einzige Karte wartet → Regelfall */
    const z = ziehe({ ...k, stand: { ...s, uebenZaehler: 4 } }, alle);
    expect(z.herkunft).toBe("deck");
  });

  it("A120: liegen alle Gegenstuecke selbst im Deck, dienen sie als Gegenstueck (keine Blockade)", () => {
    /* vorher: jede Karte wartete auf die andere, fuer immer */
    const k = kontext(stand(["M05-705", ...KERN, "M05-003", "M05-951"]));
    expect(kandidaten(k, "M05-705")).toEqual(new Set(KERN));
    expect(faelligeAusDeck(k, alle)).toContain("M05-705");
  });

  it("A120: freie Gegenstuecke gehen vor Deck-Karten", () => {
    const k = kontext(stand(["M05-705", "M05-011", "M05-101", "M05-112"]));
    expect(kandidaten(k, "M05-705")).toEqual(new Set(["M05-122"]));
  });

  it("A120: Thema QM-Prozesse, M05-123 + M05-604 im Deck – beide ziehen einander statt zu warten", () => {
    const s = stand(["M05-123", "M05-604"], { themen: ["M05|QM-Prozesse"] });
    const passt = (f: Frage) => uebenUndAuswahl(s, f);
    const k = kontext(s);
    expect(kandidaten(k, "M05-604", passt)).toEqual(new Set(["M05-123"]));
    expect(kandidaten(k, "M05-123", passt)).toEqual(new Set(["M05-604"]));
    expect(faelligeAusDeck(k, passt).sort()).toEqual(["M05-123", "M05-604"]);
    /* Gegenprobe: ohne Auswahl kommen freie Gegenstuecke aus anderen Themen – `passt` filtert also wirklich */
    expect([...kandidaten(k, "M05-604")].every((id) => id !== "M05-123")).toBe(true);
    /* der Fehler-Deck-Takt (5. Zug) liefert das Gegenstueck mit `fuer` statt in den Regelfall zu fallen */
    const z = ziehe({ ...k, stand: { ...s, uebenZaehler: 4 }, rng: rngAus(5) }, passt);
    expect(z.herkunft).toBe("fehlerdeck");
    expect([z.id, z.fuer].sort()).toEqual(["M05-123", "M05-604"]);
  });

  it("Fragen ohne Punkt und Ziehungen ohne punktDeck: unveraendert das Original", () => {
    const k = kontext(stand(["M04-001", "M05-705"]));
    expect(deckKandidat(k, alle, "M04-001")).toBe("M04-001");
    const ohne = kontext(stand(["M05-705"]), { punktDeck: false });
    expect(deckKandidat(ohne, alle, "M05-705")).toBe("M05-705");
    expect(faelligeAusDeck(ohne, alle)).toEqual(["M05-705"]);
  });
});

describe("Zug und Verlauf tragen `fuer` (E3 §4/§5, pruefer Fund 4)", () => {
  it("der Fehler-Deck-Zug liefert das Gegenstueck und die Karte; der Verlauf legt sie ab", () => {
    const s = stand(["M05-705"], { uebenZaehler: 4 });
    const u = zieheFuerUeben(kontext(s, { rng: rngAus(5) }), alle, () => null);
    expect(u.zug?.herkunft).toBe("fehlerdeck");
    expect(u.zug?.fuer).toBe("M05-705");
    expect(KERN).toContain(u.zug?.id);
    expect(u.ergebnis).toMatchObject({ art: "pool", fuer: "M05-705" });
    const z = uebenSchritt(UEBEN_START, { art: "gezogen", ergebnis: u.ergebnis, serieVerbraucht: u.serieVerbraucht });
    expect(z.verlauf[0]).toEqual({ id: u.zug?.id, antwort: undefined, fuer: "M05-705" });
  });

  it("ohne Punkt kein `fuer` – der Zug ist der von heute", () => {
    const s = stand(["M04-001"], { uebenZaehler: 4 });
    const u = zieheFuerUeben(kontext(s, { rng: rngAus(5) }), alle, () => null);
    expect(u.zug).toMatchObject({ id: "M04-001", herkunft: "fehlerdeck" });
    expect(u.zug && "fuer" in u.zug).toBe(false);
    const z = uebenSchritt(UEBEN_START, { art: "gezogen", ergebnis: u.ergebnis, serieVerbraucht: u.serieVerbraucht });
    expect(z.verlauf[0]).toEqual({ id: "M04-001", antwort: undefined });
  });
});
