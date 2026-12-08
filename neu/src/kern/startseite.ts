/* ============================================================================
   DIE STARTSEITE — was sie zeigt, gerechnet ohne Oberfläche (Etappe N22)

   Vorbild `sStart` (app_seiten.js): Kachelmenü und „Dein Stand".
   ⛔⛔ JEDE ZAHL IST GEMESSEN (Lehre N8, Nutzer-Entscheid 17.09.2026):
      * Badges nur, wo sie etwas zählen: fällige Karten, markierte Fragen,
        „heute offen" bei der Tagesserie. Die festen „NEU"-Badges der alten App
        entfallen, die Unterricht-Kachel kommt erst mit N28.
      * Was es nicht gibt, steht nicht da: keine Trefferquote ohne Antwort
        (die alte App zeigt dort „0 %"), keine letzte Simulation ohne Lauf.
   ============================================================================ */
import { TAG_MS } from "./tabellen/konfig.ts";
import { GEBIETE } from "./tabellen/gebiete.ts";
import type { Lernstand } from "./stand";
import type { Frage } from "@/daten/typen";
import type { Bereich } from "./route";
import { kennzahlen, bereitschaftJeTeil } from "./kennzahlen";
import { imTeil, teilAus } from "./wichtigkeit.ts";
import { markierteIds } from "./markiert";
import { schwaechstesGebietMitDaten, serieHeuteErledigt } from "./tagesserie";
import { abkuerzungenFrei } from "./glossar";
import { dayKey, gebietName, statProGebiet } from "./lernen.ts";

export interface Kachel {
  ziel: Bereich;
  titel: string;
  sub: string;
  badge?: string;
  hero?: boolean;
}

/** Zahl der markierten Fragen. Ohne Pool zaehlen alle Kennungen, mit Pool nur die, die es noch gibt. */
function markiertZahl(stand: Lernstand, alle: readonly Frage[] | null): number {
  if (!alle) return Object.keys(stand.markiert).length;
  const byId: Record<string, Frage> = {};
  for (const f of alle) byId[f.id] = f;
  return markierteIds(stand, (id) => byId[id]).length;
}

function serienKachel(stand: Lernstand, alle: readonly Frage[] | null, jetzt: number): Kachel {
  const heuteSerie = serieHeuteErledigt(stand, jetzt);
  const sg = alle ? schwaechstesGebietMitDaten(stand, alle) : null;
  const gebiet = sg?.mitDaten ? gebietName(sg.gebiet) : null;
  /* A66: ohne Daten keine Schwaeche behaupten – dann nur „gemischte Fragen“ (das Gebiet waehlt die Serie trotzdem). */
  const ohneDaten = sg !== null && !sg.mitDaten;
  return {
    ziel: "serie", titel: ohneDaten ? "Tagesserie: 5 Fragen zum Start" : "Tagesserie: schwächstes Gebiet",
    sub: (ohneDaten ? "5 Fragen zum Einstieg – sobald Daten da sind, zielt die Serie auf deine größte Schwäche."
      : (gebiet ? `${gebiet} – 5` : "5") + " Fragen gegen deine größte Schwäche.") + (heuteSerie ? " Heute schon absolviert." : ""),
    ...(heuteSerie ? {} : { badge: "heute offen" }),
  };
}

/** Die Kacheln in der Reihenfolge der alten App (ohne Unterricht).
    N38 P1 (E63): `alle === null` heisst „Pool noch nicht da" – dann steht nur, was ohne ihn stimmt:
    kein Gebietsname in der Tagesserie, die Markiert-Kachel ohne Zahl (ob die IDs noch im Pool
    stehen, weiss erst der Pool). ⛔ Nicht mit `[]` rufen: das waere ein leerer Pool, kein fehlender. */
/** Der Pool als Nachschlag fuer `kennzahlen` – `null`, solange er fehlt (leer zaehlt als fehlend). */
function nachIdAus(alle: readonly Frage[] | null): ((id: string) => Frage | undefined) | null {
  if (!alle || !alle.length) return null;
  const m = new Map(alle.map((f) => [f.id, f]));
  return (id) => m.get(id);
}

export function kacheln(stand: Lernstand, alle: readonly Frage[] | null, jetzt: number): Kachel[] {
  const k = kennzahlen(stand, jetzt, nachIdAus(alle));
  const markiert = markiertZahl(stand, alle);

  const liste: Kachel[] = [
    { ziel: "ueben", hero: true, titel: "Üben", sub: "Adaptives Training über alle Themen – mit Fehler-Deck-Einstreuung." },
    serienKachel(stand, alle, jetzt),
    ...(markiert > 0
      ? [{ ziel: "markiert" as const, titel: "Markiert ★", sub: "Deine per ★ markierten Fragen gezielt wiederholen.", ...(alle ? { badge: String(markiert) } : {}) }]
      : []),
    {
      ziel: "fd", titel: "Fehler-Deck", sub: "Wiedervorlage falsch beantworteter Fragen (1/3/7-Tage-Rhythmus).",
      ...(k.faellig ? { badge: String(k.faellig) } : {}),
    },
    { ziel: "sim", titel: "Prüfungssimulation", sub: "AP1-Format: 4 Aufgaben, 100 Punkte, auf Zeit – inkl. Fallaufgaben." },
    { ziel: "gen", titel: "Rechen-Generator", sub: "Übertragungszeit, Subnetting, Zahlensysteme, Datenmengen – immer neue Werte." },
    { ziel: "netzplan", titel: "Netzplan-Training", sub: "Interaktive Netzpläne: FAZ, FEZ, SAZ, SEZ und Puffer selbst eintragen." },
    { ziel: "gantt", titel: "Gantt-Training", sub: "Balkenplan/Terminplanung: Start- und End-Tage selbst bestimmen – mit kritischem Pfad." },
    {
      ziel: "glossar", titel: "Glossar",
      sub: "Begriffslexikon aus allen Erklär-Fragen." + (abkuerzungenFrei(stand) ? " Jetzt auch mit IT-Abkürzungs-Lexikon." : ""),
    },
    { ziel: "spickzettel", titel: "Spickzettel", sub: "Formeln & Zusammenfassungen aller Module." },
    { ziel: "stat", titel: "Statistik", sub: "Stärken, Schwächen und Verlauf im Detail." },
    { ziel: "einst", titel: "Einstellungen", sub: "Tagesziel, Prüfungsdatum, Prüfungsteil, Meldungen." },
  ];
  return liste;
}

export interface StandZeile {
  /** A27 (E084): Bereitschaft je Pruefungsteil – nur der eingestellte Teil („beide“: AP1 und AP2), nur Teile
      mit Daten. Leer heisst: noch nichts beantwortet. */
  bereitschaft: Array<{ teil: "AP1" | "AP2"; score: number; ampel: string }>;
  heute: number;
  tagesziel: number;
  quote: number | null;
  /** Faellige Karten, die Ueben ziehen kann – `null` ohne Pool (dann steht die Zahl nicht da). */
  faellig: number | null;
  /** Prozent der letzten Simulation — null, wenn es keine gab. */
  letzteSimulation: number | null;
}

export function standZeile(stand: Lernstand, jetzt: number, fragen: readonly Frage[] = []): StandZeile {
  const k = kennzahlen(stand, jetzt, nachIdAus(fragen));
  const jeTeil = bereitschaftJeTeil(stand, fragen);
  const teil = teilAus(stand.uebenAP);
  const b: StandZeile["bereitschaft"] = [];
  for (const [name, schluessel] of [["AP1", "ap1"], ["AP2", "ap2"]] as const) {
    const g = jeTeil[schluessel].gesamt;
    if ((teil === "beide" || teil === schluessel) && g.score !== null) b.push({ teil: name, score: g.score, ampel: g.ampel });
  }
  const hist = stand.simHistorie || [];
  const letzte = hist.at(-1)?.prozent;
  return {
    bereitschaft: b,
    heute: k.heute,
    tagesziel: k.tagesziel,
    quote: k.quote,
    faellig: k.faellig,
    letzteSimulation: typeof letzte === "number" ? letzte : null,
  };
}

/** Die letzten 14 Tage, ältester zuerst (alte App: `dailyCounts`, `L.dayKey`). */
export function aktivitaet14(stand: Lernstand, jetzt: number): Array<{ tag: string; anzahl: number }> {
  const tage = stand.dailyCounts || {};
  const out: Array<{ tag: string; anzahl: number }> = [];
  for (let d = 13; d >= 0; d--) {
    const tag = dayKey(jetzt - d * TAG_MS);
    out.push({ tag, anzahl: tage[tag] || 0 });
  }
  return out;
}

/** Trefferquote je Gebiet, roh (`L.statProGebiet`) — ohne M9.
    `null` heißt: in diesem Gebiet ist noch nichts beantwortet. */
export function quoteJeGebiet(stand: Lernstand): Array<{ code: string; name: string; richtig: number; gesamt: number; quote: number | null }> {
  const spg = statProGebiet(stand.statistik);
  return GEBIETE
    .filter(([code]) => code !== "M9")
    .map(([code, name]) => {
      const e = spg[code];
      return {
        code, name,
        richtig: e ? e.richtig : 0,
        gesamt: e ? e.gesamt : 0,
        quote: e && e.gesamt ? Math.round((e.richtig / e.gesamt) * 100) : null,
      };
    });
}

/** Pool-Zeile der Startseite. Teilfilter-Rest (Nutzer-Entscheid 08.12.2026 „A: Zeile bleibt“): gezaehlt nach
    der Teil-Regel von Ueben (`wichtigkeit.ts` `imTeil`, M09 nie) statt nach `pruefungsteil`. `ap1` = im Teil AP1,
    `ap2` = AP2-Zusatz (im Teil AP2, nicht in AP1), `gesamt` = Pool ohne M09. Gemessen 08.12.: 1453/1197/256,
    gleich wie vorher. Eine Frage in keinem Teil zaehlt nur in `gesamt`. */
export function poolZahlen(alle: readonly Frage[]): { gesamt: number; ap1: number; ap2: number } {
  let gesamt = 0, ap1 = 0, ap2 = 0;
  for (const f of alle) {
    if (f.modul === "M09") continue;
    gesamt++;
    if (imTeil(f, "ap1")) ap1++;
    else if (imTeil(f, "ap2")) ap2++;
  }
  return { gesamt, ap1, ap2 };
}
