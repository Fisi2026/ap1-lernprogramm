/* A76 P3: die Wege zu einer neuen Route (Klick, Adresswechsel), aus App.tsx gezogen. */
import { useCallback, useEffect, type Dispatch, type SetStateAction } from "react";
import { lies, schreibe, gleich, hatZiel, type Bereich, type Route } from "@/kern/route";

/* A67: wurde innerhalb der App navigiert (Klick oder Adresswechsel)? Dann fuehrt `history.back()` dorthin zurueck,
   sonst (Adresse direkt geoeffnet) wuerde „Zurueck“ die App verlassen. */
let ausApp = false;
export function zurueck(geheZu: (b: "start") => void): void {
  if (ausApp) window.history.back(); else geheZu("start");
}

/** `beimBetreten` läuft vor jedem Wechsel und muss stabil sein (sonst hängt sich der Lauscher neu ein). */
export function useRoute(setRoute: Dispatch<SetStateAction<Route>>, beimBetreten: (ziel: Bereich) => void) {
  const wechsle = useCallback((r: Route) => {
    ausApp = true;
    beimBetreten(r.bereich);
    setRoute((alt) => (gleich(alt, r) ? alt : r));
  }, [setRoute, beimBetreten]);

  const geheZu = useCallback((b: Bereich, frageId: string | null = null, ziel?: string) => {
    const r: Route = { bereich: b, frageId: b === "frage" ? frageId : null, ...(hatZiel(b) && ziel ? { ziel } : {}) };
    wechsle(r);
    const h = schreibe(r);
    if (window.location.hash !== h) window.location.hash = h;
  }, [wechsle]);

  /* Browser-Zurück/Vorwärts und von Hand geänderte Adressen. Gelesen wird
     `location.hash` zum Zeitpunkt des Ereignisses, nicht `event.newURL` — ein
     verspätetes Ereignis trifft so auf den aktuellen Stand und tut nichts. */
  useEffect(() => {
    const nachAdresse = () => wechsle(lies(window.location.hash));
    window.addEventListener("hashchange", nachAdresse);
    return () => window.removeEventListener("hashchange", nachAdresse);
  }, [wechsle]);

  return geheZu;
}
