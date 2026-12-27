# Windows-Schreibweisen im Fragentyp konsole

Belegweg: WebSearch liefert nur Titel und Adressen, learn.microsoft.com ist in der Sitzung gesperrt (Proxy 403).
"ok" heisst: Quelltext derselben Seite auf github.com/MicrosoftDocs (windowsserverdocs, PowerShell-Docs) gelesen; angegeben ist die learn-Adresse.
Die Modul-Anleitungen (NetTCPIP, DnsClient, NetAdapter, Storage) waren nicht lesbar. M04-912 Aufgabe 2 nennt kein System: Linux-Schreibweisen (`arp -n`, `ip ...`) sind ausgelassen. Die Seite zu systeminfo nennt weder Hotfixes noch BIOS-Version (M04-917/3, M04-978/3): nicht belegt.

| Frage | Aufgabe | Schreibweise oder Gruppe | Urteil | Beleg-Adresse |
|---|---|---|---|---|
| M04-052 | 1 | `ping 127.0.0.1`; `ping localhost`; `ping ::1`; `ping -4 127.0.0.1`; `ping -n 4 127.0.0.1`; `ping -4 localhost`; `ping -6 localhost`; `ping -6 ::1` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping |
| M04-052 | 1 | `Test-Connection 127.0.0.1`; `Test-Connection localhost`; `Test-Connection ::1`; `Test-Connection -ComputerName 127.0.0.1`; `Test-Connection -ComputerName localhost` | ok | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-5.1 ; https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-7.6 |
| M04-052 | 1 | `ping -t 127.0.0.1` | ok (läuft endlos bis Strg+C) | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping |
| M04-052 | 1 | `Test-NetConnection 127.0.0.1`; `Test-NetConnection localhost`; `Test-NetConnection -ComputerName 127.0.0.1`; `Test-NetConnection -ComputerName localhost` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps |
| M04-052 | 1 | `tnc 127.0.0.1`; `tnc localhost` | nicht belegt (TNC-Alias, Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps |
| M04-052 | 2 | `ping 192.168.10.1`; `ping -4 192.168.10.1`; `ping -n 4 192.168.10.1` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping |
| M04-052 | 2 | `ping -t 192.168.10.1` | ok (läuft endlos bis Strg+C) | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping |
| M04-052 | 2 | `Test-Connection 192.168.10.1`; `Test-Connection -ComputerName 192.168.10.1` | ok | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-5.1 ; https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-7.6 |
| M04-052 | 2 | `Test-Connection -TargetName 192.168.10.1` | falsch in Windows PowerShell 5.1, ok in PowerShell 7 | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-5.1 ; https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-7.6 |
| M04-052 | 2 | `Test-NetConnection 192.168.10.1`; `Test-NetConnection -ComputerName 192.168.10.1` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps |
| M04-052 | 2 | `tnc 192.168.10.1` | nicht belegt (TNC-Alias, Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps |
| M04-052 | 3 | `nslookup www.example.com`; `nslookup www.example.com.`; `nslookup -type=A www.example.com` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup |
| M04-052 | 3 | `ping www.example.com`; `ping -4 www.example.com`; `ping -n 4 www.example.com` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping |
| M04-052 | 3 | `Resolve-DnsName www.example.com`; `Resolve-DnsName -Name www.example.com`; `Resolve-DnsName www.example.com -Type A`; `Resolve-DnsName -Name www.example.com -Type A` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname?view=windowsserver2025-ps |
| M04-052 | 4 | `tracert 8.8.8.8`; `tracert -d 8.8.8.8`; `tracert -4 8.8.8.8`; `tracert -h 30 8.8.8.8`; `tracert -d -h 30 8.8.8.8` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert |
| M04-052 | 4 | `pathping 8.8.8.8`; `pathping -n 8.8.8.8` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pathping |
| M04-052 | 4 | `Test-NetConnection 8.8.8.8 -TraceRoute`; `Test-NetConnection -ComputerName 8.8.8.8 -TraceRoute` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps |
| M04-052 | 4 | `tnc 8.8.8.8 -TraceRoute`; `tnc -ComputerName 8.8.8.8 -TraceRoute` | nicht belegt (TNC-Alias, Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps |
| M04-052 | 4 | `Test-Connection 8.8.8.8 -Traceroute`; `Test-Connection -TargetName 8.8.8.8 -Traceroute` | falsch in Windows PowerShell 5.1, ok in PowerShell 7 | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-5.1 ; https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-7.6 |
| M04-053 | 1 | `ipconfig /all`; `ipconfig /all \| more` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-053 | 2 | `ipconfig /release`; `ipconfig /release *`; `ipconfig /release "Ethernet"`; `ipconfig /release Ethernet`; `ipconfig /release "WLAN"`; `ipconfig /release WLAN` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-053 | 3 | `ipconfig /renew`; `ipconfig /renew *`; `ipconfig /renew "Ethernet"`; `ipconfig /renew Ethernet`; `ipconfig /renew "WLAN"`; `ipconfig /renew WLAN` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-053 | 4 | `ipconfig /flushdns` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-053 | 4 | `Clear-DnsClientCache` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/dnsclient/clear-dnsclientcache?view=windowsserver2025-ps |
| M04-590 | 1 | `ipconfig /release`; `ipconfig /release *`; `ipconfig /release "Ethernet"`; `ipconfig /release Ethernet`; `ipconfig /release "WLAN"`; `ipconfig /release WLAN` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-590 | 2 | `ipconfig /renew`; `ipconfig /renew *`; `ipconfig /renew "Ethernet"`; `ipconfig /renew Ethernet`; `ipconfig /renew "WLAN"`; `ipconfig /renew WLAN` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-590 | 3 | `ipconfig /all`; `ipconfig /all \| more` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-911 | 1 | `ipconfig /all` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-911 | 1 | `Get-NetIPConfiguration -Detailed` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netipconfiguration?view=windowsserver2025-ps |
| M04-911 | 2 | `ping 8.8.8.8`; `ping -4 8.8.8.8`; `ping -n 4 8.8.8.8` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping |
| M04-911 | 2 | `ping -t 8.8.8.8` | ok (läuft endlos bis Strg+C) | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping |
| M04-911 | 2 | `Test-Connection 8.8.8.8` | ok | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-5.1 ; https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-7.6 |
| M04-911 | 2 | `Test-NetConnection 8.8.8.8` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps |
| M04-911 | 3 | `nslookup www.google.de`; `nslookup www.google.de.`; `nslookup www.google.de 8.8.8.8`; `nslookup -type=a www.google.de` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup |
| M04-911 | 3 | `Resolve-DnsName www.google.de`; `Resolve-DnsName -Name www.google.de` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname?view=windowsserver2025-ps |
| M04-912 | 1 | `tracert 8.8.8.8`; `tracert -d 8.8.8.8`; `tracert -4 8.8.8.8`; `tracert -h 30 8.8.8.8`; `tracert -d -h 30 8.8.8.8` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert |
| M04-912 | 1 | `pathping 8.8.8.8`; `pathping -n 8.8.8.8` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pathping |
| M04-912 | 1 | `Test-NetConnection 8.8.8.8 -TraceRoute`; `Test-NetConnection -ComputerName 8.8.8.8 -TraceRoute` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps |
| M04-912 | 1 | `tnc 8.8.8.8 -TraceRoute` | nicht belegt (TNC-Alias, Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps |
| M04-912 | 2 | `arp -a`; `arp -g`; `arp -a -v` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/arp |
| M04-912 | 2 | `Get-NetNeighbor` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netneighbor?view=windowsserver2025-ps |
| M04-912 | 3 | `ipconfig /renew`; `ipconfig /renew *`; `ipconfig /renew "Ethernet"`; `ipconfig /renew Ethernet`; `ipconfig /renew "WLAN"`; `ipconfig /renew WLAN` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-913 | 1 | `route print` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008 |
| M04-913 | 1 | `netstat -r`; `netstat -rn` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat |
| M04-913 | 1 | `Get-NetRoute` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netroute?view=windowsserver2025-ps |
| M04-913 | 1 | `route print -4`; `route -4 print` | nicht belegt (-4 steht nicht in der Syntax) | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008 |
| M04-913 | 2 | `netstat -an`; `netstat -na`; `netstat -ano` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat |
| M04-913 | 3 | `ipconfig /flushdns` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-913 | 3 | `Clear-DnsClientCache` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/dnsclient/clear-dnsclientcache?view=windowsserver2025-ps |
| M04-917 | 1 | `getmac`; `getmac /fo list`; `getmac /fo table`; `getmac /fo csv`; `getmac /v /fo list`; `getmac /v`; `getmac /v /fo csv`; `getmac /v /fo table` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/getmac |
| M04-917 | 2 | `tasklist`; `tasklist /v`; `tasklist /svc`; `tasklist /fo table`; `tasklist /fo list`; `tasklist /fo csv` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tasklist |
| M04-917 | 2 | `Get-Process` | ok | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-process?view=powershell-5.1 |
| M04-917 | 3 | `systeminfo`; `systeminfo /fo list`; `systeminfo /fo table`; `systeminfo /fo csv` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/systeminfo |
| M04-917 | 3 | `Get-ComputerInfo` | ok (Patch-Ausgabe: nicht belegt) | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-computerinfo?view=powershell-5.1 |
| M04-975 | 1 | `ipconfig /all` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-975 | 2 | `ping 8.8.8.8`; `ping -n 4 8.8.8.8` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping |
| M04-975 | 3 | `tracert www.example.de`; `tracert -d www.example.de` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert |
| M04-975 | 3 | `pathping www.example.de` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pathping |
| M04-976 | 1 | `nslookup www.example.de`; `nslookup www.example.de.`; `nslookup -type=a www.example.de` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup |
| M04-976 | 1 | `Resolve-DnsName www.example.de`; `Resolve-DnsName -Name www.example.de` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname?view=windowsserver2025-ps |
| M04-976 | 2 | `netstat -an`; `netstat -a -n`; `netstat -ano` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat |
| M04-976 | 2 | `Get-NetTCPConnection` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection?view=windowsserver2025-ps |
| M04-976 | 3 | `arp -a`; `arp -g`; `arp -a -v` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/arp |
| M04-976 | 3 | `Get-NetNeighbor`; `Get-NetNeighbor -AddressFamily IPv4` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netneighbor?view=windowsserver2025-ps |
| M04-976 | 3 | `netsh interface ip show neighbors` | nicht belegt (dokumentiert ist nur "ipv4") | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-interface |
| M04-976 | 3 | `netsh interface ipv4 show neighbors` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-interface |
| M04-977 | 1 | `route print` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008 |
| M04-977 | 1 | `netstat -r`; `netstat -rn` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat |
| M04-977 | 1 | `Get-NetRoute` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-netroute?view=windowsserver2025-ps |
| M04-977 | 2 | `getmac`; `getmac /v`; `getmac /fo list`; `getmac /fo table`; `getmac /fo csv`; `getmac /v /fo list` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/getmac |
| M04-977 | 2 | `ipconfig /all` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| M04-977 | 2 | `Get-NetAdapter` | nicht belegt (nur Seite gefunden; Parameter und Wirkung nicht gelesen) | https://learn.microsoft.com/en-us/powershell/module/netadapter/get-netadapter?view=windowsserver2025-ps |
| M04-977 | 3 | `nbtstat -a pc01` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nbtstat |
| M04-978 | 1 | `tasklist`; `tasklist /v`; `tasklist /svc`; `tasklist /fo table`; `tasklist /fo list`; `tasklist /fo csv` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tasklist |
| M04-978 | 2 | `taskkill /pid 4532 /f`; `taskkill /f /pid 4532`; `taskkill /pid 4532 /f /t` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill |
| M04-978 | 3 | `systeminfo`; `systeminfo /fo list`; `systeminfo /fo table`; `systeminfo /fo csv`; `systeminfo \| more` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/systeminfo |
| M04-979 | 1 | `sfc /scannow` | ok (braucht Administrator) | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sfc |
| M04-979 | 2 | `chkdsk c: /f`; `chkdsk c: /f /r`; `chkdsk c: /r`; `chkdsk c: /x`; `chkdsk c: /f /x`; `chkdsk c: /r /x`; `chkdsk c: /f /r /x` | ok (braucht Administrator; auf C: erst beim Neustart) | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk |
| M04-979 | 2 | `Repair-Volume -DriveLetter C -OfflineScanAndFix` | nicht belegt (nur Modulseite gefunden) | https://learn.microsoft.com/en-us/powershell/module/storage/?view=windowsserver2025-ps |
| M04-979 | 3 | `gpupdate /force` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpupdate |

## Fehlende Schreibweisen (mit der Bewertungslogik neu/src/kern/befehl.ts gemessen: abgelehnt)

| Frage | Aufgabe | Schreibweise | Urteil | Beleg-Adresse |
|---|---|---|---|---|
| alle mit -4/-6 | - | `ping /4 ...`, `ping /6 ...`, `tracert /4 ...` (dokumentierte Form; Ziffern-Schalter werden nicht /=- gesetzt) | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping ; https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert |
| M04-975 | 2 | `ping -4 8.8.8.8`, `ping -4 -n 4 8.8.8.8` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping |
| M04-975 | 3 | `tracert -4 www.example.de`, `tracert -h 30 www.example.de`, `pathping -n www.example.de` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert ; https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pathping |
| M04-911 | 2 | `Test-Connection -ComputerName 8.8.8.8` | ok | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-5.1 |
| M04-052, M04-911 | 1, 2 / 2 | `Test-Connection <Ziel> -Count 4` | ok | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-connection?view=powershell-5.1 |
| M04-977 | 2 | `getmac /v /fo table`, `getmac /v /fo csv` | ok | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/getmac |
| M04-911 | 2 | `Test-NetConnection -ComputerName 8.8.8.8`, `tnc 8.8.8.8` (anderswo akzeptiert) | nicht belegt | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection |
| M04-912 | 1 | `tnc -ComputerName 8.8.8.8 -TraceRoute` (in M04-052 akzeptiert) | nicht belegt | https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection |
| M04-911, M04-976 | 3 / 1 | `Resolve-DnsName <Name> -Type A` (in M04-052 akzeptiert) | nicht belegt | https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname |
