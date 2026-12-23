/* KS5 (23.12.2026): Kurzseiten 01 bis 08, Formelsammlung und Pruefungstag. Adressen: `#kurz` (Uebersicht), `#kurz=03` (Seite),
   `#kurz=03/osi-modell-und-protokolle` (Thema). Geordnet wird in `kern/kurzseiten.ts`, gezeichnet mit `Kurstext`.
   ⛔ Ein Ziel, das es nicht gibt, sagt es selbst (Lehre N8). Die Ueberschrift des Ziels bekommt den Fokus wie im Kurs. */
import { Button } from "@/components/ui/button";
import { findeZiel, type Kurzseite } from "@/kern/kurzseiten";
import { zurueck } from "@/huelle/useRoute";
import { Kurstext } from "./Kurstext";
import { KURZSEITEN } from "./kurzmodul";
import { springeZu, useSprung } from "./useSprung";

type GeheZu = (b: "kurz" | "kurs" | "start", frageId?: string | null, ziel?: string) => void;

const EINTRAG = "h-auto w-full justify-start py-2 text-left whitespace-normal";
const kopfId = (seite: string) => `kurz-${seite}`;

function Uebersicht({ oeffne }: { oeffne: (ziel: string) => void }) {
  return (
    <nav aria-label="Kurzseiten" className="grid gap-3">
      <p className="text-sm text-muted-foreground">Zum Wiederholen: das Wichtigste je Modul, etwa fünf Minuten je Thema. Ausführlich steht alles im Kurs.</p>
      <ul className="grid gap-1.5">
        {KURZSEITEN.map((s) => (
          <li key={s.id}>
            <Button type="button" variant="outline" className={EINTRAG} onClick={() => oeffne(s.id)}>{s.titel}</Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Seite({ s, oeffne, zumKurs }: { s: Kurzseite; oeffne: (ziel: string) => void; zumKurs: (abschnitt: string) => void }) {
  return (
    <article className="grid gap-6" aria-labelledby={kopfId(s.id)}>
      <div className="grid gap-2.5">
        <h2 id={kopfId(s.id)} tabIndex={-1} className="scroll-mt-20 text-lg font-semibold text-foreground">{s.titel}</h2>
        <Kurstext text={s.kopf} />
        <nav aria-label="Themen dieser Seite">
          <ul className="flex flex-wrap gap-1.5">
            {s.abschnitte.map((a) => (
              <li key={a.id}>
                <Button type="button" variant="outline" size="sm" className="h-auto py-1 text-left whitespace-normal"
                        onClick={() => oeffne(`${s.id}/${a.id}`)}>{a.titel}</Button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {s.abschnitte.map((a) => (
        <section key={a.id} aria-labelledby={`${kopfId(s.id)}-${a.id}`} className="grid gap-2.5">
          <h3 id={`${kopfId(s.id)}-${a.id}`} tabIndex={-1} className="scroll-mt-3 text-base font-semibold text-foreground">{a.titel}</h3>
          <Kurstext text={a.koerper} onSprung={zumKurs} />
        </section>
      ))}
    </article>
  );
}

export function Kurzseiten({ ziel, geheZu }: { ziel: string | null; geheZu: GeheZu }) {
  const { seite, abschnitt, da } = findeZiel(KURZSEITEN, ziel ?? "");
  const zielId = seite && (abschnitt ? `${kopfId(seite.id)}-${abschnitt}` : kopfId(seite.id));
  useSprung(zielId, true);
  /* Dasselbe Thema noch einmal: die Adresse bleibt gleich, also hier springen. */
  const oeffne = (z: string) => { if (z === ziel && zielId) springeZu(zielId); else geheZu("kurz", null, z); };

  return (
    <div className="min-h-0 overflow-y-auto p-5" data-teil="kurz">
      <div className="mx-auto grid max-w-[72ch] grid-cols-[minmax(0,1fr)] gap-4">
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => zurueck(geheZu)}>Zurück</Button>
          {ziel !== null && <Button type="button" variant="outline" size="sm" onClick={() => geheZu("kurz")}>Alle Kurzseiten</Button>}
        </div>
        {ziel !== null && !da && (
          <p role="alert" className="rounded-lg border border-destructive/50 bg-destructive/10 px-3 py-2 text-sm text-foreground">
            „{ziel}“ gibt es bei den Kurzseiten nicht.
          </p>
        )}
        {seite
          ? <Seite key={seite.id} s={seite} oeffne={oeffne} zumKurs={(a) => geheZu("kurs", null, a)} />
          : <Uebersicht oeffne={oeffne} />}
      </div>
    </div>
  );
}
