/* ============================================================================
   DER VERWEIS AUF DER RUECKSEITE – anklickbar (A67, E094; loest den Entscheid 17.09.2026 „Verweis ist Text“ ab).
   Nur das Zielstueck („Modul 03, Abschnitt 3.1“, je Nummer einer Liste) ist ein Knopf; der Rest bleibt Text, der
   textContent bleibt zeichengleich (`kern/verweis.ts`). Klick: Dialog UEBER der Karte – die Karte bleibt stehen.
   „Ganzes Modul lesen“ verlaesst die Karte und fragt vorher (V9).
   ============================================================================ */
import { Suspense, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { zerlegeVerweis } from "@/kern/verweis";
import { schreibe } from "@/kern/route";
import { KursAbschnitte } from "@/huelle/faulschirme";

interface Ziel { modul: string; abschnitt: string }

interface InhaltProps {
  ziel: Ziel;
  frage: boolean;
  setFrage: (f: boolean) => void;
  setZiel: (z: Ziel) => void;
  schliesse: () => void;
  weiter: () => void;
}

function Inhalt({ ziel, frage, setFrage, setZiel, schliesse, weiter }: InhaltProps) {
  return (
      <>
        <DialogHeader>
          <DialogTitle>Modul {ziel.modul} · Abschnitt {ziel.abschnitt}</DialogTitle>
          <DialogDescription>Lehrtext aus dem Kurs – die Karte bleibt dahinter stehen.</DialogDescription>
        </DialogHeader>
        <div className="min-h-0 overflow-y-auto pr-1">
          <Suspense fallback={<output className="block text-sm text-muted-foreground">Wird geladen …</output>}>
            <KursAbschnitte modul={ziel.modul} abschnitte={[ziel.abschnitt]}
                            onSprung={(a) => setZiel({ modul: `0${a[0]}`, abschnitt: a })} />
          </Suspense>
        </div>
        {frage ? (
          <DialogFooter className="items-center">
            <p role="alert" className="mr-auto text-sm text-foreground">Die Karte wird verlassen – weiter?</p>
            <Button type="button" variant="outline" onClick={() => setFrage(false)}>Abbrechen</Button>
            <Button type="button" onClick={weiter}>Weiter</Button>
          </DialogFooter>
        ) : (
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setFrage(true)}>Ganzes Modul lesen</Button>
            <Button type="button" onClick={schliesse}>Schließen</Button>
          </DialogFooter>
        )}
      </>
  );
}

export function Verweistext({ text }: { text: string }) {
  const [ziel, setZiel] = useState<Ziel | null>(null);
  const [frage, setFrage] = useState(false);
  const zuletzt = useRef<HTMLElement | null>(null);
  const teile = zerlegeVerweis(text);

  const schliesse = () => { setZiel(null); setFrage(false); };
  const weiter = () => {
    if (!ziel) return;
    const hash = schreibe({ bereich: "kurs", frageId: null, ziel: ziel.abschnitt });
    schliesse();
    window.location.hash = hash;
  };

  return (
    <>
      {teile.map((t, i) => t.art === "text"
        // oxlint-disable-next-line react/no-array-index-key -- fester Verweistext
        ? <span key={i}>{t.text}</span>
        : (
          // oxlint-disable-next-line react/no-array-index-key -- fester Verweistext
          <button key={i} type="button" data-teil="kursverweis"
                  className="cursor-pointer rounded-sm text-primary underline underline-offset-2 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                  onClick={(e) => { zuletzt.current = e.currentTarget; setZiel({ modul: t.modul, abschnitt: t.abschnitt }); }}>
            {t.text}
          </button>
        ))}
      <Dialog open={ziel !== null} onOpenChange={(o) => { if (!o) schliesse(); }}>
        <DialogContent className="max-h-[85vh] grid-rows-[auto_minmax(0,1fr)_auto] sm:max-w-2xl"
                       onCloseAutoFocus={(e) => { e.preventDefault(); zuletzt.current?.focus(); }}>
          {ziel && (
            <Inhalt ziel={ziel} frage={frage} setFrage={setFrage} setZiel={setZiel} schliesse={schliesse} weiter={weiter} />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
