/* A67 T4: Zugriff auf die Kurstexte (`tabellen/kurs.ts`, 0,5 MB). Nur `KursAbschnitte.tsx`, `Kurs.tsx` und `Suche.tsx` importieren das –
   alle werden erst bei Bedarf geladen (`huelle/faul.ts`), der Kurs bleibt im eigenen Chunk. Eigene Datei, damit die
   Komponenten-Dateien nur Komponenten exportieren (oxlint react/only-export-components). */
import { KURS } from "@/kern/tabellen/kurs";

type Modul = keyof typeof KURS;

function istModul(m: string): m is Modul {
  return Object.hasOwn(KURS, m);
}

/** Der Markdown-Text eines Moduls ("03") oder undefined. */
export function modulText(modul: string): string | undefined {
  return istModul(modul) ? KURS[modul] : undefined;
}

/** Kopfzeilen und Abschnittsnummern fuer die Uebersicht (`Kurs.tsx`). */
export { KURS };
