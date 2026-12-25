/* „Kann ich schon“ vor der Antwort (25.11.2026), für Pool-Karte und Zufallsaufgabe. */
import { Button } from "@/components/ui/button";

export function KannIchSchon({ onClick, title = "Zählt als richtig und kommt beim Üben nicht mehr – zurückholen unter „Markierte Fragen“" }: {
  onClick: () => void; title?: string;
}) {
  return (
    <Button variant="outline" title={title}
            /* CR3, EA1: Der zweite Klick eines Doppelklicks traf schon die naechste, ungesehene Karte. */
            onClick={(e) => { if (e.detail < 2) onClick(); }}>
      Kann ich schon
    </Button>
  );
}
