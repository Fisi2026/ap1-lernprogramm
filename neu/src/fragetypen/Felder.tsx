/* G0 (16.12.2026, PLAN_IHK_TYPEN 4.2): der Fragetyp `felder` – Tabelle ausfuellen, danach bestaetigen.
   Antwort: `{ werte: { [id]: Text | Index }, bestaetigt, fertig }`; ist alles leer, `undefined` (2.2). */
import { neuMaximum, neuUrteile } from "@/kern/neutypen/register";
import { leseAntwort } from "@/kern/neutypen/vertrag";
import { istObjekt } from "@/kern/pruefe";
import { Bestaetigung, type ElementText } from "./Bestaetigung";
import { Feldzeilen } from "./Feldzeilen";
import { feldName, istFeld, type Feld } from "./feldzelle";
import type { EingabeProps } from "./vertrag";

/** Die Musterloesung eines Feldes, wie sie nach dem Pruefen dasteht. */
function loesungText(z: Feld): string {
  switch (z.art) {
    case "text": return z.muster;
    case "zahl": return String(z.loesung[0] ?? "").replace(".", ",") + (z.einheit ? " " + z.einheit : "");
    case "auswahl": return z.optionen[z.loesungIndex] ?? "";
    case "mehrfach": return z.loesungIndizes.map((i) => z.optionen[i] ?? "").join(", ");
    case "adresse":
    default: return z.loesung[0] ?? "";
  }
}

export function Felder({ frage, antwort, aufAntwort, gesperrt, aufgegeben }: EingabeProps<"felder">) {
  const a = leseAntwort(antwort);
  const stand = istObjekt(a.werte) ? a.werte : {};
  const texte = new Map<string, ElementText>();
  frage.zeilen.forEach((zeile, r) => zeile.forEach((z, c) => {
    if (istFeld(z)) texte.set(z.id, { name: feldName(frage.spalten, r, c), loesung: loesungText(z) });
  }));

  function setze(id: string, wert: string | number | undefined) {
    const werte = Object.fromEntries(Object.entries({ ...stand, [id]: wert }).filter(([, w]) => w !== undefined));
    aufAntwort(Object.keys(werte).length === 0 ? undefined : { werte });
  }

  return (
    <div className="flex flex-col gap-4">
      <Feldzeilen spalten={frage.spalten} zeilen={frage.zeilen} stand={stand} aufWert={setze} gesperrt={gesperrt} />
      {gesperrt && (
        <Bestaetigung urteile={neuUrteile(frage, antwort)} texte={texte} maximum={neuMaximum(frage)} antwort={a}
                      aufAntwort={aufAntwort} aufgegeben={aufgegeben === true} />
      )}
    </div>
  );
}
