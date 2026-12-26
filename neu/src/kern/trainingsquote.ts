/* Auszaehlen der Felder, gemeinsam fuer Gantt- und Netzplan-Training. Was ein richtiges Feld ist, sagt jedes Training selbst. */
export interface Pruefung {
  richtig: number;
  gesamt: number;
  /** Gerundete Prozent — die Zahl, an der das Verbuchen haengt. */
  quote: number;
  alleOk: boolean;
}

/** Zaehlt die richtigen Felder ueber alle Vorgaenge. */
export function zaehleFelder<V, F>(vorgaenge: readonly V[], felder: readonly F[], stimmt: (v: V, feld: F) => boolean): Pruefung {
  const gesamt = vorgaenge.length * felder.length;
  const richtig = vorgaenge.reduce((n, v) => n + felder.filter((feld) => stimmt(v, feld)).length, 0);
  const quote = gesamt ? Math.round((richtig / gesamt) * 100) : 0;
  return { richtig, gesamt, quote, alleOk: gesamt > 0 && richtig === gesamt };
}
