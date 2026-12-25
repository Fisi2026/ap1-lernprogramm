/* N33 (E33): „Neue Fassung – neu laden". Ablauf und Regeln in `aktualisierung.ts`.
   ⛔ Waehrend einer Simulation oder Tagesserie IN DIESEM TAB wird nichts gezeigt –
      der Hinweis erscheint danach von selbst (`lauf` kommt aus dem Lernstand).
   A130 LS V7: der Rahmen faengt keine Klicks (`pointer-events-none`), nur die Karte rechts unten – sie verdeckt
      keinen Start-Knopf mehr; der Einstieg laesst unten Platz (`pb-28`).
   ⚠️ Fester Platz unten (fixed), ausserhalb des `inert`-Bereichs – wie der Zuschauer-Hinweis. */
import { UntererRand } from "@/huelle/UntererRand";
import { useState, useSyncExternalStore } from "react"
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import type { Lauf } from "@/kern/lernstandort"
import { aktualisierung as vorgabe, type Aktualisierung } from "@/huelle/aktualisierung"

export function Updatehinweis({ lauf, a = vorgabe }: { lauf: Lauf | null; a?: Aktualisierung }) {
  const stufe = useSyncExternalStore(a.abonniere, a.zustand, a.zustand)
  const [spaeter, setSpaeter] = useState<string | null>(null)
  if (stufe === "keine" || lauf !== null || spaeter === stufe) return null
  return (
    <UntererRand name="Neue Fassung" ebene="z-40">
      <Alert className="pointer-events-auto ml-auto max-w-xl shadow-lg max-sm:has-data-[slot=alert-action]:pr-2.5 sm:has-data-[slot=alert-action]:pr-52">
        <AlertTitle>Neue Fassung verfügbar</AlertTitle>
        <AlertDescription>Neu laden, um sie zu benutzen – dein Lernstand bleibt erhalten.</AlertDescription>
        <AlertAction className="flex gap-2 max-sm:static max-sm:mt-2">
          <Button size="sm" variant="outline" onClick={() => setSpaeter(stufe)}>Später</Button>
          <Button size="sm" onClick={() => a.jetzt()}>Neu laden</Button>
        </AlertAction>
      </Alert>
    </UntererRand>
  )
}
