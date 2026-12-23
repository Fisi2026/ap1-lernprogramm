/* ============================================================================
   T4 (16.12.2026, PLAN_IHK_TYPEN 4.4): NETZPLAN – Vorgangsknoten ausfuellen, kritischer Pfad, Projektdauer.
   Elemente: je Vorgang × abgefragtes, nicht vorgegebenes Feld (`A.faz`), dazu `kritischerPfad` und `projektdauer`. Alle sicher.
   Folgefehler: ein Feld zaehlt auch, wenn es aus den Vorwerten DES LERNERS richtig gerechnet ist.
   Punkte (Entscheid 16): `gewichte.vorgang[id]` bzw. `vorgangSonst` je Kasten, gleich verteilt auf seine Felder;
   ist die Aufteilung nicht gedruckt, steht `gesamt` und verteilt sich gleich auf alle Elemente.
   Antwort: `werte = { felder: { [id]: { [feld]: Text|Zahl } }, kritischerPfad: id[], projektdauer: Text|Zahl }`.
   Helfer: `netzplan_rechnen.ts`.
   ============================================================================ */
import { istObjekt, istZahl } from "../pruefe.ts";
import {
  elemente, fehlerDerVorgaenge, felderVon, folgeDauer, folgePfad, folgewerte, fragtDauer, fragtPfad, gleich, gleicheMenge,
  istNetzFeld, dauerEinheit, lerner, soll, vorgaenge, zahlText, type NetzElement, type Soll,
} from "./netzplan_rechnen.ts";
import { istHalbePunkte } from "./punkteliste.ts";
import type { ElementUrteil, Need, NeuFrage, NeuTyp } from "./vertrag.ts";

const FOLGE = "Folgefehler: aus deinen Vorwerten richtig gerechnet.";
function maximum(frage: NeuFrage): number {
  /* Bruchteile (2 P. auf 3 Felder) summieren sich mit Rundungsrest; der Nenner ist eine Summe ganzer Bloecke. */
  return Math.round(elemente(frage).reduce((n, e) => n + e.punkte, 0) * 1e6) / 1e6;
}

function urteil(frage: NeuFrage, s: Soll, werte: unknown, e: NetzElement): Pick<ElementUrteil, "vorschlag" | "grund"> {
  const l = lerner(werte, dauerEinheit(frage));
  if (e.vorgang !== undefined && e.feld !== undefined) {
    const ist = l.feld(e.vorgang, e.feld);
    const recht = s.knoten.get(e.vorgang)?.[e.feld];
    if (ist === null || recht === undefined) return { vorschlag: false };
    if (gleich(ist, recht)) return { vorschlag: true };
    return folgewerte(frage, s, l, e.vorgang, e.feld).some((x) => gleich(ist, x)) ? { vorschlag: true, grund: FOLGE } : { vorschlag: false };
  }
  if (e.id === "kritischerPfad") {
    if (l.pfad === null) return { vorschlag: false };
    if (gleicheMenge(l.pfad, s.kritisch)) return { vorschlag: true };
    return gleicheMenge(l.pfad, folgePfad(frage, s, l)) ? { vorschlag: true, grund: FOLGE } : { vorschlag: false };
  }
  if (l.dauer === null) return { vorschlag: false };
  if (gleich(l.dauer, s.projektdauer)) return { vorschlag: true };
  return gleich(l.dauer, folgeDauer(frage, s, l)) ? { vorschlag: true, grund: FOLGE } : { vorschlag: false };
}

interface Muster { felder: Record<string, Record<string, string>>; kritischerPfad?: string[]; projektdauer?: string }

/** Die Musterantwort als Eingabe-Texte. */
function loesung(frage: NeuFrage): Muster | undefined {
  const s = soll(frage);
  if (!s) return undefined;
  const felder: Muster["felder"] = {};
  for (const v of vorgaenge(frage)) {
    const fs = felderVon(frage, v.id), k = s.knoten.get(v.id);
    if (fs.length && k) felder[v.id] = Object.fromEntries(fs.map((f) => [f, zahlText(k[f])]));
  }
  return {
    felder,
    ...(fragtPfad(frage) ? { kritischerPfad: s.kritisch.slice() } : {}),
    ...(fragtDauer(frage) ? { projektdauer: zahlText(s.projektdauer) } : {}),
  };
}

/** Musterantwort mit EINEM sicher falschen Element: das erste Feld weit daneben (die Vorwerte stimmen, also kein Folgefehler). */
function falsch(frage: NeuFrage): Muster | undefined {
  const s = soll(frage), l = loesung(frage);
  if (!s || !l) return undefined;
  const erstes = elemente(frage)[0];
  if (erstes?.vorgang !== undefined && erstes.feld !== undefined) {
    const k = s.knoten.get(erstes.vorgang);
    const kasten = l.felder[erstes.vorgang] ?? {};
    return { ...l, felder: { ...l.felder, [erstes.vorgang]: { ...kasten, [erstes.feld]: zahlText((k?.[erstes.feld] ?? 0) + 1000) } } };
  }
  if (erstes?.id === "kritischerPfad") {
    const rest = vorgaenge(frage).map((v) => v.id).filter((id) => !s.kritisch.includes(id));
    return { ...l, kritischerPfad: rest.length ? rest : s.kritisch.slice(1) };
  }
  return { ...l, projektdauer: zahlText(s.projektdauer + 1000) };
}

export const NETZPLAN: NeuTyp = {
  bewerte(frage, werte) {
    const s = soll(frage);
    return elemente(frage).map((e) => Object.assign({ id: e.id, punkte: e.punkte, sicher: true }, s ? urteil(frage, s, werte, e) : { vorschlag: false }));
  },
  pruefe(frage, need) {
    for (const f of fehlerDerVorgaenge(frage)) need(f, false);
    const s = soll(frage);
    need("vorgaenge (nicht rechenbar)", s !== null);
    const ids = new Set(vorgaenge(frage).map((v) => v.id));
    const a = istObjekt(frage.abfrage) ? frage.abfrage : null;
    need("abfrage", a !== null);
    const af = a && Array.isArray(a.felder) ? a.felder : null;
    need("abfrage.felder (faz, fez, saz, sez, gp, fp; ohne Doppel)", af !== null && af.every(istNetzFeld) && new Set(af).size === af.length);
    need("abfrage.kritischerPfad (Wahrheitswert)", a?.kritischerPfad === undefined || typeof a.kritischerPfad === "boolean");
    need("abfrage.projektdauer (Wahrheitswert)", a?.projektdauer === undefined || typeof a.projektdauer === "boolean");
    pruefeGegeben(frage, need, ids, s);
    const e = elemente(frage);
    need("abfrage (mindestens ein Feld, Pfad oder Dauer)", e.length > 0);
    pruefeGewichte(frage, need, ids, e);
  },
  maximum,
  loesung,
  falsch,
};

function pruefeGegeben(frage: NeuFrage, need: Need, ids: ReadonlySet<string>, s: Soll | null): void {
  const g = istObjekt(frage.gegeben) ? frage.gegeben : frage.gegeben === undefined ? {} : null;
  need("gegeben (Objekt)", g !== null);
  for (const [id, felder] of Object.entries(g ?? {})) {
    need("gegeben." + id + " (bekannter Vorgang)", ids.has(id));
    const ok = istObjekt(felder) && Object.entries(felder).every(([f, x]) => istNetzFeld(f) && istZahl(x));
    need("gegeben." + id + " (Felder faz…fp mit Zahl)", ok);
    /* Vorgegebenes muss zur gerechneten Loesung passen, sonst widerspricht die Frage sich selbst. */
    if (ok && s) need("gegeben." + id + " (passt zur Loesung)", Object.entries(felder).every(([f, x]) => istNetzFeld(f) && istZahl(x) && gleich(x, s.knoten.get(id)?.[f] ?? Number.NaN)));
  }
}

function pruefeGewichte(frage: NeuFrage, need: Need, ids: ReadonlySet<string>, e: readonly NetzElement[]): void {
  const gw = istObjekt(frage.gewichte) ? frage.gewichte : null;
  need("gewichte", gw !== null);
  if (!gw) return;
  const erlaubt = gw.gesamt !== undefined ? ["gesamt"] : ["vorgang", "vorgangSonst", "kritischerPfad", "projektdauer"];
  need("gewichte (gesamt steht allein, sonst vorgang/vorgangSonst/kritischerPfad/projektdauer)", Object.keys(gw).every((k) => erlaubt.includes(k)));
  if (gw.gesamt !== undefined) {
    need("gewichte.gesamt (> 0, Vielfaches von 0,5)", istHalbePunkte(gw.gesamt));
    return;
  }
  const vg = gw.vorgang === undefined ? {} : istObjekt(gw.vorgang) ? gw.vorgang : null;
  need("gewichte.vorgang (Objekt)", vg !== null);
  const mitFeldern = new Set(e.flatMap((x) => (x.vorgang !== undefined ? [x.vorgang] : [])));
  for (const [id, p] of Object.entries(vg ?? {})) {
    need("gewichte.vorgang." + id + " (Vorgang mit abgefragten Feldern)", ids.has(id) && mitFeldern.has(id));
    need("gewichte.vorgang." + id + " (> 0, Vielfaches von 0,5)", istHalbePunkte(p));
  }
  const ohne = [...mitFeldern].filter((id) => !vg || !Object.hasOwn(vg, id));
  if (ohne.length > 0) need("gewichte.vorgangSonst (> 0, Vielfaches von 0,5; fuer " + ohne.join(", ") + ")", istHalbePunkte(gw.vorgangSonst));
  else need("gewichte.vorgangSonst (ohne Wirkung)", gw.vorgangSonst === undefined);
  need("gewichte.kritischerPfad (> 0, Vielfaches von 0,5, genau wenn abgefragt)", fragtPfad(frage) ? istHalbePunkte(gw.kritischerPfad) : gw.kritischerPfad === undefined);
  need("gewichte.projektdauer (> 0, Vielfaches von 0,5, genau wenn abgefragt)", fragtDauer(frage) ? istHalbePunkte(gw.projektdauer) : gw.projektdauer === undefined);
}

