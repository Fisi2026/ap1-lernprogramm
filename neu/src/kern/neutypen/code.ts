/* ============================================================================
   T5 (16.12.2026, PLAN_IHK_TYPEN 4.5): CODE UND SQL. Antwort: `werte` = der Text aus dem Eingabefeld.
   SQL: je Element eine Klausel. Pseudocode: je Element eine neue oder geaenderte Zeile.
   Treffer in Normalform (`code_norm.ts`) = sicher; Nichttreffer = unsicher (es gibt gleichwertige andere Loesungen);
   leeres Feld bzw. unveraenderte Vorgabe = sicher falsch.
   ============================================================================ */
import { istGefuellt, istObjekt, istText, istZahl, listeAus, texteAus } from "../pruefe.ts";
import { codeZeile, sollForm, sqlForm, SQL_KLAUSELN, zerlegeSql } from "./code_norm.ts";
import { istHalbePunkte } from "./punkteliste.ts";
import type { ElementUrteil, Need, NeuFrage, NeuTyp } from "./vertrag.ts";

type Element = Readonly<Record<string, unknown>>;

const zeilenweise = (text: unknown): string[] => (istText(text) ? text.split("\n").map(codeZeile).filter(Boolean) : []);
const istSql = (frage: NeuFrage): boolean => frage.sprache === "sql";

/** Die hinterlegten Elemente, wie sie in der Frage stehen (auch kaputte, als leeres Objekt). */
function roh(frage: NeuFrage): Element[] {
  const liste: unknown = istSql(frage) ? (istObjekt(frage.sql) ? frage.sql.elemente : undefined) : frage.zeilen;
  return Array.isArray(liste) ? liste.map((e: unknown) => (istObjekt(e) ? e : {})) : [];
}
function elemente(frage: NeuFrage): Array<{ id: string; punkte: number; e: Element }> {
  return roh(frage).flatMap((e) => (istText(e.id) ? [{ id: e.id, punkte: istZahl(e.punkte) ? e.punkte : 0, e }] : []));
}

/** `trifft` je Element; `zweifel` danach: was in der Antwort die Treffer in Frage stellt, "" = nichts. */
interface Sucher { trifft(e: Element): boolean; zweifel(): string }

const UNKLAR = "Erkannt, aber deine Antwort enthält mehr oder weniger als erwartet – prüfe sie als Ganzes.";
const ANDERE_STELLE = "Erkannt, aber eine Zeile steht an einer anderen Stelle als in der Musterlösung – prüfe den Ablauf.";

/** Steht `a` in dieser Reihenfolge in `b` (mit Luecken)? */
function teilfolge(a: readonly string[], b: readonly string[]): boolean {
  let i = 0;
  for (const x of b) if (x === a[i]) i++;
  return i === a.length;
}
/** Jede Klausel der Antwort zaehlt nur einmal (zwei Joins, zwei Elemente). Sie passt nur, wenn es fuer jede ein Element gibt (ein
    HAVING zu viel aendert das Ergebnis) und sie in der Folge der Musterloesung stehen („WHERE … SELECT …“ ist kein SQL). */
function sqlSucher(frage: NeuFrage, text: string): Sucher {
  const alle = zerlegeSql(text);
  const frei = [...alle], klauseln = alle.map((a) => a.klausel);
  const erlaubt = roh(frage).flatMap((e) => (istText(e.klausel) ? [e.klausel] : []));
  return {
    trifft(e) {
      const klausel = istText(e.klausel) ? e.klausel : "";
      const soll = Array.isArray(e.soll) ? e.soll.filter(listeAus(istText)).map((s) => sollForm(klausel, s)) : [];
      const i = frei.findIndex((a) => a.klausel === klausel && soll.includes(sqlForm(klausel, a.teile)));
      if (i >= 0) frei.splice(i, 1);
      return i >= 0;
    },
    zweifel: () => (klauseln.every((k) => anzahl(klauseln, k) <= anzahl(erlaubt, k)) &&
      teilfolge(klauseln, zerlegeSql(muster(frage)).map((a) => a.klausel)) ? "" : UNKLAR),
  };
}

const anzahl = (liste: readonly string[], x: string): number => liste.filter((y) => y === x).length;
/** Die Eintraege von `a`, die `b` (mit Haeufigkeit) nicht schon enthaelt. */
function ohne(a: readonly string[], b: readonly string[]): string[] {
  const rest = [...a];
  for (const x of b) {
    const i = rest.indexOf(x);
    if (i >= 0) rest.splice(i, 1);
  }
  return rest;
}

/** Punkte bringen nur Zeilen, die ueber die Vorgabe HINAUS dastehen. Die Antwort passt, wenn die richtigen Zeilen der
    Vorgabe noch da sind, nichts dasteht, was weder die Musterloesung kennt noch ein Element getroffen hat, und die Zeilen
    in der Folge der Musterloesung stehen (KX7: der Zaehler im falschen Block ist ein anderer Ablauf). */
function zeilenSucher(frage: NeuFrage, text: string): Sucher {
  const antwort = zeilenweise(text), vorgabe = zeilenweise(frage.vorgabe), muster = zeilenweise(frage.musterloesung);
  const behalten = ohne(vorgabe, ohne(vorgabe, muster));
  const frei = ohne(antwort, vorgabe);
  const getroffen: string[] = [];
  const alsMuster = new Map<string, string>();   /* getroffene Schreibweise → dieselbe Zeile in der Musterloesung */
  return {
    trifft(e) {
      const soll = texteAus(e.soll).map(codeZeile);
      const i = frei.findIndex((z) => soll.includes(z));
      for (const z of i >= 0 ? frei.splice(i, 1) : []) {
        getroffen.push(z);
        alsMuster.set(z, muster.find((m) => soll.includes(m)) ?? z);
      }
      return i >= 0;
    },
    zweifel() {
      const vollstaendig = ohne(behalten, antwort).length === 0 && antwort.length <= muster.length &&
        antwort.every((z) => anzahl(antwort, z) <= Math.max(anzahl(muster, z), anzahl(getroffen, z)));
      if (!vollstaendig) return UNKLAR;
      return teilfolge(antwort.map((z) => alsMuster.get(z) ?? z), muster) ? "" : ANDERE_STELLE;
    },
  };
}

function unbearbeitet(frage: NeuFrage, text: string): boolean {
  if (text.trim() === "") return true;
  return !istSql(frage) && zeilenweise(text).join("\n") === zeilenweise(frage.vorgabe).join("\n");
}

function bewerte(frage: NeuFrage, werte: unknown): ElementUrteil[] {
  const text = istText(werte) ? werte : "";
  const leer = unbearbeitet(frage, text);
  const sucher = istSql(frage) ? sqlSucher(frage, text) : zeilenSucher(frage, text);
  const treffer = elemente(frage).map(({ id, punkte, e }) => ({ id, punkte, vorschlag: !leer && sucher.trifft(e) }));
  /* Erst jetzt: welche Zeilen getroffen wurden, steht nach allen Elementen fest. */
  const zweifel = sucher.zweifel();
  return treffer.map(({ id, punkte, vorschlag }) => {
    const urteil: ElementUrteil = { id, punkte, vorschlag, sicher: leer || (vorschlag && !zweifel) };
    if (vorschlag && zweifel) urteil.grund = zweifel;
    return urteil;
  });
}

function maximum(frage: NeuFrage): number {
  return elemente(frage).reduce((n, x) => n + x.punkte, 0);
}
const muster = (frage: NeuFrage): string => (istText(frage.musterloesung) ? frage.musterloesung : "");

/** Eine nicht leere Liste, deren Eintraege alle `w` bestehen. */
const istListe = (x: unknown, w: (e: unknown) => boolean): boolean => Array.isArray(x) && x.length > 0 && x.every(w);

function pruefeForm(frage: NeuFrage, need: Need): void {
  need("sprache (sql oder pseudocode)", istSql(frage) || frage.sprache === "pseudocode");
  need("vorgabe (Text)", frage.vorgabe === undefined || istText(frage.vorgabe));
  need(istSql(frage) ? "zeilen (gehoert nicht zu sql)" : "sql (gehoert nicht zu pseudocode)",
    (istSql(frage) ? frage.zeilen : frage.sql) === undefined);
  need(istSql(frage) ? "sql.elemente (nicht leer)" : "zeilen (nicht leer)", roh(frage).length > 0);
}

function pruefeElemente(frage: NeuFrage, need: Need): void {
  const alle = roh(frage);
  const ids = alle.map((e) => e.id);
  need("id (eindeutig, nicht leer)", ids.every(istGefuellt) && new Set(ids).size === ids.length);
  need("punkte (> 0, Summe ein Vielfaches von 0,5)", alle.every((e) => istZahl(e.punkte) && e.punkte > 0) && istHalbePunkte(maximum(frage)));
  if (istSql(frage)) {
    need("klausel (" + [...SQL_KLAUSELN].join(", ") + ")", alle.every((e) => istText(e.klausel) && SQL_KLAUSELN.has(e.klausel)));
    need("soll (Liste aus Listen von Teilen)", alle.every((e) => istListe(e.soll, (t) => istListe(t, istGefuellt))));
  } else need("soll (Liste von Zeilen)", alle.every((e) => istListe(e.soll, istGefuellt)));
}

export const CODE: NeuTyp = {
  bewerte,
  pruefe(frage, need) {
    pruefeForm(frage, need);
    pruefeElemente(frage, need);
    /* Die Musterloesung ist zugleich die Musterantwort: sie muss jedes Element treffen. */
    need("musterloesung (muss jedes Element treffen und darf nichts ohne Element enthalten)", istGefuellt(frage.musterloesung) && bewerte(frage, muster(frage)).every((u) => u.vorschlag && u.sicher));
  },
  maximum,
  loesung: muster,
  falsch: () => "###falsch",
};
