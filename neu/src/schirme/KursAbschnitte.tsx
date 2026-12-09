/* A67 T4: Kurstext eines Moduls (ganz oder einzelne Abschnitte). Liest den Kurs ueber `kursmodul.ts`;
   wird nur ueber `huelle/faulschirme.ts` geladen, damit der Kurs im eigenen Chunk bleibt. */
import { Kurstext } from "./Kurstext";
import { modulText } from "./kursmodul";

export function KursAbschnitte({ modul, abschnitte, onSprung }: {
  modul: string;
  abschnitte?: readonly string[];
  onSprung?: (abschnitt: string) => void;
}) {
  const text = modulText(modul);
  if (text === undefined) return <p className="text-sm text-muted-foreground">Modul {modul} gibt es nicht.</p>;
  return <Kurstext text={text} {...(abschnitte ? { abschnitte } : {})} {...(onSprung ? { onSprung } : {})} />;
}

