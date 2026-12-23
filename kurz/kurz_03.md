# Kurzseite 03 – IT-Systeme, Hardware, Wirtschaftlichkeit

Acht Themen, je etwa 5 Minuten, am Ende ein Teil nur für die AP2. Hier steht das Wichtigste. Ausführlich steht es in Kurs 03, die meisten Rechenwege stehen in der Formelsammlung.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 3.1 Hardware im Rechner (Kurs 3.1 und 3.3)

**Systeme beurteilen:** **funktional** (Leistung, passt zum Vorhandenen), **ökonomisch** (Anschaffung und Betrieb), **ökologisch** (Energie, Recycling).

| Bauteil | Aufgabe | Darauf achten |
|---|---|---|
| **CPU** | rechnet und steuert | Kerne, Threads, Takt, Cache, Wärmeleistung (TDP) |
| **RAM** | Arbeitsspeicher, **ohne Strom leer** | GB, DDR4 oder DDR5, bei Servern ECC (korrigiert einzelne Bitfehler) |
| **SSD** | speichert dauerhaft, keine beweglichen Teile | SATA oder NVMe, GB, Tempo |
| **HDD** | speichert dauerhaft auf Magnetscheiben | viel Platz für wenig Geld, langsamer |
| **Grafikkarte (GPU)** | Bilder und 3D | eigener Speicher (VRAM), Anschlüsse |
| **Netzteil** | macht aus Wechselstrom Gleichstrom | Watt, Wirkungsgrad (80 PLUS) |
| **Mainboard** | verbindet alles | Sockel, RAM-Typ, Steckplätze |

**Speicher nach Tempo:** Cache (in der CPU) → RAM → SSD → HDD. Je schneller, desto kleiner und teurer je GB.

**SATA oder NVMe:** Eine SATA-SSD schafft rund 550 MB/s, eine NVMe-SSD über PCIe mehrere Tausend MB/s. **M.2** ist nur die Bauform. Eine M.2-SSD kann SATA **oder** NVMe nutzen.

**Wo klemmt es?** Erst messen (Task-Manager), dann kaufen.

| Anzeichen | Ursache | Hilft |
|---|---|---|
| RAM voll, Datenträger dauernd beschäftigt | Daten werden ausgelagert | mehr RAM |
| Laden und Speichern dauert | langsamer Datenträger | SSD, am besten NVMe |
| 3D ruckelt, Grafikspeicher voll | zu wenig VRAM | andere Grafikkarte |
| CPU dauernd bei 100 % | zu wenig Rechenleistung | stärkere CPU |
| wird unter Last langsam und laut | Überhitzung | Kühlung reinigen |

**Dateisysteme:** **NTFS** für Windows (mit Zugriffsrechten), **ext4** für Linux, **APFS** für Apple, **exFAT** für große USB-Sticks. **FAT32** speichert je Datei höchstens 4 GB.

**UEFI** ist die Firmware, die beim Einschalten die Hardware startet. **Secure Boot** lässt nur Systeme mit gültiger Signatur starten.

**Anschlüsse:** HDMI und DisplayPort für das Bild, RJ45 für das Netzwerkkabel, USB-C für Daten, Bild und Laden, je nach Gerät.

**Sensor** misst etwas, zum Beispiel die Temperatur. **Aktor** führt etwas aus, zum Beispiel einen Lüfter einschalten.

⚠️ **Typische Fallen**
- **USB-C** beschreibt nur den Stecker, nicht das Tempo.
- 16 Threads sind nicht 16 Kerne.
- DDR5 passt nicht in einen DDR4-Steckplatz.

**Merkhilfe:** RAM ist der Schreibtisch, SSD und HDD sind der Schrank. Am Abend ist der Schreibtisch leer.

**Frag dich ab**
1. Eine 5-GB-Datei passt nicht auf den Stick, obwohl 20 GB frei sind. Warum? → Er hat FAT32, da sind höchstens 4 GB je Datei möglich.
2. Der RAM ist voll und der PC wird zäh. Was kaufst du? → mehr RAM, nicht zuerst eine neue CPU
3. Woran erkennst du, ob eine M.2-SSD schnell ist? → am Datenblatt: NVMe über PCIe statt SATA

## 3.1 Netzwerkgeräte, Kabel und WLAN (Kurs 3.1 und 3.3)

| Gerät | Aufgabe | Entscheidet nach |
|---|---|---|
| **Switch** | verbindet Geräte im selben Netz | MAC-Adresse |
| **Router** | verbindet verschiedene Netze, zum Beispiel mit dem Internet | IP-Adresse |
| **Access Point** | bringt WLAN-Geräte ins Kabelnetz | MAC-Adresse |
| **Patchpanel** | ordnet Kabel, ist **passiv** | gar nicht |
| **Hub** | schickt alles an alle, veraltet | gar nicht |

**PoE (Power over Ethernet):** Strom über das Netzwerkkabel, zum Beispiel für Access Points und IP-Telefone.

**Weg vom Arbeitsplatz:** Anschlussdose → festes Kabel → Patchpanel → Patchkabel → Switch.

| Kabel | Reicht für |
|---|---|
| **Cat 5e** | 1 Gbit/s bis 100 m |
| **Cat 6** | 1 Gbit/s bis 100 m, 10 Gbit/s nur bis rund 55 m |
| **Cat 6a** | 10 Gbit/s bis 100 m |
| **Glasfaser (LWL)** | lange Strecken, unempfindlich gegen elektrische Störungen |

**100 m Kupfer** heißt: 90 m fest verlegt plus rund 10 m Patchkabel. Wird es länger, nimmt man Glasfaser oder setzt einen Switch dazwischen.

**WLAN**

| Name | Norm | Bänder |
|---|---|---|
| Wi-Fi 4 | 802.11n | 2,4 und 5 GHz |
| Wi-Fi 5 | 802.11ac | nur 5 GHz |
| Wi-Fi 6 | 802.11ax | 2,4 und 5 GHz |
| Wi-Fi 6E | 802.11ax | zusätzlich 6 GHz |
| Wi-Fi 7 | 802.11be | 2,4, 5 und 6 GHz, eine Verbindung auch über mehrere Bänder gleichzeitig |

**2,4 GHz** reicht weiter, ist aber langsamer. Ohne Überlappung arbeiten zum Beispiel die Kanäle 1, 6 und 11. **5 GHz** ist schneller, Wände dämpfen es stärker. Mehrere Access Points mit **derselben SSID** erlauben den Wechsel beim Gehen (**Roaming**).

**Ausfall:** Ein **Single Point of Failure** ist ein Teil ohne Ersatz, dessen Ausfall alles stilllegt. Gegenmittel ist **Redundanz**, also ein zweites Gerät oder ein zweiter Weg.

**USV:** überbrückt einen Stromausfall **sofort** aus Akkus. Ist eine Abschaltsoftware eingerichtet, fahren die Server rechtzeitig geordnet herunter. Ohne sie gehen sie aus, sobald der Akku leer ist. Ein **Notstromaggregat** braucht Anlaufzeit, hält dafür lange durch. Im Rack kommt die USV nach unten, weil sie schwer ist. **1 HE** (Höheneinheit) = 44,45 mm.

⚠️ **Typische Fallen**
- Das Patchpanel für ein aktives Gerät halten. Aktiv ist der Switch.
- Laserdrucker an die USV hängen. Sie ziehen beim Aufheizen zu viel Strom.
- Zwei Server an **einer** USV sind nicht gegen deren Ausfall geschützt.

**Merkhilfe:** **S**witch = im **s**elben Netz. **R**outer = **r**aus in andere Netze.

**Frag dich ab**
1. Zwischen zwei Gebäuden liegen 180 m. Welches Kabel? → Glasfaser
2. 10 Gbit/s über 80 m Kupfer. Welche Kategorie mindestens? → Cat 6a
3. Der einzige Switch fällt aus. Wer ist betroffen? → alle Geräte, die an ihm hängen

## 3.1 Software, Cloud und Virtualisierung (Kurs 3.1)

- **Systemsoftware** betreibt den Rechner: Betriebssystem, Treiber, Firmware.
- **Anwendungssoftware** löst Aufgaben des Benutzers. **Standardsoftware** passt für viele, zum Beispiel Office. **Branchensoftware** deckt die Abläufe einer Branche oder eines Fachbereichs ab, zum Beispiel ERP.

| Kürzel | Verwaltet |
|---|---|
| **ERP** | das ganze Unternehmen: Einkauf, Lager, Verkauf, Finanzen |
| **CRM** | Kunden und Kontakte |
| **SCM** | die Lieferkette |

**Cloud: Wer macht was?**

| Modell | Der Anbieter liefert | Du kümmerst dich um | Beispiel |
|---|---|---|---|
| **IaaS** | virtuelle Server, Speicher, Netz | Betriebssystem, Programme, Daten | virtueller Server |
| **PaaS** | dazu Betriebssystem und Laufzeitumgebung | deine eigene Anwendung und Daten | Plattform für eine Web-App |
| **SaaS** | die fertige Anwendung | Daten und Benutzer | Microsoft 365 |

**DaaS** liefert einen ganzen Desktop aus der Cloud.

**Wem gehört die Cloud?** **Public:** viele Kunden teilen sich die Technik des Anbieters. **Private:** nur für ein Unternehmen. **Hybrid:** beides, zum Beispiel sensible Daten im eigenen Haus und der Rest öffentlich.

**Vorteile der Public Cloud:** wächst mit, keine hohe Anschaffung, der Anbieter wartet. **Nachteile:** ohne Internet geht nichts, Abhängigkeit vom Anbieter, Datenschutz klären.

**Virtualisierung:** Ein **Hypervisor** lässt mehrere getrennte Systeme auf einer Maschine laufen. **Typ 1** läuft direkt auf der Hardware (Rechenzentrum), **Typ 2** als Programm auf einem Betriebssystem (Testrechner).

| | Virtuelle Maschine (VM) | Container |
|---|---|---|
| Betriebssystem | eigenes, vollständiges | teilt sich den Kernel mit dem Wirt |
| Start und Bedarf | langsamer, braucht mehr | schnell, braucht wenig |
| Trennung | stark | schwächer |
| Gut für | hohe Sicherheit, anderes Betriebssystem, alte Software | viele gleichartige Dienste |

⚠️ **Typische Fallen**
- „Container sind moderner“ ist keine Begründung. Nenne Trennung, Bedarf und Betriebssystem.
- Auch bei SaaS bleibst du für deine Daten und Benutzerkonten zuständig.

**Merkhilfe:** **I**aaS = du **i**nstallierst. **P**aaS = du **p**rogrammierst. **S**aaS = du **s**tartest einfach.

**Frag dich ab**
1. Eine Firma mietet virtuelle Server und spielt das Betriebssystem selbst auf. Welches Modell? → IaaS
2. Du willst Linux auf deinem Windows-Laptop testen. Welcher Hypervisor? → Typ 2
3. Eine alte Anwendung läuft nur unter einem alten Windows. VM oder Container? → VM, sie bringt ihr eigenes Betriebssystem mit

## 3.2 Geräteklassen und Domäne (Kurs 3.2 und 4.2)

| Gerät | Stark bei | Schwach bei |
|---|---|---|
| **Desktop-PC** | Leistung fürs Geld, aufrüstbar | nicht mobil, braucht Platz |
| **Notebook** | unterwegs und im Homeoffice | teurer bei gleicher Leistung, schlecht aufrüstbar |
| **All-in-One** | wenig Platz, zum Beispiel am Empfang | kaum aufrüstbar, schwer zu reparieren |
| **Thin Client** | wenig Strom, zentrale Verwaltung, keine Daten auf dem Gerät | ohne Netz und Server geht nichts |
| **Tablet** | Formulare und Vorführen vor Ort | wenig Leistung, langes Tippen |

**Client und Server:** Der Client fragt an, der Server stellt Dienste bereit, zum Beispiel Dateien oder Drucker.

**Domäne:** zentral verwalteter Verbund von Benutzern und Rechnern. Man meldet sich beim **Domain Controller** an, unter Windows mit **Active Directory**. **Vorteil:** ein Konto für alle Rechner, Regeln an einer Stelle. **Nachteil:** Gibt es nur einen Domain Controller, legt sein Ausfall die Anmeldung lahm. Darum stellt man einen zweiten auf.

**Videokonferenz braucht:** genug Bandbreite, wenig Verzögerung (unter 150 ms), Verschlüsselung.

**So begründest du eine Wahl:** Angabe aus der Aufgabe nennen, dann die passende Eigenschaft. „Die Mitarbeiterin ist drei Tage pro Woche beim Kunden, **darum** ein Notebook.“

⚠️ **Typische Fallen**
- Das Gerät ohne Bezug zur Aufgabe wählen. „Ist moderner“ bringt keinen Punkt.
- Thin Clients für Videoschnitt oder CAD vorschlagen, obwohl die Rechenleistung am Platz gebraucht wird.

**Merkhilfe:** Desktop = Leistung am Platz, All-in-One = Platz sparen, Notebook = mitnehmen, Thin Client = alles zentral.

**Frag dich ab**
1. Ein Callcenter mit 40 gleichen Plätzen, alles soll zentral verwaltet werden. Welches Gerät? → Thin Client
2. Nenne einen Nachteil von All-in-One-PCs. → kaum aufrüstbar oder schwer zu reparieren
3. Was bringt eine Domäne den Benutzern? → ein Konto für alle Rechner

## 3.2 OSI-Modell und Protokolle (Kurs 3.2)

| Schicht | Name | Gerät oder Protokoll | Daten heißen |
|---|---|---|---|
| **7** | Anwendung | HTTP, DNS, DHCP, SSH | Daten |
| **6** | Darstellung | TLS, JPEG | Daten |
| **5** | Sitzung | NetBIOS | Daten |
| **4** | Transport | TCP, UDP, **Ports** | Segment (TCP), Datagramm (UDP) |
| **3** | Vermittlung | **Router**, IP, `ping` (ICMP) | Paket |
| **2** | Sicherung | **Switch**, Ethernet, MAC-Adresse | Frame |
| **1** | Bitübertragung | Kabel, Hub, Repeater | Bit |

**TCP/IP-Modell:** fasst zusammen: Anwendung (5 bis 7), Transport (4), Internet (3), Netzzugang (1 und 2).

**TCP oder UDP?** **TCP** baut zuerst eine Verbindung auf (SYN, SYN-ACK, ACK) und schickt Verlorenes neu. **UDP** sendet ohne Verbindung, schneller, aber ohne Garantie. Beispiel für UDP: Telefonie, DNS-Abfragen.

| Protokoll | Aufgabe |
|---|---|
| **DHCP** | verteilt IP-Adresse, Maske, Gateway und DNS-Server |
| **DNS** | macht aus einem Namen eine IP-Adresse |
| **ARP** | findet im eigenen Netz die MAC-Adresse zu einer IP-Adresse (`arp -a`) |
| **HTTP / HTTPS** | Webseiten, Port 80 / verschlüsselt mit TLS, Port 443 |

**Fehler Schicht für Schicht suchen, von unten nach oben**
- Lämpchen am Netzwerkanschluss aus → Schicht 1
- falsche IP-Adresse oder falsches Gateway → Schicht 3
- `ping` klappt, aber der Dienst auf seinem Port antwortet nicht → Schicht 4
- Warnung zum Zertifikat → Schicht 6

**Beispiel: eine Webseite aufrufen.** DHCP gibt dem PC seine Adresse → DNS findet die Adresse des Servers → TCP baut die Verbindung auf → TLS verschlüsselt → HTTP holt die Seite.

⚠️ **Typische Fallen**
- Switch und Router vertauschen. Switch ist Schicht 2, Router Schicht 3.
- Auf dem Weg durch die Router bleibt die Ziel-IP gleich, die MAC-Adressen wechseln in jedem Netz.

**Merkhilfe von 7 nach 1:** **A**lle **P**riester **S**aufen **T**equila **N**ach **D**er **P**redigt (Application, Presentation, Session, Transport, Network, Data Link, Physical).

**Frag dich ab**
1. Auf welcher Schicht arbeitet ein Router? → Schicht 3
2. Du kannst den Webserver anpingen, die Seite lädt aber nicht. Wo suchst du weiter? → ab Schicht 4: Port, Firewall, Dienst
3. Was macht DNS? → Es übersetzt Namen in IP-Adressen.

## 3.3 Datenmengen, Zeit und Strom rechnen (Kurs 3.3)

> **1 Byte = 8 Bit**
> **Übertragungszeit in s = Datenmenge in Mbit ÷ Datenrate in Mbit/s**
> **Bild in Byte = Breite × Höhe × Farbtiefe in Bit ÷ 8**
> **Video in Mbit = Datenrate in Mbit/s × Sekunden**, danach ÷ 8 für MB
> **Leistung in Watt = Volt × Ampere**
> **Energie in kWh = Watt ÷ 1.000 × Stunden**
> **Aus der Steckdose = genutzte Leistung ÷ Wirkungsgrad**

**Dezimal oder binär?** kB, MB, GB: immer × 1.000. KiB, MiB, GiB: immer × 1.024. Eine Platte mit 1 TB zeigt Windows darum mit rund 931 „GB“ an, gemeint sind GiB.

**Beispiel Übertragung:** 3 GB über 60 Mbit/s.
1. 3 × 1.000 = 3.000 MB
2. 3.000 × 8 = 24.000 Mbit
3. 24.000 ÷ 60 = 400 s = **6 Minuten 40 Sekunden**

**Beispiel Bild:** 1.920 × 1.080 Pixel mit 24 Bit. 1.920 × 1.080 × 24 ÷ 8 = 6.220.800 Byte ≈ **6,22 MB**.

**Beispiel Stromkosten:** PC mit 120 W, 8 Stunden an 220 Tagen, 0,35 € je kWh.
1. 8 × 220 = 1.760 h
2. 120 ÷ 1.000 × 1.760 = 211,2 kWh
3. 211,2 × 0,35 € = **73,92 € im Jahr**

**Beispiel Wirkungsgrad:** Der Rechner nutzt 270 W, das Netzteil hat 90 %. 270 ÷ 0,90 = **300 W** aus der Steckdose.

**Netzteil wählen:** alle Bauteile addieren, 20 bis 30 % Reserve dazu, nächstgrößeres Modell nehmen. Bei einer **USV** danach in VA umrechnen: Watt ÷ Leistungsfaktor. Beispiel: 1.200 W ÷ 0,8 = **1.500 VA**.

⚠️ **Typische Fallen**
- Das „× 8“ vergessen. Dateien stehen in Byte, Leitungen in Bit.
- Beim Wirkungsgrad malnehmen statt teilen. Die Steckdose liefert immer **mehr**, als genutzt wird.
- Beim Bürorechner mit 365 Tagen rechnen. Er läuft an Arbeitstagen, der Server das ganze Jahr.

**Merkhilfe:** Großes **B** = **B**yte, kleines **b** = **b**it.

**Frag dich ab**
1. 750 MB über 50 Mbit/s. Wie lange? → 750 × 8 = 6.000 Mbit, ÷ 50 = 120 s = 2 Minuten
2. Ein Server mit 200 W läuft ein Jahr durch. Wie viele kWh? → 0,2 × 8.760 = 1.752 kWh
3. Was bedeutet 80 PLUS Gold? → hoher Wirkungsgrad des Netzteils, nicht mehr Watt

## 3.3 Ergonomie, Barrierefreiheit und Siegel (Kurs 3.3)

**Bildschirmarbeitsplatz**

| Maß | Richtwert |
|---|---|
| Abstand Auge zum Bildschirm | 50 bis 70 cm |
| Ellenbogen und Knie | jeweils etwa 90° |
| Oberkante Bildschirm | in Augenhöhe oder leicht darunter |
| Fenster | seitlich vom Bildschirm |

Dazu gehören ein **entspiegelter**, flimmerfreier Bildschirm und blendfreies Licht. Empfohlen ist ein Tisch, der sich in der Höhe verstellen lässt.

**Hilfsmittel nach Bedarf**

| Einschränkung | Hilft |
|---|---|
| **Sehen** | Screenreader (liest vor), Braillezeile (tastbare Punkte), Bildschirmlupe, starker Kontrast |
| **Hören** | Untertitel, Blinken statt Ton |
| **Bewegen** | Spracheingabe, Tastatur statt Maus, besondere Eingabegeräte |

**Drei Regeln, drei Bereiche**

| Regel | Gilt für |
|---|---|
| **BITV** | öffentliche Stellen des Bundes, zum Beispiel ihre Webseiten |
| **BFSG** | private Anbieter gegenüber Verbrauchern, zum Beispiel Online-Shops, seit 28.06.2025 |
| **§ 164 SGB IX** | den Arbeitsplatz schwerbehinderter Beschäftigter |

**Siegel:** **Energy Star** = wenig Stromverbrauch. **Blauer Engel** = deutsches Umweltzeichen. **EPEAT** = Umweltbewertung von Elektronik, auch Recycling. **80 PLUS** = Wirkungsgrad von Netzteilen, von Bronze über Silber, Gold und Platin bis Titan, darüber noch Ruby.

⚠️ **Typische Fallen**
- Einen spiegelnden Bildschirm empfehlen. Er muss entspiegelt sein.
- Bei Gehörlosigkeit einen lauteren Lautsprecher vorschlagen. Es helfen Text und Bild.
- Nur die Ausgabe bedenken. Zu prüfen sind Ausgabe, Eingabe **und** Software.

**Merkhilfe:** **BITV** = **B**und. **BFSG** = private Anbieter für Verbraucher. **SGB IX** = eigene Beschäftigte.

**Frag dich ab**
1. Warum steht der Bildschirm seitlich zum Fenster? → damit nichts blendet und sich nichts spiegelt
2. Welche zwei Hilfsmittel passen für eine blinde Kollegin? → Screenreader und Braillezeile
3. Ein privater Online-Shop muss barrierefrei sein. Nach welchem Gesetz? → BFSG

## 3.4 Lohnt sich das? (Kurs 3.4)

- **CAPEX:** einmalige Anschaffung, zum Beispiel der Kauf eines Servers.
- **OPEX:** laufender Betrieb, zum Beispiel Strom, Wartung, Abo.
- **Fixe Kosten** bleiben gleich, **variable Kosten** wachsen mit der Nutzung.

> **TCO = Anschaffung + Betriebskosten × Jahre + Entsorgung − Restwert**
> **Amortisationszeit = Investition ÷ Ersparnis im Jahr**
> **ROI in % = Gewinn ÷ eingesetztes Kapital × 100**
> **Break-even-Menge = Unterschied der Fixkosten ÷ Unterschied der variablen Kosten je Stück** (zwei Angebote vergleichen)
> **Gewinnschwelle = Fixkosten ÷ (Preis − variable Kosten je Stück)**

**Beispiel TCO:** Server für 6.000 €, Betrieb 900 € im Jahr, 4 Jahre, Entsorgung 100 €, Restwert 500 €.
6.000 + 900 × 4 + 100 − 500 = **9.200 €**.

**Beispiel Amortisation und ROI:** Die Investition kostet 12.000 € und spart 5.000 € im Jahr, Nutzung 3 Jahre.
- Amortisation: 12.000 ÷ 5.000 = **2,4 Jahre**. Das ist kürzer als die Nutzung, also lohnt es sich.
- Gewinn: 3 × 5.000 − 12.000 = 3.000 €. ROI: 3.000 ÷ 12.000 × 100 = **25 %** über drei Jahre.

**Kaufen, leasen oder nach Nutzung zahlen?**

| | Kauf | Leasing | Pay-per-Use |
|---|---|---|---|
| Geld am Anfang | viel | wenig | keins |
| Eigentum | ja | nein | nein |
| Gut, wenn | lange genutzt wird | man planbare Raten und neue Geräte will | die Nutzung schwankt |

**Wertschöpfung = Verkaufserlös − Vorleistungen.** Vorleistungen sind alles Zugekaufte. Beispiel: verkauft für 22.000 €, zugekauft für 15.000 €, Wertschöpfung **7.000 €**. Das ist noch kein Gewinn, Löhne gehen davon ab. **Make or Buy:** selbst machen oder zukaufen. Wer auslagert (**Outsourcing**), senkt den eigenen Anteil an der Leistung.

⚠️ **Typische Fallen**
- Monatsrate und Jahreskosten mischen. Erst alles auf dieselbe Laufzeit bringen.
- Den Restwert auch beim Leasing abziehen. Geleaste Geräte gehören dir nicht.
- Nur den Kaufpreis vergleichen. Das sparsamere Gerät kann über die Jahre billiger sein.

**Merkhilfe:** **C**APEX = **C**heck auf einmal. **O**PEX = **O**hne Ende, Monat für Monat.

**Frag dich ab**
1. Leasing für 80 € im Monat, 3 Jahre. Wie viel zusammen? → 80 × 36 = 2.880 €
2. Kauf für 3.000 € ohne weitere Kosten oder 0,50 € je Vorgang. Ab wann lohnt der Kauf? → 3.000 ÷ 0,50 = 6.000 Vorgänge, darüber ist der Kauf günstiger
3. Die Amortisation dauert 5 Jahre, das Gerät wird 3 Jahre genutzt. Kaufen? → Nein, das Geld kommt in der Nutzungszeit nicht vollständig wieder herein.

## Nur AP2: Topologien, VLAN und mehr (Kurs 3.1)

Lernst du nur für die AP1, überspringe diesen Teil.

| Topologie | Aufbau | Bei einem Ausfall |
|---|---|---|
| **Stern** | alle an einem Switch | Kabel: ein Gerät fehlt. Switch: alles steht |
| **Bus** | alle an einer Leitung | Leitung: alles steht |
| **Ring** | im Kreis | Unterbrechung trennt den Ring, Hilfe: Doppelring |
| **Mesh** | mehrere Wege | Ausweichwege bleiben |
| **Baum** | mehrere Sterne übereinander | nur der betroffene Ast, an der Wurzel alles |

- **Vollvermascht:** Verbindungen = n × (n − 1) ÷ 2. Bei 6 Routern 6 × 5 ÷ 2 = **15**.
- **Netze nach Größe:** PAN (Person) → LAN (Gebäude) → MAN (Stadt) → WAN (Länder) → GAN (weltweit).
- **Verkabelung:** Primärbereich = zwischen Gebäuden, Sekundärbereich = zwischen Etagen, Tertiärbereich = bis zum Arbeitsplatz.
- **VLAN:** teilt einen Switch in getrennte Netze. Zwischen VLANs braucht es einen Router oder Layer-3-Switch. **Access-Port** = ein VLAN, **Trunk** = mehrere VLANs mit Kennzeichnung (Tag).
- **STP:** schaltet doppelte Wege ab, damit keine Schleife entsteht, und bei einem Ausfall wieder ein.
- **NAT/PAT:** viele private Adressen teilen sich eine öffentliche. Unterschieden wird nach Portnummern.
- **USV-Bauarten:** Offline (schaltet um), Line-Interactive (gleicht dazu Spannung aus), Online (läuft ständig über den Wandler, keine Umschaltzeit).

**Frag dich ab**
1. Bei welcher Topologie hängen alle Geräte an einer Leitung, sodass ein Kabelbruch alle trifft? → Bus
2. Zwei PCs am selben Switch, aber in verschiedenen VLANs, erreichen sich nicht. Was fehlt? → Routing zwischen den VLANs (und eine Regel, die es erlaubt)
