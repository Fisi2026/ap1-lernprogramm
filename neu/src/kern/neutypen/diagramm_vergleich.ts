/* ============================================================================
   T8a (16.12.2026, PLAN_IHK_TYPEN 4.8): DER GRAPHVERGLEICH.
   Zugeordnet wird ueber Art + Name, danach Kanten ueber ihre zugeordneten Enden. Es wird NICHT nach der besten Zuordnung
   gesucht (das waere Graph-Isomorphie, exponentiell): jeder Schritt vergleicht hoechstens jedes Soll- mit jedem Lerner-Element.
   Nur eindeutige Treffer sind sicher. Alles andere bestaetigt der Lerner – er darf gleichwertig modelliert haben (Entscheid 2).
   ============================================================================ */
import { distanzEins } from "../bewertung.ts";
import { normFreitext } from "../freitext.ts";
import { TIPP_MINLAENGE } from "../tabellen/konfig.ts";
import {
  elemente, kardText, leseModell, leseSoll, leseVorgabe,
  type Eintrag, type Kante, type Kard, type Knoten, type Modell, type Soll, type SollKante, type SollKnoten,
} from "./diagramm_lesen.ts";
import { istNamenlos, paletteVon, type Palette } from "./diagramm_paletten.ts";
import type { ElementUrteil, NeuFrage } from "./vertrag.ts";

interface Urteil { vorschlag: boolean; sicher: boolean; grund?: string }
interface Ziel { id: string; namen: readonly string[] }
export interface Vergleich {
  urteile: ElementUrteil[];
  /** Was der Lerner eingetragen hat und zu keinem Soll-Element passt. */
  offen: string[];
}

/** Vergleichszeichen (Waechter im Aktivitaetsdiagramm: „[Betrag ≥ 1000 €]“) werden Woerter, sonst fielen sie mit den
    Sonderzeichen weg und „> 500“ waere „≤ 500“. Laengere Zeichen zuerst. */
const VERGLEICH: ReadonlyArray<readonly [RegExp, string]> = [
  [/>=|=>|≥/g, " ge "], [/<=|=<|≤/g, " le "], [/!=|<>|≠/g, " ne "], [/>/g, " gt "], [/</g, " lt "], [/=/g, " eq "]];
/** Bezeichner vergleichen ohne Leer- und Sonderzeichen: „Kunden-Nr.“ = „KundenNr“. */
export const normName = (s: string): string =>
  normFreitext(VERGLEICH.reduce((t, [muster, wort]) => t.replace(muster, wort), s)).replace(/ /g, "");

/** Welche Eintraege gehoeren zu welchem Ziel? Erst gleiche Namen; was dann noch frei ist, darf einen Tippfehler haben,
    wenn er nur zu EINEM freien Ziel passt. `tipp`: nur so zugeordnet – das bestaetigt der Lerner (Nutzer-Entscheid
    16.12.2026: „Ausleiher“ ist nicht sicher „Ausleihe“). */
function ordneZu<T>(ziele: readonly Ziel[], eigene: readonly T[], nameVon: (t: T) => string): { treffer: Map<string, T[]>; tipp: Set<T> } {
  const tipp = new Set<T>();
  const treffer = new Map<string, T[]>(ziele.map((z) => [z.id, []]));
  const norm = ziele.map((z) => ({ id: z.id, namen: z.namen.map(normName).filter((n) => n !== "") }));
  const rest: Array<{ t: T; name: string }> = [];
  for (const t of eigene) {
    const name = normName(nameVon(t)), gleich = name === "" ? [] : norm.filter((z) => z.namen.includes(name));
    for (const z of gleich) treffer.get(z.id)?.push(t);
    if (gleich.length === 0 && name !== "") rest.push({ t, name });
  }
  const frei = norm.filter((z) => treffer.get(z.id)?.length === 0);
  for (const { t, name } of rest) {
    const nah = /[0-9]/.test(name) ? [] : frei.filter((z) => z.namen.some((n) => n.length >= TIPP_MINLAENGE && !/[0-9]/.test(n) && distanzEins(n, name)));
    if (nah.length === 1 && nah[0]) { treffer.get(nah[0].id)?.push(t); tipp.add(t); }
  }
  return { treffer, tipp };
}

/* ---- Kardinalitaet ---- */
/** „N“, „m“ und „*“ heissen alle „viele“. „(0,n)“ und „0..n“ bleiben verschieden: die eine zaehlt am eigenen, die andere
    am fremden Ende – gleichsetzen hiesse raten. */
const normKard = (s: string): string => s.toLowerCase().replace(/[\s()[\]]/g, "").replace(/[m*]/g, "n").replace(/;/g, ",");
export const istKard = (s: string): boolean => /^([01n]|[0-9]+(,|\.\.)([0-9]+|n))$/.test(normKard(s));
/** `uml`: Dort ist „*“ (auch als „n“ geschrieben) die Kurzform von „0..*“ (BR3, 22.12.2026). Im ER-Modell bleiben N und (0,n) verschieden. */
const kardGleich = (a: Kard, b: Kard, uml: boolean): boolean => {
  const norm = (s: string): string => (uml && normKard(s) === "n" ? "0..n" : normKard(s));
  return norm(a[0]) === norm(b[0]) && norm(a[1]) === norm(b[1]);
};
const gedreht = (k: Kard): Kard => [k[1], k[0]];
const kardLeer = (k: Kard | undefined): boolean => !k || (k[0].trim() === "" && k[1].trim() === "");

/* ---- der Vergleich ---- */
interface Lage {
  palette: Palette;
  eigen: Modell;
  vorgabe: Modell;
  /** Urteil je getroffenem Soll-Element. */
  treffer: Map<string, Urteil>;
  offen: string[];
  /** Eine Kardinalitaet passt nicht oder eine Kante ist nur geraten zugeordnet – auch das kann ein anderes Soll-Element meinen. */
  ungeklaert: boolean;
  /** Lerner-Knoten (und Vorgabe) → Zielknoten. */
  ort: Map<string, { ziel: string; eindeutig: boolean }>;
}
const NICHT_EINDEUTIG = "Nicht eindeutig zuzuordnen – vergleiche selbst.";
const gefunden = (eindeutig: boolean): Urteil => (eindeutig ? { vorschlag: true, sicher: true } : { vorschlag: true, sicher: false, grund: NICHT_EINDEUTIG });
const tippUrteil = (name: string): Urteil => ({ vorschlag: true, sicher: false, grund: `Nur ein Tippfehler oder ein anderer Begriff? Du hast „${name.trim()}“.` });

function vergleicheKnoten(lage: Lage, alles: Soll): void {
  const { palette, eigen, vorgabe, ort } = lage, soll = alles.knoten;
  const zugeordnet = new Set<Knoten>();
  for (const v of vorgabe.knoten) ort.set(v.id, { ziel: v.id, eindeutig: true });
  for (const art of palette.knoten.keys()) {
    if (istNamenlos(palette, art)) continue;
    const ziele = [...soll.filter((k) => k.art === art), ...vorgabe.knoten.filter((k) => k.art === art).map((k) => ({ id: k.id, namen: [k.name] }))];
    const { treffer, tipp } = ordneZu(ziele, eigen.knoten.filter((k) => k.art === art), (k) => k.name);
    if (tipp.size > 0) lage.ungeklaert = true;
    for (const [ziel, hits] of treffer) {
      for (const k of hits) zugeordnet.add(k);
      urteileKnoten(lage, ziel, soll.find((k) => k.id === ziel), hits, hits.find((k) => tipp.has(k)));
    }
  }
  for (const k of ordneNamenlose(lage, alles)) zugeordnet.add(k);
  for (const k of eigen.knoten) if (!zugeordnet.has(k)) {
    vergleicheListen(lage, undefined, [k], false);
    const titel = palette.knoten.get(k.art)?.titel ?? k.art;
    if (istNamenlos(palette, k.art)) lage.offen.push(titel + (k.name.trim() && ` „${k.name.trim()}“`));
    else if (k.name.trim() !== "") lage.offen.push(`${titel} „${k.name.trim()}“`);
  }
}

/* ---- namenlose Knoten (T8b: Start, Entscheidung, Teilung …) ---- */
/** Die Nachbarn eines Knotens als Schluessel „Art, Richtung, Zielknoten“. `ziel` liefert fuer das andere Ende den Zielknoten
    oder `undefined`, solange er nicht zugeordnet ist. */
function nachbarn(palette: Palette, id: string, kanten: ReadonlyArray<{ art: string; von: string; nach: string }>,
                  ziel: (id: string) => string | undefined): Set<string> {
  const aus = new Set<string>();
  for (const k of kanten) {
    const richtung = palette.kanten.get(k.art)?.gerichtet ? ["aus", "ein"] : ["mit", "mit"];
    for (const [hier, dort, r] of [[k.von, k.nach, richtung[0]], [k.nach, k.von, richtung[1]]] as const) {
      const z = hier === id && dort !== id ? ziel(dort) : undefined;
      if (z !== undefined) aus.add(JSON.stringify([k.art, r, z]));
    }
  }
  return aus;
}

/** Ordnet namenlose Lerner-Knoten ueber ihre schon zugeordneten Nachbarn zu, Runde um Runde (Ketten: Entscheidung →
    Zusammenfuehrung → …). Zugeordnet wird nur ein Paar, das sich gegenseitig als EINZIGES passt. Bleibt je Art genau ein Soll- und ein
    Lerner-Knoten, gehoeren sie zusammen – nie sicher (kein gemeinsamer Nachbar). Sicher ist ein Paar erst am Ende, wenn
    ALLE Nachbarn gleich sind, gerechnet mit der fertigen Zuordnung (sonst hinge es von der Runde ab, pruefer 16.12.).
    Gibt die zugeordneten Lerner-Knoten zurueck. */
function ordneNamenlose(lage: Lage, soll: Soll): Set<Knoten> {
  const { palette, eigen, vorgabe, ort } = lage, aus = new Set<Knoten>();
  const sollKanten = [...vorgabe.kanten, ...soll.kanten];
  const offenSoll = soll.knoten.filter((k) => istNamenlos(palette, k.art));
  const offenEigen = eigen.knoten.filter((k) => istNamenlos(palette, k.art));
  const gleich = (a: ReadonlySet<string>, b: ReadonlySet<string>) => a.size === b.size && [...a].every((x) => b.has(x));
  const gefundene: Array<{ s: SollKnoten; k: Knoten; nachbar: boolean }> = [];
  const nimm = (s: SollKnoten, k: Knoten, nachbar: boolean) => {
    offenSoll.splice(offenSoll.indexOf(s), 1);
    offenEigen.splice(offenEigen.indexOf(k), 1);
    aus.add(k);
    gefundene.push({ s, k, nachbar });
    ort.set(k.id, { ziel: s.id, eindeutig: false });
  };
  /* Was beide Seiten als Nachbarn kennen: Soll-Ziele, die schon ein Lerner-Knoten traegt (und die Vorgabe). */
  const getrageneZiele = () => new Set([...ort.values()].map((o) => o.ziel));
  const nachbarnSoll = (s: SollKnoten, getragen: ReadonlySet<string>) => nachbarn(palette, s.id, sollKanten, (id) => (getragen.has(id) ? id : undefined));
  const nachbarnEigen = (k: Knoten) => nachbarn(palette, k.id, eigen.kanten, (id) => ort.get(id)?.ziel);
  for (let weiter = true; weiter;) {
    /* Je Runde einmal gerechnet: was in dieser Runde dazukommt, zaehlt erst in der naechsten. */
    const getragen = getrageneZiele();
    const sollSicht = new Map(offenSoll.map((s) => [s, nachbarnSoll(s, getragen)]));
    const eigenSicht = new Map(offenEigen.map((k) => [k, nachbarnEigen(k)]));
    const passt = (s: SollKnoten, k: Knoten) => s.art === k.art && [...(eigenSicht.get(k) ?? [])].some((x) => sollSicht.get(s)?.has(x));
    weiter = paareUeberNachbarn(offenSoll, offenEigen, passt, nimm) || einzigesPaarJeArt(palette.knoten.keys(), offenSoll, offenEigen, nimm);
  }
  const getragen = getrageneZiele();
  for (const { s, k, nachbar } of gefundene) lage.treffer.set(s.id, gefunden(nachbar && gleich(nachbarnSoll(s, getragen), nachbarnEigen(k))));
  for (const { s, k, nachbar } of gefundene) if (nachbar && lage.treffer.get(s.id)?.sicher) ort.set(k.id, { ziel: s.id, eindeutig: true });
  return aus;
}

type Nimm = (s: SollKnoten, k: Knoten, nachbar: boolean) => void;

/** Eine Runde ueber Nachbarn: nimmt jedes Paar, das sich gegenseitig als EINZIGES passt. Gibt zurueck, ob eines genommen wurde. */
function paareUeberNachbarn(offenSoll: readonly SollKnoten[], offenEigen: readonly Knoten[],
                            passt: (s: SollKnoten, k: Knoten) => boolean, nimm: Nimm): boolean {
  let genommen = false;
  for (const s of [...offenSoll]) {
    const kandidaten = offenEigen.filter((k) => passt(s, k)), [k] = kandidaten;
    if (kandidaten.length !== 1 || !k || offenSoll.filter((x) => passt(x, k)).length !== 1) continue;
    nimm(s, k, true);
    genommen = true;
  }
  return genommen;
}

/** Bleibt bei einer Art genau ein Soll- und ein Lerner-Knoten, nimmt es das ERSTE solche Paar (nie sicher). */
function einzigesPaarJeArt(arten: Iterable<string>, offenSoll: readonly SollKnoten[], offenEigen: readonly Knoten[], nimm: Nimm): boolean {
  for (const art of arten) {
    const [s, ...mehrS] = offenSoll.filter((x) => x.art === art), [k, ...mehrK] = offenEigen.filter((x) => x.art === art);
    if (!s || !k || mehrS.length > 0 || mehrK.length > 0) continue;
    nimm(s, k, false);
    return true;
  }
  return false;
}

/** `hits` gehoeren zu `ziel` (Soll oder Vorgabe); `geraten` ist der davon, der nur ueber einen Tippfehler passt. */
function urteileKnoten(lage: Lage, ziel: string, soll: SollKnoten | undefined, hits: readonly Knoten[], geraten: Knoten | undefined): void {
  const eindeutig = hits.length === 1 && !geraten;
  for (const k of hits) lage.ort.set(k.id, { ziel, eindeutig });
  if (soll && hits.length > 0) lage.treffer.set(ziel, geraten ? tippUrteil(geraten.name) : gefunden(eindeutig));
  vergleicheListen(lage, soll, hits, eindeutig);
}

/** Attribute (und in T8b Methoden) eines Zielknotens; `hits` sind die Lerner-Knoten, die ihm zugeordnet sind. */
function vergleicheListen(lage: Lage, soll: SollKnoten | undefined, hits: readonly Knoten[], eindeutig: boolean): void {
  const [erster] = hits;
  if (!erster) return;
  for (const l of lage.palette.knoten.get(erster.art)?.listen ?? []) {
    const eigene = hits.flatMap((k) => k[l.feld] ?? []).filter((e) => e.name.trim() !== "");
    const ziele = soll?.listen.find((x) => x.feld === l.feld)?.eintraege ?? [];
    const { treffer: zu, tipp } = ordneZu(ziele, eigene, (e) => e.name), benutzt = new Set<Eintrag>([...zu.values()].flat());
    if (tipp.size > 0) lage.ungeklaert = true;
    for (const z of ziele) {
      const e = zu.get(z.id) ?? [];
      if (e.length > 0) lage.treffer.set(z.id, eintragUrteil(e, z.schluessel, eindeutig && e.length === 1, e.find((x) => tipp.has(x))));
    }
    const wo = erster.name.trim() || "ohne Namen";
    lage.offen.push(...eigene.filter((e) => !benutzt.has(e)).map((e) => `${l.titel} „${e.name.trim()}“ (${wo})`));
  }
}
function eintragUrteil(e: readonly Eintrag[], schluessel: boolean, eindeutig: boolean, geraten: Eintrag | undefined): Urteil {
  if (e.some((x) => (x.schluessel === true) === schluessel)) return geraten ? tippUrteil(geraten.name) : gefunden(eindeutig);
  return { vorschlag: false, sicher: false, grund: schluessel ? "Nicht als Schlüssel markiert." : "Als Schlüssel markiert, ist in der Lösung aber keiner." };
}

interface Paar { kante: Kante; kard: Kard | undefined; eindeutig: boolean; nameOk: boolean }

/** Ein Ende fehlt oder ist nicht zugeordnet → `undefined`. Ungerichtete Kanten haben fuer beide Richtungen denselben Schluessel. */
function gruppe(lage: Lage, art: string, von: string | undefined, nach: string | undefined): string | undefined {
  if (von === undefined || nach === undefined) return undefined;
  const enden = lage.palette.kanten.get(art)?.gerichtet ? [von, nach] : [von, nach].sort();
  return JSON.stringify([art, ...enden]);
}

function gruppiert<T>(liste: readonly T[], schluessel: (t: T) => string | undefined): Map<string, T[]> {
  const aus = new Map<string, T[]>();
  for (const t of liste) {
    const s = schluessel(t), bisher = s === undefined ? undefined : aus.get(s);
    if (bisher) bisher.push(t);
    else if (s !== undefined) aus.set(s, [t]);
  }
  return aus;
}

function vergleicheKanten(lage: Lage, soll: readonly SollKante[]): void {
  const { eigen, vorgabe, ort } = lage;
  const vorgegeben = vorgabe.kanten.map((k, i): SollKante =>
    ({ id: `vorgabe ${i}`, art: k.art, von: k.von, nach: k.nach, namen: k.name ? [k.name] : [], kard: k.kard ?? null, punkte: 0, kardPunkte: 0 }));
  const sollNach = gruppiert(soll, (s) => gruppe(lage, s.art, s.von, s.nach));
  const gegebenNach = gruppiert(vorgegeben, (s) => gruppe(lage, s.art, s.von, s.nach));
  const benutzt = new Set<Kante>();
  for (const [g, kanten] of gruppiert(eigen.kanten, (k) => gruppe(lage, k.art, ort.get(k.von)?.ziel, ort.get(k.nach)?.ziel))) {
    const gesucht = sollNach.get(g) ?? [];
    for (const [s, p] of paare(lage, gesucht, gegebenNach.get(g) ?? [], kanten)) {
      benutzt.add(p.kante);
      if (gesucht.includes(s)) urteileKante(lage, s, p, soll);
    }
  }
  lage.offen.push(...eigen.kanten.filter((k) => !benutzt.has(k)).flatMap((k) => kantenHinweis(lage, k)));
}

/** Eine nicht zugeordnete Kante als Hinweis; eine halb ausgefuellte ohne Namen ist keiner. */
function kantenHinweis({ palette, vorgabe, eigen }: Lage, k: Kante): string[] {
  const eigenerName = k.name?.trim() ?? "";
  if ((k.von === "" || k.nach === "") && eigenerName === "") return [];
  const name = (id: string) => [...vorgabe.knoten, ...eigen.knoten].find((x) => x.id === id)?.name.trim() || "?";
  return [`${palette.kanten.get(k.art)?.titel ?? k.art} ${name(k.von)} – ${name(k.nach)}${eigenerName && ` („${eigenerName}“)`}`];
}

/** Traegt die Soll-Kante genau diese Kardinalitaet (in ihrer Richtung)? */
const trifftKard = (lage: Lage, s: SollKante, ist: Kard | undefined): boolean =>
  !!s.kard && !!ist && kardGleich(s.kard, ist, lage.palette.kanten.get(s.art)?.umlKard === true);

/** Die Kardinalitaet der Lerner-Kante in der Richtung der Soll-Kante. */
function kardVon(lage: Lage, s: SollKante, k: Kante): Kard | undefined {
  if (!k.kard) return undefined;
  const dreht = s.von === s.nach ? !trifftKard(lage, s, k.kard) : lage.ort.get(k.von)?.ziel !== s.von;
  return dreht ? gedreht(k.kard) : k.kard;
}

/** Kanten mit denselben Enden und derselben Art: erst ueber den Namen, dann ueber die Kardinalitaet, dann der Reihe nach. */
function paare(lage: Lage, gesucht: readonly SollKante[], vorgegeben: readonly SollKante[], kanten: readonly Kante[]): Map<SollKante, Paar> {
  const alle = [...gesucht, ...vorgegeben], paar = new Map<SollKante, Paar>(), frei = new Set(kanten);
  const nimm = (s: SollKante, k: Kante, eindeutig: boolean, nameOk: boolean) => {
    frei.delete(k);
    const enden = lage.ort.get(k.von)?.eindeutig === true && lage.ort.get(k.nach)?.eindeutig === true;
    paar.set(s, { kante: k, kard: kardVon(lage, s, k), eindeutig: eindeutig && enden, nameOk });
  };
  const einzig = gesucht.length === 1 && kanten.length === 1;
  const { treffer: perName, tipp } = ordneZu(alle, kanten, (k) => k.name ?? "");
  for (const s of alle) {
    const k = perName.get(s.id)?.find((x) => frei.has(x));
    /* Tippfehler im Namen: wie ein abweichender Name – zugeordnet ueber die Enden, der Name zu bestaetigen. */
    if (k) nimm(s, k, tipp.has(k) ? einzig : perName.get(s.id)?.length === 1, !tipp.has(k));
  }
  const gleicheKard = (s: SollKante, k: Kante) => trifftKard(lage, s, kardVon(lage, s, k));
  for (const passt of [gleicheKard, () => true]) for (const s of alle) {
    if (paar.has(s)) continue;
    const k = [...frei].find((x) => passt(s, x));
    if (k) nimm(s, k, einzig, s.namen.length === 0);
  }
  return paar;
}

/** KZ3 (Z432): Der Name passt zu einer anderen Kante aus demselben Knoten („sonst“ am falschen Weg), oder nur das Vergleichszeichen ist verdreht. */
function vertauscht(alle: readonly SollKante[], s: SollKante, name: string): boolean {
  const ist = normName(name), zeichen = (t: string): string => /<=|>=|≤|≥|<|>/.exec(t)?.[0] ?? "", rest = (t: string): string => normName(t.replace(/<=|>=|≤|≥|<|>/g, " "));
  return alle.some((k) => k !== s && k.von === s.von && k.namen.some((n) => normName(n) === ist)) ||
    s.namen.some((n) => zeichen(name) !== "" && zeichen(n) !== "" && zeichen(n) !== zeichen(name) && rest(n) === rest(name));
}
function urteileKante(lage: Lage, s: SollKante, p: Paar, alle: readonly SollKante[]): void {
  const kantenUrteil = (): Urteil => {
    if (p.nameOk) return gefunden(p.eindeutig);
    if (!p.kante.name?.trim()) return { vorschlag: false, sicher: false, grund: "Der Name fehlt." };
    if (vertauscht(alle, s, p.kante.name)) return { vorschlag: false, sicher: false, grund: `„${p.kante.name.trim()}“ gehört an eine andere Verbindung oder sagt das Gegenteil.` };
    return { vorschlag: true, sicher: false, grund: `Verbindung stimmt, dein Name weicht ab: „${p.kante.name.trim()}“.` };
  };
  if (!p.eindeutig) lage.ungeklaert = true;
  lage.treffer.set(s.id, kantenUrteil());
  if (!s.kard || !p.kard || kardLeer(p.kard)) return;
  /* Ein anderer Name kann eine andere Beziehung meinen: dann ist auch ihre Kardinalitaet zu bestaetigen. */
  const gemeint = p.nameOk || !p.kante.name?.trim();
  if (trifftKard(lage, s, p.kard)) { lage.treffer.set(`${s.id}.kard`, gefunden(p.eindeutig && gemeint)); return; }
  lage.treffer.set(`${s.id}.kard`, { vorschlag: false, sicher: false, grund: `Du hast ${kardText(p.kard)} eingetragen.` });
  lage.ungeklaert = true;
}

/** `palette` nur fuer Tests mit eigener Palette. */
export function vergleiche(frage: NeuFrage, werte: unknown, palette: Palette | undefined = paletteVon(frage.palette)): Vergleich {
  const alle = elemente(frage, palette);
  const vorgabe = leseVorgabe(frage), gegeben = new Set(vorgabe.knoten.map((k) => k.id)), eigen = leseModell(werte);
  const lage: Lage = { palette: palette ?? { knoten: new Map(), kanten: new Map() }, vorgabe, treffer: new Map(), offen: [], ungeklaert: false, ort: new Map(),
    eigen: { knoten: eigen.knoten.filter((k) => !gegeben.has(k.id)), kanten: eigen.kanten } };
  const soll = leseSoll(frage, palette);
  vergleicheKnoten(lage, soll);
  vergleicheKanten(lage, soll.kanten);
  /* Ungetroffen: solange etwas Eigenes uebrig ist, koennte es gemeint sein – sonst steht dort nichts (2.2). */
  const rest: Urteil = { vorschlag: false, sicher: lage.offen.length === 0 && !lage.ungeklaert };
  return { offen: lage.offen, urteile: alle.map(({ id, punkte }) => Object.assign({ id, punkte }, lage.treffer.get(id) ?? rest)) };
}
