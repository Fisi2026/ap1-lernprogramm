# E091 – M03: alle 50 Ä plus 5 Zusatz-Ä umsetzen; Klasse N nach Fragentiefe; Kurs 03 K1–K7; Release v2.14.7
**Status:** angenommen (01.12.2026, Nutzer, AskUserQuestion) · **Quelle:** BUILD_LOG 343

## Kontext
Die Qualitätsrunde Q8 hat alle 337 M03-Fragen gelesen (`docs/befunde/QUALITAET_M03.md`: 287 B, 50 Ä, 0 L), alle 43 Bildfragen
gerendert und die Fehlerklassen aus Teil 1–8 poolweit nachgescannt (Teil 10, `_to_delete/helfer/m03/nachscan.js`, Probe an den
bekannten Fällen vor dem Lauf). Der Nachscan fand fünf Zusatz-Ä außerhalb M03: M01-008, M05-109, M06-017 (Bewertungsschlüssel zu
eng – fachlich richtige Antworten mit `gradeTeilpunkte` nur „teilweise“), M06-308 (vier Maßnahmen gefordert, `pflicht` 3) und
M06-942 (RAID in einer AP1-Zeile, Katalog Z. 35). Klasse N gesammelt: Strukturierte Verkabelung (Katalog Z. 1389) und
Netzwerktopologie (Z. 1401) stehen im Teil-2-Block „Betreiben von IT-Systemen“, der LF3 als Lernfeld nennt; Teil 1 kennt nur
LWL, Ethernet- und WLAN-Standards (Z. 586). Der Nutzer hatte die Zuordnung zu LF3 im Kopf – nachgemessen, beides stimmt:
LF3-Stoff, im Katalog aber in Teil 2 geprüft.

## Entscheid
1. **Pool:** Alle 50 Ä genau wie in den Ä-Zeilen von `QUALITAET_M03.md` beschrieben umsetzen, dazu die 5 Zusatz-Ä aus Teil 10
   (M01-008 Ursachen-Gruppe erweitern, M05-109 Maßnahmen-Gruppen zusammenlegen oder eine in die Kür, M06-017 Gruppe
   [USB-Stick …] in die Kür, M06-308 vierte Gruppe, M06-942 „(Cluster/RAID)“ → „(Cluster)“ und RAID-Satz aus der Erklärung).
   Jede Schlüsseländerung vorher mit `tools/trennschaerfe.js --probe` bzw. `probe_735.js` durchrechnen.
2. **Klasse N gemischt nach Fragentiefe:** Grundfragen (Folge eines Ausfalls im Stern, Kabeltyp, Länge) bleiben bzw. werden AP1;
   Verteilerhierarchie (Primär-/Sekundär-/Tertiärbereich) und Topologie-Vergleich werden AP2. Betroffen: 079, 483, 562, 702,
   706, 961 (Topologien, heute AP1) und 030, 035, 085 (AP2) / 990, 991, 992 (AP1) (Verkabelung). Je Frage bei der Umsetzung
   begründet; vor dem Umsetzen den Gebietsanteil nachrechnen (`tools/gebiete_stand.py`).
3. **Kurs 03:** K1–K7 alle: K1 Wi-Fi-7-Zeile in die Standardliste · K2 Absatz Wertschöpfungskette + Wertschöpfungstiefe/Make or
   Buy in 3.4 · K3 Bereitstellungsmodelle Public/Private/Hybrid in 3.1 · K4 Satz „Laserdrucker nicht an die USV“ · K5 100-m-Grenze
   und Cat 5e/6/6a in 3.1 Strukturierte Verkabelung · K6 Zuordnung OSI ↔ TCP/IP in 3.2 · K7 ARP-Marke Z. 307 auf „AP1: Grundprinzip
   und `arp -a` (Katalog Z. 708); vertieft AP2“. Zusätzlich Kurs Z. 96/117 je nach Punkt 2 mit Teil-Marke versehen. Spickzettel auf
   dieselben Sätze prüfen.
4. **Ablauf:** Befund und Entscheid jetzt committen (BUILD_LOG 343), Umsetzung in eigener Sitzung, Release **v2.14.7**.

## Folgen
Fachfehler-Korrekturen (BITV als Arbeitsplatz-Vorschrift, TCO ohne Entsorgung, APIPA „privat“, Arbeitsschutzbestimmung,
BildschArbV, 802.11ax/6 GHz) bekommen Anker in `begriffe_belegt.json` mit Gegenprobe am Ur-Zustand. M03-770/771 liegen in
`pool_m_transfer.json`, viele 9xx in `pool_m_g2*`, `pool_m_szenario2`, `pool_m_mtf`, `pool_m_kreuztabelle`, `pool_m_lueckenkette`,
`pool_m_l4` – Datei je Ä per `grep -l` bestimmen.
