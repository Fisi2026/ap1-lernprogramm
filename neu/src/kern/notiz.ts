/* SN1 (22.12.2026): die eigene Notiz je Frage. Feld `notizen` und Form (Pool-Kennung -> Text) stammen aus der alten
   App (`renderNotiz`, dort seit 21.07.2026 ausgeblendet) – vorhandene Notizen erscheinen damit wieder.
   ⛔ Eine Notiz verlaesst das Geraet nur in der Lernstand-Datei, die der Lerner selbst sichert. */
import type { Lernstand } from "./stand";

/** Grenze beim Tippen. ⚠️ Gekuerzt wird nie: die alte App kannte keine Grenze, laengere Notizen bleiben ganz. */
export const NOTIZ_LAENGE = 1000;

/** Die Notiz zur Frage; fehlt sie oder ist der Eintrag kaputt: "". */
export function notizFuer(s: Lernstand, id: string): string {
  const n = Object.hasOwn(s.notizen, id) ? s.notizen[id] : undefined;
  return typeof n === "string" ? n : "";
}

/** Setzt die Notiz (Rand-Leerraum weg); leer loescht sie. */
export function setzeNotiz(s: Lernstand, id: string, text: string): Lernstand {
  const notizen = { ...s.notizen };
  const t = text.trim();
  if (t) notizen[id] = t; else delete notizen[id];
  return { ...s, notizen };
}

/** Alle Kennungen mit Notiz, sortiert – auch solche ohne Frage im Bestand (nicht still verwerfen, Lehre N10). */
export function notizIds(s: Lernstand): string[] {
  return Object.keys(s.notizen).filter((id) => notizFuer(s, id) !== "").sort();
}
