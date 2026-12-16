/* G0 (16.12.2026, PLAN_IHK_TYPEN 2.1–2.3): aus Element-Urteilen und Bestaetigung werden Punkte und Anteil. */
import type { ElementUrteil } from "./vertrag.ts";

type Bestaetigt = Readonly<Record<string, boolean>>;

/** Zaehlt das Element? Sicher → der Vorschlag, unsicher → nur die ausdrueckliche Bestaetigung (F1, F3). */
export function zaehlt(u: ElementUrteil, bestaetigt: Bestaetigt): boolean {
  return u.sicher ? u.vorschlag : Object.hasOwn(bestaetigt, u.id) && bestaetigt[u.id] === true;
}

/** Erreichte Punkte, hoechstens `maximum` (bei freier Wahl koennen mehr Elemente treffen, als zaehlen). */
export function erreicht(urteile: readonly ElementUrteil[], bestaetigt: Bestaetigt, maximum: number): number {
  const summe = urteile.reduce((n, u) => n + (zaehlt(u, bestaetigt) ? u.punkte : 0), 0);
  return Math.min(maximum, summe);
}

/** 0..1. Leere Liste oder `maximum` 0 → 0; Bruchteile (6 × ⅓) duerfen eine volle Antwort nicht unter 1 druecken. */
export function anteil(urteile: readonly ElementUrteil[], bestaetigt: Bestaetigt, maximum: number): number {
  if (urteile.length === 0 || !(maximum > 0)) return 0;
  const a = erreicht(urteile, bestaetigt, maximum) / maximum;
  return a >= 1 - 1e-9 ? 1 : a;
}

/** Muss der Lerner noch etwas bestaetigen, bevor gebucht wird (2.7)? */
export function brauchtBestaetigung(urteile: readonly ElementUrteil[]): boolean {
  return urteile.some((u) => !u.sicher);
}
