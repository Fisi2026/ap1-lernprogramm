/* N32 (oxlint only-export-components): aus Simulation.tsx herausgezogen, damit die
   Komponentendatei nur Komponenten exportiert. Inhalt unveraendert. */
export function uhrzeit(sek: number): string {
  const s = Math.max(0, Math.floor(sek));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
/** U3: ganze Minuten in Worten, für die Zeit je Aufgabe. */
export function minutenText(min: number): string {
  const n = Math.round(min);
  return n < 1 ? "unter 1 Minute" : n === 1 ? "1 Minute" : `${n} Minuten`;
}
