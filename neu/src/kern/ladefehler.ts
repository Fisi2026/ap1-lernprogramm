/* A160 (Nutzer-Entscheid 18.12.2026, Issue 127): fehlt nach einem Release ein nachgeladener Teil der App
   (fauler Schirm, `huelle/faulschirme.ts`), wirft der Browser beim dynamischen Import. Das ist kein Absturz
   des Schirms, sondern ein veralteter Stand: die Seite laedt EINMAL selbst neu – nie waehrend eines eigenen
   Durchgangs (Simulation/Tagesserie, wie der Update-Hinweis) und nie zweimal fuer dieselbe Fassung.
   Wortlaute gemessen/belegt: Chrome/Edge „Failed to fetch dynamically imported module“ (Issue 127),
   Firefox „error loading dynamically imported module“, Safari „Importing a module script failed“,
   Vite „Unable to preload CSS“. */

const MUSTER = /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS/i;

/** Ist der Wurf ein Ladefehler eines nachgeladenen App-Teils? */
export function istLadefehler(wurf: unknown): boolean {
  const text = wurf instanceof Error ? wurf.message : typeof wurf === "string" ? wurf : "";
  return MUSTER.test(text);
}

export const NEU_GELADEN_SCHLUESSEL = "ap1_ladefehler_neu_geladen";

/** Speicher, den die Pruefung braucht – `sessionStorage` im Browser, im Test ein Ersatz. */
export interface KleinSpeicher { getItem(k: string): string | null; setItem(k: string, v: string): void }

/** Darf die Seite jetzt selbst neu laden? Nein, wenn ein Durchgang laeuft oder fuer DIESE Fassung schon einmal
    neu geladen wurde. Bei Ja wird die Fassung vermerkt (dann gilt beim naechsten Mal Nein). Wirft nie. */
export function selbstNeuLaden(speicher: KleinSpeicher | null, fassung: string, laeuft: boolean): boolean {
  if (laeuft || !speicher) return false;
  try {
    if (speicher.getItem(NEU_GELADEN_SCHLUESSEL) === fassung) return false;
    speicher.setItem(NEU_GELADEN_SCHLUESSEL, fassung);
    return true;
  } catch {
    return false;   // gesperrter Speicher: lieber Knopf zeigen als im Kreis laden
  }
}
