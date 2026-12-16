/* G0/T2 (16.12.2026, PLAN_IHK_TYPEN 4.2): der Fragetyp `felder` – Tabelle ausfuellen, danach bestaetigen.
   Antwort feste Zeilen: `{ werte: { [id]: Text | Index | Indizes }, bestaetigt, fertig }`.
   Antwort `zeilenFrei`: `{ werte: { zeilen: Array<{ [Spaltenindex]: Wert }> }, … }` – der Lerner fuellt `nennungen` leere Zeilen,
   jede nach dem Muster der ersten Soll-Zeile (`pruefe` verlangt gleiche Spalten). Ist alles leer, `undefined` (2.2). */
import { neuMaximum, neuUrteile } from "@/kern/neutypen/register";
import { leseAntwort } from "@/kern/neutypen/vertrag";
import { istObjekt } from "@/kern/pruefe";
import { Bestaetigung, type ElementText } from "./Bestaetigung";
import { Feldzeilen } from "./Feldzeilen";
import { feldName, istFeld, type Feld, type FeldWert, type Zelle } from "./feldzelle";
import type { EingabeProps } from "./vertrag";

/** Die Musterloesung eines Feldes, wie sie nach dem Pruefen dasteht. */
function loesungText(z: Feld): string {
  switch (z.art) {
    case "text": return z.muster;
    case "zahl": return String(z.loesung[0] ?? "").replace(".", ",") + (z.einheit ? " " + z.einheit : "");
    case "auswahl": return z.optionen[z.loesungIndex] ?? "";
    case "mehrfach": return [...z.loesungIndizes].sort((a, b) => a - b).map((i) => z.optionen[i] ?? "").join(", ");
    case "adresse":
    default: return z.loesung[0] ?? "";
  }
}

/** Feld-id der freien Zeile r, Spalte c – nur in der Eingabe, nie in der Antwort. */
const freiId = (r: number, c: number): string => `frei:${r}:${c}`;
const ohneLeere = (o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).filter(([, w]) => w !== undefined));

type Frage = EingabeProps<"felder">["frage"];
/** `zeilenFrei`: `nennungen` leere Zeilen nach dem Muster der ersten Soll-Zeile. */
function freieZeilen(frage: Frage): Zelle[][] {
  const muster = frage.zeilen[0] ?? [];
  return Array.from({ length: frage.nennungen ?? 0 }, (_, r) => muster.map((z, c) => (istFeld(z) ? Object.assign({}, z, { id: freiId(r, c) }) : z)));
}

export function Felder({ frage, antwort, aufAntwort, gesperrt, aufgegeben, nurAnzeige }: EingabeProps<"felder">) {
  const a = leseAntwort(antwort);
  const werte = istObjekt(a.werte) ? a.werte : {};
  const frei = frage.zeilenFrei === true;
  const lerner: unknown[] = frei && Array.isArray(werte.zeilen) ? werte.zeilen : [];
  const zeilen = frei ? freieZeilen(frage) : frage.zeilen;
  const stand: Record<string, unknown> = frei
    ? Object.fromEntries(zeilen.flatMap((zeile, r) => {
      const l = lerner[r];
      return zeile.map((_, c) => [freiId(r, c), istObjekt(l) ? l[String(c)] : undefined]);
    }))
    : werte;

  const texte = new Map<string, ElementText>();
  frage.zeilen.forEach((zeile, r) => zeile.forEach((z, c) => {
    if (istFeld(z)) {
      texte.set(z.id, { name: frei ? `${frage.spalten[c] || `Spalte ${c + 1}`}, Lösung ${r + 1}` : feldName(frage.spalten, r, c), loesung: loesungText(z) });
    }
  }));

  function setze(id: string, wert: FeldWert | undefined) {
    if (!frei) {
      const neu = ohneLeere({ ...werte, [id]: wert });
      aufAntwort(Object.keys(neu).length === 0 ? undefined : { werte: neu });
      return;
    }
    const [, r = -1, c = -1] = id.split(":").map(Number);
    const neu = zeilen.map((_, i) => {
      const alt = lerner[i];
      const zeile = istObjekt(alt) ? { ...alt } : {};
      return i === r ? ohneLeere({ ...zeile, [String(c)]: wert }) : zeile;
    });
    /* Leere Zeilen am Ende fallen weg; leere dazwischen bleiben, sonst rutschte die Zeilennummer. */
    while (neu.length > 0 && Object.keys(neu.at(-1) ?? {}).length === 0) neu.pop();
    aufAntwort(neu.length === 0 ? undefined : { werte: { zeilen: neu } });
  }

  return (
    <div className="flex flex-col gap-4">
      {frei && (
        <p className="text-[0.8125rem] text-muted-foreground">
          Fülle {frage.nennungen === 1 ? "eine Zeile" : `${frage.nennungen ?? 0} Zeilen`} – die Reihenfolge zählt nicht.
        </p>
      )}
      <Feldzeilen spalten={frage.spalten} zeilen={zeilen} stand={stand} aufWert={setze} gesperrt={gesperrt} />
      {gesperrt && (
        <Bestaetigung urteile={neuUrteile(frage, antwort)} texte={texte} maximum={neuMaximum(frage)} antwort={a}
                      aufAntwort={aufAntwort} aufgegeben={aufgegeben === true} nurAnzeige={nurAnzeige === true} />
      )}
    </div>
  );
}
