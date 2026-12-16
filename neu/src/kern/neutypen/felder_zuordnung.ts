/* ============================================================================
   T2 (16.12.2026, PLAN_IHK_TYPEN 4.2): ZUORDNUNG Lerner-Zeile → Soll-Zeile bei `zeilenFrei`.
   Gesucht ist die Zuordnung mit der hoechsten Summe der Trefferpunkte, jede Soll-Zeile hoechstens einmal – sonst zaehlte
   dieselbe Nennung zweimal. Bei Gleichstand bekommt die fruehere Lerner-Zeile die erste freie Soll-Zeile der `folge` (fest, nicht zufaellig).
   Rechenweg: Bitmaske ueber die Soll-Zeilen (die Frage hat hoechstens `MAX_FREI` davon, `pruefe` sichert das).
   ============================================================================ */

/** Mehr Soll-Zeilen rechnet die Zuordnung nicht (2^12 Masken je Lerner-Zeile). */
export const MAX_FREI = 12;

/**
 * `punkte[l][s]` = Trefferpunkte der Lerner-Zeile l auf der Soll-Zeile s.
 * `folge`: in dieser Reihenfolge werden Soll-Zeilen bei Gleichstand vergeben (Vorgabe 0, 1, …). `felder.ts` gibt die
 * punktstaerkste zuerst: eine Zeile ohne Treffer, die der Lerner bestaetigt, soll nicht auf einer leichten Zeile landen (pruefer 16.12.).
 * Ergebnis: je Lerner-Zeile der Index ihrer Soll-Zeile, `-1` nur, wenn keine Soll-Zeile mehr frei ist.
 */
export function zuordnung(punkte: ReadonlyArray<readonly number[]>, soll: number, folge?: readonly number[]): number[] {
  const n = Math.min(Math.max(0, soll), MAX_FREI);
  const reihe = folge && folge.length === n && new Set(folge).size === n && folge.every((s) => Number.isInteger(s) && s >= 0 && s < n)
    ? folge : Array.from({ length: n }, (_, s) => s);
  const merk = new Map<number, number>();
  /** Bestwert ab Lerner-Zeile l mit den belegten Soll-Zeilen `maske`. */
  const best = (l: number, maske: number): number => {
    if (l >= punkte.length) return 0;
    const schluessel = l * (1 << n) + maske;
    const alt = merk.get(schluessel);
    if (alt !== undefined) return alt;
    let wert = -1;
    for (const s of reihe) {
      if (maske & (1 << s)) continue;
      wert = Math.max(wert, (punkte[l]?.[s] ?? 0) + best(l + 1, maske | (1 << s)));
    }
    if (wert < 0) wert = best(l + 1, maske);   // alle Soll-Zeilen belegt
    merk.set(schluessel, wert);
    return wert;
  };
  const aus: number[] = [];
  let maske = 0;
  for (let l = 0; l < punkte.length; l++) {
    const ziel = best(l, maske);
    let wahl = -1;
    for (const s of reihe) {
      if (wahl < 0 && !(maske & (1 << s)) && Math.abs((punkte[l]?.[s] ?? 0) + best(l + 1, maske | (1 << s)) - ziel) < 1e-9) wahl = s;
    }
    if (wahl >= 0) maske |= 1 << wahl;
    aus.push(wahl);
  }
  return aus;
}
