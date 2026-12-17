/* ============================================================================
   T8a (16.12.2026, PLAN_IHK_TYPEN 4.8): DIAGRAMM – Bewerter. Palette `er`; die uebrigen ergaenzt T8b in `diagramm_paletten.ts`.
   Antwort: `werte = { knoten: [{ id, art, name, attribute? }], kanten: [{ von, nach, art, name?, kard? }] }`,
   `von`/`nach` zeigen auf eigene oder vorgegebene Knoten. Die Lage steht bewusst nicht darin: sie bringt auf Papier keine Punkte.
   ============================================================================ */
import { istObjekt, istText } from "../pruefe.ts";
import { elemente, leseSoll, leseVorgabe, objekte, type Element, type Kante, type Knoten, type Modell, type Soll } from "./diagramm_lesen.ts";
import { istNamenlos, paletteVon, type Palette } from "./diagramm_paletten.ts";
import { istKard, normName, vergleiche } from "./diagramm_vergleich.ts";
import { istHalbePunkte } from "./punkteliste.ts";
import type { Need, NeuFrage, NeuTyp } from "./vertrag.ts";

const maximum = (frage: NeuFrage): number => elemente(frage).reduce((n, e) => n + e.punkte, 0);

function loesung(frage: NeuFrage): Modell {
  const soll = leseSoll(frage);
  return {
    knoten: soll.knoten.map((k): Knoten => Object.assign({ id: k.id, art: k.art, name: k.namen[0] ?? "" },
      Object.fromEntries(k.listen.filter((l) => l.eintraege.length > 0).map((l) =>
        [l.feld, l.eintraege.map((e) => (e.schluessel ? { name: e.namen[0] ?? "", schluessel: true } : { name: e.namen[0] ?? "" }))])))),
    kanten: soll.kanten.map((k): Kante => Object.assign({ von: k.von, nach: k.nach, art: k.art },
      k.namen[0] ? { name: k.namen[0] } : null, k.kard ? { kard: k.kard } : null)),
  };
}

/* ---- Pruefung ---- */
const eindeutig = (x: readonly string[]): boolean => new Set(x).size === x.length;
const verschieden = (n: readonly string[]): string[] => Array.from(new Set(n.map(normName)));
const istNamen = (n: readonly string[]): boolean => n.length > 0 && n.every((x) => normName(x) !== "");

function pruefeKnoten(palette: Palette, soll: Soll, vorgabe: Modell, need: Need): void {
  for (const art of palette.knoten.keys()) {
    if (istNamenlos(palette, art)) continue;
    const namen = [...soll.knoten.filter((k) => k.art === art).flatMap((k) => verschieden(k.namen)),
                   ...vorgabe.knoten.filter((k) => k.art === art).map((k) => normName(k.name))];
    need(`name (je ${palette.knoten.get(art)?.titel ?? art} eigene Namen)`, eindeutig(namen));
  }
  /* Auswahltexte in „von“/„nach“ wie DiagrammZeilen sie bildet, ueber alle Arten: doppelte waeren nicht zu unterscheiden
     (zwei namenlose Vorgaben derselben Art, Akteur und Anwendungsfall gleichen Namens; Nutzer-Entscheid 17.12.2026). */
  need("name (Auswahltexte in „von“/„nach“ eindeutig)", eindeutig([
    ...vorgabe.knoten.map((k) => normName(k.name.trim() || `${palette.knoten.get(k.art)?.titel ?? k.art} (vorgegeben)`)),
    ...soll.knoten.flatMap((k) => verschieden(k.namen))]));
  need("vorgabe.knoten (art, name)", vorgabe.knoten.every((k) => palette.knoten.has(k.art) &&
    (istNamenlos(palette, k.art) ? k.name === "" : normName(k.name) !== "")));
  for (const k of soll.knoten) {
    need(`${k.id}.art`, palette.knoten.has(k.art));
    /* Namenlose Arten tragen keinen Namen: er wuerde nie verglichen. */
    need(`${k.id}.name`, istNamenlos(palette, k.art) ? k.namen.length === 0 : istNamen(k.namen));
    for (const l of k.listen) {
      need(`${k.id}.${l.feld} (Namen)`, l.eintraege.every((e) => istNamen(e.namen)) &&
        eindeutig(l.eintraege.flatMap((e) => verschieden(e.namen))));
    }
  }
}

function pruefeKanten(palette: Palette, soll: Soll, vorgabe: Modell, need: Need): void {
  const arten = new Map([...vorgabe.knoten, ...soll.knoten].map((k) => [k.id, k.art]));
  const passt = (k: { art: string; von: string; nach: string }): boolean =>
    palette.kanten.get(k.art)?.erlaubt.some(([von, nach]) => von === arten.get(k.von) && nach === arten.get(k.nach)) === true;
  need("vorgabe.kanten (art, von, nach)", vorgabe.kanten.every(passt));
  /* Mehrere Kanten zwischen denselben Knoten: ein gemeinsames Synonym waere nicht zuzuordnen. */
  need("name (parallele Kanten mit eigenen Namen)", eindeutig([
    ...vorgabe.kanten.map((k) => ({ ...k, namen: k.name ? [k.name] : [] })), ...soll.kanten].flatMap((k) =>
    verschieden(k.namen).map((n) => JSON.stringify([k.art, ...(palette.kanten.get(k.art)?.gerichtet ? [k.von, k.nach] : [k.von, k.nach].sort()), n])))));
  for (const k of soll.kanten) {
    need(`${k.id} (art, von, nach)`, passt(k));
    need(`${k.id}.name`, k.namen.length === 0 || istNamen(k.namen));
    need(`${k.id}.kard`, k.kard === null ? k.kardPunkte === undefined : palette.kanten.get(k.art)?.kard === true && k.kard.every(istKard));
  }
}

/** Jedes Element hat eigene Punkte ODER steht in genau einem Block (Plan 14 Nr. 8). */
function pruefePunkte(frage: NeuFrage, alle: readonly Element[], need: Need): void {
  const bloecke = objekte(frage.sammel);
  const imBlock = bloecke.flatMap((b) => (Array.isArray(b.elemente) ? b.elemente.map((x: unknown) => x) : []));
  need("sammel (punkte Vielfaches von 0,5, elemente nicht leer)", (frage.sammel === undefined || Array.isArray(frage.sammel)) &&
    bloecke.every((b) => istHalbePunkte(b.punkte) && Array.isArray(b.elemente) && b.elemente.length > 0));
  const ids = new Set(alle.map((e) => e.id));
  need("sammel.elemente (bekannt, jedes nur einmal)", new Set(imBlock).size === imBlock.length && imBlock.every((id: unknown) => istText(id) && ids.has(id)));
  for (const e of alle) need(`${e.id}: punkte (eigene oder im Block, nicht beides)`, imBlock.includes(e.id) ? e.eigene === undefined : e.punkte > 0);
  need("punkte (Summe ein Vielfaches von 0,5)", istHalbePunkte(alle.reduce((n, e) => n + e.punkte, 0)));
}

/** `leseSoll` laesst Kaputtes weg – hier faellt auf, wenn dabei etwas verloren ging. */
function pruefeForm(frage: NeuFrage, palette: Palette, soll: Soll, vorgabe: Modell, need: Need): void {
  const roh = istObjekt(frage.soll) ? frage.soll : {}, gegeben = istObjekt(frage.vorgabe) ? frage.vorgabe : {};
  /* `leseSoll` liest nur die Listen der Art – eine fremde (Methoden an einer Entitaet) fiele still weg. */
  const eigeneListen = (k: Record<string, unknown>): boolean => (["attribute", "methoden"] as const).every((feld) =>
    k[feld] === undefined || palette.knoten.get(String(k.art))?.listen.some((l) => l.feld === feld) === true);
  need("knoten (nur Listen ihrer Art)", [...objekte(roh.knoten), ...objekte(gegeben.knoten)].every(eigeneListen));
  const voll = (x: unknown, n: number): boolean => Array.isArray(x) && x.length === n;
  need("soll (knoten, kanten: Listen)", voll(roh.knoten, soll.knoten.length) && voll(roh.kanten, soll.kanten.length));
  need("vorgabe (knoten, kanten: Listen)", frage.vorgabe === undefined ||
    (voll(gegeben.knoten, vorgabe.knoten.length) && voll(gegeben.kanten, vorgabe.kanten.length)));
  const ids = [...vorgabe.knoten, ...soll.knoten, ...soll.kanten].map((x) => x.id);
  need("id (eindeutig, Buchstabe und Ziffern)", eindeutig(ids) && ids.every((id) => /^[A-Za-z][A-Za-z0-9]*$/.test(id)));
}

function pruefe(frage: NeuFrage, need: Need): void {
  const palette = paletteVon(frage.palette);
  need("palette", palette);
  if (!palette) return;
  const soll = leseSoll(frage, palette), vorgabe = leseVorgabe(frage), alle = elemente(frage, palette);
  need("soll (mindestens ein Element)", alle.length > 0);
  pruefeForm(frage, palette, soll, vorgabe, need);
  pruefeKnoten(palette, soll, vorgabe, need);
  pruefeKanten(palette, soll, vorgabe, need);
  pruefePunkte(frage, alle, need);
  /* Faengt z. B. zwei namenlose Beziehungen zwischen denselben Entitaeten. */
  need("soll (die Musterantwort ist eindeutig)", vergleiche(frage, loesung(frage)).urteile.every((u) => u.vorschlag && u.sicher));
}

export const DIAGRAMM: NeuTyp = {
  bewerte: (frage, werte) => vergleiche(frage, werte).urteile,
  pruefe,
  maximum,
  loesung,
  falsch: (frage) => ({ knoten: [{ id: "falsch", art: paletteVon(frage.palette)?.knoten.keys().next().value ?? "", name: "###falsch" }], kanten: [] }),
};
