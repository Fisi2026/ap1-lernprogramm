/* ============================================================================
   WELCHE FRAGEN KOMMEN UEBERHAUPT IN FRAGE?

   Vor dem Ziehen steht das Filtern. Die alte App tut das in drei Stufen, und
   jede hat einen eigenen Grund:

     1. `uebenPasst`  — Pruefungsteil-Filter der UEBEN-Auswahl (AP1 / AP2 / beide).
        ⚠️ Seit dem Teilfilter-Audit (07.12.2026) richten sich ALLE Uebungswege nach `uebenPasst`
           (Tagesserie, Markiert, faellige Fehler-Deck-Zahl); `passtAP` (`inklAP2`) gibt es nur noch
           in `referenz/`. Die Simulation ist AP1-Format und nimmt fest `imTeil(f, "ap1")`
           (`pruefung.ts`). M09 ist ueberall ausgeschlossen.
     2. `themaGewaehlt` — ganze Gebiete ODER einzelne Feinthemen. Nichts gewaehlt
        heisst alles. Dazu der Schwerpunkt "Wirtschaft", der UND-verknuepft wirkt.
     3. `aufStufeFiltern` — die adaptive Stufe, JE THEMA.

   ⛔ ZU 3 GEHOERT EIN NUTZER-ENTSCHEID VOM 09.09.2026, DER NICHT VERLOREN GEHEN
      DARF ("Nachbarstufe bei Knappheit"): hat ein Thema auf seiner Stufe weniger
      als `CONFIG.stufeMinKandidaten` Fragen, rueckt die Stufe DARUNTER nach —
      je Thema gemessen, nie global, nie nach oben.
   ⛔ UND: KEIN RUECKFALL JE THEMA. Hat ein Thema auf seiner Stufe gar nichts,
      bleibt es draussen. Ein Rueckfall je Gruppe wuerde im Grundzustand Themen
      OHNE Stufe-1-Frage mit ihren hoeheren Stufen hereinholen — `test_adaptiv`
      der alten App hat genau das sofort gemeldet.
   ============================================================================ */
import { CONFIG } from "./tabellen/konfig.ts";
import type { Lernstand } from "./stand";
import type { Frage } from "@/daten/typen";
import { gebietFuer, themaKey, themaStufe } from "./lernen.ts";
import { istGekonnt } from "./gekonnt.ts";
import { imTeil, teilAus } from "./wichtigkeit.ts";

/** Aus app_pool.js — der AP1-Querschnitt "Wirtschaft", quer ueber vier Module.
    ⚠️ Abgeschrieben, und deshalb in `auswahl.gleichheit.test.ts` Eintrag fuer
       Eintrag gegen die Liste der alten App gehalten. */
export const WIRTSCHAFT_THEMEN: ReadonlyArray<readonly [string, string]> = [
  ["M01", "Machbarkeit & Kalkulation"],
  ["M02", "Marktformen & Marktsituation"],
  ["M02", "Bezugskalkulation & Skonto"],
  ["M02", "Nutzwertanalyse"],
  ["M02", "Bedarfsanalyse & Marktforschung"],
  ["M02", "Vertriebsformen"],
  ["M03", "Wirtschaftlichkeit & TCO"],
  ["M07", "Vertragsarten"],
  ["M07", "Vertragsstörungen & Mängel"],
  ["M07", "SLA & Servicevertrag"],
  ["M07", "Unternehmensziele & Leitbild"],
  ["M07", "Aufbauorganisation & Vollmachten"],
  ["M07", "Soll-Ist & Nachkalkulation"],
];

export function istWirtschaft(f: Frage): boolean {
  if (!f) return false;
  return istWirtschaftsThema(f.modul, f.thema);
}

/** Dasselbe fuer Modul + Thema (Zufallsaufgaben tragen keine Frage, `kern/generator.ts` `arten`). */
export function istWirtschaftsThema(modul: unknown, thema: unknown): boolean {
  return WIRTSCHAFT_THEMEN.some(([m, t]) => m === modul && t === thema);
}

/** M09 ist der Klausur-Pool und gehoert NIE in die allgemeine Zufallsauswahl. */
export function istUnterrichtsFrage(f: Frage): boolean {
  return !!f && f.modul === "M09";
}

/** N28/E47: wie viele Fragen der Klausurvorbereitung im Pool stehen. Der Schirm `unterricht`
    zeigt diese Zahl und sagt bei 0 selbst, dass kein Stoff da ist (kein stiller leerer Schirm). */
export function unterrichtsBestand(fragen: readonly Frage[]): number {
  return fragen.filter(istUnterrichtsFrage).length;
}

export function uebenPasst(stand: Pick<Lernstand, "uebenAP">, f: Frage): boolean {
  if (!f || istUnterrichtsFrage(f)) return false;
  /* A27 (E084): bewertete Fragen ueber ihre Wichtigkeit im Teil (0 = nie), unbewertete wie vorher ueber
     `pruefungsteil` – die Regel steht in `wichtigkeit.ts` `imTeil`. */
  return imTeil(f, teilAus(stand.uebenAP));
}

/** E1 „Geführter Einstieg“ (Nutzer-Entscheid 07.12.2026, docs/plaene/PLAN_UEBEN_EINSTIEG.md): die Auswahl ist
    eine ODER-Menge – Gebiet ∈ `gebiete` ∨ „Modul|Thema“ ∈ `themen` ∨ (`wirtschaftNur` ∧ Wirtschaftsthema).
    Nichts gewaehlt heisst alles. ⛔ Abweichung von der alten App: dort war `wirtschaftNur` ein UND-Schwerpunkt
    (`themaGewaehlt` ∧ Wirtschaft). Fuer jeden Stand, den der Neubau bisher schrieb, ist das gleich (der Reiter
    „Wirtschaft (AP1)“ setzte `gebiete`/`themen` leer) – deshalb kein neues Format und keine Migration.
    Der Pruefungsteil ist NICHT Teil dieser Funktion: das ist `uebenPasst`. */
export function inAuswahl(stand: Pick<Lernstand, "gebiete" | "themen" | "wirtschaftNur">, f: Frage): boolean {
  const g = stand.gebiete || [];
  const th = stand.themen || [];
  if (!g.length && !th.length && !stand.wirtschaftNur) return true;
  const gb = f.gebiet ?? gebietFuer(f);
  if (gb && g.indexOf(gb) >= 0) return true;
  if (th.indexOf(f.modul + "|" + f.thema) >= 0) return true;
  return stand.wirtschaftNur && istWirtschaft(f);
}

/** Was Üben zieht und einstreut: Pruefungsteil UND Auswahl (E1). Auch das Fehler-Deck in `ziehen.ts` nimmt das. */
export function uebenUndAuswahl(stand: Pick<Lernstand, "uebenAP" | "gebiete" | "themen" | "wirtschaftNur">, f: Frage): boolean {
  return uebenPasst(stand, f) && inAuswahl(stand, f);
}

export function themaGewaehlt(stand: Lernstand, f: Frage): boolean {
  const g = stand.gebiete || [];
  const th = stand.themen || [];
  if (!g.length && !th.length) return true;
  const gb = f.gebiet ?? (gebietFuer ? gebietFuer(f) : undefined);
  if (gb && g.indexOf(gb) >= 0) return true;
  return th.indexOf(f.modul + "|" + f.thema) >= 0;
}

/** Die Stufe, auf der ein Thema gerade steht. Im Modus "manuell" uebersteuert
    der Lerner mit der globalen Stufe. */
export function stufeFuer(stand: Lernstand, f: Frage): number {
  if (stand.levelModus !== "auto") return Math.min(4, Math.max(1, stand.level));   // CR2: eine fremde Datei darf jede Zahl bringen
  return themaStufe(
    stand.themaLevel,
    themaKey(f.modul, f.thema),
    stand.level,
  );
}

/** A130 R5 (ZI V5, PLAN_BEWERTUNG Abschnitt 3): Stufe weich. Zieht dieser Zug eine Stufe tiefer? Anteil 1 − p
    (`CONFIG.stufeAnteil`), ohne eigenen Zufall: der Zaehlerstand laeuft ueber die Weyl-Folge frac(z · φ), die
    gleichverteilt ist und keine feste Periode hat – sie faellt also nicht dauerhaft auf die Plaetze von Fehler-Deck
    (`% 5`) oder Generator (`% 4`). Deterministisch, damit `kandidaten` ohne Zufallsquelle bleibt (die Aufrufer –
    `ziehen.ts`, `serie.ts`, `useZiehung.ts` – reichen keine hinein). */
export function stufeTiefer(zaehler: number): boolean {
  const u = (zaehler * 0.6180339887498949) % 1;
  return u >= CONFIG.stufeAnteil;
}

/** `tiefer` (A130 R5): jedes Thema eine Stufe tiefer (nie unter 1), dann wie sonst mit `minN` aufgefuellt –
    genau das Modell, das die Sim gerechnet hat (`docs/bewertung/2026-12-09_sim_a130.md`, p 0,7 / minN 3; gesetzt 0,85 laut Nutzer-Entscheid). */
export function aufStufeFiltern(stand: Lernstand, menge: readonly Frage[], tiefer = false): Frage[] {
  const minN = CONFIG.stufeMinKandidaten;
  const proThema = new Map<string, Frage[]>();
  for (const f of menge) {
    const k = f.modul + "|" + f.thema;
    const liste = proThema.get(k);
    if (liste) liste.push(f);
    else proThema.set(k, [f]);
  }
  const out: Frage[] = [];
  for (const gruppe of proThema.values()) {
    const eigene = stufeFuer(stand, gruppe[0]!);   // haengt am Thema, in der Gruppe also gleich
    const genommen = tiefer ? stufeAbwaerts(gruppe, Math.max(1, eigene - 1), minN) : [];
    /* Leer eine Stufe tiefer (pruefer F2): zurueck auf die EIGENE Stufe – nicht auf alle Stufen bis 4. */
    out.push(...(genommen.length ? genommen : stufeAbwaerts(gruppe, eigene, minN)));
  }
  return out.length ? out : [...menge];
}

/** Die Fragen der Gruppe auf `stufe`, mit tieferen Stufen aufgefuellt, bis es `minN` sind. */
function stufeAbwaerts(gruppe: readonly Frage[], stufe: number, minN: number): Frage[] {
  let genommen = gruppe.filter((f) => f.schwierigkeit === stufe);
  for (let s = stufe - 1; s >= 1 && genommen.length < minN; s--) {
    genommen = genommen.concat(gruppe.filter((f) => f.schwierigkeit === s));
  }
  return genommen;
}

export function kandidaten(stand: Lernstand, alle: readonly Frage[]): string[] {
  /* „Kann ich schon“ (25.11.2026, kern/gekonnt.ts): VOR dem Stufenfilter raus, damit die
     Nachbarstufe bei Knappheit an den Fragen misst, die wirklich noch kommen koennen. */
  const pool = alle.filter(
    (f) => uebenUndAuswahl(stand, f) && !istGekonnt(stand, f.id),
  );
  /* A130 R5: nur im Modus „auto“ – wer die Stufe von Hand waehlt, bekommt genau sie. */
  const tiefer = stand.levelModus === "auto" && stufeTiefer(stand.uebenZaehler + 1);
  return aufStufeFiltern(stand, pool, tiefer).map((f) => f.id);
}

/** Der Typ, an dem sich die Wiederholungssperre orientiert — bei `bild` der
    unterTyp, genau wie `typVon` in app_util.js. */
export function typVon(f: Frage): string {
  return f.typ === "bild" ? (f.unterTyp || "mc") : f.typ;
}

/** Runde 426 (Typanalyse R2-2): die Antwortformen, die die echte AP1 prueft – Text mit Punkteliste, Tabelle,
    Rechenweg, Rechentabelle, Diagramm, Netzplan, Lueckentext, Schreibtischtest, Gantt, Code. Reine Auswahlformen
    (mc, mehrfach, dropdown …) kommen dort nicht vor; sie stellen aber zwei Drittel des Pools. */
const PRUEFFORMEN: ReadonlySet<string> = new Set([
  "felder", "rechenweg", "kalkulation", "diagramm", "netzplan", "lueckentext", "trace", "gantt", "code",
]);
/** Weg B (Runde 426): Anteil der Regelfall-Zuege, die mit dem Schalter „Prüfungsform“ nur aus Pruefformen ziehen.
    0.5 = jeder zweite Zug (gemessen: 1 = nur Pruefformen wiederholt auf Stufe 1 fast jede Frage). Ohne eigenen Zufall wie `stufeTiefer`, aber mit √2 statt φ – sonst fielen beide auf
    dieselben Zuege. */
export const PRUEFFORM_ANTEIL = 0.5;
export function nurPruefform(stand: Pick<Lernstand, "pruefungsform">, zaehler: number): boolean {
  if (!stand.pruefungsform) return false;
  return (zaehler * 0.41421356237309515) % 1 < PRUEFFORM_ANTEIL;
}
export function istPruefform(f: Frage): boolean {
  if (f.typ === "freitext" || f.typ === "erklaeren") return !!f.punkteliste;
  return PRUEFFORMEN.has(typVon(f));
}

/** Runde 426 Weg B: auf einem Pruefform-Zug die Pruefformen unter den Kandidaten – NACH dem Stufenfilter (pruefer F2:
    sonst holte der Rueckfall von `aufStufeFiltern` Stufen ueber der eigenen). `null` = kein Pruefform-Zug oder keine
    Pruefform da; dann zieht der Zug wie ohne Schalter. Die Teilmenge ist ein eigenes Teil-Deck (`ziehen.ts`). */
export function pruefformTeil(
  stand: Lernstand, ids: readonly string[], nachId: (id: string) => Frage | undefined,
): string[] | null {
  if (!nurPruefform(stand, stand.uebenZaehler + 1)) return null;
  const p = ids.filter((id) => {
    const f = nachId(id);
    return !!f && istPruefform(f);
  });
  return p.length ? p : null;
}

/** Kandidaten ohne direkte Typ-Wiederholung — wenn das ueberhaupt geht. */
export function kandidatenMitTypWechsel(
  stand: Lernstand,
  alle: readonly Frage[],
  nachId: (id: string) => Frage | undefined,
): string[] {
  const ids = kandidaten(stand, alle);
  if (!stand.lastTyp) return ids;
  const anders = ids.filter((id) => {
    const f = nachId(id);
    return f && typVon(f) !== stand.lastTyp;
  });
  return anders.length ? anders : ids;
}

/** WiSo-Befund (07.12.2026, v2.14.21): die Reiterzahlen in Üben zaehlen nur, was im Pruefungsteil der
    Einstellung wirklich gezogen werden kann (`uebenPasst`; M09 faellt dort schon raus). Vorher zaehlte der
    Reiter den ganzen Pool – „B3 WiSo 91“ bei Pruefungsteil AP1, und die Karte sagte dann „keine Frage“.
    `gebiete` = Zahl je Gebiet, `wirtschaft` = der AP1-Querschnitt `WIRTSCHAFT_THEMEN`. */
export function uebenBestand(stand: Pick<Lernstand, "uebenAP" | "gekonnt">, alle: readonly Frage[]): {
  gebiete: Record<string, number>; themen: Record<string, number>; wirtschaft: number; gesamt: number;
} {
  const gebiete: Record<string, number> = {};
  /* E1: auch je „Modul|Thema“ – der Einstieg zeigt die Zahl je Thema, und `gesamt` fuer „Alles im Teil“. */
  const themen: Record<string, number> = {};
  let wirtschaft = 0;
  let gesamt = 0;
  for (const f of alle) {
    /* pruefer 07.12. (Leitung): „Kann ich schon“ zieht `kandidaten` ab – die Zahl also auch. */
    if (!uebenPasst(stand, f) || istGekonnt(stand, f.id)) continue;
    const gb = f.gebiet ?? gebietFuer(f);
    if (gb) gebiete[gb] = (gebiete[gb] ?? 0) + 1;
    const tk = f.modul + "|" + f.thema;
    themen[tk] = (themen[tk] ?? 0) + 1;
    if (istWirtschaft(f)) wirtschaft++;
    gesamt++;
  }
  return { gebiete, themen, wirtschaft, gesamt };
}

/** Ist die Auswahl NUR wegen des Pruefungsteils leer? Dann der Teil, in dem ihre Fragen stehen
    („ap1“/„ap2“), sonst `null`. Gemessen ohne „Kann ich schon“ und ohne Stufe: der Hinweis spricht vom
    Teil, und eine ganz gekonnte Auswahl ist kein Teil-Problem. */
export function leerWegenTeil(stand: Lernstand, alle: readonly Frage[]): "ap1" | "ap2" | null {
  const teil = teilAus(stand.uebenAP);
  if (teil === "beide") return null;
  const gewaehlt = (f: Frage) => !istUnterrichtsFrage(f) && inAuswahl(stand, f);
  let anderswo = false;
  for (const f of alle) {
    /* gekonnte Fragen kommen in keinem Teil – sonst verspraeche der Knopf Fragen, die nicht kommen (pruefer 07.12.). */
    if (!gewaehlt(f) || istGekonnt(stand, f.id)) continue;
    if (imTeil(f, teil)) return null;
    if (imTeil(f, "beide")) anderswo = true;
  }
  return anderswo ? (teil === "ap1" ? "ap2" : "ap1") : null;
}
