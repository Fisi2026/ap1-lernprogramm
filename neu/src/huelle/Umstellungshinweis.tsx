/* A130 F3 (E096): „Wir haben etwas umgestellt“ – einmalig sichtbar, wenn die Wanderung auf Fassung 4 einen
   bestehenden Stand umgestellt hat (Prüfungsteil „Beide“ -> „Nur AP1“, Prüfungsdatum belegt).
   Keine Reparatur und keine Sicherung. Das Feld steht nur im Speicher dieses Tabs: nach „Verstanden“ oder dem
   ersten Schreiben (Fassung 4 liegt dann auf der Platte) kommt der Hinweis nicht wieder.
   Fester Platz unten links, fängt keine Klicks ausser auf der Karte (wie `Updatehinweis`).
   K4: wie dort nichts während einer Simulation oder Tagesserie – bei 1280 × 900 lag die Karte über „Weiter“. */
import { UntererRand } from "@/huelle/UntererRand";
import { useState } from "react"
import type { Lauf } from "@/kern/lernstandort"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export function Umstellungshinweis({ saetze, lauf }: { saetze: string[]; lauf: Lauf | null }) {
  const [weg, setWeg] = useState(false)
  if (saetze.length === 0 || lauf !== null || weg) return null
  return (
    <UntererRand name="Umgestellt" ebene="z-30">
      <Alert className="pointer-events-auto mr-auto max-w-xl shadow-lg max-sm:has-data-[slot=alert-action]:pr-2.5 sm:has-data-[slot=alert-action]:pr-36">
        <AlertTitle>Neu eingestellt</AlertTitle>
        <AlertDescription>
          {saetze.map((s) => <span key={s} className="block">{s}</span>)}
        </AlertDescription>
        <AlertAction className="max-sm:static max-sm:mt-2">
          <Button size="sm" onClick={() => setWeg(true)}>Verstanden</Button>
        </AlertAction>
      </Alert>
    </UntererRand>
  )
}
