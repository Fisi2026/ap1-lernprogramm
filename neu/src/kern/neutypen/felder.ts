/* ============================================================================
   G0 (16.12.2026, PLAN_IHK_TYPEN 4.2): FELDERTABELLE – Bewerter fuer `text`, `zahl`, `auswahl` mit festen Zeilen.
   `zeilenFrei`, `mehrfach` und `adresse` stehen schon im Schema, baut aber Paket T2: bis dahin meldet `pruefe` sie als
   „noch nicht gebaut“, und der Bewerter wertet sie als falsch.
   Antwort: `werte = { [id]: string | number }` (Auswahl = Index der Option).
   ============================================================================ */
import { istObjekt, istText, istZahl, listeAus } from "../pruefe.ts";
import { toleranzFuer } from "../zahlen.ts";
import { istBegriffe, trifftBegriffe } from "./begriffe.ts";
import { istHalbePunkte } from "./punkteliste.ts";
import { saubereZahl } from "./zahlfeld.ts";
import type { ElementUrteil, NeuFrage, NeuTyp } from "./vertrag.ts";

type Zelle = Readonly<Record<string, unknown>>;
type Teilurteil = Pick<ElementUrteil, "vorschlag" | "sicher">;
/** Was eine `art` koennen muss; T2 ergaenzt `mehrfach` und `adresse`. */
interface Art {
  leer(wert: unknown): boolean;
  bewerte(z: Zelle, wert: unknown): Teilurteil;
  pruefe(z: Zelle): boolean;
  loesung(z: Zelle): unknown;
  falsch(z: Zelle): unknown;
}

const leererText = (w: unknown): boolean => !istText(w) || w.trim() === "";
const zahlen = (z: Zelle): number[] => (Array.isArray(z.loesung) ? z.loesung.filter((x) => istZahl(x)) : []);
const toleranz = (z: Zelle): number => (istZahl(z.toleranz) ? z.toleranz : toleranzFuer());
const einheit = (z: Zelle): string => (istText(z.einheit) ? z.einheit : "");
const muster = (z: Zelle): string => (istText(z.muster) ? z.muster : "");
const alsText = (n: number): string => String(n).replace(".", ",");

function trifftZahl(z: Zelle, wert: unknown): boolean {
  const ist = saubereZahl(wert, einheit(z));
  return ist !== null && zahlen(z).some((soll) => Math.abs(soll - ist) <= toleranz(z) + 1e-9);
}

const ARTEN: ReadonlyMap<unknown, Art> = new Map<unknown, Art>([
  ["text", {
    leer: leererText,
    bewerte: (z, w) => ({ vorschlag: istBegriffe(z.begriffe) && trifftBegriffe(String(w), z.begriffe, muster(z)), sicher: false }),
    /* Die Musterantwort muss ihre eigenen Begriffe treffen, sonst kaeme niemand auf volle Punkte. */
    pruefe: (z) => istBegriffe(z.begriffe) && muster(z).trim() !== "" && trifftBegriffe(muster(z), z.begriffe, muster(z)),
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
    loesung: (z) => alsText(zahlen(z)[0] ?? 0),
    falsch: (z) => alsText(Math.ceil(Math.max(0, ...zahlen(z)) + toleranz(z)) + 7),
  }],
  ["auswahl", {
    leer: (w) => !istZahl(w),
    bewerte: (z, w) => ({ vorschlag: w === z.loesungIndex, sicher: true }),
    pruefe: (z) => Array.isArray(z.optionen) && z.optionen.length >= 2 && listeAus(istText)(z.optionen) && !z.optionen.some(leererText) &&
      new Set(z.optionen).size === z.optionen.length &&
      istZahl(z.loesungIndex) && Number.isInteger(z.loesungIndex) && z.loesungIndex >= 0 && z.loesungIndex < z.optionen.length,
    loesung: (z) => z.loesungIndex,
    falsch: (z) => (z.loesungIndex === 0 ? 1 : 0),
  }],
]);

/** Alle Zellen einer Tabelle, zeilenweise; kaputte Zeilen und Zellen fallen weg. */
function zellen(frage: NeuFrage): Zelle[] {
  if (!Array.isArray(frage.zeilen)) return [];
  return frage.zeilen.flatMap((z: unknown) => (Array.isArray(z) ? z.filter((c) => istObjekt(c)) : []));
}
/** Die abgefragten Zellen (mit `id`); `fest`-Zellen haben keine. */
function elemente(frage: NeuFrage): Array<{ id: string; punkte: number; zelle: Zelle }> {
  return zellen(frage).flatMap((zelle) =>
    istText(zelle.id) ? [{ id: zelle.id, punkte: istZahl(zelle.punkte) ? zelle.punkte : 0, zelle }] : []);
}
function urteil(zelle: Zelle, wert: unknown): Teilurteil {
  const art = ARTEN.get(zelle.art);
  /* Leer ist sicher falsch – es gibt nichts zu bestaetigen (2.2). */
  return !art || art.leer(wert) ? { vorschlag: false, sicher: true } : art.bewerte(zelle, wert);
}
function maximum(frage: NeuFrage): number {
  return elemente(frage).reduce((n, e) => n + e.punkte, 0);
}
function jeElement(frage: NeuFrage, wert: (a: Art, z: Zelle) => unknown): Record<string, unknown> {
  return Object.fromEntries(elemente(frage).flatMap(({ id, zelle }) => {
    const art = ARTEN.get(zelle.art);
    return art ? [[id, wert(art, zelle)]] : [];
  }));
}

export const FELDER: NeuTyp = {
  bewerte(frage, werte) {
    const w = istObjekt(werte) ? werte : {};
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
    need("zeilenFrei (noch nicht gebaut, Paket T2)", frage.zeilenFrei !== true);
    need("nennungen (nur bei zeilenFrei)", frage.zeilenFrei === true || frage.nennungen === undefined);
    const alle = zellen(frage), e = elemente(frage);
    need("zeilen (Zelle ist fest oder hat eine id)", alle.every((z) => (istText(z.fest) ? Object.keys(z).length === 1 : istText(z.id))));
    need("zeilen (mindestens ein Feld)", e.length > 0);
    need("id (eindeutig, nicht leer)", new Set(e.map((x) => x.id)).size === e.length && e.every((x) => x.id !== ""));
    need("punkte (> 0, Summe ein Vielfaches von 0,5)", e.every((x) => x.punkte > 0) && istHalbePunkte(maximum(frage)));
    for (const { id, zelle } of e) {
      const art = ARTEN.get(zelle.art);
      need(id + (art ? " (" + String(zelle.art) + ")" : ": art „" + String(zelle.art) + "“ (noch nicht gebaut, Paket T2)"), art?.pruefe(zelle));
    }
  },
  maximum,
  loesung: (frage) => jeElement(frage, (a, z) => a.loesung(z)),
  falsch: (frage) => jeElement(frage, (a, z) => a.falsch(z)),
};
