/* Die Aufgabenstellung ueber dem Gantt- und dem Netzplan-Training. */
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function Szenariokarte({ szenario, lesehilfe }: {
  szenario: { titel: string; text: string };
  /** Wie der Plan zu lesen ist, neben dem Titel. */
  lesehilfe: string;
}) {
  return (
    <Card className="px-5 py-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="font-normal">{szenario.titel}</Badge>
        <span className="text-[0.8125rem] text-muted-foreground">{lesehilfe}</span>
      </div>
      <p className="mt-2 max-w-[80ch] text-[0.9375rem] leading-relaxed">{szenario.text}</p>
    </Card>
  );
}
