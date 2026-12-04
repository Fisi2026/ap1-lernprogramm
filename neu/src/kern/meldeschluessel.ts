/* N46-11 (Nutzer-Entscheid 04.12.2026, ersetzt den vom 09.10.): der Admin-Schlüssel der
   Meldungsansicht wird GAR NICHT gespeichert. Bestandsgeräte haben ihn noch unter diesem
   Namen im localStorage – er wird beim Start der App entfernt. */
export const S_SCHLUESSEL = "ap1v2_meldeschluessel";

export function entferneAltschluessel(): void {
  try { localStorage.removeItem(S_SCHLUESSEL); } catch { /* Speicher gesperrt: dann liegt dort auch nichts Lesbares */ }
}
