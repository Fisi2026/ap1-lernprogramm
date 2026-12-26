/* G0 (16.12.2026, PLAN_IHK_TYPEN 2.1–2.3): aus Element-Urteilen und Bestaetigung werden Punkte und Anteil. */
import type { ElementUrteil } from "./vertrag.ts";

type Bestaetigt = Readonly<Record<string, boolean>>;

/** Zaehlt das Element? Sicher → der Vorschlag, unsicher → nur die ausdrueckliche Bestaetigung (F1, F3). */
export function zaehlt(u: ElementUrteil, bestaetigt: Bestaetigt): boolean {
  return u.sicher ? u.vorschlag : Object.hasOwn(bestaetigt, u.id) && bestaetigt[u.id] === true;
}

/** S1 (Nutzer-Entscheid 25.12.2026, nur Simulation): Bis der Lerner ueber ein Element entscheidet, zaehlt der Vorschlag vorlaeufig mit;
    sobald er es bestaetigt oder ablehnt, gilt sein Urteil. */
export function vorlaeufigBestaetigt(urteile: readonly ElementUrteil[], bestaetigt: Bestaetigt): Bestaetigt {
  return { ...Object.fromEntries(urteile.flatMap((u) => (!u.sicher && u.vorschlag ? [[u.id, true]] : []))), ...bestaetigt };
}

/** Erreichte Punkte, hoechstens `maximum` (bei freier Wahl koennen mehr Elemente treffen, als zaehlen).
    `hoechstens` (Punkteliste „nennen Sie n“): nur die n punktstaerksten gezaehlten Elemente – je Nennung ein Kernpunkt.
    I12 (Nutzer-Entscheid 26.12.2026): Teile mit demselben `paar` sind zusammen EINE Nennung, ein halbes Paar belegt also einen ganzen Platz. */
export function erreicht(urteile: readonly ElementUrteil[], bestaetigt: Bestaetigt, maximum: number, hoechstens = urteile.length): number {
  const jeNennung = new Map<string, number>();
  for (const u of urteile) {
    if (!zaehlt(u, bestaetigt)) continue;
    const platz = u.paar === undefined ? `einzeln ${u.id}` : `paar ${u.paar}`;
    jeNennung.set(platz, (jeNennung.get(platz) ?? 0) + u.punkte);
  }
  const punkte = [...jeNennung.values()].sort((a, b) => b - a);
  return Math.min(maximum, punkte.slice(0, hoechstens).reduce((n, p) => n + p, 0));
}

/** 0..1. Leere Liste oder `maximum` 0 → 0; Bruchteile (6 × ⅓) duerfen eine volle Antwort nicht unter 1 druecken. */
export function anteil(urteile: readonly ElementUrteil[], bestaetigt: Bestaetigt, maximum: number, hoechstens = urteile.length): number {
  if (urteile.length === 0 || !(maximum > 0)) return 0;
  const a = erreicht(urteile, bestaetigt, maximum, hoechstens) / maximum;
  if (Math.abs(a - 0.5) < 1e-9) return 0.5;   // genau die Haelfte (6 × ⅙ von 2) kommt nicht ins Fehler-Deck (F2)
  return a >= 1 - 1e-9 ? 1 : a;
}

/** Muss der Lerner noch etwas bestaetigen, bevor gebucht wird (2.7)? */
export function brauchtBestaetigung(urteile: readonly ElementUrteil[]): boolean {
  return urteile.some((u) => !u.sicher);
}
