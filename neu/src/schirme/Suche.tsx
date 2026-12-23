/* SN1 (22.12.2026): eine Suche ueber Glossar, Kurs, Kurzseiten, Spickzettel und Fragen. Gesucht wird in `kern/suche.ts`.
   ⚠️ Liest den Kurs (0,5 MB) und wird darum nur ueber `huelle/faulschirme.ts` geladen.
   Abkuerzungen bleiben vor dem Tor draussen, mit demselben Hinweis wie im Glossar (AUFTRAG 22.12.2026). */
import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FRAGEN, frageMitId } from "@/daten/laden";
import type { StandHaken } from "@/huelle/useLernstand";
import { abkuerzungen, abkuerzungenFrei, begriffe, torHinweis } from "@/kern/glossar";
import { istMarkiert } from "@/kern/markiert";
import { notizFuer } from "@/kern/notiz";
import type { Bereich } from "@/kern/route";
import type { Lernstand } from "@/kern/stand";
import {
  ausschnitt, bereite, finde, fragenEintraege, fundstellen, glossarEintraege, kursEintraege, kurzEintraege, spickzettelEintraege,
  suchworte, type Eintrag, type Quelle,
} from "@/kern/suche";
import { imTeil, teilAus } from "@/kern/wichtigkeit";
import { KURS } from "./kursmodul";
import { KURZSEITEN } from "./kurzmodul";
import { KeinTreffer } from "./Nichtgefunden";
import { Suchfeld } from "./Suchfeld";
import { letzterSuchtext, merkeSuchtext } from "./suchtext";

const GRUPPEN: readonly { quelle: Quelle; name: string; zuerst: number }[] = [
  { quelle: "glossar", name: "Glossar", zuerst: 5 },
  { quelle: "kurs", name: "Kurs", zuerst: 5 },
  { quelle: "kurz", name: "Kurzseiten", zuerst: 3 },
  { quelle: "spickzettel", name: "Spickzettel", zuerst: 3 },
  { quelle: "frage", name: "Fragen", zuerst: 10 },
];
const MEHR = 20;

type GeheZu = (b: Bereich, frageId?: string | null, ziel?: string) => void;

function Markiertext({ text, worte }: { text: string; worte: readonly string[] }) {
  const raus: ReactNode[] = [];
  let pos = 0;
  for (const [von, bis] of fundstellen(text, worte)) {
    if (von > pos) raus.push(text.slice(pos, von));
    raus.push(<mark key={von} className="rounded-xs bg-primary/25 text-foreground">{text.slice(von, bis)}</mark>);
    pos = bis;
  }
  raus.push(text.slice(pos));
  return <>{raus}</>;
}

/** Marken rechts am Fragentreffer: Lesezeichen, anderer Pruefungsteil. */
function Fragenmarken({ id, stand }: { id: string; stand: Lernstand }) {
  const f = frageMitId(id);
  const teil = teilAus(stand.uebenAP);
  return (
    <>
      {istMarkiert(stand, id) && <><Star className="size-3.5 flex-none fill-current" aria-hidden /><span className="sr-only">markiert</span></>}
      {f && !imTeil(f, teil) && <Badge variant="outline" className="font-normal">nicht {teil === "ap2" ? "AP2" : "AP1"}</Badge>}
    </>
  );
}

function Treffer({ e, worte, stand, geheZu }: { e: Eintrag; worte: readonly string[]; stand: Lernstand; geheZu: GeheZu }) {
  const notiz = e.quelle === "frage" ? notizFuer(stand, e.ziel) : "";
  const oeffne = () => { if (e.quelle === "frage") geheZu("frage", e.ziel); else if (e.quelle !== "glossar") geheZu(e.quelle, null, e.ziel); };
  return (
    <li className="grid gap-1 rounded-lg border px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        {e.quelle === "glossar"
          ? <span className="min-w-0 text-[0.9375rem] font-medium [overflow-wrap:anywhere]"><Markiertext text={e.titel} worte={worte} /></span>
          : <Button type="button" variant="link" onClick={oeffne}
                    className="h-auto max-w-full min-w-0 shrink justify-start p-0 text-left text-[0.9375rem] font-medium whitespace-normal text-foreground underline decoration-dotted underline-offset-2 [overflow-wrap:anywhere]">
              <span className="min-w-0"><Markiertext text={e.titel} worte={worte} /></span>
            </Button>}
        {(e.quelle === "glossar" || e.quelle === "kurz") && <Badge variant="secondary" className="font-normal">{e.marke}</Badge>}
        {e.quelle === "frage" && <Fragenmarken id={e.ziel} stand={stand} />}
      </div>
      {/* Der Glossareintrag steht ganz da: er ist die Antwort, dahinter kaeme nichts mehr. */}
      <p className="max-w-[70ch] text-[0.8125rem] leading-relaxed whitespace-pre-line text-muted-foreground [overflow-wrap:anywhere]">
        <Markiertext text={e.quelle === "glossar" ? e.text : ausschnitt(e.text, worte)} worte={worte} />
      </p>
      {notiz && (
        <p className="max-w-[70ch] text-[0.8125rem] leading-relaxed [overflow-wrap:anywhere]">
          <span className="text-muted-foreground">Deine Notiz: </span><Markiertext text={ausschnitt(notiz, worte)} worte={worte} />
        </p>
      )}
    </li>
  );
}

function Gruppe({ name, zuerst, liste, ...rest }: {
  name: string; zuerst: number; liste: readonly Eintrag[]; worte: readonly string[]; stand: Lernstand; geheZu: GeheZu;
}) {
  const [zahl, setZahl] = useState(zuerst);
  if (liste.length === 0) return null;
  const uebrig = liste.length - zahl;
  return (
    <section className="grid gap-2" data-teil={`suche-${name.toLowerCase()}`}>
      <h2 className="text-[0.9375rem] font-semibold">{name} ({liste.length})</h2>
      <ul className="grid gap-2" aria-label={`Treffer ${name}`}>
        {liste.slice(0, zahl).map((e) => <Treffer key={e.key} e={e} {...rest} />)}
      </ul>
      {uebrig > 0 && (
        <Button type="button" variant="outline" size="sm" className="justify-self-start" onClick={() => setZahl((n) => n + MEHR)}>
          {Math.min(MEHR, uebrig)} weitere aus {name} zeigen
        </Button>
      )}
    </section>
  );
}

const baueFest = () => ({
  fuer: FRAGEN,
  kurs: bereite(kursEintraege(KURS)), kurz: bereite(kurzEintraege(KURZSEITEN)), spickzettel: bereite(spickzettelEintraege()), frage: bereite(fragenEintraege(FRAGEN)),
});
/** A7: einmal je Sitzung – wer einen Treffer oeffnet und zurueckkommt, wartet nicht noch einmal. */
let fest: ReturnType<typeof baueFest> | null = null;
function festerBestand() {
  if (fest?.fuer !== FRAGEN) fest = baueFest();
  return fest;
}

/** Alle Eintraege in Vergleichsform. */
function useBestand(stand: Lernstand) {
  const frei = abkuerzungenFrei(stand);
  const rest = useMemo(() => festerBestand(), []);
  const glossar = useMemo(() => bereite(glossarEintraege(begriffe(FRAGEN), frei ? abkuerzungen() : [])), [frei]);
  const bestand = useMemo(() => ({ ...rest, glossar }), [rest, glossar]);
  return { frei, bestand };
}

/** Fragen des eingestellten Pruefungsteils zuerst, sonst bleibt die Reihenfolge. */
function teilZuerst(liste: readonly Eintrag[], stand: Lernstand): Eintrag[] {
  const teil = teilAus(stand.uebenAP);
  const drin = (e: Eintrag) => { const f = frageMitId(e.ziel); return !!f && imTeil(f, teil); };
  return [...liste.filter(drin), ...liste.filter((e) => !drin(e))];
}

export function Suche({ lernstand, geheZu }: { lernstand: StandHaken; geheZu: GeheZu }) {
  const { stand } = lernstand;
  const [eingabe, setEingabe] = useState(letzterSuchtext);
  const { frei, bestand } = useBestand(stand);
  /* Auf langsamen Geraeten bleibt das Tippen fluessig, die Liste zieht nach. */
  const suche = useDeferredValue(eingabe);
  const worte = useMemo(() => suchworte(suche), [suche]);
  const aktiv = worte.join("").length >= 2;
  const treffer = useMemo(() => {
    const notiz = (e: Eintrag) => notizFuer(stand, e.ziel);
    return GRUPPEN.map((g) => ({
      g,
      liste: g.quelle === "frage" ? teilZuerst(finde(bestand.frage, suche, notiz), stand) : finde(bestand[g.quelle], suche),
    }));
  }, [bestand, suche, stand]);
  const summe = treffer.reduce((n, t) => n + t.liste.length, 0);

  return (
    <div className="grid min-h-0 grid-rows-[auto_minmax(0,1fr)] gap-3 px-6 pt-3.5 pb-6" data-teil="suche">
      <Suchfeld wert={eingabe} setze={(t) => { merkeSuchtext(t); setEingabe(t); }}
                name="Überall suchen" platzhalter="Begriff, Thema oder Fragennummer …" />
      <div className="grid min-h-0 auto-rows-max content-start gap-5 overflow-y-auto">
        <output className="block text-[0.8125rem] text-muted-foreground">
          {!aktiv ? "Sucht in Glossar, Kurs, Kurzseiten, Spickzettel, Fragen und deinen Notizen. Mehrere Wörter grenzen ein."
            : summe === 0 ? "Nichts gefunden." : `${summe} Treffer`}
        </output>
        {!frei && <p className="text-[0.8125rem] text-muted-foreground">{torHinweis(stand)}</p>}
        {aktiv && summe === 0 && (
          <KeinTreffer>Dazu steht hier nichts. Weniger Wörter oder eine andere Schreibweise versuchen?</KeinTreffer>
        )}
        {/* `key`: bei neuem Suchtext beginnt jede Gruppe wieder kurz. */}
        {aktiv && treffer.map(({ g, liste }) => (
          <Gruppe key={`${g.quelle}|${suche}`} name={g.name} zuerst={g.zuerst} liste={liste} worte={worte} stand={stand} geheZu={geheZu} />
        ))}
      </div>
    </div>
  );
}
