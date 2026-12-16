/* T6 (16.12.2026, PLAN_IHK_TYPEN 4.6): STRUKTOGRAMM. Ein Element je Soll-Block mit `punkte`: richtige Art, richtiger Platz,
   richtiger Text. Text aus `bausteine` ist sicher, frei getippter bleibt zu bestaetigen (F1).
   Antwort: `werte = { baum: Knoten[] }`. `alternativ` sind weitere gueltige Baeume mit denselben `id` und `punkte`.
   Bloecke ohne `id`/`punkte` sind Geruest (etwa das Vorgegebene). ⛔ Importe relativ mit Endung `.ts` (E49). */
import { istObjekt, istText, listeAus } from "../pruefe.ts";
import { istHalbePunkte } from "./punkteliste.ts";
import { alle, leseBaum, leseSoll, norm, type Knoten, type SollKnoten } from "./struktogramm_baum.ts";
import { ordne } from "./struktogramm_vergleich.ts";
import type { ElementUrteil, Need, NeuFrage, NeuTyp } from "./vertrag.ts";

const elemente = (baum: readonly SollKnoten[]): SollKnoten[] => alle(baum).filter((k) => k.id !== undefined);
const texte = (x: unknown): string[] => (Array.isArray(x) ? x.filter((t) => istText(t)) : []);
const alternativen = (frage: NeuFrage): unknown[] => (Array.isArray(frage.alternativ) ? frage.alternativ : []);

function urteil(s: SollKnoten, l: Knoten | undefined, bausteine: ReadonlySet<string>): ElementUrteil {
  const basis = { id: s.id ?? "", punkte: s.punkte ?? 0 };
  if (!l) return { ...basis, vorschlag: false, sicher: true, grund: "Kein passender Block an dieser Stelle." };
  const text = norm(l.text);
  if (text === "") return { ...basis, vorschlag: false, sicher: true, grund: "Der Block hat keinen Text." };
  const vorschlag = text === norm(s.text);
  return { ...basis, vorschlag, sicher: bausteine.has(text), ...(vorschlag && bausteine.has(text) ? {} : { grund: `Dein Text: „${l.text}“` }) };
}

interface Ergebnis {
  urteile: ElementUrteil[];
  /** So viele Bloecke des Lerners finden in diesem Baum keinen Platz. */
  zuviel: number;
}
/** Die Urteile gegen EINEN Baum, in der Reihenfolge der Elemente von `soll`. */
function gegen(soll: readonly SollKnoten[], baum: readonly SollKnoten[], ist: readonly Knoten[], bausteine: ReadonlySet<string>): Ergebnis {
  const { paare } = ordne(baum, ist, bausteine);
  const gefunden = new Map(paare.map(([s, l]) => [s.id, { s, l }]));
  const urteile = elemente(soll).map((e) => {
    const paar = gefunden.get(e.id);
    return urteil(paar?.s ?? e, paar?.l, bausteine);
  });
  return { urteile, zuviel: alle(ist).length - paare.length };
}
/** Sichere Treffer zaehlen voll, Unsicheres und dann die Ueberzahl entscheiden Gleichstaende. */
const wert = ({ urteile, zuviel }: Ergebnis): number =>
  urteile.reduce((n, u) => n + (u.vorschlag ? u.punkte : 0) + (u.sicher ? 0 : u.punkte / 1000), 0) - zuviel * 1e-6;

/** Das Ergebnis gegen den passendsten der gueltigen Baeume. */
function bestes(frage: NeuFrage, werte: unknown): Ergebnis {
  const soll = leseSoll(frage.soll);
  if (!soll) return { urteile: [], zuviel: 0 };
  const ist = leseBaum(istObjekt(werte) ? werte.baum : undefined);
  const bausteine = new Set(texte(frage.bausteine).map(norm));
  let best = gegen(soll, soll, ist, bausteine);
  for (const roh of alternativen(frage)) {
    const baum = leseSoll(roh);
    if (!baum) continue;
    const u = gegen(soll, baum, ist, bausteine);
    if (wert(u) > wert(best)) best = u;
  }
  return best;
}
/** So viele Bloecke sind zu viel oder falsch eingeordnet – gegen denselben Baum gezaehlt, aus dem die Urteile stammen. */
export const ueberzaehlige = (frage: NeuFrage, werte: unknown): number => bestes(frage, werte).zuviel;

/** Bloecke zu viel: ein Treffer ist dann nicht mehr sicher, sonst braechte „alle Bausteine einsetzen“ volle Punkte
    (Nutzer-Entscheid 16.12.2026). Sicher Falsches bleibt sicher falsch. */
const fraglich = (u: ElementUrteil): ElementUrteil =>
  (u.sicher && u.vorschlag ? { ...u, sicher: false, grund: "Andere Blöcke sind zu viel oder falsch eingeordnet – stimmt dieser Teil trotzdem?" } : u);
function bewerte(frage: NeuFrage, werte: unknown): ElementUrteil[] {
  const { urteile, zuviel } = bestes(frage, werte);
  return zuviel === 0 ? urteile : urteile.map(fraglich);
}

function maximum(frage: NeuFrage): number {
  return elemente(leseSoll(frage.soll) ?? []).reduce((n, e) => n + (e.punkte ?? 0), 0);
}
/** „id:punkte“ aller Elemente – zwei Baeume sind gleich bepunktet, wenn das uebereinstimmt. */
const signatur = (baum: readonly SollKnoten[]): string =>
  elemente(baum).map((e) => `${e.id}:${e.punkte}`).toSorted().join("|");

function pruefeBaeume(frage: NeuFrage, soll: readonly SollKnoten[], need: Need): void {
  const e = elemente(soll);
  need("soll (mindestens ein Block mit id und punkte)", e.length > 0);
  need("soll.id (eindeutig, nicht leer)", new Set(e.map((x) => x.id)).size === e.length && e.every((x) => x.id !== ""));
  need("soll.punkte (genau bei Bloecken mit id, > 0)", alle(soll).every((x) => (x.id === undefined) === (x.punkte === undefined) && (x.punkte ?? 1) > 0));
  need("soll.punkte (Summe ein Vielfaches von 0,5)", istHalbePunkte(maximum(frage)));
  need("alternativ (Liste gueltiger Baeume mit denselben id und punkte)",
    frage.alternativ === undefined || (Array.isArray(frage.alternativ) && alternativen(frage).every((a) => {
      const baum = leseSoll(a);
      return baum !== null && signatur(baum) === signatur(soll);
    })));
}

/** Das Vorgegebene steht auch im `soll` – sonst zaehlte es als ueberzaehlig und jede richtige Antwort waere fraglich. */
function pruefeVorgabe(frage: NeuFrage, soll: readonly SollKnoten[], vorgabe: readonly SollKnoten[], need: Need): void {
  const name = (k: SollKnoten): string => `${k.art}:${norm(k.text)}`;
  const imSoll = new Set(alle(soll).map(name));
  need("vorgabe (jeder Block steht auch im soll)", alle(vorgabe).every((k) => imSoll.has(name(k))) && ueberzaehlige(frage, { baum: vorgabe }) === 0);
}

export const STRUKTOGRAMM: NeuTyp = {
  bewerte,
  pruefe(frage, need) {
    const b = frage.bausteine;
    need("bausteine (Texte, nicht leer, ohne Doppelte)", Array.isArray(b) && b.length > 0 && listeAus(istText)(b) &&
      b.every((t) => norm(t) !== "") && new Set(b.map((t) => norm(t))).size === b.length);
    const soll = leseSoll(frage.soll), vorgabe = frage.vorgabe === undefined ? [] : leseSoll(frage.vorgabe);
    need("soll (Folge gueltiger Bloecke)", soll);
    need("vorgabe (Folge gueltiger Bloecke)", vorgabe);
    if (!soll || !vorgabe) return;
    pruefeBaeume(frage, soll, need);
    pruefeVorgabe(frage, soll, vorgabe, need);
    need("vorgabe (Vorgegebenes gibt keine Punkte: dort im soll id und punkte weglassen)",
      !bewerte(frage, { baum: vorgabe }).some((u) => u.vorschlag));
  },
  maximum,
  loesung: (frage) => ({ baum: leseSoll(frage.soll) ?? [] }),
  falsch: () => ({ baum: [] }),
};
