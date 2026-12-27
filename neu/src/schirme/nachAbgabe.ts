/* Was nach der Abgabe noch gebucht wird: Selbstbewertung und Bestaetigung. Aus `Simulation.tsx` gezogen (U2), weil die Statistik
   dieselbe Auswertung zeigt. `schritt` zieht die Anzeige nach; wer sie aus dem Lernstand liest, braucht es nicht. */
import type { StandHaken } from "@/huelle/useLernstand";
import { bildMitId } from "@/daten/karten";
import { neuesterStand, zieheLetzteNach } from "@/kern/letztepruefung";
import { mitBestaetigt, mitSelbst, type Auswertung, type SimAktion } from "@/kern/simablauf";
import { verbucheBestaetigung, verbucheSelbstbewertung, type DeckSpur } from "@/kern/simulation";
import type { SelbstWert } from "@/kern/teilpunkte";

const ortVon = (a: Auswertung) => (a.platz === undefined ? undefined : { platz: a.platz, zeitSek: a.zeitSek });

export function nachAbgabe(lernstand: Pick<StandHaken, "aendere">, fertig: Auswertung | null, schritt: (a: SimAktion) => void = () => {}) {
  /* V4: die Selbstbewertung einer offenen Aufgabe NACH der Abgabe – Punkte, Note und Historie ziehen mit. */
  function bewerteSelbst(i: number, wert: SelbstWert) {
    if (!fertig) return;
    const id = fertig.fragen[i]!.id;
    let spur: DeckSpur | undefined;
    let basis = fertig;
    lernstand.aendere((s) => {
      basis = neuesterStand(s, fertig, bildMitId);
      const neu = mitSelbst(basis, i, wert);
      const vorher = basis.selbst[i];
      const nach = verbucheSelbstbewertung(s, fertig.fragen[i]!, vorher, wert, neu.erg, Date.now(), ortVon(fertig), basis.deckSpur?.[i]);
      /* S4: nur der Klick, der die Frage ins Fehler-Deck bringt, wird gemerkt. Aus DIESER Buchung gelesen: Verwirft sie ein anderer Tab,
         passt die Spur spaeter nicht, und dessen Karte bleibt. */
      if (wert < 0.5 && (vorher === undefined || vorher >= 0.5)) spur = { davor: s.fehlerDeck[id] ?? null, danach: nach.fehlerDeck[id] ?? null };
      return zieheLetzteNach(nach, spur ? { ...neu, deckSpur: { ...neu.deckSpur, [i]: spur } } : neu);
    });
    if (basis !== fertig) schritt({ art: "abgegeben", auswertung: basis });   // Z2: was ein anderer Tab bewertet hat, zeigt der Schirm mit
    schritt({ art: "selbst", i, wert, spur });
  }

  /* G2: Bestaetigung NACH der Abgabe (neue Typen, Punkteliste). S1: Jede Entscheidung aendert das vorlaeufige Ergebnis. */
  function bestaetige(i: number, antwort: unknown) {
    if (!fertig || mitBestaetigt(fertig, i, antwort) === fertig) return;
    let basis = fertig;
    lernstand.aendere((s) => {
      basis = neuesterStand(s, fertig, bildMitId);
      const neu = mitBestaetigt(basis, i, antwort);
      if (neu === basis) return s;   // in einem anderen Tab schon abgeschlossen
      return zieheLetzteNach(verbucheBestaetigung(s, neu.fragen[i]!, basis.antworten[i], neu.antworten[i], neu.teil[i] ?? 0, neu.erg, Date.now(), ortVon(fertig)), neu);
    });
    if (basis !== fertig) schritt({ art: "abgegeben", auswertung: basis });
    schritt({ art: "bestaetigt", i, antwort });
  }

  return { bewerteSelbst, bestaetige };
}
