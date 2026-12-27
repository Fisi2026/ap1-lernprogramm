/* U2 (25.12.2026): vom Thema einer Frage zur passenden Kurzseite. Die Sprungziele sind die Kennungen aus `kern/kurzseiten.ts`
   (aus der Ueberschrift gebildet); `kurzziel.test.ts` prueft, dass es jedes gibt und dass kein AP1-Thema fehlt.
   Ohne eigenen Abschnitt fuehrt der Weg zur ganzen Seite des Moduls. */
import { themaKey } from "./lernen.ts";

/** Themen, zu denen es bewusst nur die ganze Seite gibt. */
export const NUR_SEITE: ReadonlySet<string> = new Set(["M04|Praxisszenarien"]);

export const KURZ_ZU_THEMA: Readonly<Record<string, string>> = {
  "M01|Gantt & PSP": "projekt-planen",
  "M01|KI im Störungsmanagement": "support-und-tickets",
  "M01|Machbarkeit & Kalkulation": "lohnt-es-sich-geht-es-was-kann-schiefgehen",
  "M01|Netzplan & Puffer": "projekt-planen",
  "M01|Projektmerkmale & Meilensteine": "projekt-planen",
  "M01|Risiko & Stakeholder": "lohnt-es-sich-geht-es-was-kann-schiefgehen",
  "M01|SMART-Ziele": "projekt-planen",
  "M01|Scrum & Wasserfall": "projekt-planen",
  "M01|Teambildung & Reflexion": "projekt-planen",
  "M01|Ticketsystem & Support-Level": "support-und-tickets",
  "M02|Bedarfsanalyse & Marktforschung": "bedarf-ermitteln",
  "M02|Bezugskalkulation & Skonto": "markt-und-angebote",
  "M02|Englische Fachtexte": "mit-kunden-sprechen",
  "M02|Kommunikationsmodelle": "mit-kunden-sprechen",
  "M02|Marktformen & Marktsituation": "markt-und-angebote",
  "M02|Nutzwertanalyse": "entscheiden-und-verkaufen",
  "M02|Präsentation & Quellen": "informieren-und-praesentieren",
  "M02|Vertriebsformen": "entscheiden-und-verkaufen",
  "M03|Berechnungen: Daten & Übertragung": "datenmengen-zeit-und-strom-rechnen",
  "M03|Berechnungen: Energie": "datenmengen-zeit-und-strom-rechnen",
  "M03|Cloud & Virtualisierung": "software-cloud-und-virtualisierung",
  "M03|Dateisysteme & Software": "software-cloud-und-virtualisierung",
  "M03|Datenmengen & Präfixe": "datenmengen-zeit-und-strom-rechnen",
  "M03|Ergonomie & Barrierefreiheit": "ergonomie-barrierefreiheit-und-siegel",
  "M03|Hardware-Komponenten": "hardware-im-rechner",
  "M03|Netzwerk- und Arbeitsplatz-Ausstattung": "geraeteklassen-und-domaene",
  "M03|Netzwerkkomponenten & Medien": "netzwerkgeraete-kabel-und-wlan",
  "M03|OSI-Modell & Protokolle": "osi-modell-und-protokolle",
  "M03|WLAN & Übertragungsstandards": "netzwerkgeraete-kabel-und-wlan",
  "M03|Wirtschaftlichkeit & TCO": "lohnt-sich-das",
  "M04|DHCP & Netzwerkdienste": "dhcp-dns-und-fehlersuche",
  "M04|ER-Modell & Datenbanken": "er-modell",
  "M04|GUI-Entwurf & Software-Ergonomie": "uml-schreibtischtest-und-masken",
  "M04|IP-Adressierung": "ip-adressen-und-subnetz",
  "M04|Konsolenbefehle & Fehlersuche": "befehle-wlan-vpn-und-fernzugriff",
  "M04|Lastenheft & Pflichtenheft": "lastenheft-und-pflichtenheft",
  "M04|Lizenzen & Urheberrecht": "urheberrecht-und-lizenzen",
  "M04|Programmiersprachen, Kontrollstrukturen & Systemgrundlagen": "programmieren",
  "M04|Subnetting": "ip-adressen-und-subnetz",
  "M04|UML & Schreibtischtest": "uml-schreibtischtest-und-masken",
  "M04|WLAN & VPN": "befehle-wlan-vpn-und-fernzugriff",
  "M05|Audit & Prüfverfahren": "audit-und-pruefen",
  "M05|PDCA & KVP": "pdca-und-testprotokoll",
  "M05|QM-Begriffe & Normen": "qualitaet-normen-und-zertifikat",
  "M05|QM-Prozesse": "pdca-und-testprotokoll",
  "M05|Qualitätskosten": "qualitaetskosten-und-zehnerregel",
  "M05|Testprotokoll": "pdca-und-testprotokoll",
  "M06|BSI-Grundschutz & Schutzbedarf": "schutzbedarf-it-grundschutz-und-risiko",
  "M06|Backup & Verfügbarkeit": "datensicherung",
  "M06|DSGVO & Datenschutz": "datenschutz-daten-grundsaetze-rechte",
  "M06|Härtung & Zugriffskontrolle": "verschluesseln-haerten-personal-firewall",
  "M06|IT-Sicherheit und Datenschutz-Vorfall": "datenpanne-und-dienstleister",
  "M06|Passwörter & Authentifizierung": "anmelden-rechte-und-passwoerter",
  "M06|Phishing & Social Engineering": "angriffe-auf-menschen",
  "M06|Schutzziele (CIA)": "schutzziele-und-massnahmen",
  "M06|Security by Design": "verschluesseln-haerten-personal-firewall",
  "M06|TOM & Rechtsgrundlagen": "schutzziele-und-massnahmen",
  "M06|Verschlüsselung & Signaturen": "verschluesseln-haerten-personal-firewall",
  "M07|Abnahme & Übergabe": "abnahme-und-einweisung",
  "M07|Aufbauorganisation & Vollmachten": "aufbau-des-betriebs",
  "M07|Change Management": "veraenderungen-begleiten",
  "M07|Einweisung & Schulung": "abnahme-und-einweisung",
  "M07|Onsite/Remote & Nachfolgeaufträge": "vor-ort-oder-fernwartung",
  "M07|SLA & Servicevertrag": "sla-und-vertragsstrafe",
  "M07|Soll-Ist & Nachkalkulation": "auftrag-auswerten",
  "M07|Unternehmensziele & Leitbild": "leitbild-und-ziele",
  "M07|Vertragsarten": "vertragsarten",
  "M07|Vertragsstörungen & Mängel": "stoerungen-maengel-gewaehrleistung",
};

export function kurzZiel(modul: string, thema: string): string | null {
  const seite = /^M(0[1-8])$/.exec(modul)?.[1];
  if (!seite) return null;
  const abschnitt = KURZ_ZU_THEMA[themaKey(modul, thema)];
  return abschnitt ? `${seite}/${abschnitt}` : seite;
}
