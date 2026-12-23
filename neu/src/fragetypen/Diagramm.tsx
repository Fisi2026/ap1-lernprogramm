/* T8a (16.12.2026, PLAN_IHK_TYPEN 4.8): der Fragetyp `diagramm` – Knoten und Verbindungen als Zeilen, die Zeichnung entsteht
   daraus. Unter der letzten Zeile steht immer eine leere: tippen legt an, ohne Knopf und ohne Maus.
   Antwort: `{ werte: { knoten, kanten }, bestaetigt, fertig }`; ist alles leer, `undefined` (2.2). */
import { neuLoesung, neuMaximum, neuUrteile } from "@/kern/neutypen/register";
import { elemente, leseModell, leseVorgabe, type Modell } from "@/kern/neutypen/diagramm_lesen";
import { paletteVon } from "@/kern/neutypen/diagramm_paletten";
import { istLeer } from "@/kern/neutypen/diagramm_zeilen";
import { vergleiche } from "@/kern/neutypen/diagramm_vergleich";
import { leseAntwort } from "@/kern/neutypen/vertrag";
import { Bestaetigung, type ElementText } from "./Bestaetigung";
import { DiagrammZeichnung } from "./DiagrammZeichnung";
import { DiagrammZeilen } from "./DiagrammZeilen";
import type { EingabeProps } from "./vertrag";

export function Diagramm({ frage, antwort, aufAntwort, gesperrt, aufgegeben, nurAnzeige }: EingabeProps<"diagramm">) {
  const palette = paletteVon(frage.palette);
  if (!palette) return null;
  const a = leseAntwort(antwort), eigen = leseModell(a.werte), vorgabe = leseVorgabe(frage);
  const ganz = (m: Modell): Modell => ({ knoten: [...vorgabe.knoten, ...m.knoten], kanten: [...vorgabe.kanten, ...m.kanten] });
  const fest = new Set(vorgabe.knoten.map((k) => k.id));
  const texte = new Map(elemente(frage).map((e): [string, ElementText] => [e.id, { name: e.titel, loesung: e.loesung }]));
  const offen = gesperrt ? vergleiche(frage, a.werte).offen : [];
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <DiagrammZeilen palette={palette} vorgabe={vorgabe} eigen={eigen} gesperrt={gesperrt}
                      aufModell={(m) => aufAntwort(istLeer(m, palette.knoten.keys().next().value) ? undefined : { werte: m })} />
      <DiagrammZeichnung palette={palette} modell={ganz(eigen)} fest={fest} titel={gesperrt ? "Dein Diagramm" : "Zeichnung"} />
      {gesperrt && (
        <>
          <DiagrammZeichnung palette={palette} modell={ganz(leseModell(neuLoesung(frage).werte))} fest={fest} titel="Musterlösung" />
          {offen.length > 0 && !aufgegeben && (
            <p className="text-[0.8125rem] text-muted-foreground">
              {`Nicht zugeordnet: ${offen.join(", ")}.`}
              {!nurAnzeige && !a.fertig && " Hast du damit etwas aus der Lösung gleichwertig dargestellt, hake es dort an."}
            </p>
          )}
          <Bestaetigung urteile={neuUrteile(frage, antwort)} texte={texte} maximum={neuMaximum(frage)} antwort={a}
                        aufAntwort={aufAntwort} aufgegeben={aufgegeben === true} nurAnzeige={nurAnzeige === true} />
        </>
      )}
    </div>
  );
}
