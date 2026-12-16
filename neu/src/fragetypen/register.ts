/* Welche Typen die neue Oberflaeche schon zeichnen kann.

   ⚠️ Diese Liste ist mit Absicht kurz und waechst Typ fuer Typ. Ein Typ steht
      erst drin, wenn seine Eingabe gebaut UND ihre Antwortform an den echten
      Fragen belegt ist. Alles andere zeigt in der Karte einen Platzhalter, der
      sagt was fehlt — statt so zu tun, als sei es fertig. */
import { MC, Mehrfach } from "./Auswahl";
import { Dropdown } from "./Dropdown";
import { Zuordnung } from "./Zuordnung";
import { Freitext } from "./Freitext";
import { Hotspot } from "./Hotspot";
import { Reihenfolge } from "./Reihenfolge";
import { Fehlersuche, Mtf, Szenario2 } from "./Einfach";
import { Lueckentext } from "./Lueckentext";
import { Konsole } from "./Konsole";
import { Trace, Kreuztabelle } from "./Tabellen";
import { Beschriftung, Baukasten } from "./Bausteine";
import { Matrix } from "./Matrix";
import { Rechenassistent, Kalkulation } from "./Rechnen";
import { faulEingabe } from "./fauleingabe";
import { BESTAETIGUNG } from "@/kern/typdaten";
import type { Eingabe } from "./vertrag";
import type { Fragetyp, SimKarte } from "@/daten/typen";

/** Je Typ die Komponente, die GENAU seine Frage bekommt (N37 U4). */
type Register = { [T in Fragetyp]?: Eingabe<T> };

const EINGABEN: Register = {
  mc: MC,
  mehrfach: Mehrfach,
  dropdown: Dropdown,
  zuordnung: Zuordnung,
  freitext: Freitext,
  erklaeren: Freitext,
  hotspot: Hotspot,
  reihenfolge: Reihenfolge,
  fehlersuche: Fehlersuche,
  mtf: Mtf,
  szenario2: Szenario2,
  lueckentext: Lueckentext,
  konsole: Konsole,
  trace: Trace,
  kreuztabelle: Kreuztabelle,
  beschriftung: Beschriftung,
  baukasten: Baukasten,
  matrix: Matrix,
  rechenassistent: Rechenassistent,
  kalkulation: Kalkulation,
  felder: faulEingabe(() => import("./Felder").then((m) => m.Felder)),
  rechenweg: faulEingabe(() => import("./Rechenweg").then((m) => m.Rechenweg)),
  netzplan: faulEingabe(() => import("./NetzplanEingabe").then((m) => m.NetzplanEingabe)),
  code: faulEingabe(() => import("./Code").then((m) => m.Code)),
  struktogramm: faulEingabe(() => import("./Struktogramm").then((m) => m.Struktogramm)),
  gantt: faulEingabe(() => import("./GanttEingabe").then((m) => m.GanttEingabe)),
  diagramm: faulEingabe(() => import("./Diagramm").then((m) => m.Diagramm)),
};

/** Typen, deren Zeichnung die ANTWORTFLAECHE ist — die Karte zeigt das SVG dort
    nicht zusaetzlich links, sonst stuende es zweimal da. */
export const ZEICHNUNG_IST_EINGABE: ReadonlySet<Fragetyp> = new Set<Fragetyp>(["hotspot"]);

/** Typen, deren FRAGETEXT die Antwortflaeche ist — bei `lueckentext` stehen die
    Felder mitten im Satz. Die Karte zeigt den Text dann nicht zusaetzlich links;
    er stuende sonst zweimal da, einmal mit `___` und einmal mit Feldern. */
export const FRAGETEXT_IST_EINGABE: ReadonlySet<Fragetyp> = new Set<Fragetyp>(["lueckentext"]);

/** Meldung 23 (A117, 08.12.2026): Typen, deren Eingabe eine breite Tabelle ist. Die Karte stellt
    sie ueber die VOLLE Kartenbreite (Frage oben, Tabelle darunter) statt in die rechte Haelfte
    (~45 %) - sonst lief z. B. M07-412 bei 1280 px um 373 px ueber den Rahmen. */
export const VOLLE_BREITE: ReadonlySet<Fragetyp> = new Set<Fragetyp>([
  "kreuztabelle", "felder", "netzplan", "struktogramm", "gantt", "diagramm",
]);

/** Typen, die ihr Urteil SELBST zeigen. Die Karte haelt sich dort heraus.
    ⛔ freitext und erklaeren haben in TYP keinen Bewerter — sie zeigen eine
       Naeherung, die Musterloesung und eine Selbsteinschaetzung. Eine generische
       "Richtig/Nicht richtig"-Zeile waere dort schlicht gelogen. */
export const EIGENES_URTEIL: ReadonlySet<Fragetyp> = new Set<Fragetyp>(["freitext", "erklaeren"]);

/** G0 (PLAN_IHK_TYPEN 5): alles, wo die Karte keine eigene Urteilszeile zeigt – dazu die neuen Typen, deren Urteil
    samt Bestaetigung unter der Eingabe steht. ⛔ `EIGENES_URTEIL` bleibt eng: daran haengt das Buchen. */
export const URTEIL_IN_EINGABE: ReadonlySet<string> = new Set<string>([...EIGENES_URTEIL, ...BESTAETIGUNG]);

/* N37 U1 (27.09.2026): `wirkTyp` wohnt in `kern/wirktyp.ts` (reine Regel, kein React) – hier nur
   weitergereicht, damit die Oberflaeche ihn weiter aus dem Register holen kann. */
import { wirkTyp } from "@/kern/wirktyp";
export { wirkTyp };

/** `bild` ist kein eigener Typ, sondern eine Huelle um einen anderen —
    genauso, wie grade es behandelt (siehe kern/antwortform.ts). */
export function eingabeFuer(f: SimKarte): Eingabe | undefined {
  /* N37 U4: EINE Umwandlung, begruendet – TS sieht nicht, dass `EINGABEN[wirkTyp(f)]` genau zu `f` passt
     (korrelierte Union); das sichert der Aufbau von `Register` (je Schluessel die Komponente SEINES Typs). */
  return EINGABEN[wirkTyp(f)] as Eingabe | undefined;
}
