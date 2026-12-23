/* N38 P1 (E63): der Ladezustand des Pools fuer die Oberflaeche.
   ⛔ Nur ueber diesen Haken lesen – wer `poolGeladen()` im Zeichnen liest, zeichnet nicht neu,
      wenn der Pool ankommt. */
import { useEffect, useSyncExternalStore } from "react";
import { abonnierePool, nochmalPool, poolStatus, type PoolStatus } from "@/daten/laden";

export function usePoolStatus(): PoolStatus {
  return useSyncExternalStore(abonnierePool, poolStatus, poolStatus);
}

/** A7: War das Netz weg und ist wieder da, laedt der Pool ohne Knopfdruck neu – auch wenn die alte Anfrage noch haengt
    und erst danach scheitert. */
export function usePoolNachschub(): void {
  useEffect(() => {
    let ab = () => {};
    const nochmalBeiFehler = () => { if (poolStatus() === "fehler") nochmalPool(); };
    const nach = () => {
      ab();
      if (poolStatus() !== "laedt") { nochmalBeiFehler(); return; }
      ab = abonnierePool(() => { ab(); nochmalBeiFehler(); });
    };
    window.addEventListener("online", nach);
    return () => { ab(); window.removeEventListener("online", nach); };
  }, []);
}
