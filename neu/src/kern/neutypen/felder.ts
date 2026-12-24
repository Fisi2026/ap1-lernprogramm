/* ============================================================================
   G0/T2 (16.12.2026, PLAN_IHK_TYPEN 4.2, 14 Nr. 1): FELDERTABELLE – `text` (unsicher), `zahl`, `auswahl`, `mehrfach`, `adresse` (sicher).
   Antwort feste Zeilen: `werte = { [id]: string | number | number[] }` (Auswahl = Index, Mehrfach = Indizes).
   Antwort `zeilenFrei` („nennen Sie n …“): `werte = { zeilen: Array<{ [Spaltenindex]: Wert }> }` in Eingabe-Reihenfolge; jede Lerner-Zeile
   bekommt die Soll-Zeile mit den meisten Trefferpunkten, jede Soll-Zeile hoechstens einmal (`felder_zuordnung.ts`).
   ============================================================================ */
import { istGanz, istGefuellt, istObjekt, istText, istZahl, listeAus } from "../pruefe.ts";
import { mitKomma } from "../zahlform.ts";
import { toleranzFuer } from "../zahlen.ts";
import { istBegriffe, trifftBegriffe } from "./begriffe.ts";
import { istAdressformat, normAdresse } from "./felder_adresse.ts";
import { MAX_FREI, zuordnung } from "./felder_zuordnung.ts";
import { istHalbePunkte } from "./punkteliste.ts";
import { saubereZahl } from "./zahlfeld.ts";
import type { ElementUrteil, Need, NeuFrage, NeuTyp } from "./vertrag.ts";

type Zelle = Readonly<Record<string, unknown>>;
type Teilurteil = Pick<ElementUrteil, "vorschlag" | "sicher">;
/** Was eine `art` koennen muss. */
interface Art {
  leer(wert: unknown): boolean;
  bewerte(z: Zelle, wert: unknown): Teilurteil;
  pruefe(z: Zelle): boolean;
  loesung(z: Zelle): unknown;
  falsch(z: Zelle): unknown;
}

const leererText = (w: unknown): boolean => !istGefuellt(w);
const zahlen = (z: Zelle): number[] => (Array.isArray(z.loesung) ? z.loesung.filter((x) => istZahl(x)) : []);
const toleranz = (z: Zelle): number => (istZahl(z.toleranz) ? z.toleranz : toleranzFuer());
const einheit = (z: Zelle): string => (istText(z.einheit) ? z.einheit : "");
const muster = (z: Zelle): string => (istText(z.muster) ? z.muster : "");

const optionenOk = (o: unknown): o is string[] =>
  Array.isArray(o) && o.length >= 2 && listeAus(istText)(o) && !o.some(leererText) && new Set(o).size === o.length;
/** Die gewaehlten Indizes, sortiert und ohne Doppelte; Kaputtes faellt weg. */
const indizes = (w: unknown): number[] =>
  (Array.isArray(w) ? [...new Set(w.filter(istGanz))].sort((a, b) => a - b) : []);
const sollIndizes = (z: Zelle): number[] => indizes(z.loesungIndizes);
const gleicheMenge = (a: number[], b: number[]): boolean => a.length === b.length && a.every((x, i) => x === b[i]);
const adressen = (z: Zelle): string[] =>
  (Array.isArray(z.loesung) ? z.loesung.flatMap((x) => normAdresse(z.format, x) ?? []) : []);

/** KZ3 (Z420): `genau: true` – die Schreibweise selbst ist verlangt („mit Doppelpunkten“, „gekürzt“); nur Gross/Klein und Leerzeichen sind frei. */
const genauSo = (z: Zelle, w: unknown): boolean => {
  const form = (x: unknown): string => String(x).replace(/\s+/g, "").toLowerCase();
  return Array.isArray(z.loesung) && z.loesung.some((x) => form(x) === form(w));
};

function trifftZahl(z: Zelle, wert: unknown): boolean {
  const ist = saubereZahl(wert, einheit(z));
  return ist !== null && zahlen(z).some((soll) => Math.abs(soll - ist) <= toleranz(z) + 1e-9);
}

/* Z400: „USV einsetzen nicht“, „nie USV“ – die Begriffsregel sieht nur das Wort direkt davor. Verneint ist die Antwort, wenn das
   Nicht-Wort vorn direkt vor einem Wort der Musterantwort steht oder ganz am Ende (ohne Nebensatz davor). „Kein Stromausfall dank USV“,
   „Keine einfache, sondern doppelte Parität“ und „damit nichts ausfällt“ bleiben. */
const VERNEINT_VORN = /^\s*(?:nicht|nie|niemals|kein\p{L}*)\s+([\p{L}\p{N}-]+)/iu, VERNEINT_HINTEN = /^[^,;.:]*\s(?:nicht|nie|niemals)\s*[.!]?\s*$/iu;
const worte = (t: string): string[] => t.toLowerCase().split(/[^\p{L}\p{N}-]+/u);
function verneint(t: string, musterText: string): boolean {
  const erstes = VERNEINT_VORN.exec(t)?.[1]?.toLowerCase();
  return VERNEINT_HINTEN.test(t) || (erstes !== undefined && worte(musterText).includes(erstes));
}

const ARTEN: ReadonlyMap<unknown, Art> = new Map<unknown, Art>([
  ["text", {
    leer: leererText,
    bewerte: (z, w) => ({ sicher: false,
      vorschlag: istBegriffe(z.begriffe) && trifftBegriffe(String(w), z.begriffe, muster(z)) && (!verneint(String(w), muster(z)) || verneint(muster(z), muster(z))) }),
    /* Die Musterantwort muss ihre eigenen Begriffe treffen, sonst kaeme niemand auf volle Punkte. */
    pruefe: (z) => istBegriffe(z.begriffe) && istGefuellt(z.muster) && trifftBegriffe(muster(z), z.begriffe, muster(z)),
    loesung: muster,
    falsch: () => "###falsch",
  }],
  ["zahl", {
    leer: leererText,
    bewerte: (z, w) => ({ vorschlag: trifftZahl(z, w), sicher: true }),
    pruefe: (z) => Array.isArray(z.loesung) && z.loesung.length > 0 && z.loesung.every((x) => istZahl(x) && Number.isFinite(x)) &&
      (z.toleranz === undefined || (istZahl(z.toleranz) && z.toleranz >= 0)) &&
      /* ±0,01 liesse „0,01“ fuer 0,02 gelten: bei so kleinen Loesungen nennt die Frage ihre Toleranz selbst. */
      (z.toleranz !== undefined || zahlen(z).every((x) => x === 0 || Math.abs(x) >= 0.1)) && (z.einheit === undefined || !leererText(z.einheit)),
    loesung: (z) => mitKomma(zahlen(z)[0] ?? 0),
    falsch: (z) => mitKomma(Math.ceil(Math.max(0, ...zahlen(z)) + toleranz(z)) + 7),
  }],
  ["auswahl", {
    leer: (w) => !istZahl(w),
    bewerte: (z, w) => ({ vorschlag: w === z.loesungIndex, sicher: true }),
    pruefe: (z) => optionenOk(z.optionen) &&
      istGanz(z.loesungIndex) && z.loesungIndex >= 0 && z.loesungIndex < z.optionen.length,
    loesung: (z) => z.loesungIndex,
    falsch: (z) => (z.loesungIndex === 0 ? 1 : 0),
  }],
  /* Mehrfach (Gantt „Vorgaenger von X“, T7): richtig nur die genaue Menge – eine fehlende oder zusaetzliche Option ist falsch. */
  ["mehrfach", {
    leer: (w) => indizes(w).length === 0,
    bewerte: (z, w) => ({ vorschlag: gleicheMenge(indizes(w), sollIndizes(z)), sicher: true }),
    pruefe: ({ optionen, loesungIndizes }) => optionenOk(optionen) && Array.isArray(loesungIndizes) && loesungIndizes.length > 0 &&
      new Set(loesungIndizes).size === loesungIndizes.length &&
      loesungIndizes.every((i) => istGanz(i) && i >= 0 && i < optionen.length),
    loesung: sollIndizes,
    /* Ein Element weniger, sonst die erste fehlende Option dazu – nie leer (leer waere „nicht beantwortet“). */
    falsch: (z) => { const s = sollIndizes(z); return s.length > 1 ? s.slice(1) : [s[0] === 0 ? 1 : 0, ...s].sort((a, b) => a - b); },
  }],
  ["adresse", {
    leer: leererText,
    bewerte: (z, w) => {
      const ist = normAdresse(z.format, w);
      return { vorschlag: ist !== null && adressen(z).includes(ist) && (z.genau !== true || genauSo(z, w)), sicher: true };
    },
    pruefe: (z) => istAdressformat(z.format) && (z.genau === undefined || typeof z.genau === "boolean") && Array.isArray(z.loesung) && z.loesung.length > 0 &&
      z.loesung.every((x) => normAdresse(z.format, x) !== null),
    loesung: (z) => (Array.isArray(z.loesung) && istText(z.loesung[0]) ? z.loesung[0] : ""),
    falsch: () => "###falsch",
  }],
]);

/** Die Zeilen der Tabelle; kaputte Zeilen und Zellen fallen weg. */
function sollZeilen(frage: NeuFrage): Zelle[][] {
  if (!Array.isArray(frage.zeilen)) return [];
  return frage.zeilen.map((z: unknown) => (Array.isArray(z) ? z.filter((c) => istObjekt(c)) : []));
}
/** Die abgefragten Zellen (mit `id`) einer Zeile; `fest`-Zellen haben keine. Die Spalte zaehlt bei `zeilenFrei`. */
function felderVon(zeile: Zelle[]): Array<{ id: string; punkte: number; zelle: Zelle; spalte: number }> {
  return zeile.flatMap((zelle, spalte) =>
    istText(zelle.id) ? [{ id: zelle.id, punkte: istZahl(zelle.punkte) ? zelle.punkte : 0, zelle, spalte }] : []);
}
const elemente = (frage: NeuFrage) => sollZeilen(frage).flatMap(felderVon);
const zeilenPunkte = (zeile: Zelle[]): number => felderVon(zeile).reduce((n, e) => n + e.punkte, 0);

function urteil(zelle: Zelle, wert: unknown): Teilurteil {
  const art = ARTEN.get(zelle.art);
  /* Leer ist sicher falsch – es gibt nichts zu bestaetigen (2.2). */
  return !art || art.leer(wert) ? { vorschlag: false, sicher: true } : art.bewerte(zelle, wert);
}
const istLeer = (zelle: Zelle, wert: unknown): boolean => ARTEN.get(zelle.art)?.leer(wert) ?? true;

/** `zeilenFrei`: wie viele Zeilen der Lerner nennt (14 Nr. 1); kaputt = 0. */
function nennungen(frage: NeuFrage): number {
  return frage.zeilenFrei === true && istGanz(frage.nennungen) && frage.nennungen > 0 ? frage.nennungen : 0;
}
/** Alle Soll-Zeilen (Index), die punktstaerkste zuerst, bei Gleichstand die fruehere. */
function nachStaerke(frage: NeuFrage): number[] {
  return sollZeilen(frage).map((zeile, i) => ({ i, p: zeilenPunkte(zeile) })).sort((a, b) => b.p - a.p || a.i - b.i).map((x) => x.i);
}
/** Die n punktstaerksten Soll-Zeilen in Tabellen-Reihenfolge. */
function staerkste(frage: NeuFrage): number[] {
  return nachStaerke(frage).slice(0, nennungen(frage)).sort((a, b) => a - b);
}
function maximum(frage: NeuFrage): number {
  if (frage.zeilenFrei !== true) return elemente(frage).reduce((n, e) => n + e.punkte, 0);
  const z = sollZeilen(frage);
  return staerkste(frage).reduce((n, i) => n + zeilenPunkte(z[i] ?? []), 0);
}

/** Eine Lerner-Zeile bei `zeilenFrei`: `{ [Spaltenindex]: Wert }`. */
type LernerZeile = Readonly<Record<string, unknown>>;
const wertIn = (zeile: LernerZeile, spalte: number): unknown => (Object.hasOwn(zeile, String(spalte)) ? zeile[String(spalte)] : undefined);

/** KE2 (EP1-5): Die uebrigen Spalten beschreiben die Nennung in der ersten Textspalte. Erkennt die App den Namen nicht, sind sie nicht
    richtig, sondern offen; ohne Namen zaehlen sie nicht (M06-997 gab 2 von 4 Punkten ohne eine einzige Sicherungsart). */
function namensUrteil(sz: Zelle[], zeile: LernerZeile): "erkannt" | "offen" | "leer" {
  const name = felderVon(sz).find((f) => f.zelle.art === "text");
  if (!name) return "erkannt";
  const wert = wertIn(zeile, name.spalte);
  if (istLeer(name.zelle, wert)) return "leer";
  return urteil(name.zelle, wert).vorschlag ? "erkannt" : "offen";
}

function bewerteFrei(frage: NeuFrage, werte: Readonly<Record<string, unknown>>): ElementUrteil[] {
  const soll = sollZeilen(frage);
  /* Nur so viele Zeilen, wie die Frage verlangt, und nur nicht leere: eine sechste Zeile angelt nicht nach Punkten. */
  const roh: unknown[] = Array.isArray(werte.zeilen) ? werte.zeilen.slice(0, nennungen(frage)) : [];
  const lerner = roh.flatMap((z, nr) => {
    const zeile: LernerZeile = istObjekt(z) ? z : {};
    return felderVon(soll[0] ?? []).some((f) => !istLeer(f.zelle, wertIn(zeile, f.spalte))) ? [{ nr, zeile }] : [];
  });
  /* Ein nicht erkannter Name entscheidet nur zwischen sonst gleichen Zuordnungen: die Zeile soll dort landen, wo die uebrigen Spalten passen. */
  const GEWICHT = { erkannt: 1, offen: 0.001, leer: 0 };
  const treffer = lerner.map(({ zeile }) => soll.map((sz) => GEWICHT[namensUrteil(sz, zeile)] *
    felderVon(sz).reduce((n, f) => n + (urteil(f.zelle, wertIn(zeile, f.spalte)).vorschlag ? f.punkte : 0), 0)));
  const ziel = zuordnung(treffer, soll.length, nachStaerke(frage));
  const vonSoll = new Map(ziel.flatMap((s, l) => (s >= 0 ? [[s, lerner[l]!] as const] : [])));
  return soll.flatMap((sz, s) => felderVon(sz).map(({ id, punkte, zelle, spalte }) => {
    const l = vonSoll.get(s);
    if (!l) return { id, punkte, vorschlag: false, sicher: true };
    const u = urteil(zelle, wertIn(l.zeile, spalte)), name = namensUrteil(sz, l.zeile);
    const { vorschlag, sicher } = u.vorschlag && name !== "erkannt" ? { vorschlag: false, sicher: name === "leer" } : u;
    return { id, punkte, vorschlag, sicher, grund: "zu deiner Zeile " + (l.nr + 1) };
  }));
}

/** Pro Feld einer Zeile einen Wert der `art` – bei `zeilenFrei` als Lerner-Zeile `{ [Spalte]: … }`. */
function zeilenWerte(zeile: Zelle[], wert: (a: Art, z: Zelle) => unknown): Record<string, unknown> {
  return Object.fromEntries(felderVon(zeile).flatMap(({ zelle, spalte }) => {
    const art = ARTEN.get(zelle.art);
    return art ? [[String(spalte), wert(art, zelle)]] : [];
  }));
}
/** `zeilenFrei`: falsche Werte gegen ALLE Soll-Zeilen der Spalte – die Zuordnung darf ueber Kreuz gehen (pruefer 16.12.).
    Trifft der falsche Wert einer Zeile irgendeine andere, bleibt das Feld leer (leer ist sicher falsch). */
function falschFrei(frage: NeuFrage): Record<string, unknown> {
  const z = sollZeilen(frage);
  const spalte = (c: number): Zelle[] => z.flatMap((r) => (r[c] ? [r[c]] : []));
  return { zeilen: staerkste(frage).map((i) => Object.fromEntries(felderVon(z[i] ?? []).flatMap(({ zelle, spalte: c }) => {
    const w = ARTEN.get(zelle.art)?.falsch(zelle);
    return spalte(c).some((andere) => urteil(andere, w).vorschlag) ? [] : [[String(c), w]];
  }))) };
}
function jeElement(frage: NeuFrage, wert: (a: Art, z: Zelle) => unknown): Record<string, unknown> {
  if (frage.zeilenFrei === true) {
    const z = sollZeilen(frage);
    return { zeilen: staerkste(frage).map((i) => zeilenWerte(z[i] ?? [], wert)) };
  }
  return Object.fromEntries(elemente(frage).flatMap(({ id, zelle }) => {
    const art = ARTEN.get(zelle.art);
    return art ? [[id, wert(art, zelle)]] : [];
  }));
}

/** Was alle Zellen einer Spalte bei `zeilenFrei` gemeinsam haben muessen – der Lerner fuellt EIN Feld je Spalte. */
const vorlage = (z: Zelle | undefined): string =>
  JSON.stringify([z?.art, z?.optionen, z?.einheit ?? "", z?.format, z?.fest !== undefined]);

function pruefeFrei(frage: NeuFrage, need: Need): void {
  const z = sollZeilen(frage);
  need("nennungen (ganze Zahl von 1 bis zur Zeilenzahl)", nennungen(frage) > 0 && nennungen(frage) <= z.length);
  need("zeilen (bei zeilenFrei hoechstens " + MAX_FREI + ")", z.length <= MAX_FREI);
  need("zeilen (bei zeilenFrei keine festen Zellen)", z.every((r) => r.every((c) => !istText(c.fest))));
  need("zeilen (bei zeilenFrei je Spalte dieselbe art, optionen, einheit, format)",
    z.every((r) => r.length === z[0]!.length && r.every((c, i) => vorlage(c) === vorlage(z[0]![i]))));
}

export const FELDER: NeuTyp = {
  bewerte(frage, werte) {
    const w = istObjekt(werte) ? werte : {};
    if (frage.zeilenFrei === true) return bewerteFrei(frage, w);
    return elemente(frage).map(({ id, punkte, zelle }) => {
      const { vorschlag, sicher } = urteil(zelle, Object.hasOwn(w, id) ? w[id] : undefined);
      return { id, punkte, vorschlag, sicher };
    });
  },
  pruefe(frage, need) {
    const { spalten, zeilen } = frage;
    const breite = Array.isArray(spalten) ? spalten.length : 0;
    need("spalten", breite > 0 && listeAus(istText)(spalten));
    need("zeilen (je Zeile so viele Zellen wie Spalten)", Array.isArray(zeilen) && zeilen.length > 0 &&
      zeilen.every((z: unknown) => Array.isArray(z) && z.length === breite && z.every((c: unknown) => istObjekt(c))));
    need("zeilenFrei", frage.zeilenFrei === undefined || typeof frage.zeilenFrei === "boolean");
    need("nennungen (nur bei zeilenFrei)", frage.zeilenFrei === true || frage.nennungen === undefined);
    if (frage.zeilenFrei === true) pruefeFrei(frage, need);
    const alle = sollZeilen(frage).flat(), e = elemente(frage);
    need("zeilen (Zelle ist fest oder hat eine id)", alle.every((z) => (istText(z.fest) ? Object.keys(z).length === 1 : istText(z.id))));
    need("zeilen (mindestens ein Feld)", e.length > 0);
    need("id (eindeutig, nicht leer)", new Set(e.map((x) => x.id)).size === e.length && e.every((x) => x.id !== ""));
    need("punkte (> 0, Summe ein Vielfaches von 0,5)", e.every((x) => x.punkte > 0) && istHalbePunkte(maximum(frage)));
    for (const { id, zelle } of e) {
      const art = ARTEN.get(zelle.art);
      need(id + (art ? " (" + String(zelle.art) + ")" : ": art „" + String(zelle.art) + "“ unbekannt"), art?.pruefe(zelle));
    }
  },
  maximum,
  loesung: (frage) => jeElement(frage, (a, z) => a.loesung(z)),
  falsch: (frage) => (frage.zeilenFrei === true ? falschFrei(frage) : jeElement(frage, (a, z) => a.falsch(z))),
};
