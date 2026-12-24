/* HA1 (Große Prüfung, 23.12.2026): „Abgeben“ fragt nach. Bis dahin beendete ein Fehltipp die Prüfung sofort und
   endgültig – am Handy steht der Knopf direkt unter „Weiter“ (Fund BR7). Läuft die Zeit ab, gibt die Uhr weiter ohne
   Rückfrage ab; der Dialog verschwindet dann mit dem Laufschirm. */
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { beantwortet } from "@/kern/simmerker";
import type { Lauf } from "@/kern/simablauf";

function abgabeText(lauf: Lauf): string {
  const n = lauf.fragen.length;
  const offen = n - beantwortet(lauf);
  const markiert = lauf.fragen.filter((_, i) => lauf.markiert[i]).length;
  const teile = [offen === 0 ? `Alle ${n} Fragen sind beantwortet.`
    : `${offen} von ${n} Fragen ${offen === 1 ? "ist" : "sind"} noch offen.`];
  if (markiert > 0) teile.push(`${markiert} ${markiert === 1 ? "ist" : "sind"} zum späteren Prüfen markiert.`);
  return teile.join(" ");
}

export function Abgabe({ lauf, aufAbgabe }: { lauf: Lauf; aufAbgabe: () => void }) {
  const [offen, setOffen] = useState(false);
  return (
    <Dialog open={offen} onOpenChange={setOffen}>
      <DialogTrigger asChild>
        <Button size="sm" className="ml-auto">Abgeben</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Prüfung abgeben?</DialogTitle>
          <DialogDescription>{abgabeText(lauf)} Danach kannst du nichts mehr ändern.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOffen(false)}>Weiter bearbeiten</Button>
          <Button onClick={aufAbgabe}>Jetzt abgeben</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** EA1: „Prüfung starten“, während noch eine angefangene Prüfung wartet. */
export function NeuStartFrage({ aufJa, aufNein }: { aufJa: () => void; aufNein: () => void }) {
  const [vorher] = useState(() => document.activeElement);   // ohne DialogTrigger fiele der Fokus auf die Seite
  return (
    <Dialog open onOpenChange={(o) => { if (!o) aufNein(); }}>
      <DialogContent showCloseButton={false}
                     onCloseAutoFocus={(e) => { e.preventDefault(); if (vorher instanceof HTMLElement) vorher.focus(); }}>
        <DialogHeader>
          <DialogTitle>Neue Prüfung starten?</DialogTitle>
          <DialogDescription>Deine angefangene Prüfung wird dann verworfen. Das lässt sich nicht rückgängig machen.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={aufNein}>Abbrechen</Button>
          <Button onClick={aufJa}>Neue Prüfung starten</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
