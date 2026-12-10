/* ============================================================================
   „ALS NÄCHSTES“ — die eine Zeile oben auf dem Einstieg (A130 Teil E, LS V3)
   Gerechnet ohne Oberfläche. ⛔ Jede Zahl ist gemessen, nichts erfunden:
     * fällige Karten nur mit Pool (`null` sonst) und nur die, die Üben ziehen kann;
     * „schwächstes“ Gebiet nur mit Daten (`mitDaten`), sonst „ungeübtes“ (A66);
     * Tage bis AP1 nur, wenn ein Prüfungsdatum gesetzt ist (Vorgabe setzt Teil A).
   Löst die tote Startseite ab (LS V4: kein zweiter Weg zu denselben Zahlen).
   ============================================================================ */
import type { Lernstand } from "./stand";
import type { Frage } from "@/daten/typen";
import { kennzahlen } from "./kennzahlen";
import { schwaechstesGebietMitDaten } from "./tagesserie";
import { gebietName, statProGebiet } from "./lernen.ts";

export interface AlsNaechstes {
  /** Fällige Fehler-Deck-Karten, die Üben ziehen kann; `null` ohne Pool. */
  faellig: number | null;
  /** Das Gebiet für den einen Knopf: `schwach` = Trefferquote gemessen, `ungeuebt` = noch ohne Daten. */
  gebiet: { code: string; name: string; art: "schwach" | "ungeuebt"; quote: number | null } | null;
  heute: number;
  tagesziel: number;
  /** Tage bis zur Prüfung; `null` ohne Datum. */
  tage: number | null;
}

export function alsNaechstes(stand: Lernstand, alle: readonly Frage[] | null, jetzt: number): AlsNaechstes {
  const pool = alle && alle.length ? alle : null;
  const map = pool ? new Map(pool.map((f) => [f.id, f])) : null;
  const k = kennzahlen(stand, jetzt, map ? (id) => map.get(id) : null);
  let gebiet: AlsNaechstes["gebiet"] = null;
  if (pool) {
    const sg = schwaechstesGebietMitDaten(stand, pool);
    const e = statProGebiet(stand.statistik)[sg.gebiet];
    gebiet = {
      code: sg.gebiet, name: gebietName(sg.gebiet), art: sg.mitDaten ? "schwach" : "ungeuebt",
      quote: sg.mitDaten && e && e.gesamt ? Math.round((e.richtig / e.gesamt) * 100) : null,
    };
  }
  return { faellig: k.faellig, gebiet, heute: k.heute, tagesziel: k.tagesziel, tage: k.tageBisPruefung };
}

/** Die Zeile als Text-Teile, in fester Reihenfolge; Fehlendes steht nicht da. */
export function naechstesTeile(n: AlsNaechstes): string[] {
  const t: string[] = [];
  if (n.faellig !== null && n.faellig > 0) t.push(`${n.faellig} ${n.faellig === 1 ? "Karte" : "Karten"} fällig`);
  if (n.gebiet) {
    t.push(n.gebiet.art === "schwach"
      ? `schwächstes Gebiet: ${n.gebiet.code} ${n.gebiet.name}${n.gebiet.quote !== null ? ` (${n.gebiet.quote} %)` : ""}`
      : `noch ungeübt: ${n.gebiet.code} ${n.gebiet.name}`);
  }
  if (n.tagesziel > 0) t.push(`heute ${n.heute} von ${n.tagesziel}`);
  if (n.tage !== null && n.tage >= 0) t.push(n.tage === 0 ? "AP1 ist heute" : `${n.tage} ${n.tage === 1 ? "Tag" : "Tage"} bis AP1`);
  return t;
}
