/* ============================================================================
   T8a (16.12.2026, PLAN_IHK_TYPEN 4.8): DIE AUTOMATISCHE ANORDNUNG. Reine Rechnung, kein SVG.
   Jede Kante ist selbst ein Kasten (bei ER die Raute). Damit ist der Graph zweigeteilt, und eine Breitensuche legt jede
   Linie zwischen zwei NACHBARSCHICHTEN: keine Linie kreuzt je einen Kasten. Aufwand: Schichten × sortieren, kein Suchen.
   ============================================================================ */
export interface Kasten { id: string; breite: number; hoehe: number }
/** Verbindet einen Knoten-Kasten mit einem Kanten-Kasten. */
export interface Linie { knoten: string; kante: string }
export interface Punkt { x: number; y: number }
/** x/y = linke obere Ecke. */
interface Platz extends Kasten { x: number; y: number; schicht: number }
export interface Anordnung {
  breite: number;
  hoehe: number;
  plaetze: Map<string, Platz>;
  /** Je Linie der Weg vom Knoten zur Kante; `richtung` 1 = verlaesst den Knoten nach unten. */
  wege: Array<{ punkte: Punkt[]; richtung: 1 | -1 }>;
}

const RAND = 8, NEBEN = 28, ZWISCHEN = 60, STUMMEL = 18;
const mitte = (p: Platz): number => p.x + p.breite / 2;
const mittel = (x: readonly number[]): number => x.reduce((n, v) => n + v, 0) / x.length;

type Nachbarn = ReadonlyMap<string, readonly string[]>;
function nachbarn(kaesten: readonly Kasten[], linien: readonly Linie[]): Nachbarn {
  const aus = new Map<string, string[]>(kaesten.map((k) => [k.id, []]));
  for (const l of linien) { aus.get(l.knoten)?.push(l.kante); aus.get(l.kante)?.push(l.knoten); }
  return aus;
}

/** Breitensuche ab `start`: die Schichten eines Teilgraphen. */
function schichten(start: string, n: Nachbarn, gesehen: Set<string>): string[][] {
  const aus: string[][] = [];
  gesehen.add(start);
  for (let reihe = [start]; reihe.length > 0;) {
    aus.push(reihe);
    const naechste: string[] = [];
    for (const id of reihe) for (const m of n.get(id) ?? []) if (!gesehen.has(m)) { gesehen.add(m); naechste.push(m); }
    reihe = naechste;
  }
  return aus;
}

/** Legt einen Teilgraphen ab `links` aus und meldet seinen rechten Rand. */
function legeTeil(reihen: readonly string[][], n: Nachbarn, kaesten: ReadonlyMap<string, Kasten>, plaetze: Map<string, Platz>, links: number): number {
  const teil: Platz[] = [];
  reihen.forEach((reihe, schicht) => {
    const oben = (id: string): number => {
      const x = (n.get(id) ?? []).flatMap((m) => { const p = plaetze.get(m); return p?.schicht === schicht - 1 ? [mitte(p)] : []; });
      return x.length > 0 ? mittel(x) : 0;
    };
    const wunsch = reihe.map((id) => ({ id, x: oben(id) })).sort((a, b) => a.x - b.x);
    let rechts = -Infinity;
    const gelegt = wunsch.flatMap(({ id, x }) => {
      const k = kaesten.get(id);
      if (!k) return [];
      const p: Platz = { ...k, x: Math.max(x - k.breite / 2, rechts + NEBEN), y: 0, schicht };
      rechts = p.x + p.breite;
      return [{ p, ab: mitte(p) - x }];
    });
    /* Die Reihe unter ihre Nachbarn zurueckschieben, sonst wandert alles nach rechts. */
    const versatz = mittel(gelegt.map((g) => g.ab));
    for (const { p } of gelegt) { p.x -= versatz; plaetze.set(p.id, p); teil.push(p); }
  });
  const min = Math.min(...teil.map((p) => p.x));
  for (const p of teil) p.x += links - min;
  return Math.max(...teil.map((p) => p.x + p.breite));
}

/** Setzt jede Schicht auf ihre Hoehe (mittig) und meldet Ober- und Unterkante je Schicht. */
function legeHoehen(plaetze: Map<string, Platz>): Array<{ oben: number; unten: number }> {
  const hoch: number[] = [];
  for (const p of plaetze.values()) hoch[p.schicht] = Math.max(hoch[p.schicht] ?? 0, p.hoehe);
  let y = RAND;
  const aus = hoch.map((h) => { const oben = y; y += h + ZWISCHEN; return { oben, unten: oben + h }; });
  for (const p of plaetze.values()) { const s = aus[p.schicht]; if (s) p.y = (s.oben + s.unten - p.hoehe) / 2; }
  return aus;
}

/** Jede Linie bekommt an beiden Kaesten einen eigenen Anschluss, von links nach rechts in der Reihenfolge ihrer Gegenstuecke. */
function anschluesse(linien: readonly Linie[], plaetze: ReadonlyMap<string, Platz>, seite: "knoten" | "kante"): number[] {
  const gegen = seite === "knoten" ? "kante" : "knoten";
  const gruppen = new Map<string, Array<{ i: number; x: number }>>();
  linien.forEach((l, i) => {
    const p = plaetze.get(l[seite]), q = plaetze.get(l[gegen]);
    if (!p || !q) return;
    const s = `${l[seite]} ${q.schicht > p.schicht ? "unten" : "oben"}`, g = gruppen.get(s) ?? [];
    g.push({ i, x: mitte(q) });
    gruppen.set(s, g);
  });
  const aus = linien.map(() => 0);
  for (const g of gruppen.values()) g.sort((a, b) => a.x - b.x || a.i - b.i).forEach(({ i }, j) => {
    const p = plaetze.get(linien[i]?.[seite] ?? "");
    if (p) aus[i] = p.x + (p.breite * (j + 1)) / (g.length + 1);
  });
  return aus;
}

export function ordneAn(kaesten: readonly Kasten[], linien: readonly Linie[]): Anordnung {
  const nach = new Map(kaesten.map((k) => [k.id, k])), n = nachbarn(kaesten, linien);
  const plaetze = new Map<string, Platz>(), gesehen = new Set<string>();
  const start = new Set(linien.map((l) => l.kante));
  const grad = (k: Kasten): number => n.get(k.id)?.length ?? 0;
  let links = RAND;
  /* Der Knoten mit den meisten Kanten kommt nach oben; Kanten-Kaesten ohne Knoten gibt es hier nicht. */
  for (const k of kaesten.filter((x) => !start.has(x.id)).sort((a, b) => grad(b) - grad(a))) {
    if (!gesehen.has(k.id)) links = legeTeil(schichten(k.id, n, gesehen), n, nach, plaetze, links) + NEBEN;
  }
  const hoehen = legeHoehen(plaetze);
  const xKnoten = anschluesse(linien, plaetze, "knoten"), xKante = anschluesse(linien, plaetze, "kante");
  const wege = linien.flatMap((l, i) => {
    const a = plaetze.get(l.knoten), b = plaetze.get(l.kante);
    if (!a || !b) return [];
    const richtung = b.schicht > a.schicht ? 1 as const : -1 as const;
    const rand = (p: Platz, r: 1 | -1) => ({ kasten: r === 1 ? p.y + p.hoehe : p.y, schicht: (r === 1 ? hoehen[p.schicht]?.unten : hoehen[p.schicht]?.oben) ?? p.y });
    const von = rand(a, richtung), bis = rand(b, richtung === 1 ? -1 : 1), xa = xKnoten[i] ?? 0, xb = xKante[i] ?? 0;
    return [{ richtung, punkte: [
      { x: xa, y: von.kasten }, { x: xa, y: von.schicht + richtung * STUMMEL },
      { x: xb, y: bis.schicht - richtung * STUMMEL }, { x: xb, y: bis.kasten }] }];
  });
  return {
    plaetze, wege,
    breite: kaesten.length === 0 ? 0 : links - NEBEN + RAND,
    hoehe: (hoehen.at(-1)?.unten ?? 0) + RAND,
  };
}
