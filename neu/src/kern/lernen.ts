/* ============================================================================
   N34 T3 (E50, E53, 26.09.2026): DAS LERNEN AUS `logik.js`
   Uebernommen aus `referenz/logik.js` (Z. 59-96, 219-360, 1151-1187): Deck-Ziehung mit Sperrfrist,
   Gebiet/Thema, Gewichtung, Bereitschaft, adaptive Stufe je Thema, Fehler-Deck, Tages-Schluessel –
   Regeln UND Begruendungs-Kommentare wortgleich, typisiert. Die Tabellen kommen aus T1
   (`tabellen/*.ts`), der Zufall aus `zufall.ts`.
   ⚠️ Mutation wie in logik.js: `adaptivBuchen`, `fdOnWrong`, `fdOnCorrect` aendern ihre
      Argumente IN-PLACE und geben sie zurueck – die Aufrufer verlassen sich darauf.
   Gehalten von `lernen.gleichheit.test.ts` gegen `referenz/logik.js`.
   ⛔ Importiert wird relativ mit Endung `.ts`, nie ueber `@/` (E49).
   ============================================================================ */
import { CONFIG, LEVEL_MAX, LEVEL_MIN, TAG_MS } from "./tabellen/konfig.ts";
import { GEBIETE, THEMA_FRUEHER, THEMA_GEBIET, THEMA_RELEVANZ } from "./tabellen/gebiete.ts";
import { wichtigkeitIn, type Teil, type Wichtigkeit } from "./wichtigkeit.ts";
import { BEREITSCHAFT_AMPEL } from "./tabellen/noten.ts";
import { pick, pickGewichtet, type Zufall } from "./zufall.ts";

type Gesehen = Record<string, unknown>;

/* ---------------- Deck-Prinzip mit Sperrfrist ----------------
   candidates: Array von Frage-IDs (bereits nach Filter/Schwierigkeit)
   seen:       Objekt {id:true} – in dieser Deck-Runde gesehene Fragen
   lastShown:  Array der zuletzt gezeigten IDs (neueste am Ende)
   sperrfrist: Anzahl Fragen, in denen eine gerade gesehene Frage
               nach dem Neumischen nicht wiederkommen darf (Default 10)
   gewichtFn:  optional, id -> Gewicht > 0; dann gewichtete Ziehung (A3)
   Rückgabe: {id, deckReset:boolean, seen} (seen ggf. zurückgesetzt)

   ⚠️ A130 Teil F (09.12.2026, R5 „Umlauf“, PLAN_BEWERTUNG Abschnitt 3; bewusst NICHT mehr gleich logik.js,
      `lernen.gleichheit.test.ts` sagt, wo genau):
   1. ZI V2 – das Gewicht wirkt auf die HAEUFIGKEIT, nicht nur auf die Reihenfolge (Befund ZI B3): Eine Frage UEBER dem
      Mittelgewicht der Kandidaten (relatives Gewicht r > 1) hat eine eigene Sperre von round(umlaufFenster / r) Zuegen;
      ist die abgelaufen, darf sie schon in DERSELBEN Runde wiederkommen – mit dem Gewicht w·(r − 1), also nur mit ihrem
      Ueberschuss. Fragen bis zum Mittelgewicht kommen wie bisher einmal je Runde; so bleibt die Abdeckung erhalten.
      Gemessen wird die Sperre an `lastShown` (50 Eintraege) – laenger kann sie darum nicht sein (`umlaufFenster` 49).
   2. ZI V6 – direkte Wiederholung ist IMMER verboten, sobald es eine zweite Kandidatin gibt, und die Sperrfrist nach dem
      Neumischen ist hoechstens Kandidaten − 1 (Befund ZI B7: vorher fiel bei kleinem Pool alles frei, M07-052 kam zweimal
      hintereinander).
   Ohne `gewichtFn` und ohne Neumischen zieht deckPick genau wie logik.js (gleiche Karte, gleicher Zufall).      */
/* A130 R5 (ZI V2): die gesehenen Kandidaten UEBER dem Mittelgewicht, deren eigene Sperre round(umlaufFenster / r)
   abgelaufen ist – mit ihrem Zusatzgewicht w·(r − 1). Abstand gemessen an `lastShown`; fehlt eine Frage dort und ist der
   Verlauf kuerzer als die Sperre, ist der Abstand nicht messbar -> gesperrt. */
function wiederkehr(
  candidates: readonly string[], gesehen: Gesehen, zuletzt: readonly string[], gewicht: (id: string) => number,
): Map<string, number> {
  const zusatz = new Map<string, number>();
  const n = candidates.length;
  const gw = candidates.map(gewicht);
  const mittel = gw.reduce((a, b) => a + b, 0) / n;
  if (!(mittel > 0)) return zusatz;
  const abstand = new Map<string, number>();       // 1 = gerade eben gezeigt
  zuletzt.forEach((id, i) => { abstand.set(id, zuletzt.length - i); });
  candidates.forEach((id, i) => {
    const w = gw[i] ?? 0;
    const r = w / mittel;
    if (!gesehen[id] || r <= 1) return;
    const sperre = Math.min(n - 1, Math.max(1, Math.round(CONFIG.umlaufFenster / r)));
    const ab = abstand.get(id) ?? (zuletzt.length < sperre ? 0 : Infinity);
    if (ab > sperre) zusatz.set(id, w * (r - 1));
  });
  return zusatz;
}

/* ZI V6: die zuletzt gezeigte Frage nie direkt wieder, solange es eine andere gibt */
function ohneDirekt(ids: string[], letzte: string | undefined, n: number): string[] {
  if (letzte === undefined || n < 2) return ids;
  const rest = ids.filter((id) => id !== letzte);
  return rest.length ? rest : ids;
}

/* deckPick, Teil 1 (ohne Zufall): die ziehbaren Ungesehenen – bei erschoepftem Deck nach dem Neumischen. */
function ungesehenFrei(
  candidates: readonly string[], gesehen: Gesehen, zuletzt: readonly string[], frist: number,
): { unseen: string[]; deckReset: boolean; gesehen: Gesehen } {
  const n = candidates.length;
  const letzte = zuletzt.length ? zuletzt[zuletzt.length - 1] : undefined;
  let unseen = candidates.filter((id) => !gesehen[id]);
  /* ZI V6: ist die einzige ungesehene die gerade gezeigte (z. B. eben ueber das Fehler-Deck gekommen, das `seen` nicht
     setzt), gilt die Runde als durch – sonst kaeme sie direkt wieder. */
  if (n >= 2 && unseen.length === 1 && unseen[0] === letzte) unseen = [];
  if (unseen.length === 0) {                 // Deck erschöpft -> neu mischen
    const sperre: Record<string, boolean> = {};
    /* ZI V6: Sperrfrist hoechstens Kandidaten − 1 – sonst faellt bei kleinem Pool alles frei */
    zuletzt.slice(-Math.min(frist, n - 1)).forEach((id) => { sperre[id] = true; });
    unseen = candidates.filter((id) => !sperre[id]);
    if (unseen.length === 0) unseen = ohneDirekt(candidates.slice(), letzte, n); // Pool kleiner als Sperrfrist
    return { unseen, deckReset: true, gesehen: {} };
  }
  // Auch innerhalb der Runde direkte Wiederholung der letzten Fragen vermeiden, wenn möglich
  const sperre2: Record<string, boolean> = {};
  zuletzt.slice(-Math.min(frist, Math.max(0, unseen.length - 1))).forEach((id) => { sperre2[id] = true; });
  const frei = unseen.filter((id) => !sperre2[id]);
  if (frei.length > 0) unseen = frei;
  return { unseen: ohneDirekt(unseen, letzte, n), deckReset: false, gesehen };
}

export function deckPick(
  candidates: readonly string[] | null | undefined, seen?: Gesehen | null, lastShown?: readonly string[] | null,
  sperrfrist?: number | null, rng?: Zufall, gewichtFn?: ((id: string) => unknown) | null,
): { id: string | null | undefined; deckReset: boolean; seen: Gesehen } {
  const zuletzt = lastShown ?? [];
  if (!candidates || candidates.length === 0) return { id: null, deckReset: false, seen: seen ?? {} };
  const { unseen, deckReset, gesehen } = ungesehenFrei(candidates, seen ?? {}, zuletzt, sperrfrist ?? CONFIG.sperrfrist);
  const gewicht = (id: string): number => Math.max(0, Number(gewichtFn ? gewichtFn(id) : 1) || 0);
  /* ZI V2: Wiederkehr in der Runde – nur mit Gewicht, nur ueber dem Mittel, nur nach Ablauf der eigenen Sperre */
  const zusatz = gewichtFn && !deckReset ? wiederkehr(candidates, gesehen, zuletzt, gewicht) : new Map<string, number>();
  const wieder = [...zusatz.keys()];
  const id = !gewichtFn ? pick(unseen, rng)
    : wieder.length === 0 ? pickGewichtet(unseen, gewichtFn, rng)
      : pickGewichtet([...unseen, ...wieder], (x) => zusatz.get(x) ?? gewicht(x), rng);
  return { id, deckReset, seen: gesehen };
}

interface MitThema { modul?: unknown; thema?: unknown; wichtigkeit?: Wichtigkeit | null }
export function gebietFuer(f: MitThema | null | undefined): string | undefined {
  return (f && f.modul === "M09") ? "M9" : (f ? THEMA_GEBIET[String(f.modul) + "|" + String(f.thema)] : undefined);
}
export function gebietName(code: string): string {
  const e = GEBIETE.find((g) => g[0] === code);
  return e ? e[1] : code;
}

/* Gewicht einer Frage im Üben-Deck.
   ctx: { relevanzAn:bool, adaptivAktiv:bool (erst ab >30 beantwortet),
          themaStat: f -> {richtig,gesamt}|null, letzteThemen: [thema,...] } */
export interface GewichtKontext<F extends MitThema = MitThema> {
  relevanzAn?: unknown;
  /** A27 (E084): der eingestellte Pruefungsteil – bewertete Fragen wiegen mit ihrem Ebel-Wert darin
      (`wichtigkeit.ts`); fehlt er, gilt „beide“ (max). Unbewertete: `THEMA_RELEVANZ` wie vorher. */
  teil?: Teil;
  adaptivAktiv?: unknown;
  /* N38 Q1: vorher `unknown` plus Umwandlung beim Aufruf – die verdeckte, dass `ziehen` eine
     Funktion auf `Frage` hineinreicht; jetzt traegt der Kontext den Fragetyp F. */
  themaStat?: ((f: F) => { richtig: number; gesamt: number } | null) | null;
  letzteThemen?: readonly unknown[] | null;
}
export function gewichteFrage<F extends MitThema>(f: F, ctx?: GewichtKontext<F> | null): number {
  const c = ctx ?? {};
  let w = c.relevanzAn ? (wichtigkeitIn(f, c.teil ?? "beide") ?? (THEMA_RELEVANZ[String(f.thema)] || 2)) : 2;
  if (c.adaptivAktiv && typeof c.themaStat === "function") {
    const st = c.themaStat(f);
    if (st && st.gesamt >= CONFIG.adaptivMinGesamt) {
      const q = (st.richtig + 1) / (st.gesamt + 2);   // geglättete Trefferquote (Laplace)
      w *= (1.5 - q);                                // 0.5 (stark) .. 1.5 (schwach)
    }
  }
  if (c.letzteThemen && c.letzteThemen.indexOf(f.thema) !== -1) w *= CONFIG.interleavingMalus; // Interleaving
  return Math.max(w, CONFIG.gewichtFloor);
}

/* ---------------- Bereitschafts-Score (L1 / G1) ----------------
   Gewichteter Mittelwert (Gewicht = THEMA_RELEVANZ, Default 2) der Themen-Trefferquoten,
   NUR über tatsächlich geübte Themen (gesamt>=1). Ungeübte Themen fließen NICHT ein
   (Nutzer-Entscheid "nur Geübtes werten") – sie werden im Render separat als "offen" gezeigt.
   Quote = richtig/gesamt*100 (roh, wie die Modul-Balken). Rein aus statistik ableitbar
   (Keys "T:<modul>:<thema>") → ohne Pool testbar. Rückgabe je Gebiet + gesamt.
   (Die Grenzen `BEREITSCHAFT_AMPEL` stehen seit T1 in `tabellen/noten.ts`.) */
export type Ampel = "keine" | "rot" | "gelb" | "gruen";
export function ampelFuer(score: number | null | undefined): Ampel {
  if (score == null) return "keine";
  if (score < BEREITSCHAFT_AMPEL.rot)  return "rot";
  if (score <= BEREITSCHAFT_AMPEL.gelb) return "gelb";
  return "gruen";
}
/* Zerlegt einen Statistik-Schlüssel "T:modul:thema" in {modul,thema} (thema kann ":" enthalten). */
export function themaKeyTeile(k: unknown): { modul: string | undefined; thema: string } {
  const teile = String(k).split(":");           // ["T", modul, ...thema]
  return { modul: teile[1], thema: teile.slice(2).join(":") };
}
type Statistik = Record<string, { richtig: number; gesamt: number } | null | undefined>;
/** Der Zaehler eines Themas samt dem, was noch unter einem frueheren Namen steht (`THEMA_FRUEHER`); `null` ohne Eintrag. */
export function themaZaehler(statistik: Statistik | null | undefined, modul: string, thema: string): { richtig: number; gesamt: number } | null {
  const key = themaKey(modul, thema);
  const namen = [key, ...Object.keys(THEMA_FRUEHER).filter((alt) => THEMA_FRUEHER[alt] === key)];
  const alle = namen.map((k) => statistik?.["T:" + k.replace("|", ":")]).filter((e) => !!e);
  if (alle.length < 2) return alle[0] ?? null;
  return { richtig: alle.reduce((s, e) => s + e.richtig, 0), gesamt: alle.reduce((s, e) => s + e.gesamt, 0) };
}
/** Die geuebten Themen der Statistik mit ihrem Gebiet. Draussen bleiben M09 („Klausurvorbereitung" zaehlt NIE in die
    AP1-Bereitschaft, Nutzer-Entscheid 2026-07-20) und Themen ohne Soll-Gebiet (der Waechter faengt das im Pool ab). */
function geuebteThemen(statistik: Statistik | null | undefined): Array<{ modul: string; thema: string; gebiet: string; richtig: number; gesamt: number }> {
  const themen = new Set(Object.entries(statistik ?? {}).flatMap(([k, e]) => {
    if (!k.startsWith("T:") || !e || !e.gesamt) return [];
    const { modul, thema } = themaKeyTeile(k);
    const key = themaKey(modul, thema);
    return [THEMA_FRUEHER[key] ?? key];
  }));
  return [...themen].flatMap((key) => {
    const gebiet = THEMA_GEBIET[key];
    const i = key.indexOf("|"), modul = key.slice(0, i), thema = key.slice(i + 1);
    const e = themaZaehler(statistik, modul, thema);
    if (modul === "M09" || !gebiet || !e) return [];
    return [{ modul, thema, gebiet, richtig: e.richtig, gesamt: e.gesamt }];
  });
}
/* FB-R3 (2026-07-23): Fragen je Gebiet aus den T:modul:thema-Einträgen ableiten (roh, ungewichtet).
   Liefert { gebietCode: {richtig,gesamt,themen} }. */
export function statProGebiet(statistik?: Statistik | null): Record<string, { richtig: number; gesamt: number; themen: number }> {
  const out: Record<string, { richtig: number; gesamt: number; themen: number }> = {};
  for (const t of geuebteThemen(statistik)) {
    const o = out[t.gebiet] ?? (out[t.gebiet] = { richtig: 0, gesamt: 0, themen: 0 });
    o.richtig += t.richtig; o.gesamt += t.gesamt; o.themen += 1;
  }
  return out;
}
/* Prüfungs-Bereitschaft je GEBIET (FB-R3 2026-07-23; vorher je Modul). Relevanz-gewichtet über
   die T:modul:thema-Einträge; die Zuordnung Thema→Gebiet kommt aus THEMA_GEBIET. Rückgabefeld
   heißt jetzt `gebiete` (Schlüssel = Gebiet-Codes A1..B3). */
export interface BereitschaftTeil { score: number | null; ampel: Ampel; themen: number; antworten: number }
interface Summe { wsum: number; rsum: number; themen: number; antworten: number }
const leereSumme = (): Summe => ({ wsum: 0, rsum: 0, themen: 0, antworten: 0 });
function alsTeil(s: Summe): BereitschaftTeil {
  const score = s.rsum ? Math.round(s.wsum / s.rsum) : null;
  return { score, ampel: ampelFuer(score), themen: s.themen, antworten: s.antworten };
}
/** A27 (E084): `gewicht(modul, thema)` ersetzt die Themen-Relevanz – je Pruefungsteil aus der Wichtigkeit der Fragen
    (`wichtigkeit.ts` `bereitschaftsGewicht`); 0 heisst „zaehlt in diesem Teil nicht“. Ohne Funktion wie vorher. */
export function bereitschaft(
  statistik?: Statistik | null,
  gewicht?: ((modul: string, thema: string) => number) | null,
): { gebiete: Record<string, BereitschaftTeil>; gesamt: BereitschaftTeil } {
  const jeGebiet: Record<string, Summe> = {};
  const gesamt = leereSumme();
  for (const t of geuebteThemen(statistik)) {
    const rel = gewicht ? gewicht(t.modul, t.thema) : (THEMA_RELEVANZ[t.thema] || 2);
    if (!(rel > 0)) continue;                 // A27: im Teil nicht relevant
    const quote = t.richtig / t.gesamt * 100;
    const eigene = jeGebiet[t.gebiet] ?? (jeGebiet[t.gebiet] = leereSumme());
    for (const s of [eigene, gesamt]) {
      s.wsum += rel * quote; s.rsum += rel; s.themen += 1; s.antworten += t.gesamt;
    }
  }
  return {
    gebiete: Object.fromEntries(Object.entries(jeGebiet).map(([code, s]) => [code, alsTeil(s)])),
    gesamt: alsTeil(gesamt),
  };
}

/* ---------------- G3.2 #6: Adaptive Schwierigkeit JE THEMA ----------------
   Loest das globale Auf-/Abstufen samt Level-Dialog ab (Nutzer-Entscheid E3, 2026-07-19).
   Je Thema werden die Antworten in einem BLOCK gesammelt; sobald CONFIG.adaptivBlock
   Antworten vorliegen, wird ausgewertet und der Block GELEERT (kein gleitendes Fenster,
   also hoechstens eine Stufenaenderung je Block):
     alle Antworten richtig                         -> Stufe +1
     hoechstens CONFIG.adaptivAbSchwelle richtig    -> Stufe -1
     alles dazwischen                               -> Stufe bleibt
   Grenzen LEVEL_MIN..LEVEL_MAX. Schluessel = "modul|thema" (themaKey).
   Der MANUELLE Modus uebersteuert das Ganze im App-Code (S.levelModus).             */
export function themaKey(modul: unknown, thema: unknown): string { return String(modul) + "|" + String(thema); }
/* Aktuelle Stufe eines Themas. Unbekanntes Thema startet auf `start` (= globale S.level). */
export function themaStufe(levels: Record<string, unknown> | null | undefined, key: string, start?: unknown): number {
  const roh = (levels ?? {})[key];
  const v = (typeof roh === "number" && isFinite(roh)) ? roh : (typeof start === "number" && isFinite(start)) ? start : LEVEL_MIN;
  return Math.max(LEVEL_MIN, Math.min(LEVEL_MAX, Math.round(v)));
}
/* ⚠️ 2026-07-30: Die Blockgroesse haengt an der AKTUELLEN Stufe. Aus Stufe 1 genuegt eine
   richtige Antwort (adaptivBlockStufe1), ab Stufe 2 sind es zwei (adaptivBlock).
   Nutzer-Entscheid: "von 3 auf 2 senken mit der Ausnahme das man nur 1ne richtige braucht um
   aus anfaenger rauszukommen". Grund siehe CONFIG. */
export function blockFuerStufe(stufe: number): number {
  return stufe <= LEVEL_MIN ? CONFIG.adaptivBlockStufe1 : CONFIG.adaptivBlock;
}
/* Bucht eine Antwort und liefert die (ggf. angepasste) Stufe. Mutiert levels/track bewusst
   in-place, damit der Aufruf ohne Rueckschreiben auskommt. */
export function adaptivBuchen(
  levels: Record<string, unknown> | null | undefined, track: Record<string, boolean[]> | null | undefined,
  key: string, richtig: unknown, start?: unknown,
): { levels: Record<string, unknown>; track: Record<string, boolean[]>; stufe: number } {
  const lv = levels ?? {}; const tr = track ?? {};
  let stufe = themaStufe(lv, key, start);
  const block = blockFuerStufe(stufe);
  const a = tr[key] = tr[key] ?? [];
  a.push(!!richtig);
  if (a.length >= block) {
    const treffer = a.filter(Boolean).length;
    if (treffer >= block) stufe = Math.min(LEVEL_MAX, stufe + 1);
    else if (treffer <= CONFIG.adaptivAbSchwelle) stufe = Math.max(LEVEL_MIN, stufe - 1);
    tr[key] = [];
  }
  lv[key] = stufe;
  return { levels: lv, track: tr, stufe };
}

/* ---------------- Fehler-Deck (Spaced Repetition) ----------------
   deck: {id: {streak, due}}  due = Timestamp (ms)
   Intervalle: falsch -> +1 Tag; 1. richtig -> +3 Tage; 2. richtig -> +7 Tage;
   3. richtig in Folge -> Frage verlässt das Deck. Fehler -> Rückfall.
   (`TAG_MS` steht seit T1 in `tabellen/konfig.ts`.)   */
/* E3 (08.12.2026): `gut`/`gez` nur fuer Karten mit Wissenspunkt – gleich wie in `kern/stand.ts`. */
export interface DeckEintrag { streak: number; due: number; gut?: number; gez?: string[] }
export type Deck = Record<string, DeckEintrag>;
/* tage: optionales Erstintervall in Tagen. Ohne Angabe gilt CONFIG.fdTageFehler (= 1 Tag).
   ⚠️ 2026-07-30: Die Klausurvorbereitung (M09) uebergibt fdTageFehlerUnterricht = 0, damit eine
   falsch beantwortete Frage NOCH IN DERSELBEN SITZUNG zurueckkommt. Grund: Vor einer Klausur am
   naechsten Tag ist ein Erstintervall von 24 Stunden die falsche Einstellung – die Frage taucht
   dann erst am Pruefungsmorgen wieder auf. Fuer AP1 bleibt es bei 1 Tag (Spaced Repetition auf
   Monate), festgeschrieben durch tests/test_logik.js „FD: nicht sofort faellig". */
export function fdOnWrong(deck: Deck | null | undefined, id: string, now: number, tage?: unknown): Deck {
  const d = deck ?? {};
  const t = (typeof tage === "number") ? tage : CONFIG.fdTageFehler;
  d[id] = { streak: 0, due: now + t * TAG_MS };
  return d;
}
export function fdOnCorrect(deck: Deck | null | undefined, id: string, now: number): Deck {
  const d = deck ?? {};
  const e = d[id];
  if (!e) return d;
  e.streak = (e.streak || 0) + 1;
  if (e.streak >= CONFIG.fdStreakWeg) { delete d[id]; return d; }
  e.due = now + (e.streak === 1 ? CONFIG.fdTageStreak1 : CONFIG.fdTageStreakRest) * TAG_MS;
  return d;
}
export function fdDue(deck: Deck | null | undefined, now: number): string[] {
  const d = deck ?? {};
  return Object.entries(d).filter(([, e]) => e.due <= now).map(([id]) => id);
}

/* ---------------- Tagesziel (Datums-Schlüssel) ---------------- */
export function dayKey(ts: number | string | Date): string {
  const d = new Date(ts);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
