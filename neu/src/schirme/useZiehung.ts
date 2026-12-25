/* Der gemeinsame Ablauf von Ueben und Klausurvorbereitung (A76): Reducer, Ziehen samt Buchen,
   einmal je Auswahl ziehen und das Serien-Angebot. Die Schirme liefern nur, WAS gezogen wird. */
import { useCallback, useEffect, useEffectEvent, useReducer, useRef, useState } from "react";
import { FRAGEN, frageMitId } from "@/daten/laden";
import type { Frage } from "@/daten/typen";
import type { StandHaken } from "@/huelle/useLernstand";
import { neuerVersuch } from "@/kern/instanz";
import type { Lernstand } from "@/kern/stand";
import { nachDemZiehen, type Ziehkontext } from "@/kern/ziehen";
import {
  UEBEN_START, uebenSchritt, angebotMoeglich, wartetAufBewertung, wartetAufPruefung, type UebenZug, type UebenZustand,
} from "@/kern/uebenablauf";

/** Was jede Ziehung aus Stand und Ablauf bekommt. */
export type Ziehlage = Pick<Ziehkontext, "stand" | "alle" | "nachId" | "letzteThemen" | "serie" | "heute">;

/* EA4-22: der letzte Ablauf je Lernstand, nur solange die Seite offen ist. Wer eine Antwort begonnen hat und kurz im Glossar
   nachsieht, findet sie mit derselben Auswahl wieder; vorher war sie weg. Ohne offene Eingabe wird wie bisher neu gezogen. */
const zuletzt = new WeakMap<object, { ausloeser: string; ablauf: UebenZustand }>();
function begonnen(quelle: object, ausloeser: string): UebenZustand | null {
  const z = zuletzt.get(quelle);
  return z?.ausloeser === ausloeser && (wartetAufPruefung(z.ablauf) || wartetAufBewertung(z.ablauf)) ? z.ablauf : null;
}

export function useZiehung(
  lernstand: StandHaken,
  /** Die Ziehregel des Schirms – stabil halten (`useCallback` oder Modulfunktion). */
  zieher: (lage: Ziehlage) => UebenZug,
  /** Wechselt er, wird neu gezogen. */
  ausloeser: string,
  /** Kennungen fuer die Themen-Serie nach einer falschen Antwort auf `f` (#60). */
  kandidaten: (stand: Lernstand, f: Frage) => string[],
) {
  /* N37 U5 (E60): der ABLAUF steht als reiner Reducer in `kern/uebenablauf.ts` (DOM-frei getestet) –
     Verlauf mit Antworten, Zufallsaufgabe, "live", Themen-Serie (#60), Angebot, letzte Themen.
     Die Gruende der einzelnen Regeln stehen dort; die Fehler, die sie beheben, am Zeichnen. */
  const { quelle } = lernstand;
  const [fortsetzung] = useState(() => begonnen(quelle, ausloeser));
  const [ablauf, schritt] = useReducer(uebenSchritt, fortsetzung ?? UEBEN_START);
  const fortgesetzt = useRef(fortsetzung && ausloeser);
  useEffect(() => { zuletzt.set(quelle, { ausloeser, ablauf }); }, [quelle, ausloeser, ablauf]);

  /* ⛔⛔ HIER LAG EIN FEHLER, GEFUNDEN AM 14.09.2026 VOM SCHIRM-TEST:
     Die erste Fassung hat GEZOGEN und dabei zwei aeussere Variablen gesetzt —
     mitten in einem `setState`-Updater. Ein Updater laeuft aber nicht sofort,
     sondern beim naechsten Zeichnen, und React darf ihn zweimal aufrufen. Die
     Zeilen danach lasen deshalb Werte, die es noch gar nicht gab: die Karte
     blieb bei "Wird gezogen …", und was danach gebucht wurde, fiel ins Leere.
     ►► **Ein State-Updater ist kein Ort fuer Seiteneffekte.** Gezogen wird jetzt
        VORHER, aus dem aktuellen Stand; der Updater tut nur noch eines. */
  const zieheNaechste = useCallback(() => {
    const z = zieher({
      /* CR3: der Stand von JETZT, nicht der des letzten Zeichnens – „Kann ich schon“ blendet aus und zieht im selben Klick. */
      stand: lernstand.quelle.zustand().stand, alle: FRAGEN, nachId: (id) => frageMitId(id),
      letzteThemen: ablauf.letzteThemen, serie: ablauf.serie, heute: Date.now(),
    });
    const zug = z.zug;
    if (zug) lernstand.aendere((alt) => nachDemZiehen(alt, zug, z.frage));
    schritt({ art: "gezogen", ergebnis: z.ergebnis, serieVerbraucht: z.serieVerbraucht, versuch: neuerVersuch() });
  }, [lernstand, ablauf.letzteThemen, ablauf.serie, zieher]);

  /* ⛔⛔ HIER LAG EIN FEHLER, GEFUNDEN AM 14.09.2026 BEIM EINHAENGEN DES
     GENERATORS: die erste Fassung zog, "solange der Verlauf leer ist". Eine
     Zufallsaufgabe kommt aber gar nicht in den Verlauf — die Bedingung blieb
     also wahr, der Effekt lief wieder und wieder, und am Ende stand irgendeine
     Frage da statt der Aufgabe. **Eine Abbruchbedingung, die am Ergebnis haengt,
     bricht nicht ab, wenn das Ergebnis anderswo landet.**
     ►► Gezogen wird jetzt genau einmal je Auswahl: der Effekt haengt am
        Ausloeser (Fach bzw. Themenwahl) und sonst an nichts. Der Ref haelt die jeweils neueste
        Fassung von `zieheNaechste`, damit er nicht selbst zur Abhaengigkeit wird.
     N32: statt des Refs, der im Zeichnen beschrieben wurde, ein Effekt-Ereignis (React 19.2) -
        es sieht immer die neueste Fassung und ist keine Abhaengigkeit. */
  const zieheBeiWechsel = useEffectEvent(() => zieheNaechste());
  useEffect(() => {
    if (fortgesetzt.current === ausloeser) return;
    fortgesetzt.current = null;
    /* Gewollt: der Ausloeser kann aus dem gespeicherten Stand kommen (auch ein anderer Tab kann ihn
       aendern) - das Ziehen folgt diesem aeusseren Zustand, nicht einem Klick. */
    // oxlint-disable-next-line react/set-state-in-effect
    zieheBeiWechsel();
  // oxlint-disable-next-line react/exhaustive-effect-dependencies -- Absicht: `ausloeser` loest das neue Ziehen aus; der Effekt liest ihn nicht, nur das Effekt-Ereignis
  }, [ausloeser]);

  /* #60: nach einer FALSCHEN Antwort eine kleine Serie aus demselben Thema
     anbieten — aber nur, wenn gerade keine laeuft und es ueberhaupt etwas zu
     ueben gibt. Die Regel selbst steht in `kern/serie.ts`. */
  function aufErgebnis(f: Frage, korrekt: boolean) {
    schritt({ art: "beantwortet" });
    if (!angebotMoeglich(ablauf, korrekt)) return;
    const ids = kandidaten(lernstand.stand, f);
    if (ids.length) schritt({ art: "angebot", frage: f, ids });
  }

  return { ablauf, schritt, zieheNaechste, aufErgebnis };
}
