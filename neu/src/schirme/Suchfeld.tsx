import { SearchIcon } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

/** Das Suchfeld mit Lupe ueber Glossar, Spickzettel und Suche. */
export function Suchfeld({ wert, setze, name, platzhalter }: {
  wert: string; setze: (wert: string) => void; name: string; platzhalter: string;
}) {
  return (
    <InputGroup className="h-9 bg-card">
      <InputGroupAddon><SearchIcon aria-hidden="true" /></InputGroupAddon>
      <InputGroupInput type="search" value={wert} onChange={(e) => setze(e.target.value)} aria-label={name} placeholder={platzhalter} />
    </InputGroup>
  );
}
