/* A76 P3: die Wege zu einer neuen Route (Klick, Adresswechsel), aus App.tsx gezogen. */
import { useCallback, useEffect, type Dispatch, type SetStateAction } from "react";
import { istObjekt, istZahl } from "@/kern/pruefe";
import { lies, schreibe, gleich, hatZiel, type Bereich, type Route } from "@/kern/route";

/* A67: wie viele Schritte der App liegen im Verlauf unter diesem Eintrag? Ab einem fuehrt `history.back()` dorthin zurueck,
   sonst (Adresse direkt geoeffnet) wuerde „Zurueck“ die App verlassen. CR3: Die Zahl steht am Eintrag selbst; ein Merker
   „schon navigiert“ blieb nach dem Zurueckgehen wahr. */
function tiefe(): number | null {
  const s: unknown = window.history.state;
  return istObjekt(s) && istZahl(s.tiefe) ? s.tiefe : null;
}
let zuletzt = 0;
function merkeTiefe(t: number): void {
  zuletzt = t;
  if (tiefe() !== t) window.history.replaceState({ tiefe: t }, "");
}
export function zurueck(geheZu: (b: "start") => void): void {
  if ((tiefe() ?? 0) > 0) window.history.back(); else geheZu("start");
}

/** `beimBetreten` läuft vor jedem Wechsel und muss stabil sein (sonst hängt sich der Lauscher neu ein). */
export function useRoute(setRoute: Dispatch<SetStateAction<Route>>, beimBetreten: (ziel: Bereich) => void) {
  const wechsle = useCallback((r: Route) => {
    beimBetreten(r.bereich);
    setRoute((alt) => (gleich(alt, r) ? alt : r));
  }, [setRoute, beimBetreten]);

  const geheZu = useCallback((b: Bereich, frageId: string | null = null, ziel?: string) => {
    const r: Route = { bereich: b, frageId: b === "frage" ? frageId : null, ...(hatZiel(b) && ziel ? { ziel } : {}) };
    wechsle(r);
    const h = schreibe(r);
    if (window.location.hash !== h) { window.location.hash = h; merkeTiefe(zuletzt + 1); }
  }, [wechsle]);

  /* Browser-Zurück/Vorwärts und von Hand geänderte Adressen. Gelesen wird
     `location.hash` zum Zeitpunkt des Ereignisses, nicht `event.newURL` — ein
     verspätetes Ereignis trifft so auf den aktuellen Stand und tut nichts. */
  useEffect(() => {
    merkeTiefe(tiefe() ?? 0);
    const nachAdresse = () => {
      merkeTiefe(tiefe() ?? zuletzt + 1);   // ohne Zahl: eine von Hand geaenderte Adresse, also ein neuer Eintrag
      wechsle(lies(window.location.hash));
    };
    window.addEventListener("hashchange", nachAdresse);
    return () => window.removeEventListener("hashchange", nachAdresse);
  }, [wechsle]);

  return geheZu;
}
