/* G0 (16.12.2026, PLAN_IHK_TYPEN 4.1): PUNKTELISTE – Zusatzfeld von `freitext`/`erklaeren`. Bis Paket T1 steht hier nur
   die Pruefung; Bewerter und Nennungsfelder baut T1 in dieser Datei. */
import { istObjekt, istText, istZahl } from "../pruefe.ts";
import { istBegriffe } from "./begriffe.ts";
import type { Need } from "./vertrag.ts";

/** Punkte der IHK: groesser 0 und ein Vielfaches von 0,5. */
export function istHalbePunkte(x: unknown): boolean {
  return istZahl(x) && x > 0 && Math.abs(x * 2 - Math.round(x * 2)) < 1e-9;
}

export function pruefePunkteliste(liste: unknown, need: Need): void {
  const l = istObjekt(liste) ? liste : {};
  const punkte = Array.isArray(l.punkte) ? l.punkte.map((p: unknown) => (istObjekt(p) ? p : {})) : [];
  const ids = punkte.map((p) => p.id);
  need("punkteliste.punkte (nicht leer)", punkte.length > 0);
  need("punkteliste.id (Text, eindeutig)", ids.every((id) => istText(id) && id !== "") && new Set(ids).size === ids.length);
  need("punkteliste.text", punkte.every((p) => istText(p.text) && p.text.trim() !== ""));
  need("punkteliste.punkte (> 0, Vielfaches von 0,5)", punkte.every((p) => istHalbePunkte(p.punkte)));
  need("punkteliste.begriffe (nicht leer)", punkte.every((p) => istBegriffe(p.begriffe)));
  const n = l.nennungen;
  need("punkteliste.nennungen (ganze Zahl ab 1, hoechstens die Zahl der Kernpunkte)",
    n === undefined || (istZahl(n) && Number.isInteger(n) && n >= 1 && n <= punkte.length));
}
