/* ============================================================================
   TEILFILTER-AUDIT (Nutzerfall 07.12.2026): EINE ZAHL VERSPRICHT FRAGEN, DIE ZIEHUNG FILTERT ANDERS.
   Anlass: Pruefungsteil AP1, Ueben -> WiSo zeigte 91, gezogen wurde nichts (Zaehlung ohne Teil-Filter,
   Ziehung mit). Massgeblich fuer alles, was der Lerner UEBT, ist `uebenPasst` (Teil `stand.uebenAP` ueber
   `imTeil`, M09 nie) plus `!istGekonnt` – genau das, was `ziehen.ts` `faelligeAusDeck` und `auswahl.ts`
   `kandidaten` anwenden. Jeder Fall hier war vor dem Fix rot (gemessen 07.12.2026, Sitzung teilfilter).
   ============================================================================ */
import { describe, it, expect } from "vitest";
import { FRAGEN } from "@/daten/laden";
import type { Frage } from "@/daten/typen";
import { leererStand, type Lernstand } from "./stand";
import { imTeil } from "./wichtigkeit.ts";
import { uebenPasst } from "./auswahl";
import { faelligeAusDeck } from "./ziehen";
import { kennzahlen } from "./kennzahlen.ts";
import { kacheln, standZeile } from "./startseite";
import { deckStand, faelligImUeben } from "./fehlerdeck";
import { baueTagesserie, schwaechstesGebietMitDaten } from "./tagesserie";
import { markierteIds } from "./markiert";
import { baueAP1Pruefung, istFallTeil } from "./pruefung.ts";
import { FAELLE } from "@/daten/faelle";

const JETZT = Date.UTC(2026, 11, 7, 10);
const GESTERN = JETZT - 86400000;
const nachIdMap = new Map(FRAGEN.map((f) => [f.id, f]));
/** Eine gebaute M09-Frage – der Bestand hat keine (gemessen 07.12.: 0), also gebauter Fall (PLAN_NEUBAU §4 Regel 4). */
const M09: Frage = { ...FRAGEN[0]!, id: "M09-BAU", modul: "M09" };
const nachId = (id: string) => (id === M09.id ? M09 : nachIdMap.get(id));
const stand = (teil: string, extra: Partial<Lernstand> = {}): Lernstand =>
  ({ ...leererStand(), uebenAP: teil, ...extra }) as Lernstand;

const nurAp2 = FRAGEN.find((f) => !imTeil(f, "ap1"))!;
const ap1 = FRAGEN.filter((f) => imTeil(f, "ap1") && !imTeil(f, "ap2"));

describe("Bestand: die Faelle nehmen den Weg, den sie messen sollen", () => {
  it("es gibt AP2-only- und AP1-Fragen, aber keine M09", () => {
    expect(nurAp2).toBeDefined();
    expect(ap1.length).toBeGreaterThan(2);
    expect(FRAGEN.some((f) => f.modul === "M09")).toBe(false);
  });
});

describe("1. Fehler-Deck: die faellige Zahl ist, was Ueben wirklich ziehen kann", () => {
  /* AP1 eingestellt; faellig: eine AP1-Frage (ziehbar), eine AP2-only (nie gezogen), eine gekonnte AP1
     (nie gezogen), eine M09 (Ueben nie) und eine verwaiste Kennung. Ziehbar: genau 1. */
  const deck = {
    [ap1[0]!.id]: { streak: 0, due: GESTERN },
    [nurAp2.id]: { streak: 0, due: GESTERN },
    [ap1[1]!.id]: { streak: 0, due: GESTERN },
    [M09.id]: { streak: 0, due: GESTERN },
    "GIBT-ES-NICHT": { streak: 0, due: GESTERN },
    [ap1[2]!.id]: { streak: 0, due: JETZT + 3 * 86400000 },
  };
  const s = stand("ap1", { fehlerDeck: deck, gekonnt: { [ap1[1]!.id]: GESTERN } });

  it("faelligImUeben = faelligeAusDeck mit uebenPasst (ohne die Sperre der letzten zehn)", () => {
    const ziehung = faelligeAusDeck(
      { stand: s, alle: FRAGEN, nachId, letzteThemen: [], serie: [], heute: JETZT },
      (f) => uebenPasst(s, f),
    );
    expect(ziehung).toEqual([ap1[0]!.id]);
    expect(faelligImUeben(s, nachId, JETZT)).toEqual(ziehung);
  });
  it("Kopf/Statistik (kennzahlen) zaehlen 1, nicht 5; ohne Pool keine Zahl", () => {
    expect(kennzahlen(s, JETZT, nachId).faellig).toBe(1);
    expect(kennzahlen(s, JETZT, null).faellig).toBeNull();
    expect(kennzahlen(s, JETZT, null).imDeck).toBe(6);
  });
  it("Startseite: Badge 1, Standzeile 1; ohne Pool kein Badge", () => {
    expect(kacheln(s, FRAGEN, JETZT).find((k) => k.ziel === "fd")?.badge).toBe("1");
    expect(kacheln(s, null, JETZT).find((k) => k.ziel === "fd")?.badge).toBeUndefined();
    expect(standZeile(s, JETZT, FRAGEN).faellig).toBe(1);
    expect(standZeile(s, JETZT, []).faellig).toBeNull();
  });
  it("Fehler-Deck-Schirm: 'Jetzt faellig' nur Ziehbares, der Rest steht getrennt und wird nicht verschwiegen", () => {
    const d = deckStand(s, nachId, JETZT);
    expect(d.faellig.map((e) => e.id)).toEqual([ap1[0]!.id]);
    expect(d.ausserhalb.map((e) => e.id).sort()).toEqual([nurAp2.id, ap1[1]!.id, M09.id].sort());
    expect(d.spaeter.map((e) => e.id)).toEqual([ap1[2]!.id]);
    expect(d.verwaist.map((e) => e.id)).toEqual(["GIBT-ES-NICHT"]);
  });
  it("Teil 'beide': die AP2-Karte ist wieder ziehbar", () => {
    expect(kennzahlen({ ...s, uebenAP: "beide" }, JETZT, nachId).faellig).toBe(2);
  });
});

describe("2. Tagesserie: Gebiet und Ziehung nach uebenPasst und !istGekonnt", () => {
  it("ist das am wenigsten geuebte Gebiet ganz gekonnt, waehlt die Serie ein anderes und ist nicht leer", () => {
    const leer = stand("ap1");
    const g0 = schwaechstesGebietMitDaten(leer, FRAGEN).gebiet;
    const gekonnt = Object.fromEntries(FRAGEN.filter((f) => f.gebiet === g0).map((f) => [f.id, GESTERN]));
    const s = stand("ap1", { gekonnt });
    const serie = baueTagesserie(s, FRAGEN, () => 0.5);
    expect(serie.gebiet).not.toBe(g0);
    expect(serie.ids.length).toBe(5);
  });
  it("Teil AP2: Gebiet und alle Fragen im Teil AP2", () => {
    for (let i = 0; i < 5; i++) {
      const s = stand("ap2");
      const serie = baueTagesserie(s, FRAGEN, () => i / 5);
      expect(serie.ids.length, serie.gebiet).toBe(5);
      for (const id of serie.ids) expect(imTeil(nachId(id)!, "ap2"), id).toBe(true);
    }
  });
  it("Teil AP1: keine Frage ausserhalb AP1", () => {
    const serie = baueTagesserie(stand("ap1"), FRAGEN, () => 0.3);
    for (const id of serie.ids) expect(imTeil(nachId(id)!, "ap1"), id).toBe(true);
  });
});

describe("3. Markiert: Pruefungsteil uebenAP statt inklAP2", () => {
  const markiert = { [nurAp2.id]: 1, [ap1[0]!.id]: 1, [M09.id]: 1 };
  it("AP2 eingestellt: die markierte AP2-Frage ist sichtbar, die AP1-only nicht", () => {
    const ids = markierteIds(stand("ap2", { markiert }), nachId);
    expect(ids).toContain(nurAp2.id);
    expect(ids).not.toContain(ap1[0]!.id);
    expect(ids).toContain(M09.id);   // M09 bleibt ausdruecklich sichtbar (alte Regel)
  });
  it("AP1 eingestellt: AP2-only verborgen; beide: alles", () => {
    expect(markierteIds(stand("ap1", { markiert }), nachId)).not.toContain(nurAp2.id);
    expect(markierteIds(stand("beide", { markiert }), nachId).sort()).toEqual(Object.keys(markiert).sort());
  });
});

describe("4. AP1-Simulation: nur Fragen im Teil AP1", () => {
  it("40 Laeufe: keine Pool-Frage mit imTeil(ap1) = false", () => {
    let geprueft = 0;
    for (let s = 1; s <= 40; s++) {
      let x = s;
      const rng = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
      const p = baueAP1Pruefung<Frage>({ pool: FRAGEN, faelle: FAELLE, anzahl: 80, rng });
      for (const f of p.fragen) {
        if (istFallTeil(f)) continue;
        expect(imTeil(f as Frage, "ap1"), f.id).toBe(true);
        geprueft++;
      }
    }
    expect(geprueft).toBeGreaterThan(1000);
  });
});

/* pruefer 07.12.2026 (Leitung, v2.14.21): Reiterzahl und Teil-Hinweis ziehen „Kann ich schon“ ab wie `kandidaten`. */
describe("Üben-Reiterzahl und Teil-Hinweis ohne gekonnte Fragen", () => {
  it("uebenBestand zählt gekonnte Fragen nicht mit", async () => {
    const { uebenBestand } = await import("./auswahl");
    const s = stand("ap1");
    const vorher = uebenBestand(s, FRAGEN);
    const gb = Object.keys(vorher.gebiete).find((g) => (vorher.gebiete[g] ?? 0) > 0)!;
    const ids = FRAGEN.filter((f) => uebenPasst(s, f) && (f.gebiet ?? "") === gb).map((f) => f.id);
    const gekonnt = Object.fromEntries(ids.map((id) => [id, JETZT]));
    const nachher = uebenBestand({ ...s, gekonnt } as Lernstand, FRAGEN);
    expect(ids.length).toBeGreaterThan(0);
    expect(nachher.gebiete[gb] ?? 0).toBe((vorher.gebiete[gb] ?? 0) - ids.length);
  });
  it("leerWegenTeil verspricht keinen anderen Teil, wenn dort alles gekonnt ist", async () => {
    const { leerWegenTeil } = await import("./auswahl");
    const wiso = FRAGEN.filter((f) => f.gebiet === "B3");
    expect(wiso.length).toBeGreaterThan(0);
    const basis = stand("ap1", { gebiete: ["B3"] } as Partial<Lernstand>);
    expect(leerWegenTeil(basis, FRAGEN)).toBe("ap2");
    const gekonnt = Object.fromEntries(wiso.map((f) => [f.id, JETZT]));
    expect(leerWegenTeil({ ...basis, gekonnt } as Lernstand, FRAGEN)).toBeNull();
  });
});
