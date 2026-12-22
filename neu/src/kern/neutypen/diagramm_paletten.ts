/* ============================================================================
   T8a/T8b (16.12.2026, PLAN_IHK_TYPEN 4.8): DIE PALETTEN – welche Knoten- und Kantenarten ein Diagramm kennt, als Daten.
   Eingabe, Zeichnung, Pruefung und Vergleich lesen nur diese Tabelle. `er` (T8a); `usecase`, `aktivitaet`, `klasse` (T8b,
   Bedarf aus den #ihk-Aufgaben 2023HE-1a, 2024HE-2d, 2025HE-2ba, 2023FJ-4c).
   ============================================================================ */

/** Listen, die ein Knoten tragen kann. `kurz` bildet die Element-`id`: `k1.attr0`, `k1.meth0`. */
export type ListenName = "attribute" | "methoden";
export interface ListenFeld { feld: ListenName; kurz: string; titel: string; schluessel: boolean }

interface KnotenArt {
  titel: string;
  listen: readonly ListenFeld[];
  /** Start, Entscheidung, Teilung …: hat keinen Namen. Zugeordnet wird ueber die Nachbarn (`diagramm_vergleich.ts`). */
  namenlos?: boolean;
}
interface KantenArt {
  titel: string;
  /** `false`: „von A nach B“ und „von B nach A“ sind dieselbe Kante. */
  gerichtet: boolean;
  /** Traegt die Kante an jedem Ende eine Kardinalitaet? */
  kard: boolean;
  /** So heisst die Kardinalitaet hier (Klasse: Multiplizitaet). Vorgabe „Kardinalität“. */
  kardTitel?: string;
  /** UML-Schreibweise: „*“ heisst dasselbe wie „0..*“. */
  umlKard?: boolean;
  /** So heisst der Name der Kante hier (Aktivitaet: Bedingung). Vorgabe „Name der Verbindung“. */
  nameTitel?: string;
  /** Hinweis unter der Zeile, wenn „von“ und „nach“ eine feste Bedeutung haben. */
  richtung?: string;
  /** Welche Knotenarten sie verbindet: [von, nach]. Ungerichtete Kanten nennen beide Reihenfolgen. */
  erlaubt: ReadonlyArray<readonly [string, string]>;
}
/** Die erste Art ist die Vorgabe einer neuen Zeile. */
export interface Palette {
  knoten: ReadonlyMap<string, KnotenArt>;
  kanten: ReadonlyMap<string, KantenArt>;
}

const ATTRIBUT: ListenFeld = { feld: "attribute", kurz: "attr", titel: "Attribut", schluessel: false };
const NAMENLOS = { listen: [], namenlos: true } as const;
const beide = (a: string, b: string): Array<readonly [string, string]> => (a === b ? [[a, a]] : [[a, b], [b, a]]);

/* Aktivitaet: jeder Knoten darf in jeden fliessen – ausser aus dem Ende heraus und in den Start hinein. */
const AKTIVITAET_KNOTEN = new Map<string, KnotenArt>([
  ["aktion", { titel: "Aktion", listen: [] }],
  ["start", { titel: "Startknoten", ...NAMENLOS }],
  ["ende", { titel: "Endknoten", ...NAMENLOS }],
  ["ablaufende", { titel: "Ablaufende", ...NAMENLOS }],
  ["entscheidung", { titel: "Entscheidung", ...NAMENLOS }],
  ["zusammenfuehrung", { titel: "Zusammenführung", ...NAMENLOS }],
  ["teilung", { titel: "Teilung", ...NAMENLOS }],
  ["synchronisation", { titel: "Synchronisation", ...NAMENLOS }],
]);
const AKTIVITAET_FLUSS = [...AKTIVITAET_KNOTEN.keys()].flatMap((von) => [...AKTIVITAET_KNOTEN.keys()]
  .filter((nach) => von !== "ende" && von !== "ablaufende" && nach !== "start").map((nach) => [von, nach] as const));

const KLASSE_BEZIEHUNG = { gerichtet: true, kard: true, kardTitel: "Multiplizität", umlKard: true, erlaubt: [["klasse", "klasse"]] } as const;

const PALETTEN: ReadonlyMap<unknown, Palette> = new Map<unknown, Palette>([
  ["er", {
    knoten: new Map([
      ["entitaet", { titel: "Entität", listen: [{ ...ATTRIBUT, schluessel: true }] }],
    ]),
    kanten: new Map([
      ["beziehung", { titel: "Beziehung", gerichtet: false, kard: true, erlaubt: [["entitaet", "entitaet"]] }],
    ]),
  }],
  ["usecase", {
    knoten: new Map([
      ["anwendungsfall", { titel: "Anwendungsfall", listen: [] }],
      ["akteur", { titel: "Akteur", listen: [] }],
    ]),
    kanten: new Map([
      ["assoziation", { titel: "Assoziation", gerichtet: false, kard: false, erlaubt: beide("akteur", "anwendungsfall") }],
      /* von = der einbindende bzw. erweiternde Fall, nach = der eingebundene bzw. erweiterte (Pfeilrichtung). */
      ["include", { titel: "«include»", gerichtet: true, kard: false, erlaubt: [["anwendungsfall", "anwendungsfall"]] }],
      ["extend", { titel: "«extend»", gerichtet: true, kard: false, erlaubt: [["anwendungsfall", "anwendungsfall"]] }],
      /* von = der speziellere, nach = der allgemeinere (Pfeil mit Dreieck). */
      ["generalisierung", { titel: "Generalisierung", gerichtet: true, kard: false,
        erlaubt: [["akteur", "akteur"], ["anwendungsfall", "anwendungsfall"]] }],
    ]),
  }],
  ["aktivitaet", {
    knoten: AKTIVITAET_KNOTEN,
    kanten: new Map([
      ["fluss", { titel: "Kontrollfluss", gerichtet: true, kard: false, nameTitel: "Bedingung", erlaubt: AKTIVITAET_FLUSS }],
    ]),
  }],
  ["klasse", {
    knoten: new Map([
      ["klasse", { titel: "Klasse", listen: [ATTRIBUT, { feld: "methoden", kurz: "meth", titel: "Methode", schluessel: false }] }],
    ]),
    kanten: new Map([
      ["assoziation", { ...KLASSE_BEZIEHUNG, titel: "Assoziation", gerichtet: false }],
      /* von = das Teil, nach = das Ganze (dort sitzt die Raute). */
      ["aggregation", { ...KLASSE_BEZIEHUNG, titel: "Aggregation", richtung: "von = Teil, nach = Ganzes (Raute)" }],
      ["komposition", { ...KLASSE_BEZIEHUNG, titel: "Komposition", richtung: "von = Teil, nach = Ganzes (Raute)" }],
      /* von = die Unterklasse, nach = die Oberklasse (Pfeil mit Dreieck). */
      ["vererbung", { titel: "Vererbung", gerichtet: true, kard: false, richtung: "von = Unterklasse, nach = Oberklasse (Pfeil)", erlaubt: [["klasse", "klasse"]] }],
    ]),
  }],
]);

export function paletteVon(name: unknown): Palette | undefined { return PALETTEN.get(name); }

/** Alle Namen, die `palette` annehmen kann (fuer das Schema und die Tests). */
export const PALETTEN_NAMEN: readonly string[] = [...PALETTEN.keys()].filter((x): x is string => typeof x === "string");

export const kardTitel = (palette: Palette, art: string): string => palette.kanten.get(art)?.kardTitel ?? "Kardinalität";
export const istNamenlos = (palette: Palette | undefined, art: string): boolean => palette?.knoten.get(art)?.namenlos === true;
