/* Gemeinsame Teile der Tabellen mit Textfeldern: `trace` (Tabellen.tsx) und `kalkulation` (Rechnen.tsx). */
import { cn } from "cn";
import { Input } from "@/components/ui/input";
import { TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FalschMarke, FolgeMarke } from "./FalschMarke";

export function Kopfzeile({ spalten, klasse }: { spalten: readonly string[]; klasse: string }) {
  return (
    <TableHeader>
      <TableRow>
        {spalten.map((s, i) => (
          // oxlint-disable-next-line react/no-array-index-key -- feste Liste aus der Frage, nie umsortiert – Index = Stelle
          <TableHead key={i} scope="col" className={klasse}>{s}</TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
}

/** Ein Textfeld der Tabelle. EA4-17: ist es falsch, steht die Marke darunter und haengt als Beschreibung am Feld. */
export function Zellenfeld({ name, markeId, falsch: abweichend, folge = false, wert, setze, gesperrt, klasse, inputMode }: {
  /** „<Spalte>, Zelle <Zeile>“ ist Vertrag (testhilfe/eingabe.treiber.ts). */
  name: string;
  markeId: string;
  falsch: boolean;
  /** N1: falsch, aber aus einem eigenen Wert richtig weitergerechnet (nur Auswertung der Simulation). */
  folge?: boolean;
  wert: string;
  setze: (wert: string) => void;
  gesperrt: boolean;
  klasse: string;
  inputMode?: "decimal";
}) {
  const falsch = abweichend && !folge;
  return (
    <>
      <Input
        type="text"
        inputMode={inputMode}
        autoComplete="off"
        spellCheck={false}
        disabled={gesperrt}
        value={wert}
        onChange={(e) => setze(e.target.value)}
        aria-label={name}
        aria-describedby={abweichend ? markeId : undefined}
        className={cn(klasse, falsch && "border-destructive")}
      />
      {falsch && <FalschMarke id={markeId} className="block px-2" />}
      {folge && <FolgeMarke id={markeId} className="block w-min px-2 whitespace-normal" />}
    </>
  );
}
