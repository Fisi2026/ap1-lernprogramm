const L=require(process.argv[2]+'/tools/kern.js');const F=require(process.argv[3]);const by={};for(const f of F)by[f.id]=f;
const T=[["M04-231",0,["alias ll=\"ls -l\"","alias ll='ls -l' "]],["M04-915",0,["cd /var/log/","cd /var/log"]],["M04-915",2,["chmod 0755 start.sh","chmod u=rwx,go=rx start.sh"]],
["M04-916",2,["kill -15 4321","kill -term 4321","kill -9 4321"]],["M04-916",1,["ps -ef"]],["M04-983",2,["ls -la","ls -al","ll","ls -l ."]],["M04-984",2,["cp -a /daten /daten_sicherung","cp -r /daten/ /daten_sicherung"]],
["M04-985",0,["mkdir -p /home/user/projekt/"]],["M04-985",2,["grep 'ERROR' /var/log/syslog","grep ERROR /var/log/syslog","grep -i error /var/log/syslog","cat /var/log/syslog | grep ERROR"]],
["M04-986",1,["find /var/log -name *.log","find /var/log -type f -name \"*.log\"","find /var/log -iname \"*.log\""]],["M04-986",2,["rm -R /tmp/altdaten","rm -fr /tmp/altdaten","rm -r /tmp/altdaten/"]],
["M04-987",2,["systemctl status sshd.service","sudo systemctl status sshd","service ssh status"]],["M04-987",1,["ps -ef"]],["M04-914",1,["ping 8.8.8.8","ping -c 5 8.8.8.8"]],
["M04-975",1,["ping -n 10 8.8.8.8"]],["M04-979",1,["chkdsk c: /r","chkdsk /f c:","chkdsk /f"]],["M04-979",2,["gpupdate"]],["M04-913",1,["netstat -ano","netstat -a -n -o"]],["M04-913",0,["route print -4"]],
["M04-911",1,["ping 8.8.8.8 -n 4"]],["M04-052",3,["tracert -d 8.8.8.8"]],["M04-912",1,["arp -g"]],["M04-916",1,["ps -aux"]],["M04-981",0,["ss -tuln","ss -tulp","netstat -tulpen"]],
["M04-982",0,["nmcli device"]],["M04-982",1,["nmcli connection","nmcli con"]],["M04-977",1,["getmac /v /fo list"]],["M04-984",0,["chmod u=rwx,g=rx,o= backup.sh"]],["M04-053",0,["IPCONFIG /ALL","ipconfig/all","ipconfig -all","ipconfig.exe /all"]]];
for(const [id,i,vs] of T){const a=by[id].aufgaben[i];console.log(id,i,vs.map(v=>v+'='+(L.konsoleZeilen({aufgaben:[a]},[v])[0]?1:0)).join(' | '));}
