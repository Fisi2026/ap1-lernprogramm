/* ============================================================================
   G0/T1 (16.12.2026, PLAN_IHK_TYPEN 4.1): PUNKTELISTE – Zusatzfeld von `freitext`/`erklaeren`.
   Kein eigener Typ: `freitext` bleibt ein alter Typ, gebucht wird weiter ueber `selbst` (2.7) – `Freitext.tsx` setzt es
   beim Abschluss der Bestaetigung aus dem Anteil (`PUNKTELISTE.selbst`).
   Bewertung: je Nennung hoechstens ein Kernpunkt, je Kernpunkt hoechstens eine Nennung, nur die ersten `nennungen`
   zaehlen (IHK „nur die ersten n“). Ohne `nennungen` wird der ganze Text gegen jeden Kernpunkt gelesen.
   Treffer = alle `begriffe` (Regel von `gradeTeilpunkte`, `begriffe.ts`). Jedes Element ist unsicher, sobald eine
   Nennung nicht leer ist; sonst sicher ✗ (Abschnitt 14 Nr. 9).
   I12 (Nutzer-Entscheid 26.12.2026): Kernpunkte mit demselben `paar` sind Teile EINER Nennung (Ursache und Maßnahme, Nennung und
   Erklaerung), jeder mit eigenen Punkten. Eine Nennung gehoert zu hoechstens einem Paar. Der erste Teil fuehrt: Die weiteren schlaegt
   die App nur vor, wenn er in derselben Nennung steht – „nachsehen“ oder „weil“ allein belegt noch keine Ursache.
   ============================================================================ */
import { istGanz, istGefuellt, istObjekt, istText, istZahl, texteAus } from "../pruefe.ts";
import { istNichtssagend, istWortsalat } from "../wortsalat.ts";
import { istBegriffe, trifftBegriffe, type Begriffe } from "./begriffe.ts";
import { MAX_FREI, zuordnung } from "./felder_zuordnung.ts";
import type { ElementUrteil, Need } from "./vertrag.ts";

/** Punkte der IHK: groesser 0 und ein Vielfaches von 0,5. */
export function istHalbePunkte(x: unknown): boolean {
  return istZahl(x) && x > 0 && Math.abs(x * 2 - Math.round(x * 2)) < 1e-9;
}

interface Kernpunkt { id: string; text: string; punkte: number; begriffe: Begriffe; paar?: string }
/** Eine Nennung der Loesung: ein einzelner Kernpunkt oder die Teile eines Paars. `punkte` = die Summe der Teile. */
interface Gruppe { teile: Kernpunkt[]; punkte: number }

/** Die gueltigen Kernpunkte; Kaputtes faellt weg (der Bewerter wirft nie). */
function kernpunkte(liste: unknown): Kernpunkt[] {
  const roh = istObjekt(liste) && Array.isArray(liste.punkte) ? liste.punkte : [];
  return roh.flatMap((p: unknown) => (istObjekt(p) && istText(p.id) && istText(p.text) && istZahl(p.punkte) && p.punkte > 0 &&
    istBegriffe(p.begriffe) ? [{ id: p.id, text: p.text, punkte: p.punkte, begriffe: p.begriffe, ...(istGefuellt(p.paar) ? { paar: p.paar } : {}) }] : []));
}
/** Die Kernpunkte als Nennungen, in Listenfolge des jeweils ersten Teils. */
function gruppen(kp: readonly Kernpunkt[]): Gruppe[] {
  const aus: Gruppe[] = [];
  const jePaar = new Map<string, Gruppe>();
  for (const p of kp) {
    const da = p.paar === undefined ? undefined : jePaar.get(p.paar);
    if (da) { da.teile.push(p); da.punkte += p.punkte; continue; }
    const neu: Gruppe = { teile: [p], punkte: p.punkte };
    aus.push(neu);
    if (p.paar !== undefined) jePaar.set(p.paar, neu);
  }
  return aus;
}
/** `nennungen` der Liste, wenn gueltig gesetzt – sonst `undefined` (freier Text). */
function anzahl(liste: unknown): number | undefined {
  const n = istObjekt(liste) ? liste.nennungen : undefined;
  return istGanz(n) && n >= 1 ? n : undefined;
}
/** Das Muster der Verneinungsregel: Musterloesung UND die Kernpunkt-Texte (sie sind Musternennungen). So rechnen Bewerter
    und Pruefer gleich – sonst traefe ein verneint formulierter Kernpunkt („kein Datenverlust“) im Pruefer, im Bewerter nicht. */
const musterAus = (muster: unknown, texte: readonly unknown[]): string =>
  [istText(muster) ? muster : "", ...texteAus(texte)].join("\n");

/** Die punktstaerksten zuerst; bei Gleichstand bleibt die Reihenfolge der Liste. */
const staerkste = (g: readonly Gruppe[]): Gruppe[] => [...g].sort((a, b) => b.punkte - a.punkte);

/** Die Nennungen der Antwort: Liste (je Feld eine) oder Text (je Zeile eine). Nur Texte zaehlen. */
function nennungenAus(eingabe: unknown): string[] {
  if (Array.isArray(eingabe)) return eingabe.map((x) => (istText(x) ? x : ""));
  return istText(eingabe) ? eingabe.split("\n") : [];
}

/** Einen laengeren Satz zitiert die App nicht: abgeschnitten koennte er das Gegenteil sagen. */
const MAX_ZITAT = 300;
/** Satzende = Satzzeichen, dann Leerraum und ein Grossbuchstabe. Kein Ende: nach Ziffer oder Einzelbuchstabe („10. Mai“, „z. B.“) und nach
    diesen Abkuerzungen. Eine Zeile trennt nur vor einem Aufzaehlungszeichen. Im Zweifel bleibt zusammen, was zusammengehoert. */
const ABKUERZUNG = /(?:^|[\s(])(?:\p{L}|\d+|abs|allg|art|bspw|bzgl|bzw|ca|dt|engl|etc|evtl|gem|ggf|ggfs|inkl|insb|lt|max|min|mind|mio|mrd|mtl|nr|sog|std|tel|ugs|usw|vgl|zzgl)\.$/iu;
function saetzeAus(text: string): string[] {
  const aus: string[] = [];
  for (const zeile of text.split(/\n(?=\s*(?:[-–•*]|\d+[.)])\s)/)) {
    let satz = "";
    for (const teil of zeile.split(/(?<=[.!?][)“"]?)\s+(?=[„"(]?\p{Lu})/u)) {
      satz = satz === "" ? teil : `${satz} ${teil}`;
      if (!ABKUERZUNG.test(satz)) { aus.push(satz); satz = ""; }
    }
    aus.push(satz);
  }
  return aus.map((s) => s.trim()).filter((s) => s !== "");
}
/** BR6 (22.12.2026): der eigene Satz, in dem die Begriffe stehen. Der Abgleich zaehlt Woerter; ob die Aussage stimmt (gemessen: 31 % der
    falschen kommen durch), sieht nur der Lerner. Ein einziger Satz oder ueber Saetze verteilte Begriffe: keine Fundstelle. */
function fundstelle(text: string, begriffe: Begriffe, muster: string): string | undefined {
  const saetze = saetzeAus(text);
  const satz = saetze.length > 1 ? saetze.find((s) => trifftBegriffe(s, begriffe, muster)) : undefined;
  return satz === undefined || satz.length > MAX_ZITAT ? undefined : `gefunden in: „${satz}“`;
}

/** Hoechstgewichtige Zuordnung Nennung ↔ Kernpunkt. Kernpunkte nach Punkten absteigend, je einer ueber einen
    erweiternden Weg (Kuhn): fuer Gewichte nur auf einer Seite ist diese gierige Reihenfolge optimal (Transversal-Matroid).
    Liefert je Kernpunkt-Index die Nennung oder -1. */
function zuordnen(treffer: readonly (readonly boolean[])[], reihenfolge: readonly number[], nNennungen: number): number[] {
  const nennungVon = new Array<number>(treffer.length).fill(-1);
  const kernVon = new Array<number>(nNennungen).fill(-1);
  const suche = (k: number, besucht: boolean[]): boolean => {
    for (let i = 0; i < nNennungen; i++) {
      if (!treffer[k]?.[i] || besucht[i]) continue;
      besucht[i] = true;
      const belegt = kernVon[i] ?? -1;
      if (belegt === -1 || suche(belegt, besucht)) { kernVon[i] = k; nennungVon[k] = i; return true; }
    }
    return false;
  };
  for (const k of reihenfolge) suche(k, new Array<boolean>(nNennungen).fill(false));
  return nennungVon;
}

/** Mit Paaren haengt das Gewicht von der Nennung ab (halbes oder ganzes Paar), dann rechnet die Zuordnung von `felder` (hoechste Summe). */
function zuordnenPaare(g: readonly Gruppe[], punkte: readonly (readonly number[])[]): number[] {
  const von = new Array<number>(g.length).fill(-1);
  const folge = staerkste(g).map((x) => g.indexOf(x));
  for (const [i, k] of zuordnung(punkte, g.length, folge).entries()) if (k >= 0 && (punkte[i]?.[k] ?? 0) > 0) von[k] = i;
  return von;
}

/** Die Rechnung hinter `bewerte`; `alle` = die Nennungen der Antwort. */
function rechneUrteile(liste: unknown, alle: readonly string[], muster: unknown): ElementUrteil[] {
  const kp = kernpunkte(liste);
  const n = anzahl(liste);
  const m = musterAus(muster, kp.map((p) => p.text));
  /* Mit `nennungen`: nur die ersten n Felder; ohne: der ganze Text ist EINE Nennung, die jeden Kernpunkt treffen darf. */
  const zaehlend = n === undefined ? [alle.join("\n")] : alle.slice(0, n);
  const leer = !zaehlend.some(istGefuellt);
  if (leer) return kp.map((p) => ({ id: p.id, punkte: p.punkte, vorschlag: false, sicher: true }));
  /* B3 (22.12.2026): eine Reihe Fachwoerter ohne Aussage trifft nichts, „keine Ahnung“ auch nicht (Z7). Sie bleibt unsicher: der Lerner darf anhaken. */
  const treffer = kp.map((p) => zaehlend.map((t) => istGefuellt(t) && !istWortsalat(t) && !istNichtssagend(t) && trifftBegriffe(t, p.begriffe, m)));
  if (n === undefined) {
    return kp.map((p, k) => {
      const u: ElementUrteil = { id: p.id, punkte: p.punkte, vorschlag: treffer[k]?.[0] === true, sicher: false };
      const grund = u.vorschlag ? fundstelle(zaehlend[0] ?? "", p.begriffe, m) : undefined;
      if (grund !== undefined) u.grund = grund;
      return u;
    });
  }
  const g = gruppen(kp);
  const paare = g.length < kp.length;
  /** Was Teil `p` in Nennung `i` gilt: der erste Teil fuer sich, jeder weitere nur mit ihm. */
  const gilt = (x: Gruppe, p: Kernpunkt, i: number): boolean =>
    treffer[kp.indexOf(p)]?.[i] === true && (p === x.teile[0] || treffer[kp.indexOf(x.teile[0] ?? p)]?.[i] === true);
  const von = paare
    ? zuordnenPaare(g, zaehlend.map((_, i) => g.map((x) => x.teile.reduce((s, p) => s + (gilt(x, p, i) ? p.punkte : 0), 0))))
    : zuordnen(treffer, staerkste(g).map((x) => g.indexOf(x)), zaehlend.length);
  return g.flatMap((x, k) => x.teile.map((p) => {
    const i = von[k] ?? -1;
    const u: ElementUrteil = { id: p.id, punkte: p.punkte, vorschlag: i >= 0 && gilt(x, p, i), sicher: false };
    if (p.paar !== undefined) u.paar = p.paar;
    if (u.vorschlag) u.grund = `erkannt in Nennung ${i + 1}`;
    return u;
  }));
}

/** K3 (V1bb, 27.12.2026): Ein Klick auf „trifft zu“ in der Auswertung bewertete jede offene Aufgabe mehrfach neu (30 bis 86 ms je Durchgang,
    zusammen 1,2 bis 1,7 s). Je Liste bleiben die Urteile zu den letzten Eingaben liegen. Der Pool aendert sich nicht, solange die App laeuft. */
const MERKE = 4;
const gemerkt = new WeakMap<object, Map<string, ElementUrteil[]>>();
/** Wer das Ergebnis bekommt, darf es veraendern: immer eine Abschrift. */
const abschrift = (u: readonly ElementUrteil[]): ElementUrteil[] => u.map((x) => ({ ...x }));

export const PUNKTELISTE = {
  /** Je Kernpunkt ein Urteil. `eingabe` = Liste der Nennungen oder der Text; `muster` = Musterloesung der Frage
      (fuer die Verneinungsregel). Wirft nie, aendert die Liste nicht. */
  bewerte(liste: unknown, eingabe: unknown, muster: unknown): ElementUrteil[] {
    if (!istObjekt(liste)) return [];
    const alle = nennungenAus(eingabe);
    const schluessel = JSON.stringify([istText(muster) ? muster : "", alle]);
    const bisher = gemerkt.get(liste) ?? new Map<string, ElementUrteil[]>();
    const urteile = bisher.get(schluessel) ?? rechneUrteile(liste, alle, muster);
    bisher.delete(schluessel);   // die zuletzt gebrauchte steht hinten
    bisher.set(schluessel, urteile);
    for (const k of bisher.keys()) if (bisher.size > MERKE) bisher.delete(k);
    gemerkt.set(liste, bisher);
    return abschrift(urteile);
  },
  /** Der Nenner (2.1): mit `nennungen` die Summe der n punktstaerksten Nennungen (Kernpunkt oder Paar), sonst aller. */
  maximum(liste: unknown): number {
    const g = staerkste(gruppen(kernpunkte(liste)));
    return g.slice(0, anzahl(liste) ?? g.length).reduce((s, x) => s + x.punkte, 0);
  },
  /** Wie viele Kernpunkte oder Paare hoechstens zaehlen: je AUSGEFUELLTER Nennung eines (4.1), ohne `nennungen` alle. */
  hoechstens(liste: unknown, eingabe: unknown): number {
    const n = anzahl(liste);
    return n === undefined ? kernpunkte(liste).length : nennungenAus(eingabe).slice(0, n).filter(istGefuellt).length;
  },
  /** Die Nennungen der Musterantwort: die Texte der n punktstaerksten Kernpunkte (ohne `nennungen`: aller). */
  loesung(liste: unknown): string[] {
    const g = staerkste(gruppen(kernpunkte(liste)));
    return g.slice(0, anzahl(liste) ?? g.length).map((x) => x.teile.map((p) => p.text).join(" "));
  },
  /** Die gueltigen Kernpunkte – dieselben, die `bewerte` beurteilt (fuer Namen und Loesungstexte). `nr` zaehlt die Nennungen; die Teile
      eines Paars heissen „1a“, „1b“. */
  punkte(liste: unknown): Array<{ id: string; nr: string; text: string }> {
    return gruppen(kernpunkte(liste)).flatMap((g, i) =>
      g.teile.map((p, t) => ({ id: p.id, nr: `${String(i + 1)}${g.teile.length > 1 ? String.fromCodePoint(97 + t) : ""}`, text: p.text })));
  },
  /** `selbst` aus dem Anteil (2.7): 1 → richtig, ab ½ → Mitte (kein Fehler-Deck), sonst falsch. */
  selbst(anteil: number): boolean | null {
    return anteil >= 1 ? true : anteil >= 0.5 ? null : false;
  },
};

/** `muster` = Musterloesung der Frage (fuer die Verneinungsregel wie in `bewerte`); ohne sie zaehlen nur die Kernpunkt-Texte. */
export function pruefePunkteliste(liste: unknown, need: Need, muster?: unknown): void {
  const l = istObjekt(liste) ? liste : {};
  const punkte = Array.isArray(l.punkte) ? l.punkte.map((p: unknown) => (istObjekt(p) ? p : {})) : [];
  const ids = punkte.map((p) => p.id);
  need("punkteliste.punkte (nicht leer)", punkte.length > 0);
  need("punkteliste.id (Text, eindeutig)", ids.every((id) => istText(id) && id !== "") && new Set(ids).size === ids.length);
  need("punkteliste.text", punkte.every((p) => istGefuellt(p.text)));
  need("punkteliste.punkte (> 0, Vielfaches von 0,5)", punkte.every((p) => istHalbePunkte(p.punkte)));
  need("punkteliste.begriffe (nicht leer)", punkte.every((p) => istBegriffe(p.begriffe)));
  /* T1: der Text eines Kernpunkts ist seine Musternennung – er muss die eigenen Begriffe treffen, sonst erreicht die
     Musterantwort das Maximum nicht (wie `text` in `felder`). */
  const m = musterAus(muster, punkte.map((p) => p.text));
  need("punkteliste.text (trifft die eigenen begriffe)",
    punkte.every((p) => !istGefuellt(p.text) || !istBegriffe(p.begriffe) ||
      trifftBegriffe(p.text, p.begriffe, m)));
  const n = l.nennungen;
  need("punkteliste.nennungen (ganze Zahl ab 1, hoechstens die Zahl der Kernpunkte)",
    n === undefined || (istGanz(n) && n >= 1 && n <= punkte.length));
  const paare = punkte.flatMap((p) => (p.paar === undefined ? [] : [p.paar]));
  if (paare.length === 0) return;
  const g = gruppen(kernpunkte(l));
  need("punkteliste.paar (Text, mindestens zwei Teile, nur mit nennungen)", paare.every(istGefuellt) && n !== undefined &&
    paare.every((x) => paare.filter((y) => y === x).length >= 2));
  need(`punkteliste.paar (mindestens nennungen, hoechstens ${String(MAX_FREI)} Nennungen zur Wahl)`, istGanz(n) && g.length >= n && g.length <= MAX_FREI);
}
