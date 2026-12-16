/* ============================================================================
   Bestand laden — direkt aus pool/, der einzigen Quelle.
   ⛔ NICHT aus fragen.js: das ist ein Bauergebnis. Wer das Bauergebnis liest,
      merkt nicht, wenn der Bau schiefgeht. Genau dafuer gibt es in check.sh
      den Drift-Waechter "fragen.js == pool-Build" (beide entfielen mit N29 Teil 2).
   Die Gegenprobe (gleiche Menge, gleiche IDs) laeuft als eigener Test, nicht hier.
   ============================================================================ */
import type { Frage } from "./typen";
import { FRAGETYPEN, GEBIETE } from "./typen";

import { setzeFaelle } from "./faelle";
import { istObjekt } from "../kern/pruefe.ts";
import { setzeNeutypen } from "../kern/neutypen/register.ts";

/* N32/E31: der Pool kommt als EIGENER Chunk (`pooldaten.ts`), geladen von
   `ladePool()`. Seit N38 P1 (E63) zeichnet die App SOFORT; Schirme, die Fragen
   brauchen, warten ueber `poolStatus()`/`abonnierePool()` (`huelle/usePool.ts`).
   ⛔⛔ DESHALB DARF KEIN MODUL `FRAGEN` BEIM LADEN LESEN – nur beim Aufruf.
      Vor `ladePool()` ist die Liste LEER, und eine Schleife auf Modulebene
      saehe still einen leeren Pool. Der Waechter `modulebene.test.ts` meldet
      jede solche Stelle. `FRAGEN` ist eine lebende Bindung (`export let`):
      wer sie beim Aufruf liest, sieht den geladenen Pool. */

const GEBIET_IDS: readonly string[] = GEBIETE.map((g) => g.id);

function istFrage(x: unknown, quelle: string): x is Frage {
  if (!istObjekt(x)) return false;   // eine Liste scheiterte vorher an `id` – Urteil gleich
  const f = x;
  const fehlt =
    typeof f.id !== "string" ||
    typeof f.frage !== "string" ||
    typeof f.thema !== "string" ||
    !FRAGETYPEN.some((t) => t === f.typ) ||
    !GEBIET_IDS.some((g) => g === f.gebiet);
  if (fehlt) {
    // Laut, nicht still: eine Frage, die durchrutscht, faellt sonst erst beim Lernen auf.
    console.error("[Bestand] unbrauchbarer Satz in " + quelle, f.id ?? f);
    return false;
  }
  return true;
}

function lies(dateien: Record<string, { default: unknown }>): Frage[] {
  const alle: Frage[] = [];
  for (const [pfad, mod] of Object.entries(dateien)) {
    const roh = mod.default;
    /* N38 Q1: vorher `(roh as { fragen?: unknown[] })?.fragen ?? …` – jetzt geprueft */
    const liste: unknown[] = Array.isArray(roh) ? roh
      : !istObjekt(roh) ? []
      : Array.isArray(roh.fragen) ? roh.fragen
      : Array.isArray(roh.items) ? roh.items
      : [];
    for (const satz of liste) if (istFrage(satz, pfad)) alle.push(satz);
  }
  alle.sort((a, b) => a.id.localeCompare(b.id));
  return alle;
}

export let FRAGEN: readonly Frage[] = [];
let nachId = new Map<string, Frage>();
/* E3 (08.12.2026, PLAN_E3_DECK_WISSENSPUNKTE §2): Fragen je Wissenspunkt und die Titel der Punkte.
   Beide gelten erst nach `ladePool()` (⛔ `modulebene.test.ts`: nichts auf Modulebene lesen). */
let fragenJePunkt = new Map<string, Frage[]>();
let titelJePunkt = new Map<string, string>();

/** Liest die Punkt-Listen (`{modul, punkte: [{id, titel}]}`) – geprueft, nicht behauptet. */
function liesPunkte(dateien: Record<string, { default: unknown }>): Map<string, string> {
  const m = new Map<string, string>();
  for (const mod of Object.values(dateien)) {
    const roh = mod.default;
    const punkte: unknown[] = istObjekt(roh) && Array.isArray(roh.punkte) ? roh.punkte : [];
    for (const p of punkte) {
      if (istObjekt(p) && typeof p.id === "string" && typeof p.titel === "string") m.set(p.id, p.titel);
    }
  }
  return m;
}

function indexJePunkt(fragen: readonly Frage[]): Map<string, Frage[]> {
  const m = new Map<string, Frage[]>();
  for (const f of fragen) {
    const p = f.wissenspunkt?.id;
    if (!p) continue;
    const liste = m.get(p);
    if (liste) liste.push(f); else m.set(p, [f]);
  }
  return m;
}
let laeuft: Promise<void> | null = null;

/** Laedt den Pool (einmal; weitere Aufrufe bekommen dasselbe Versprechen). */
export function ladePool(): Promise<void> {
  /* Startpaket B (16.12.2026): die Bewerter der neuen Typen kommen mit dem Pool – gesetzt, BEVOR der Pool gilt. */
  laeuft ??= Promise.all([import("./pooldaten"), import("../kern/neutypen/alle")]).then(([m, t]) => {
    setzeNeutypen(t.NEUTYP_REGISTER);
    FRAGEN = lies(m.fragenDateien);
    nachId = new Map(FRAGEN.map((f) => [f.id, f]));
    fragenJePunkt = indexJePunkt(FRAGEN);
    titelJePunkt = liesPunkte(m.punktDateien);
    setzeFaelle(Object.values(m.faelleDateien)[0]?.default ?? []);
  }).catch((e: unknown) => { laeuft = null; throw e; });
  return laeuft;
}

/* N38 P1 (E63): der Ladezustand als kleiner Speicher, damit die App ohne Pool
   zeichnen und beim Eintreffen neu zeichnen kann (`huelle/usePool.ts`).
   ⚠️ Solange niemand `startePool` gerufen hat (Tests, die den Pool im Pruefstand laden), gilt der
      Pool als „da", sobald er geladen ist. Danach zaehlt allein der gefuehrte Zustand.
      „fehler" ist kein Endzustand: `nochmalPool()`. */
export type PoolStatus = "laedt" | "da" | "fehler";
let status: PoolStatus = "laedt";
let gestartet = false;
let lader: () => Promise<void> = ladePool;
const hoerer = new Set<() => void>();
function setzeStatus(neu: PoolStatus): void {
  if (neu === status) return;
  status = neu;
  for (const h of hoerer) h();
}
export function poolStatus(): PoolStatus {
  if (!gestartet) return FRAGEN.length > 0 ? "da" : "laedt";
  return status;
}
export function abonnierePool(h: () => void): () => void {
  hoerer.add(h);
  return () => { hoerer.delete(h); };
}
/** Startet das Laden und fuehrt den Zustand mit (`huelle/start.tsx`). */
export function startePool(l: () => Promise<void> = ladePool): Promise<void> {
  lader = l;
  gestartet = true;
  status = "laedt";
  for (const h of hoerer) h();
  return l().then(() => { setzeStatus("da"); }, (e: unknown) => { setzeStatus("fehler"); throw e; });
}
/** „Nochmal versuchen": derselbe Lader wie beim Start. */
export function nochmalPool(): void {
  startePool(lader).catch(() => undefined);
}

export function frageMitId(id: string): Frage | undefined {
  return nachId.get(id);
}

/** E3: alle Fragen eines Wissenspunkts (leer vor `ladePool()` und fuer unbekannte Punkte). */
export function nachPunkt(id: string): readonly Frage[] {
  return fragenJePunkt.get(id) ?? [];
}

/** E3: der Titel eines Wissenspunkts aus `pool/wissenspunkte/*.json` – erst nach `ladePool()`. */
export function punktTitel(id: string): string | undefined {
  return titelJePunkt.get(id);
}
