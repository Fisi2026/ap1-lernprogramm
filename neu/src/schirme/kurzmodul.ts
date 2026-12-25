/* KS5: Zugriff auf `kurz/kurz_*.md` (0,16 MB). Vite zieht die Dateien beim Bau ein, sie sind die einzige Quelle.
   ⛔ Nur Schirme importieren das, die ueber `huelle/faulschirme.ts` geladen werden (`Kurzseiten`, `Suche`) – sonst liegt der Text
   im Start-Buendel. */
import { kurzseiten } from "@/kern/kurzseiten";

const DATEIEN = import.meta.glob<string>("../../../kurz/kurz_*.md", { eager: true, query: "?raw", import: "default" });

export const KURZSEITEN = kurzseiten(DATEIEN);
