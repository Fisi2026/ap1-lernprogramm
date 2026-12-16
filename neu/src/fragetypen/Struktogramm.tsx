/* T6 (16.12.2026, PLAN_IHK_TYPEN 4.6): der Fragetyp `struktogramm`. Bedient wird die Elementliste, die Zeichnung zeigt an.
   Antwort: `{ werte: { baum }, bestaetigt, fertig }`; steht nur das Vorgegebene da, `undefined` (2.2). */
import { FieldDescription } from "@/components/ui/field";
import { neuMaximum, neuUrteile } from "@/kern/neutypen/register";
import { alle, ARTEN, leseBaum, leseSoll, type Knoten } from "@/kern/neutypen/struktogramm_baum";
import { mitNummer, nummern, startBaum } from "@/kern/neutypen/struktogramm_bearbeiten";
import { ueberzaehlige } from "@/kern/neutypen/struktogramm";
import { leseAntwort } from "@/kern/neutypen/vertrag";
import { istObjekt } from "@/kern/pruefe";
import { Bestaetigung, type ElementText } from "./Bestaetigung";
import { StruktogrammBild } from "./StruktogrammBild";
import { StruktogrammListe } from "./StruktogrammListe";
import type { EingabeProps } from "./vertrag";

function elementTexte(soll: unknown): Map<string, ElementText> {
  return new Map([...nummern(leseSoll(soll) ?? [])].flatMap(([k, nummer]): Array<[string, ElementText]> =>
    k.id === undefined ? [] : [[k.id, { name: `Block ${nummer}: ${ARTEN.get(k.art)?.titel}`, loesung: k.text }]]));
}

/** Sind Bloecke zu viel, zaehlen Treffer nur nach Bestaetigung (`fraglich` im Kern) – der Lerner soll den Grund sehen. */
function Zuviel({ n, offen }: { n: number; offen: boolean }) {
  if (n === 0) return null;
  return (
    <FieldDescription>
      {`Überzählige oder falsch eingeordnete Blöcke: ${n}.`}
      {offen && " Deshalb zählen die übrigen Treffer nur, wenn du sie bestätigst."}
    </FieldDescription>
  );
}

export function Struktogramm({ frage, antwort, aufAntwort, gesperrt, aufgegeben, nurAnzeige }: EingabeProps<"struktogramm">) {
  const a = leseAntwort(antwort);
  const baum = istObjekt(a.werte) ? mitNummer(leseBaum(a.werte.baum)) : startBaum(frage.vorgabe);
  const setze = (neu: Knoten[]) => aufAntwort(alle(neu).every((k) => k.fest) ? undefined : { werte: { baum: neu } });
  const urteile = gesperrt ? neuUrteile(frage, antwort) : [];
  const offen = !aufgegeben && !nurAnzeige && !a.fertig && urteile.some((u) => u.vorschlag && !u.sicher);
  return (
    <div className="flex min-w-0 flex-col gap-4">
      {/* F6: seit 2025 nicht mehr im AP1-Katalog. */}
      <FieldDescription>Struktogramme stehen seit 2025 nicht mehr im AP1-Katalog – Übung aus älteren Prüfungen.</FieldDescription>
      {!gesperrt && <StruktogrammListe baum={baum} bausteine={frage.bausteine} aufBaum={setze} />}
      <StruktogrammBild baum={baum} />
      {gesperrt && <Zuviel n={ueberzaehlige(frage, a.werte)} offen={offen} />}
      {gesperrt && (
        <Bestaetigung urteile={urteile} texte={elementTexte(frage.soll)} maximum={neuMaximum(frage)} antwort={a}
                      aufAntwort={aufAntwort} aufgegeben={aufgegeben === true} nurAnzeige={nurAnzeige === true} />
      )}
    </div>
  );
}
