# Testul de 30 de secunde

Verifici dacă ERATA lucrează, fără cont și fără rețea. Textul de mai jos conține greșeli puse intenționat (text sintetic, scris pentru acest test).

1. Instalează extensia și deschide orice pagină cu un câmp de text (de exemplu o pagină salvată local sau un editor de notițe).
2. Lipește în câmp:

   ```
   Mama a mers la piață și a cumpărat mere , pere si prune.
   Copii au mâncat toate merele deși nu era prânzul inca.
   Ei sa dus acasa.
   ```

3. Așteaptă o secundă. Verificat pe motorul din acest depozit (nu în fiecare browser), sunt marcate: „ ,” (spațiu înainte de virgulă), „si” (→ „și”), „inca”, „sa dus” (→ „s-a dus”) și „acasa”. Lista depinde de versiunea și de regulile active.
4. Alege o sugestie și verifică că textul se schimbă doar acolo unde ai ales.
5. Deconectează rețeaua și repetă pașii 2-4: rezultatul trebuie să fie același, fiindcă verificarea rulează local.
6. Dacă nu apare nimic: asigură-te că limba detectată este româna (opțiunile extensiei) și că site-ul nu este în lista celor dezactivate.

Dacă pasul 3 sau 5 nu se comportă așa, deschide o problemă cu versiunea ERATA, browserul și textul folosit.
