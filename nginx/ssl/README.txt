** GENERATE SSL **
openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout cykel.key -out cykel.crt
openssl dhparam -out cykel.pem 4096

** HOSTS FILE CONIG **
WINDOWS:
 > PATH: C:\Windows\System32\drivers\etc\hosts
 > ADD: 127.0.0.1 cykel.pt

 
UBUNTU:
 > sudo nano /etc/hosts
 > ADD: 127.0.0.1 cykel.pt