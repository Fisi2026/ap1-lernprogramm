# Kurzseite 04 – IT-Lösungen, Software, Programmierung

Neun Themen, je etwa 5 Minuten, am Ende ein Teil, der für die AP1 nicht zählt. Hier steht das Wichtigste. Ausführlich steht es in Kurs 04, die meisten Rechenwege stehen in der Formelsammlung.

**So nutzt du die Seite:** Lies ein Thema. Beantworte dann „Frag dich ab“ laut, bevor du die Antwort ansiehst.

## 4.1 Lastenheft und Pflichtenheft (Kurs 4.1)

| | Lastenheft | Pflichtenheft |
|---|---|---|
| **Frage** | **Was** wird gebraucht? | **Wie** wird es umgesetzt? |
| **Schreibt** | Auftraggeber (Kunde) | Auftragnehmer (IT-Firma) |
| **Enthält** | Ist-Zustand, Ziele, Anforderungen, Budget, Termine | technische Lösung, Aufbau, Zeitplan |

**Ablauf:** Bedarfsanalyse → Lastenheft → Pflichtenheft → Freigabe durch den Auftraggeber → Umsetzung → Abnahme. Mit der Freigabe wird das Pflichtenheft verbindlich. Danach läuft jede Änderung über einen **Änderungsantrag**.

| Kriterium | Bedeutung | Beispiel |
|---|---|---|
| **Muss** | unverzichtbar | „Das System muss Lieferscheine als PDF erzeugen.“ |
| **Kann** | schön, wenn Zeit und Geld reichen | „Eine App wäre gut.“ |
| **Abgrenzung** | gehört ausdrücklich nicht dazu | „Ohne Lohnbuchhaltung.“ |

- **Funktional:** was das System tut. Beispiel: Belege hochladen.
- **Nichtfunktional:** wie gut es das tut. Das muss **messbar** sein: „Antwort in unter 2 Sekunden“ statt „schnell“.

**Angebote prüfen:** Fehlt ein Musskriterium, scheidet das Angebot aus, auch wenn es billiger ist. Wird das Budget gekürzt, fallen zuerst Kannkriterien weg.

⚠️ **Typische Fallen**
- Technische Einzelheiten ins Lastenheft schreiben. Servermodelle legt der Auftragnehmer fest.
- Einen neuen Wunsch bei der Abnahme als Mangel werten. Er ist ein Änderungsantrag.

**Merkhilfe:** Der Kunde hat die **Last** und beschreibt sie. Die Firma hat die **Pflicht** und löst sie.

**Frag dich ab**
1. „Das System soll benutzerfreundlich sein.“ Was fehlt? → Es ist nicht messbar.
2. Wer schreibt das Pflichtenheft? → der Auftragnehmer
3. Ein Angebot ist 20 % billiger, ein Musskriterium fehlt. Nehmen? → Nein, es scheidet aus.

## 4.1 IP-Adressen und Subnetz (Kurs 4.1)

**IPv4:** 32 Bit, vier Zahlen von 0 bis 255. Die **Subnetzmaske** trennt Netzanteil und Hostanteil. `/24` heißt: 24 Bit gehören zum Netz.

| Bereich | Bedeutung |
|---|---|
| **10.0.0.0/8** | privat |
| **172.16.0.0/12** (172.16 bis 172.31) | privat |
| **192.168.0.0/16** | privat |
| **169.254.0.0/16** | APIPA: Der PC hat **keinen DHCP-Server** erreicht |
| **127.0.0.1** | der eigene Rechner (Loopback) |

Private Adressen werden im Internet nicht weitergeleitet. Der Router setzt sie auf eine öffentliche um (NAT).

**Subnetz rechnen**

> **Geliehene Bits n:** 2ⁿ ≥ Zahl der Subnetze
> **Neues Präfix = altes Präfix + n**
> **Nutzbare Hosts = 2^(32 − Präfix) − 2**

| Präfix | Maske | Blockgröße | Nutzbare Hosts |
|---|---|---|---|
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |

**Beispiel:** 192.168.10.0/24 in 4 Netze teilen. 2² = 4, also 2 Bit leihen: 24 + 2 = **/26**. Die Netze beginnen bei .0, .64, .128 und .192. Jedes hat 62 nutzbare Adressen.

**Umgekehrt vom Bedarf her:** kleinstes h mit 2^h − 2 ≥ Hosts, dann Präfix = 32 − h. Sind Zahl der Netze **und** Geräte vorgegeben, beides getrennt prüfen. Das Gateway braucht auch eine Adresse.

**Zu welchem Netz gehört 192.168.10.150/26?** 150 ÷ 64 = 2 Rest 22, 2 × 64 = 128.
- Netzadresse **.128**
- erster Host **.129**, letzter Host **.190**
- Broadcast **.191**

**IPv6:** 128 Bit, acht Gruppen aus Hexadezimalziffern. Führende Nullen jeder Gruppe dürfen wegfallen. `::` ersetzt eine Folge von Nullgruppen, aber nur **einmal**. Adressen aus `fe80::/10` heißen Link-Local. Sie gelten nur im eigenen Netzsegment und sind normal, kein Fehler.

⚠️ **Typische Fallen**
- Die Netzadresse als ersten Host angeben. Der erste Host ist Netzadresse + 1.
- Das „− 2“ vergessen.
- 172.32.0.1 für privat halten. Privat ist nur 172.16 bis 172.31.

**Merkhilfe:** Ein Bit mehr im Präfix: doppelt so viele Netze, halb so große Blöcke.

**Frag dich ab**
1. Ein PC hat 169.254.8.3. Was ist los? → Er hat keine Adresse vom DHCP-Server bekommen.
2. Welches ist das kleinste Netz, das für 100 Geräte reicht? → /25 mit 126 Hosts, /26 hätte nur 62
3. Kürze 2001:0db8:0000:0000:0000:0000:0000:0015. → 2001:db8::15

## 4.2 und 4.3 Hardware und Software auswählen (Kurs 4.2 und 4.3)

Geräteklassen stehen auf Kurzseite 03.

**Vier Aufgaben eines Betriebssystems:** Prozesse, Speicher, Dateien und Geräte verwalten.

| System | Typischer Einsatz |
|---|---|
| **Windows** | Büro, viele Fachprogramme |
| **Linux** | Server, Entwicklung, meist ohne Lizenzkosten |
| **macOS** | Apple-Rechner, Gestaltung, Entwicklung von iPhone-Apps |
| **Android / iOS** | Mobilgeräte vieler Hersteller / nur iPhone |

**Installieren:** UEFI einstellen → Festplatte partitionieren → formatieren (Dateisystem anlegen) → Betriebssystem → Treiber → Updates → Programme.

**Windows 11 Pro** kann einer Domäne beitreten und Ziel für Remotedesktop sein. **Home** kann beides nicht.

| | Standardsoftware | Individualsoftware |
|---|---|---|
| Kosten am Anfang | niedrig | hoch |
| Einsatz | sofort | erst nach der Entwicklung |
| Anpassung | begrenzt | genau passend |
| Pflege | auf viele Kunden verteilt | zahlt einer allein |

**Open Source:** Der Quellcode ist offen und darf geändert werden. Das heißt **nicht** automatisch kostenlos. **Proprietär:** Der Quellcode ist geschlossen, der Hersteller ist Ansprechpartner.

**Software beurteilen:** Anpassbarkeit, Wartung und Updates, Schnittstellen, Folgekosten, Support, Bedienbarkeit.

**KI-Software prüfen:** Welche Daten gehen hinein? Bei Personendaten gilt die DSGVO, ein Cloud-Dienst braucht dann einen Vertrag zur Auftragsverarbeitung. Trainiert der Anbieter mit deinen Eingaben? Antworten können falsch sein (**Halluzination**), darum prüft ein Mensch.

**IDE:** Editor, Compiler oder Interpreter und Debugger in einem Programm.

⚠️ **Typische Fallen**
- Nur den Kaufpreis vergleichen. Schulung, Betrieb und Umstellung kosten auch.
- Zu Linux wechseln, ohne vorher Fachprogramme und Druckertreiber zu prüfen.
- Virenschutz oder Oberfläche als Kernaufgabe des Betriebssystems nennen.

**Merkhilfe:** Standard = schnell und günstig. Individuell = passend und teuer.

**Frag dich ab**
1. Eine Firma hat einen einmaligen Messablauf, den kein Produkt abdeckt. Welche Software? → Individualsoftware
2. Nenne zwei Kriterien für die Softwareauswahl. → zum Beispiel Schnittstellen und Support
3. Was prüfst du bei einem KI-Dienst zuerst? → welche Daten hineingehen

## 4.4 Urheberrecht und Lizenzen (Kurs 4.4)

**Urheberrecht:** entsteht **automatisch**, sobald das Werk geschaffen ist. Keine Anmeldung nötig. Es gilt auch für Software und endet 70 Jahre nach dem Tod des Urhebers. Es bleibt beim Urheber. Wer Software kauft, bekommt nur ein **Nutzungsrecht**.

| Lizenz | Kern |
|---|---|
| **Einzelplatz** | für einen Platz |
| **Volumenlizenz** | viele Plätze, je Platz günstiger |
| **OEM** | mit einem Gerät verkauft, günstiger |
| **Abo (Subskription)** | **feste** Gebühr je Nutzer und Zeitraum, endet mit dem Vertrag |
| **Pay-per-Use** | Preis nach **tatsächlicher** Nutzung, zum Beispiel je Rechenstunde |
| **Freeware** | kostenlos, Quellcode meist geschlossen |
| **Shareware** | erst testen, dann zahlen |
| **GPL** | freie Software mit offenem Quellcode |

**EULA:** Lizenzvertrag mit dem Endnutzer. Er regelt zum Beispiel, auf wie vielen Geräten man installieren darf.

**GPL und Copyleft:** Wer GPL-Software **weitergibt**, auch geändert, muss den Empfängern den Quellcode unter der GPL zugänglich machen. Wer sie nur im eigenen Betrieb nutzt oder anpasst, muss nichts herausgeben. Verkaufen ist erlaubt.

**OEM in der Prüfung:** Erwartet wird „an die Hardware gebunden“. Rechtlich ist der Weiterverkauf ohne Gerät in Deutschland erlaubt (BGH, I ZR 244/97).

**Beispiel:** 30 Plätze. Einzellizenz 30 × 150 € = 4.500 €. Volumenlizenz 30 × 80 € = **2.400 €**. Abo 30 × 10 € × 12 = 3.600 € **pro Jahr**.

⚠️ **Typische Fallen**
- Freeware und Open Source gleichsetzen. Kostenlos ist nicht dasselbe wie quelloffen.
- Microsoft 365 „Pay-per-Use“ nennen. Es ist ein Abo mit fester Gebühr.
- „Ich habe die Software gekauft, also gehört sie mir.“ Du hast ein Nutzungsrecht.

**Merkhilfe:** Free**ware** = Preis null. **Open** Source = Code offen.

**Frag dich ab**
1. Wann entsteht der Schutz für ein Programm? → mit der Schöpfung, ohne Anmeldung
2. Du änderst GPL-Software nur für den eigenen Betrieb. Musst du den Code veröffentlichen? → Nein, erst die Weitergabe löst die Pflicht aus.
3. Der Bedarf an Rechenzeit schwankt stark. Welches Modell passt? → Pay-per-Use

## 4.5 DHCP, DNS und Fehlersuche (Kurs 4.5)

**DHCP in vier Schritten: DORA**

| Schritt | Wer | Sagt |
|---|---|---|
| **D**iscover | Client an alle | „Ist hier ein DHCP-Server?“ |
| **O**ffer | Server | „Du kannst diese Adresse haben.“ |
| **R**equest | Client an alle | „Die nehme ich.“ |
| **A**cknowledge | Server | „Gilt, für diese Zeit.“ |

- **Lease:** Zeit, für die die Adresse gilt. Nach der Hälfte verlängert der Client.
- **Reservierung:** Ein Gerät bekommt über seine MAC-Adresse immer dieselbe Adresse, zum Beispiel ein Drucker.
- **Bereich (Scope):** die Adressen, die der Server vergeben darf. Server und Router bekommen feste Adressen außerhalb davon oder als Ausschluss.
- **Relay:** leitet die Anfrage weiter, wenn der DHCP-Server in einem anderen Netz steht.
- **DHCP-Snooping:** Der Switch blockt fremde DHCP-Server.

**DNS-Einträge:** **A** = Name zu IPv4, **AAAA** = Name zu IPv6, **CNAME** = zweiter Name für einen Namen, **MX** = Mailserver. Hat ein Name einen CNAME, darf er keinen A-Eintrag haben.

**Fehler suchen: immer dieselbe Reihenfolge**
1. **Eingrenzen:** Was geht nicht, seit wann, einer oder alle? Einer: eher das Gerät. Alle: eher Switch, Router oder Anbieter.
2. **Von unten nach oben prüfen:** Kabel und Lämpchen → IP-Adresse (`ipconfig`) → Router (`ping`) → Name (`nslookup`) → Anwendung.
3. Immer nur **eine** Sache ändern.
4. Lösung aufschreiben.

| Befund | Bedeutung |
|---|---|
| 169.254.x.x | keine Antwort vom DHCP-Server |
| `ping 8.8.8.8` geht, Webseite über den Namen nicht | meist DNS |
| Kein `ping`-Echo | kein Beweis, dass der Server aus ist: auch der Weg kann gestört sein oder eine Firewall sperrt `ping` |
| Fehler nur manchmal | länger beobachten: Dauer-Ping und Protokolle zur selben Zeit |

⚠️ **Typische Falle:** Sofort den Treiber neu installieren, ohne zu fragen, ob andere auch betroffen sind.

**Merkhilfe:** **DORA** = **D**iscover, **O**ffer, **R**equest, **A**cknowledge.

**Frag dich ab**
1. Der Drucker soll immer dieselbe Adresse bekommen, aber per DHCP. Wie? → mit einer Reservierung
2. Alle im Büro haben kein Internet. Suchst du zuerst am PC? → Nein, am gemeinsamen Teil: Switch, Router oder Anbieter.
3. Welcher Befehl prüft die Namensauflösung? → `nslookup`

## 4.5 Befehle, WLAN, VPN und Fernzugriff (Kurs 4.1 und 4.5)

| Zweck | Windows | Linux |
|---|---|---|
| IP-Adresse ansehen | `ipconfig /all` | `ip addr` |
| Erreichbar? | `ping` | `ping` |
| Weg zum Ziel | `tracert` | `traceroute` |
| Namen auflösen | `nslookup` | `nslookup`, `dig` |
| Neue DHCP-Adresse | `ipconfig /release`, dann `/renew` | je nach System |
| DNS-Speicher leeren | `ipconfig /flushdns` | `resolvectl flush-caches` |
| MAC-Adresse zu einer IP (ARP-Tabelle) | `arp -a` | `ip neigh` |
| Offene Ports | `netstat -an` | `ss -tuln` |
| Prozesse, beenden | `tasklist`, `taskkill` | `ps aux`, `kill` |
| Dateien auflisten | `dir` | `ls -l` |
| Kopieren, verschieben | `copy`, `move` | `cp`, `mv` |
| Löschen | `del` | `rm` |
| Text suchen | `findstr` | `grep` |
| Rechte ändern | `icacls` | `chmod` |

**Linux-Rechte:** lesen = 4, schreiben = 2, ausführen = 1. Die drei Ziffern stehen für Eigentümer, Gruppe, alle anderen. `chmod 640` = Eigentümer lesen und schreiben (4 + 2), Gruppe lesen (4), andere nichts (0).

**WLAN absichern**

| | PSK | Enterprise (802.1X) |
|---|---|---|
| Anmeldung | ein Passwort für alle | jeder mit eigenem Konto über einen **RADIUS**-Server |
| Jemand geht | Passwort überall ändern | nur sein Konto sperren |
| Passt zu | Zuhause, kleines Büro | Firma |

**RADIUS macht drei Dinge:** Wer bist du? Was darfst du? Was hast du genutzt? (Authentifizierung, Autorisierung, Accounting)

**VPN:** verschlüsselter Tunnel durch ein unsicheres Netz.
- **End-to-Site:** ein Gerät ins Firmennetz, zum Beispiel aus dem Homeoffice.
- **Site-to-Site:** zwei ganze Netze, zum Beispiel Zentrale und Filiale. Der Tunnel endet an den Routern, die PCs brauchen keine VPN-Software.

**Zero Trust:** Niemand gilt als sicher, nur weil er im Netz ist. Jeder Zugriff wird geprüft.

**Fernzugriff:** **RDP** (Port 3389) zeigt die Windows-Oberfläche. **SSH** (Port 22) öffnet die Kommandozeile, verschlüsselt.

⚠️ **Typische Fallen**
- Port 3389 direkt ins Internet öffnen. Von außen nur über VPN oder ein RD-Gateway.
- `ipconfig` unter Linux nennen. Dort heißt es `ip addr`.

**Merkhilfe:** **End**-to-Site = ein **End**gerät. **Site**-to-**Site** = zwei Standorte.

**Frag dich ab**
1. Was bedeutet `chmod 755`? → Eigentümer darf alles, Gruppe und andere dürfen lesen und ausführen
2. Eine Filiale soll dauerhaft mit der Zentrale verbunden sein. Welches VPN? → Site-to-Site
3. Warum nimmt eine Firma Enterprise statt PSK? → Einzelne Konten lassen sich sperren, ohne das Passwort für alle zu ändern.

## 4.6 Programmieren (Kurs 4.6)

| | Compiler | Interpreter |
|---|---|---|
| Übersetzt | das ganze Programm vor dem Start | Schritt für Schritt beim Ausführen |
| Vorteil | läuft schnell | sofort testen |
| Beispiel | C, C++ | Python, JavaScript |

Java ist eine Mischform: Zuerst entsteht Bytecode, die JVM führt ihn aus. Der **Linker** fügt übersetzte Teile und Bibliotheken zum fertigen Programm zusammen.

| Datentyp | Speichert | Beispiel |
|---|---|---|
| **int** | ganze Zahl | 42 |
| **float, double** | Kommazahl, manchmal nur angenähert | 3.14 |
| **boolean** | wahr oder falsch | true |
| **char** | ein Zeichen | 'A' |
| **String** | Text | "Hallo" |

**Array:** mehrere Werte vom selben Typ, die Zählung beginnt bei **0**. In {10, 20, 30} ist `zahlen[2]` = 30.

| Schleife | Prüft | Nimmst du, wenn |
|---|---|---|
| **for** (FÜR) | vor jedem Durchlauf | die Anzahl bekannt ist |
| **while** (SOLANGE) | vor jedem Durchlauf | die Anzahl offen ist |
| **do-while** (WIEDERHOLE) | danach | sie mindestens **einmal** laufen soll |

- **Prozedur** gibt nichts zurück, **Funktion** gibt einen Wert zurück.
- **Klasse** = Bauplan, **Objekt** = das gebaute Ding. **Attribut** = Eigenschaft, **Methode** = was es kann.
- **public** = von überall, **private** = nur in der Klasse, **protected** = auch in abgeleiteten Klassen.

| Fehler | Merkmal | Beispiel |
|---|---|---|
| **Syntaxfehler** | Übersetzer meldet ihn | Semikolon fehlt |
| **Laufzeitfehler** | bricht beim Ausführen ab | Division durch 0 |
| **Logikfehler** | läuft, Ergebnis ist falsch | `<` statt `<=` |

**Fehler finden:** im **Debugger** an einem Haltepunkt anhalten und Variablen ansehen. Grenzfälle testen (leer, kleinster und größter Wert). Das erwartete Ergebnis **vorher** festlegen.

**Verzweigung:** `WENN … DANN … SONST … ENDE WENN`. Bei vielen festen Werten nimmt man `switch`.

**Bedingung umkehren:** Aus ODER wird UND. Ungültig ist `zahl < 1 ODER zahl > 100`, gültig ist `zahl >= 1 UND zahl <= 100`.

**Prozedural oder objektorientiert?** Prozedural: eine Folge von Anweisungen. Objektorientiert: Objekte mit Eigenschaften und Methoden, besser wiederverwendbar.

**DIV und MOD:** 17 DIV 5 = 3 (passt dreimal), 17 MOD 5 = 2 (Rest). Ist `zahl MOD 2` gleich 0, ist die Zahl gerade.

**Suchen:** Die **lineare** Suche prüft eins nach dem anderen. Die **binäre** Suche halbiert jedes Mal, braucht aber eine **sortierte** Liste.

⚠️ **Typische Fallen**
- Beim Tauschen die Hilfsvariable vergessen: `h = a; a = b; b = h`.
- Beim Minimum mit 0 beginnen. Man beginnt mit dem ersten Element.
- `WIEDERHOLE … BIS` endet, wenn die Bedingung **wahr** wird. `do-while` läuft weiter, solange sie wahr ist.

**Merkhilfe:** Klasse = Plätzchenform, Objekt = Plätzchen.

**Frag dich ab**
1. Was ergibt 23 MOD 4? → 3, denn 4 passt fünfmal, Rest 3
2. Das Programm läuft, die Summe ist aber falsch. Welche Fehlerart? → Logikfehler
3. Welche Schleife läuft mindestens einmal? → do-while

## 4.7 UML, Schreibtischtest und Masken (Kurs 4.7)

**Drei UML-Diagramme**

| Diagramm | Zeigt | Zeichen |
|---|---|---|
| **Use Case** | wer was mit dem System tut | Strichmännchen, Oval |
| **Klasse** | Aufbau und Beziehungen | Kasten mit Name, Attributen, Methoden |
| **Aktivität** | Ablauf | Startpunkt, abgerundete Kästen, Raute, dicker Balken, Endpunkt im Ring |

- **include:** gehört **immer** dazu. Der Pfeil zeigt zum eingebundenen Fall.
- **extend:** kommt nur **manchmal** dazu. Der Pfeil zeigt zum Basisfall.
- Zeichen vor Attributen: **+** public, **−** private, **#** protected.
- **Vererbung:** leere Pfeilspitze zeigt auf die **Oberklasse**.
- **Aggregation:** leere Raute, das Teil besteht auch allein (Team und Spieler). **Komposition:** volle Raute, ohne Ganzes kein Teil (Haus und Zimmer). Die Raute sitzt am **Ganzen**.
- **Anzahl:** `1` genau eins, `0..1` höchstens eins, `*` beliebig viele, `1..*` mindestens eins.
- **Raute im Aktivitätsdiagramm:** nur **ein** Weg. **Dicker Balken:** **alle** Wege gleichzeitig.

**Schreibtischtest:** jede Variable Zeile für Zeile mitschreiben.

```
Summe = 0
FÜR i = 1 BIS 3 TUN
    Summe = Summe + i * 2
ENDE FÜR
```

| i | i * 2 | Summe danach |
|---|---|---|
| – | – | 0 |
| 1 | 2 | 2 |
| 2 | 4 | 6 |
| 3 | 6 | **12** |

**Gute Dialoge: sieben Grundsätze (ISO 9241-110, Namen der älteren Fassung; seit 2020 heißen einige anders)**

| Grundsatz | Kurz gesagt |
|---|---|
| Aufgabenangemessenheit | nur, was für die Aufgabe nötig ist |
| Selbstbeschreibungsfähigkeit | ich verstehe, was zu tun ist |
| Erwartungskonformität | überall gleich aufgebaut |
| Steuerbarkeit | ich bestimme Ablauf und Tempo |
| Fehlertoleranz | Fehler lassen sich korrigieren |
| Individualisierbarkeit | ich kann es anpassen |
| Lernförderlichkeit | es hilft mir beim Lernen |

⚠️ **Typische Fallen**
- „Fehler 37“ als Meldung verletzt die **Selbstbeschreibungsfähigkeit**, nicht die Fehlertoleranz.
- `BIS 3` schließt die 3 ein. Den letzten Durchlauf nicht vergessen.
- Die Anzahl am falschen Ende lesen. Sie steht bei der Klasse, die gezählt wird.

**Merkhilfe:** **in**clude = immer **in**begriffen. **ex**tend = **Ex**tra.

**Frag dich ab**
1. Beim Bezahlen wird immer die Karte geprüft. include oder extend? → include
2. Auto erbt von Fahrzeug. Wohin zeigt der Pfeil? → auf Fahrzeug
3. Im Beispiel oben läuft die Schleife bis 4. Welche Summe? → 12 + 8 = 20

## 4.8 ER-Modell (Kurs 4.8)

Ein **ER-Modell** zeigt, welche Daten gespeichert werden und wie sie zusammenhängen. Rechteck = **Entität** (Ding), Oval = **Attribut** (Eigenschaft), Raute = **Beziehung**.

| Beziehung | Beispiel |
|---|---|
| **1:1** | Person und Personalausweis |
| **1:n** | ein Kunde, viele Bestellungen |
| **m:n** | viele Schüler, viele Kurse. Braucht eine **Zwischentabelle** |

- **Primärschlüssel:** macht jede Zeile eindeutig und ist nie leer. Im ER-Modell wird er unterstrichen.
- **Fremdschlüssel:** zeigt auf den Primärschlüssel einer anderen Tabelle. Bei 1:n steht er auf der n-Seite.

**So findest du die Beziehung:** Lies den Satz in beide Richtungen. Wie viele Bestellungen hat ein Kunde? Viele. Wie viele Kunden hat eine Bestellung? Genau einen. Also 1:n, das n steht bei der Bestellung.

**Min-Max:** (0,n) beim Kunden heißt, ein Kunde hat keine bis beliebig viele Bestellungen. (1,1) bei der Bestellung heißt, sie gehört zu genau einem Kunden.

⚠️ **Typische Falle:** Bei 1:n steht das n bei der Bestellung, bei Min-Max steht es beim Kunden.

**Frag dich ab**
1. Ein Trainer leitet viele Kurse, jeder Kurs hat einen Trainer. Welche Beziehung? → 1:n, das n steht beim Kurs
2. Wie bildet man eine m:n-Beziehung in Tabellen ab? → mit einer Zwischentabelle und zwei Fremdschlüsseln

## Nicht AP1: Normalformen, SQL und Ablaufpläne (Kurs 4.7 und 4.8)

Lernst du nur für die AP1, überspringe diesen Teil. **Struktogramm und Programmablaufplan** sind aus dem Prüfungskatalog gestrichen. **Normalformen und SQL** sind Stoff der AP2.

**Normalformen:** 1. = je Feld nur ein Wert. 2. = dazu hängt jedes Nichtschlüsselfeld vom **ganzen** Schlüssel ab. 3. = dazu hängt kein Nichtschlüsselfeld von einem anderen Nichtschlüsselfeld ab.

**SQL, feste Reihenfolge:** SELECT (Spalten) → FROM (Tabelle) → WHERE (Zeilen) → GROUP BY (Gruppen) → HAVING (Bedingung für Gruppen) → ORDER BY (Sortierung).

**Programmablaufplan:** Oval = Start und Ende, Parallelogramm = Eingabe und Ausgabe, Rechteck = Anweisung, Raute = Verzweigung. **Struktogramm:** dieselbe Logik als geschachtelte Kästen ohne Pfeile.

**Frag dich ab**
1. WHERE oder HAVING: Was filtert Gruppen? → HAVING
