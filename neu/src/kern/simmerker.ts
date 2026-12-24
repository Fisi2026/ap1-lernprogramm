/* ============================================================================
   BR7 (23.12.2026): DIE ANGEFANGENE PRUEFUNG UEBERSTEHT NEULADEN UND BEREICHSWECHSEL
   Der Lauf lebt im Schirm (`simablauf.ts`). Gemessen im Browser: Neuladen oder ein Klick auf einen anderen Bereich warf
   eine 90-Minuten-Pruefung ohne Rueckfrage weg. Hier liegt eine Kopie im `sessionStorage`: nur dieser Tab, nie im Lernstand,
   nie in einer Sicherung. Der Startschirm bietet sie an („Weitermachen“ / „Verwerfen“), nichts geht von selbst weiter.
   ⚠️ Die Uhr laeuft weiter (Wanduhr, `startTs`). Ist die Zeit um, gilt die Kopie als weg: Eine vergessene Pruefung soll
      weder eine Note 6 noch 40 Karten im Fehler-Deck hinterlassen.
   ============================================================================ */
import { restZeit, type Auswertung, type Lauf } from "./simablauf";
import type { Mischer } from "./anzeige";
import type { Lernstand } from "./stand";
import { istSimKarte } from "./simulation";
import { istObjekt, istText, istWahrheit, istZahl, listeVon, tabelleVon } from "./pruefe.ts";

export const SIM_LAUF_SCHLUESSEL = "fisi_ap1_simlauf";
type Ablage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function sitzung(): Ablage | null {
  try { return window.sessionStorage; } catch { return null; }
}

export function merkeLauf(lauf: Lauf, sp: Ablage | null = sitzung()): void {
  try { sp?.setItem(SIM_LAUF_SCHLUESSEL, JSON.stringify(lauf)); } catch { /* voll oder gesperrt: dann wie frueher ohne Kopie */ }
}

export function vergissLauf(sp: Ablage | null = sitzung()): void {
  try { sp?.removeItem(SIM_LAUF_SCHLUESSEL); } catch { /* gesperrt: dann liegt dort auch nichts */ }
}

const istKarte = (f: unknown): f is Lauf["fragen"][number] => istObjekt(f) && istText(f.id) && istSimKarte({ ...f, id: f.id });

/** Die angefangene Pruefung – `null`, wenn es keine gibt, die Zeit um ist oder die Kopie unbrauchbar ist. Wirft nie. */
export function liesLauf(jetzt: number, sp: Ablage | null = sitzung()): Lauf | null {
  try {
    const roh: unknown = JSON.parse(sp?.getItem(SIM_LAUF_SCHLUESSEL) ?? "null");
    if (!istObjekt(roh) || !istObjekt(roh.antworten) || !istZahl(roh.idx) || !istZahl(roh.dauerMin) || !istZahl(roh.startTs)) return null;
    const punkte = listeVon(roh.punkte, istZahl);
    const karten = listeVon(roh.fragen, istKarte);   // eine unbrauchbare Karte verwirft den ganzen Lauf
    if (!punkte || !karten || !(roh.idx in karten)) return null;
    const lauf: Lauf = {
      fragen: karten, antworten: { ...roh.antworten }, markiert: tabelleVon(roh.markiert, istWahrheit),
      idx: roh.idx, dauerMin: roh.dauerMin, startTs: roh.startTs, punkte,
    };
    return restZeit(lauf, jetzt) > 0 ? lauf : null;
  } catch {
    return null;
  }
}

/** FB1: die letzte Auswertung. Wer den Schirm verliess, verlor die offenen Bestaetigungen, und die vorlaeufige Note blieb stehen.
    Sie haengt an der Quelle des Lernstands und lebt nur, solange die Seite offen ist. `mischer`: dieselbe Reihenfolge der Optionen. */
export interface LetzteAuswertung { auswertung: Auswertung; mischer: Mischer }
const letzte = new WeakMap<object, LetzteAuswertung>();
export function merkeAuswertung(quelle: object, l: LetzteAuswertung): void { letzte.set(quelle, l); }

/** `null`, wenn der Verlauf diese Pruefung nicht (mehr) an ihrem Platz hat, etwa nach dem Laden eines anderen Lernstands:
    Nachbuchen traefe sonst einen fremden Stand. */
export function liesAuswertung(quelle: object, stand: Pick<Lernstand, "simHistorie">): LetzteAuswertung | null {
  const l = letzte.get(quelle);
  const eintrag = l?.auswertung.platz === undefined ? undefined : stand.simHistorie[l.auswertung.platz];
  return l && eintrag && eintrag.zeitSek === l.auswertung.zeitSek && eintrag.prozent === l.auswertung.erg.prozent ? l : null;
}

/** FB1: Steht irgendwo etwas? Fuer „nicht beantwortet“ in der Auswertung zaehlt auch eine halb ausgefuellte Aufgabe als Antwort. */
export function hatEtwasEingetragen(antwort: unknown): boolean {
  if (typeof antwort === "string") return antwort.trim() !== "";
  if (typeof antwort === "object" && antwort !== null) return Object.values(antwort).some(hatEtwasEingetragen);
  return antwort !== undefined && antwort !== null;
}

/** Wie viele Fragen des Laufs eine Antwort haben. EA1: Ein wieder geleertes Feld zaehlt nicht, wie in der Auswertung. */
export const beantwortet = (lauf: Lauf): number => lauf.fragen.filter((_f, i) => hatEtwasEingetragen(lauf.antworten[i])).length;
