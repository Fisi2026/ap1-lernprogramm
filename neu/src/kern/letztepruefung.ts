/* U2 (Nutzer-Entscheid 25.12.2026, Nr. 13): die zuletzt abgegebene Pruefung bleibt im Lernstand und laesst sich nacharbeiten.
   Gespeichert sind die GESTELLTEN Fragen, nicht nur die Kennungen: Ihre Zahlen sind beim Start gewuerfelt, und nach einem
   Update kann eine Frage anders lauten als die beantwortete. Es liegt immer nur eine Pruefung da.
   Punkte und Note rechnet `werteNeu` (`simablauf.ts`) neu, hier steht keine zweite Bewertung. */
import { INHALT, type Lernstand } from "./stand.ts";
import type { SimKarte } from "@/daten/typen";
import { aufgabeVon, istFallTeil, istSimKarte, jeAufgabe, wartet, type DeckSpur, type Selbst } from "./simulation.ts";
import { werteNeu, type Auswertung } from "./simablauf.ts";
import { istEndlich, istObjekt, istText, istZahl, listeVon, oderNull, tabelleVon } from "./pruefe.ts";
import { themaKey } from "./lernen.ts";
import { kurzZiel } from "./kurzziel.ts";

type Gebucht = Auswertung & { platz: number };

/** Nach dem Buchen der Abgabe: der letzte Eintrag im Verlauf ist diese Pruefung. */
export function merkeLetzte(stand: Lernstand, a: Auswertung): Lernstand {
  return { ...stand, letztePruefung: alsAblage({ ...a, platz: stand.simHistorie.length - 1 }) };
}

/** Nach einer Selbstbewertung oder Bestaetigung. Hat ein anderer Tab inzwischen eine neuere Pruefung abgelegt, bleibt diese. */
export function zieheLetzteNach(stand: Lernstand, a: Auswertung): Lernstand {
  const alt = stand.letztePruefung;
  if (!alt || a.platz === undefined || alt.platz !== a.platz || alt.zeitSek !== a.zeitSek) return stand;
  return { ...stand, letztePruefung: alsAblage({ ...a, platz: a.platz }) };
}

const alsAblage = ({ fragen, antworten, selbst, punkte, zeitSek, platz, deckSpur, zeiten, dauerMin }: Gebucht): Record<string, unknown> =>
  ({ fragen, antworten, selbst, punkte, zeitSek, platz, ...(deckSpur && { deckSpur }), ...(zeiten && { zeiten, dauerMin }) });

const istKarte = (f: unknown): f is SimKarte => istObjekt(f) && istText(f.id) && istSimKarte({ ...f, id: f.id });

function liesSelbst(x: unknown): Selbst {
  const aus: Selbst = {};
  if (istObjekt(x)) for (const [k, w] of Object.entries(x)) if (w === 0 || w === 0.5 || w === 1) aus[Number(k)] = w;
  return aus;
}

type Karte = Lernstand["fehlerDeck"][string];
const istDeckKarte = (x: unknown): x is Karte => INHALT.fehlerDeck?.(x) === true;
/** S4: ohne die Spur liesse sich ein Fehlklick nach dem Neuladen nicht mehr zuruecknehmen. */
const istSpur = (x: unknown): x is DeckSpur => istObjekt(x) && oderNull(istDeckKarte)(x.davor) && oderNull(istDeckKarte)(x.danach);

/** Das Bild einer Frage aus dem Bestand; `undefined`, wenn sie keins hat oder es sie nicht (mehr) gibt. */
export type BildVon = (id: string) => unknown;

/** Z2: Ein Lernstand kann aus einer fremden Datei kommen, und Bilder werden als HTML gezeichnet. Darum gilt nur das Bild aus dem Bestand. */
function mitEigenemBild(f: SimKarte, bildVon: BildVon): SimKarte {
  if (!("svg" in f)) return f;
  const svg = bildVon(f.id);
  return svg === f.svg ? f : { ...f, svg: istText(svg) ? svg : "" };
}

/** Die abgelegte Pruefung als Auswertung – `null`, wenn keine da ist, sie nicht lesbar ist oder nicht zum Verlauf passt. */
export function liesLetzte(stand: Pick<Lernstand, "letztePruefung" | "simHistorie">, bildVon: BildVon): Gebucht | null {
  const l = stand.letztePruefung;
  if (!l || !istZahl(l.platz) || !istZahl(l.zeitSek) || !istObjekt(l.antworten)) return null;
  const fragen = listeVon(l.fragen, istKarte)?.map((f) => mitEigenemBild(f, bildVon));
  const punkte = listeVon(l.punkte, istZahl);
  if (!fragen?.length || !punkte || stand.simHistorie[l.platz]?.zeitSek !== l.zeitSek) return null;
  const a = { fragen, antworten: { ...l.antworten }, punkte };
  const selbst = liesSelbst(l.selbst);
  const zeiten = listeVon(l.zeiten, istEndlich);
  const zeit = zeiten?.length === fragen.length && istEndlich(l.dauerMin) ? { zeiten, dauerMin: l.dauerMin } : {};
  return { ...a, selbst, zeitSek: l.zeitSek, platz: l.platz, deckSpur: tabelleVon(l.deckSpur, istSpur), ...zeit, ...werteNeu(a, selbst) };
}

/** Z2: Wovon eine Bewertung nach der Abgabe ausgeht. Ein anderer Tab kann dieselbe Pruefung inzwischen weiter bewertet haben, dann gilt der
    Lernstand. Fehlt sie dort (Speicher voll) oder ist es eine andere, bleibt es bei der Auswertung im Schirm. Die Fragen sind dieselben. */
export function neuesterStand(stand: Lernstand, a: Auswertung, bildVon: BildVon): Auswertung {
  const l = liesLetzte(stand, bildVon);
  return l && l.platz === a.platz && l.zeitSek === a.zeitSek && l.fragen.length === a.fragen.length ? { ...l, fragen: a.fragen } : a;
}

/* ---------------------------------------------------------------- Wo die Punkte blieben */

export interface Verlust {
  /** `<modul>|<thema>`, bei einer Fallaufgabe `FALL|<Titel>`. */
  key: string;
  fall: boolean;
  /** Kennung der Fallaufgabe (`FALL-03`), für den Sprung hinein (N2). */
  fallId: string | null;
  titel: string;
  /** Verlorene Punkte, auf eine Dezimale. */
  punkte: number;
  /** Adresse der passenden Kurzseite (`03/osi-modell-und-protokolle`). */
  kurz: string | null;
}

/** So viele Themen zeigt der Kasten. */
const VERLUST_THEMEN = 3;

/** Die Themen mit den meisten verlorenen Punkten, das groesste zuerst. Eine Frage ist so viel wert wie ihre Aufgabe geteilt durch
    deren Fragen (`aufgabenPunkte`). Was noch auf den Lerner wartet, zaehlt nicht als verloren. Die Teile einer Fallaufgabe
    gehoeren zusammen: Ihr Thema gibt es beim Üben oft nicht. */
export function verluste(a: Pick<Auswertung, "fragen" | "antworten" | "selbst" | "teil" | "punkte">, hoechstens = VERLUST_THEMEN): Verlust[] {
  const wert = new Map(jeAufgabe(a.fragen, a.teil, a.punkte).map((e) => [e.aufgabe.nr - 1, e.maxPunkte / e.gesamt]));
  const je = new Map<string, Verlust>();
  a.fragen.forEach((f, i) => {
    if (wartet(f, i, a.selbst, a.antworten)) return;
    const fall = istFallTeil(f);
    const titel = fall && typeof f.fallTitel === "string" ? f.fallTitel : f.thema;
    const key = fall ? `FALL|${titel}` : themaKey(f.modul, f.thema);
    const v = je.get(key) ?? { key, fall, fallId: fall ? f.id.replace(/-t\d+$/, "") : null, titel, punkte: 0, kurz: kurzZiel(f.modul, f.thema) };
    v.punkte += (wert.get(aufgabeVon(f)) ?? 0) * (1 - (a.teil[i] ?? 0));
    je.set(key, v);
  });
  for (const v of je.values()) v.punkte = Math.round(v.punkte * 10) / 10;
  return [...je.values()].filter((v) => v.punkte > 0)
    .toSorted((x, y) => y.punkte - x.punkte || x.key.localeCompare(y.key, "de")).slice(0, hoechstens);
}
