/* ============================================================================
   ONLINE-MELDUNGEN: VERSAND MIT WARTESCHLANGE (N20b, Entscheid E8)

   ⛔ EIGENE SCHLÜSSEL im localStorage, NICHT im Lernstand `ap1v2_state`: den
      liest und schreibt auch die alte App, und was dort neu hinzukommt, muss sie
      unverändert durchreichen. Warteschlange und Gerätekennung gehören nur dem
      Neubau.
   ⚠️ Gesendet wird sofort; scheitert das Netz, bleibt der Eintrag liegen und
      geht beim nächsten Start oder beim Ereignis `online` hinaus.
   ⚠️ Eine vom Server ABGEWIESENE Meldung (400) wird nicht endlos wiederholt –
      sie wird als abgewiesen vermerkt. 429 und 5xx bleiben in der Schlange.
   ============================================================================ */
export const S_SCHLANGE = "ap1v2_meldeschlange";
export const S_GERAET = "ap1v2_geraet";
const S_ERGEBNIS = "ap1v2_meldeergebnis";

import { istObjekt, istText, istZahl } from "./pruefe.ts";
import { sichererSpeicher } from "./stand.ts";

export interface Ablage { getItem(k: string): string | null; setItem(k: string, v: string): void }

/** Ersatz ohne Browser-Speicher: haelt bis zum Schliessen des Tabs. */
const nurDieserTab = new Map<string, string>();
const ERSATZ: Ablage = {
  getItem: (k) => nurDieserTab.get(k) ?? null,
  setItem: (k, v) => { nurDieserTab.set(k, v); },
};
/** Der Browser-Speicher fuer Warteschlange und Geraetekennung. ⛔ Nie `localStorage` direkt anfassen: sind alle
    Websitedaten blockiert, wirft schon der Zugriff – beim Start wurde davon die ganze App weiss (RO1, 22.12.2026). */
export function browserAblage(): Ablage { return sichererSpeicher() ?? ERSATZ; }

export interface Ausstehend { frageId: string; grund: string; text: string; datum: number }
export type Versandstand = "gesendet" | "wartet" | "abgewiesen";
interface Ergebnis { datum: number; stand: "gesendet" | "abgewiesen" }

/* N38 Q1: liefert `unknown` – vorher `JSON.parse(roh) as T`, die Form war nur behauptet.
   Jeder Leser prueft selbst, was er braucht (`undefined` = nichts oder unlesbar). */
/* CR2 (23.12.2026): Was der volle Speicher nicht nimmt, bleibt bis zum Schliessen des Tabs hier – die Meldung geht trotzdem hinaus. */
const ungespeichert = new WeakMap<Ablage, Map<string, string>>();
function lies(ablage: Ablage, k: string): unknown {
  try {
    const roh = ungespeichert.get(ablage)?.get(k) ?? ablage.getItem(k);
    return roh ? JSON.parse(roh) : undefined;
  } catch { return undefined; }
}
const istAusstehend = (x: unknown): x is Ausstehend =>
  istObjekt(x) && istText(x.frageId) && istText(x.grund) && istText(x.text) && istZahl(x.datum);
function ergebnisse(ablage: Ablage): Record<string, unknown> {
  const e = lies(ablage, S_ERGEBNIS);
  return istObjekt(e) ? e : {};
}
function schreib(ablage: Ablage, k: string, wert: unknown): void {
  const text = JSON.stringify(wert);
  const hier = ungespeichert.get(ablage) ?? new Map<string, string>();
  try { ablage.setItem(k, text); hier.delete(k); } catch { hier.set(k, text); }
  ungespeichert.set(ablage, hier);
}

/** Zufällige Kennung dieses Geräts – nur für die Mengenbremse des Servers. */
export function geraetKennung(ablage: Ablage, neu: () => string = () => crypto.randomUUID()): string {
  const alt = lies(ablage, S_GERAET);
  if (istText(alt) && /^[A-Za-z0-9-]{16,64}$/.test(alt)) return alt;
  const k = neu();
  schreib(ablage, S_GERAET, k);
  return k;
}

export function schlange(ablage: Ablage): Ausstehend[] {
  const s = lies(ablage, S_SCHLANGE);
  return Array.isArray(s) ? s.filter(istAusstehend) : [];   // Unlesbares haette der Server mit 400 abgewiesen
}

/** Stellt eine Meldung ein; eine ältere, noch nicht gesendete zur selben Frage wird ersetzt. */
export function vormerken(ablage: Ablage, m: Ausstehend): void {
  schreib(ablage, S_SCHLANGE, [...schlange(ablage).filter((x) => x.frageId !== m.frageId), m]);
}

/** Nimmt eine noch nicht gesendete Meldung zurück. Gesendete bleiben beim Betreiber. */
export function zuruecknehmen(ablage: Ablage, frageId: string): void {
  schreib(ablage, S_SCHLANGE, schlange(ablage).filter((x) => x.frageId !== frageId));
}

export function versandstand(ablage: Ablage, frageId: string, datum: number): Versandstand | null {
  if (schlange(ablage).some((x) => x.frageId === frageId && x.datum === datum)) return "wartet";
  const e = ergebnisse(ablage)[frageId];
  return istObjekt(e) && e.datum === datum && (e.stand === "gesendet" || e.stand === "abgewiesen") ? e.stand : null;
}

export type Sende = (url: string, init: RequestInit) => Promise<Response>;
/** Das echte Netz; Tests reichen ihre eigene Funktion herein oder ersetzen `fetch` (darum erst beim Aufruf gelesen). */
export const netz: Sende = (url, init) => fetch(url, init);

const laufend = new WeakMap<Ablage, Promise<number>>();

/** Schickt alles Ausstehende. Liefert, wie viele angekommen sind. Laeuft schon ein Versand (App-Start, `online`, Klick),
    haengt sich der Aufruf daran: sonst ginge dieselbe Meldung zweimal hinaus (CR2). Zwei Tabs koennen das weiterhin. */
export function sendeAusstehende(ablage: Ablage, sende: Sende, version: string): Promise<number> {
  const da = laufend.get(ablage);
  if (da) return da;
  /* ⚠️ Ohne Ausstehendes kein Netz und keine Gerätekennung – der App-Start ruft das bei jedem Laden. */
  if (schlange(ablage).length === 0) return Promise.resolve(0);
  const lauf = versende(ablage, sende, version).finally(() => { laufend.delete(ablage); });
  laufend.set(ablage, lauf);
  return lauf;
}

async function versende(ablage: Ablage, sende: Sende, version: string): Promise<number> {
  const geraet = geraetKennung(ablage);
  let angekommen = 0;
  /* Vor jedem Senden neu nachsehen: Zurueckgenommenes faellt weg, Neues kommt noch mit. */
  for (let m = schlange(ablage)[0]; m; m = schlange(ablage)[0]) {
    const { frageId, datum } = m;
    let status: number;
    try {
      // oxlint-disable-next-line eslint/no-await-in-loop -- der Reihe nach: beim ersten Netzfehler bleibt der Rest liegen, und die Mengenbremse des Servers zaehlt je Anfrage
      const r = await sende("/api/meldung", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ frageId: m.frageId, grund: m.grund, text: m.text, geraet, version }),
      });
      status = r.status;
    } catch {
      return angekommen;            // kein Netz: Rest bleibt liegen
    }
    if (status === 201 || status === 400) {
      const stand: Ergebnis["stand"] = status === 201 ? "gesendet" : "abgewiesen";
      schreib(ablage, S_ERGEBNIS, { ...ergebnisse(ablage), [frageId]: { datum, stand } });
      schreib(ablage, S_SCHLANGE, schlange(ablage).filter((x) => !(x.frageId === frageId && x.datum === datum)));
      if (status === 201) angekommen++;
      if (schlange(ablage).some((x) => x.frageId === frageId && x.datum === datum)) return angekommen;   // bliebe sonst ohne Ende
    } else {
      return angekommen;            // 429/5xx/404: später erneut
    }
  }
  return angekommen;
}
