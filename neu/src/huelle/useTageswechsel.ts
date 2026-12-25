/* A3 (23.12.2026, Fund CR3): „heute 19/20“ und „Tage bis zur Prüfung“ im Kopf rechnen beim Zeichnen. Blieb die App über
   Mitternacht offen, stand dort bis zur nächsten Eingabe der alte Tag. Der Haken lässt am neuen Tag einmal neu zeichnen:
   mit einer Uhr bis Mitternacht und, weil schlafende Geräte Uhren anhalten, beim Zurückkehren in den Tab. */
import { useEffect, useState } from "react";

const tagVon = (d: Date): string => d.toDateString();

/** Der Zeitpunkt beim Oeffnen, am neuen Tag erneuert. EA1: Einstellungen und Statistik zeigten nach Mitternacht andere Tage als der Kopf. */
export function useJetzt(): number {
  const [jetzt, setJetzt] = useState(Date.now);
  const tag = tagVon(new Date(jetzt));
  useEffect(() => {
    const pruefe = () => setJetzt((alt) => (tagVon(new Date(alt)) === tagVon(new Date()) ? alt : Date.now()));
    const morgen = new Date(tag);
    morgen.setDate(morgen.getDate() + 1);
    const uhr = window.setTimeout(pruefe, Math.max(0, morgen.getTime() - Date.now()) + 1000);
    document.addEventListener("visibilitychange", pruefe);
    return () => { window.clearTimeout(uhr); document.removeEventListener("visibilitychange", pruefe); };
  }, [tag]);
  return jetzt;
}

export const useTageswechsel = (): string => tagVon(new Date(useJetzt()));
