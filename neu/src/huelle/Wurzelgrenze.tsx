/* Die letzte Grenze um die ganze App (RO1, 22.12.2026). `Bereichsgrenze` faengt nur den Schirm; warf etwas
   darueber (Kopf, Leiste, ein Effekt der Huelle), blieb die Seite weiss – ohne Weg zum Lernstand.
   Hier steht dann ein Kasten: neu laden und den gespeicherten Lernstand als Datei mitnehmen.
   ⛔ Der Rohtext wird nur GELESEN und nie geschrieben. Bericht wie in E29/E30, mit demselben Satz. */
import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { BERICHT_TEXT, sendeFehlerbericht, type Berichtstand } from "@/kern/fehlerbericht";
import { rohAlsDatei } from "@/kern/lernstanddatei";
import { browserAblage } from "@/kern/meldeversand";
import { lies } from "@/kern/route";
import { LS_SCHLUESSEL, sichererSpeicher } from "@/kern/stand";
import { bieteDateiAn } from "@/lib/download";

interface Zustand { abgestuerzt: boolean; bericht: Berichtstand; meldung: string | null }

function gespeicherterStand(): string | null {
  try { return sichererSpeicher()?.getItem(LS_SCHLUESSEL) ?? null; } catch { return null; }
}

export class Wurzelgrenze extends Component<{ children: ReactNode; neuLaden?: () => void }, Zustand> {
  override state: Zustand = { abgestuerzt: false, bericht: "sendet", meldung: null };
  private gemeldet = false;

  static getDerivedStateFromError(): Partial<Zustand> { return { abgestuerzt: true }; }

  override componentDidCatch(wurf: unknown): void {
    if (this.gemeldet) return;
    this.gemeldet = true;
    void sendeFehlerbericht(lies(window.location.hash).bereich, wurf, browserAblage(), (u, i) => fetch(u, i), __APP_VERSION__)
      .then((bericht) => this.setState({ bericht }));
  }

  private rette = (): void => {
    const roh = gespeicherterStand();
    if (!roh) { this.setState({ meldung: "Auf diesem Gerät liegt kein gespeicherter Lernstand." }); return; }
    const d = rohAlsDatei(roh, new Date().toISOString(), __APP_VERSION__);
    const f = bieteDateiAn(d.name, d.text, d.mime);
    this.setState({ meldung: f ? "Speichern nicht möglich: " + f : null });
  };

  override render(): ReactNode {
    if (!this.state.abgestuerzt) return this.props.children;
    return (
      <main role="alert" className="grid min-h-dvh place-items-center p-6">
        <div className="max-w-md space-y-3 rounded-lg border border-destructive/40 bg-destructive/5 p-6 text-sm">
          <h1 className="text-base font-semibold">Die App ist abgestürzt</h1>
          <p className="text-muted-foreground">
            Dein gespeicherter Lernstand liegt weiter auf diesem Gerät. Hilft Neuladen nicht, sichere ihn als Datei.
          </p>
          <p className="text-muted-foreground" aria-live="polite">{BERICHT_TEXT[this.state.bericht]}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button onClick={() => (this.props.neuLaden ?? (() => window.location.reload()))()}>Neu laden</Button>
            <Button variant="outline" onClick={this.rette}>Lernstand als Datei sichern</Button>
          </div>
          {this.state.meldung && <output className="block text-destructive">{this.state.meldung}</output>}
        </div>
      </main>
    );
  }
}
