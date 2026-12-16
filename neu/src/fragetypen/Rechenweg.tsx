/* T3 (16.12.2026, PLAN_IHK_TYPEN 4.3): der Fragetyp `rechenweg` – freier Rechenweg wie auf Papier, darunter das Ergebnis.
   Antwort: `{ werte: { zeilen, ergebnis }, bestaetigt, fertig }`; ist alles leer, `undefined` (2.2).
   Ein Textfeld statt Zeilen-Knoepfen: Enter beginnt die naechste Zeile, Tab fuehrt weiter – kein Ziehen, keine Falle (WCAG 2.1.1/2.1.2). */
import { useId } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { neuMaximum, neuUrteile } from "@/kern/neutypen/register";
import { leseAntwort } from "@/kern/neutypen/vertrag";
import { istObjekt, istText } from "@/kern/pruefe";
import { Bestaetigung, type ElementText } from "./Bestaetigung";
import type { EingabeProps } from "./vertrag";

const zahlText = (n: number): string => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }).format(n);

export function Rechenweg({ frage, antwort, aufAntwort, gesperrt, aufgegeben, nurAnzeige }: EingabeProps<"rechenweg">) {
  const id = useId();
  const a = leseAntwort(antwort);
  const w = istObjekt(a.werte) ? a.werte : {};
  const zeilen = Array.isArray(w.zeilen) ? w.zeilen.filter(istText) : [];
  const ergebnis = istText(w.ergebnis) ? w.ergebnis : "";
  const einheit = frage.einheit ? " " + frage.einheit : "";
  const texte = new Map<string, ElementText>(frage.zwischen.map((s, i) =>
    [s.id, { name: s.name ?? `Zwischenschritt ${String(i + 1)}`, loesung: zahlText(s.wert) }]));
  texte.set(frage.ergebnis.id, { name: frage.ergebnis.name ?? "Ergebnis", loesung: zahlText(frage.ergebnis.wert) + einheit });

  function setze(neuZeilen: string[], neuErgebnis: string) {
    const leer = neuZeilen.every((z) => z.trim() === "") && neuErgebnis.trim() === "";
    aufAntwort(leer ? undefined : { werte: { zeilen: neuZeilen, ergebnis: neuErgebnis } });
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <Field className="gap-2">
        <FieldLabel htmlFor={id + "-zeilen"} className="text-[0.8125rem] font-normal text-muted-foreground">Rechenweg</FieldLabel>
        <Textarea id={id + "-zeilen"} aria-describedby={id + "-hinweis"} rows={Math.max(4, zeilen.length + 1)} spellCheck={false}
                  autoComplete="off" className="min-h-28 font-mono text-[0.8125rem]" value={zeilen.join("\n")} disabled={gesperrt}
                  onChange={(e) => setze(e.target.value.split("\n"), ergebnis)} />
        <FieldDescription id={id + "-hinweis"}>
          Eine Rechnung je Zeile, z. B. „1.800 € · 3 = 5.400 €“. Mal: · x * ×. Zwischenwerte darfst du benennen („Schulung = 1.800 €“) und später verwenden.
        </FieldDescription>
      </Field>
      <Field className="gap-2">
        <FieldLabel htmlFor={id + "-ergebnis"} className="text-[0.8125rem] font-normal text-muted-foreground">
          {`Ergebnis${frage.einheit ? ` (in ${frage.einheit})` : ""}`}
        </FieldLabel>
        <Input id={id + "-ergebnis"} type="text" inputMode="decimal" autoComplete="off" spellCheck={false} className="max-w-60"
               value={ergebnis} disabled={gesperrt} onChange={(e) => setze(zeilen, e.target.value)} />
      </Field>
      {gesperrt && (
        <>
          <Bestaetigung urteile={neuUrteile(frage, antwort)} texte={texte} maximum={neuMaximum(frage)} antwort={a}
                        aufAntwort={aufAntwort} aufgegeben={aufgegeben === true} nurAnzeige={nurAnzeige === true} />
          {frage.musterweg && (
            <section aria-label="Musterweg" className="flex flex-col gap-1 text-[0.8125rem]">
              <span className="font-medium">Musterweg</span>
              <ol className="flex flex-col gap-0.5 font-mono break-words">
                {frage.musterweg.map((z) => <li key={z}>{z}</li>)}
              </ol>
            </section>
          )}
        </>
      )}
    </div>
  );
}
