/* A76 P3: Ablauf und Buchen der Karteikarte (`tu`, „Kann ich schon“), aus Karteikarte.tsx gezogen. */
import { useMemo, useReducer } from "react";
import type { Frage } from "@/daten/typen";
import type { MerkHaken } from "./Melden";
import { ueberspringe } from "@/kern/gekonnt";
import { kartenStart, kartenSchritt, zuBuchen, beurteilerFuer, type KartenAktion } from "@/kern/kartenablauf";

export function useKartenbuchung({ frage, poolId, ausVerlauf, antwortAusVerlauf, buche, aufAntwortGemerkt, aufErgebnis, merk, ueberspringen }: {
  /** Die gestellte (instanziierte) Frage. */
  frage: Frage;
  /** Die Pool-Kennung (nicht die der instanziierten Frage). */
  poolId: string;
  ausVerlauf: boolean;
  antwortAusVerlauf: unknown;
  buche?: ((frage: Frage, korrekt: boolean, opt?: { keinFehlerDeck?: boolean }) => void) | undefined;
  aufAntwortGemerkt?: ((antwort: unknown) => void) | undefined;
  aufErgebnis?: ((frage: Frage, korrekt: boolean) => void) | undefined;
  merk?: MerkHaken | undefined;
  ueberspringen?: (() => void) | undefined;
}) {
  const [zustand, schritt] = useReducer(kartenSchritt, undefined, () => kartenStart(ausVerlauf, antwortAusVerlauf));
  const beurteile = useMemo(() => beurteilerFuer(frage), [frage]);

  /* ============================= VERBUCHEN =============================
     ⛔ WANN gebucht wird, haengt am Typ (Regel: `zuBuchen` in kern/kartenablauf.ts).
     ⚠️ DIE MITTE ("Teilweise") ZAEHLT ALS NICHT RICHTIG, KOMMT ABER NICHT INS
        FEHLER-DECK (alte App app_loeser.js:704) – Regel in kern/verbuchen.ts. */
  /* „Kann ich schon“: nur an einer live Karte mit Lernstand. Vor der Antwort bucht es wie eine
     richtige Antwort und blendet aus (ein Schreiben, kern/gekonnt.ts), dann geht es weiter.
     ⚠️ `aufErgebnis` meldet es wie eine richtige Antwort – Tagesserie und Markiert zaehlen daran. */
  /* ⚠️ Kein `!ausVerlauf` hier: eine Karte aus dem Verlauf zeichnet weder die Knopfzeile noch die
     Abruf-Uebung noch den Zweig nach dem Pruefen (Sabotage 25.11.: die Sperre sperrte nichts). */
  const kannIchSchon = ueberspringen && merk && buche
    ? () => {
        merk.aendere((s) => ueberspringe(s, frage, poolId, Date.now()));
        aufErgebnis?.(frage, true);
        ueberspringen();
      }
    : undefined;

  function tu(a: KartenAktion) {
    const b = zuBuchen(zustand, a, beurteile);
    schritt(a);
    if (a.art === "antwort") aufAntwortGemerkt?.(a.antwort);
    if (!b) return;
    schritt({ art: "gebucht" });
    buche?.(frage, b.korrekt, { keinFehlerDeck: b.keinFehlerDeck });
    aufErgebnis?.(frage, b.korrekt);
  }

  return { zustand, tu, kannIchSchon };
}
