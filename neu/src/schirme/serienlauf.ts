/* N32 (oxlint only-export-components): Typ und Anfang eines Serienlaufs aus Tagesserie.tsx
   herausgezogen, damit die Komponentendatei nur Komponenten exportiert. Inhalt unveraendert. */
import { FRAGEN, frageMitId } from "@/daten/laden";
import { neuerVersuch } from "@/kern/instanz";
import type { Lernstand } from "@/kern/stand";
import { istGanz, istObjekt, istText, listeVon } from "@/kern/pruefe";
import { baueTagesserie } from "@/kern/tagesserie";
import type { Sicherheitswahl } from "@/kern/uebenablauf";

export interface SerienLauf {
  gebiet: string;
  ids: string[];
  pos: number;
  richtig: number;
  /** Die Karte an `pos` ist beantwortet (gebucht). */
  beantwortet: boolean;
  /** Die Eingabe an `pos` – nach einem Bereichswechsel steht sie wieder da (CR3). */
  antwort?: unknown;
  /** U4: „Sicher“ oder „Geraten“ an `pos`. */
  wahl?: Sicherheitswahl;
  /** Geprueft, die Selbsteinschaetzung kann noch fehlen. */
  geprueft?: boolean;
  /** Die Nummer der Ziehung fuer alle Karten der Serie (`neuerVersuch`). */
  versuch: number;
  fertig: boolean;
}

const SCHLUESSEL = "fisi_ap1_serie";

/** EP1-13: die offene Serie uebersteht das Neuladen – vorher begann eine neue, die Antworten blieben gezaehlt. Wie die Kopie der
    Pruefung (`kern/simmerker.ts`) nur in diesem Tab, nie im Lernstand. Eine abgeschlossene oder leere Serie wird vergessen. */
export function merkeSerie(l: SerienLauf | null): void {
  try {
    if (l && !l.fertig && l.ids.length > 0) window.sessionStorage.setItem(SCHLUESSEL, JSON.stringify(l));
    else window.sessionStorage.removeItem(SCHLUESSEL);
  } catch { /* voll oder gesperrt: dann wie frueher ohne Kopie */ }
}

/** `null`, wenn nichts da oder die Kopie unbrauchbar ist, etwa weil eine Frage nicht mehr im Pool steht. Braucht den Pool. */
function liesSerie(): SerienLauf | null {
  try {
    const r: unknown = JSON.parse(window.sessionStorage.getItem(SCHLUESSEL) ?? "null");
    if (!istObjekt(r) || !istText(r.gebiet) || !istGanz(r.pos) || !istGanz(r.richtig) || !istGanz(r.versuch)) return null;
    const ids = listeVon(r.ids, istText);
    if (!ids || !(r.pos in ids) || !ids.every((id) => frageMitId(id))) return null;
    return {
      gebiet: r.gebiet, ids, pos: r.pos, richtig: r.richtig, versuch: r.versuch, fertig: false,
      beantwortet: r.beantwortet === true, geprueft: r.geprueft === true, antwort: r.antwort,
      wahl: r.wahl === "sicher" || r.wahl === "geraten" ? r.wahl : "",
    };
  } catch { return null; }
}

/** Beim Betreten: die Serie von vor dem Neuladen, sonst eine neue. */
export const betreteneSerie = (stand: Lernstand): SerienLauf => liesSerie() ?? neuerLauf(stand);

export function neuerLauf(stand: Lernstand, rng?: () => number): SerienLauf {
  const t = baueTagesserie(stand, FRAGEN, rng);
  return { gebiet: t.gebiet, ids: t.ids, pos: 0, richtig: 0, beantwortet: false, versuch: neuerVersuch(), fertig: false };
}
