/* A130 F3 (E096): „Wir haben etwas umgestellt“ – einmalig sichtbar, wenn die Wanderung auf Fassung 4 einen
   bestehenden Stand umgestellt hat (Prüfungsteil „Beide“ -> „Nur AP1“, Prüfungsdatum belegt).
   Keine Reparatur und keine Sicherung. Das Feld steht nur im Speicher dieses Tabs: nach „Verstanden“ oder dem
   ersten Schreiben (Fassung 4 liegt dann auf der Platte) kommt der Hinweis nicht wieder.
   Fester Platz unten links, fängt keine Klicks ausser auf der Karte (wie `Updatehinweis`). */
import { useSchmal } from "@/huelle/useSchmal";
import { cn } from "cn";
import { useState } from "react"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export function Umstellungshinweis({ saetze }: { saetze: string[] }) {
  const [weg, setWeg] = useState(false)
  const schmal = useSchmal();
  if (saetze.length === 0 || weg) return null
  return (
    <section className={cn("pointer-events-none fixed inset-x-0 z-30 p-3",
                                  /* A68: am Handy ÜBER der unteren Leiste (h-14 + Rand) – sonst deckte der Hinweis alle 5 Knöpfe zu (gemessen 18.12.). */
                                  schmal ? "bottom-[calc(3.5rem+1px+env(safe-area-inset-bottom))]" : "bottom-0")} aria-label="Umgestellt">
      <Alert className="pointer-events-auto mr-auto max-w-xl shadow-lg max-sm:has-data-[slot=alert-action]:pr-2.5 sm:has-data-[slot=alert-action]:pr-36">
        <AlertTitle>Neu eingestellt</AlertTitle>
        <AlertDescription>
          {saetze.map((s) => <span key={s} className="block">{s}</span>)}
        </AlertDescription>
        <AlertAction className="max-sm:static max-sm:mt-2">
          <Button size="sm" onClick={() => setWeg(true)}>Verstanden</Button>
        </AlertAction>
      </Alert>
    </section>
  )
}
