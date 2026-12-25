# Computer Science — računarstvo i softversko inženjerstvo

Ovaj program pratim paralelno sa [BookDreams planom](ROADMAP.md). Mogu da napredujem u teoriji dok projekat ostaje u istoj fazi. Ako ista vežba postoji u oba plana, koristim isti dokaz kada zadovoljava oba kriterijuma. Pratim [pravila mentorstva](AGENTS.md).

## Ritam i način rada

Planiram 45–60 minuta dnevno, pet dana nedeljno. Okvir za prvi prolazak je 9–12 meseci. Jedna grupa tema može trajati više sesija. Ponedeljkom i sredom obrađujem novu temu, utorkom i četvrtkom vežbam, petkom radim proveru. Ako mi nedostaje predznanje, prvo obrađujem taj pojam.

1. Mentor proverava predznanje jednim pitanjem i čeka moj odgovor. Definiše novi pojam na srpskom uz engleski naziv, objašnjava zašto je nastao i kada je suvišan.
2. Pratim mehanizam na dijagramu i primeru iz svakodnevnog života. Za programerske teme dobijam mali izvršiv primer van knjižare i objašnjenje po linijama.
3. Rešavam po jednu vežbu bez gledanja rešenja. Upoređujem dve mogućnosti po istim kriterijumima i navodim cenu izbora.
4. Predlažem primenu u knjižari ili sistemu upravljanja skladištem (WMS). Za implementaciju dobijam pseudokod posle svog predloga. Kod pišem sam.
5. Posle pokušaja dobijam ocenu, jedno do dva pitanja sa intervjua i preporuku konkretnog odeljka literature za ono što mi još nije jasno.

Polje teme označavam kada samostalno objasnim pojam, primenim ga na novom primeru i proverim rubni slučaj. Završnu proveru označavam posle samostalnog rezultata od najmanje 8/10 bez kritične greške.

## 1. Database Design — Projektovanje baza podataka

Prioritet za prvi posao prema početnoj proceni je 10/10.

### 1.1 Relational Model

- [ ] Relational Model
- [ ] Entity-Relationship Model
- [ ] Cardinality and Participation

**Vežba.** Nacrtaj vezu učenika i kurseva. Označi koliko kurseva učenik može i mora da pohađa.

### 1.2 Primary, Foreign, Candidate i Composite Keys

- [ ] Primary, Foreign, Candidate i Composite Keys
- [ ] Functional Dependencies

**Vežba.** Za prijavu na kurs navedi šta jednoznačno određuje red i od čega zavisi naziv kursa.

### 1.3 Normalization (1NF, 2NF, 3NF, BCNF)

- [ ] Normalization (1NF, 2NF, 3NF, BCNF)
- [ ] Denormalization
- [ ] Data Integrity

**Vežba.** Razloži tabelu prijava do BCNF. Pokaži kako sprečavaš duplikate i kada bi opravdao ponavljanje podataka.

### 1.4 Indexing

- [ ] Indexing

**Vežba.** Uporedi čitanja i upise u imeniku sa indeksom i bez njega.

### 1.5 ACID Properties

- [ ] ACID Properties
- [ ] Transactions
- [ ] Isolation Levels
- [ ] Concurrency Control
- [ ] Deadlocks

**Vežba.** Nacrtaj dve rezervacije istog mesta. Prikaži prekid transakcije i kružno čekanje na resurse.

### 1.6 Query Optimization

- [ ] Query Optimization

**Vežba.** Uporedi dva plana istog upita prema broju pročitanih redova.

### 1.7 Database Partitioning

- [ ] Database Partitioning
- [ ] Replication
- [ ] Sharding
- [ ] SQL vs NoSQL

**Vežba.** Za arhivu fotografija uporedi podelu podataka, kopiranje i izbor modela prema načinu pretrage.

- [ ] **Završna provera.** Nacrtaj model izdanja i autora. Odbrani pravila za izdanje bez ISBN-a i istovremenu prodaju poslednjeg primerka.

## 2. Software Design — Dizajn softvera

Prioritet za prvi posao prema početnoj proceni je 10/10.

### 2.1 Abstraction

- [ ] Abstraction
- [ ] Encapsulation
- [ ] Separation of Concerns
- [ ] Coupling and Cohesion

**Vežba.** Podeli sistem naplate parkinga na delove. Pokaži šta se menja kada se promeni tarifa.

### 2.2 SOLID Principles

- [ ] SOLID Principles
- [ ] DRY, KISS, YAGNI

**Vežba.** Na primeru školskog rasporeda obrazloži kada izdvajanje zajedničkog koda otežava izmenu.

### 2.3 Composition vs Inheritance

- [ ] Composition vs Inheritance
- [ ] Dependency Injection
- [ ] Design Patterns

**Vežba.** Skiciraj zamenu slanja SMS poruke slanjem mejla bez izmene pravila zakazivanja.

### 2.4 Code Smells

- [ ] Code Smells
- [ ] Refactoring
- [ ] Technical Debt

**Vežba.** Uoči dupliranje obračuna popusta i odredi proveru koja mora ostati ista posle izmene.

### 2.5 Domain Modeling

- [ ] Domain Modeling

**Vežba.** Iz razgovora sa recepcionerom izdvoji pojmove, pravila i zabranjene promene rezervacije.

- [ ] **Završna provera.** Objasni gde pripadaju pravila popusta knjižare i kako bi ih testirao bez interfejsa.

## 3. Computer Networks — računarske mreže

Prioritet za prvi posao prema početnoj proceni je 9/10.

### 3.1 OSI Model

- [ ] OSI Model
- [ ] TCP/IP

**Vežba.** Na primeru slanja poruke razvrstaj uloge mrežnih slojeva.

### 3.2 IP Addressing

- [ ] IP Addressing
- [ ] DNS
- [ ] Ports
- [ ] TCP vs UDP

**Vežba.** Prati adresu školskog sajta do serverskog procesa. Uporedi potrebe razgovora uživo i prenosa fajla.

### 3.3 HTTP i HTTPS

- [ ] HTTP i HTTPS
- [ ] Request-Response Cycle
- [ ] REST Principles

**Vežba.** Nacrtaj zahtev za slobodne termine i odgovor. Označi metod, putanju, status i telo.

### 3.4 WebSocket

- [ ] WebSocket
- [ ] Polling i Long Polling

**Vežba.** Uporedi načine dostavljanja rezultata utakmice i broj praznih zahteva.

### 3.5 Proxy i Reverse Proxy

- [ ] Proxy i Reverse Proxy
- [ ] Cookies and Sessions
- [ ] CORS

**Vežba.** Prati prijavu kroz posrednički server. Razdvoji identitet korisnika od porekla stranice.

### 3.6 Latency and Bandwidth

- [ ] Latency and Bandwidth

**Vežba.** Uporedi uticaj kašnjenja i propusnosti na malu poruku i veliki video.

- [ ] **Završna provera.** Prati zahtev za koricu knjige i objasni kako razlikuješ DNS grešku od HTTP odgovora 404.

## 4. Software Architecture — Arhitektura softvera

Prioritet za prvi posao prema početnoj proceni je 9/10.

### 4.1 Monolithic Architecture

- [ ] Monolithic Architecture
- [ ] Modular Monolith
- [ ] Layered Architecture
- [ ] Client-Server Architecture

**Vežba.** Nacrtaj put zahteva kroz školsku aplikaciju. Obeleži granice modula i slojeva.

### 4.2 MVC i MVT

- [ ] MVC i MVT
- [ ] Clean Architecture
- [ ] Hexagonal Architecture

**Vežba.** Uporedi gde u tri pristupa pripada pravilo da jedan termin ima jednog vlasnika.

### 4.3 Microservices

- [ ] Microservices
- [ ] Event-Driven Architecture

**Vežba.** Prati otkazivanje leta kada servis obaveštenja kasni. Uporedi poziv i događaj.

### 4.4 Domain-Driven Design

- [ ] Domain-Driven Design
- [ ] CQRS
- [ ] Architectural Trade-offs

**Vežba.** Za biblioteku razdvoji značenja pojma primerak u nabavci i pozajmici. Proceni cenu odvajanja čitanja i upisa.

- [ ] **Završna provera.** Odbrani modularni monolit za BookDreams i navedi merljiv razlog za preispitivanje odluke.

## 5. Software Testing and Quality — testiranje i kvalitet

Prioritet za prvi posao prema početnoj proceni je 9/10.

### 5.1 Unit Testing

- [ ] Unit Testing
- [ ] Integration Testing

**Vežba.** Odredi koje operacije kalkulatora proveravaš izolovano, a koje sa bazom.

### 5.2 End-to-End Testing

- [ ] End-to-End Testing
- [ ] Regression Testing
- [ ] Test Pyramid

**Vežba.** Rasporedi provere rezervacije po nivoima i predloži test za ranije prijavljenu grešku.

### 5.3 Test-Driven Development

- [ ] Test-Driven Development
- [ ] Mocking and Stubbing

**Vežba.** Napiši očekivanje pre implementacije. Objasni šta simulira zamena za servis pošte.

### 5.4 Boundary Value Analysis

- [ ] Boundary Value Analysis
- [ ] Equivalence Partitioning
- [ ] Code Coverage

**Vežba.** Podeli dozvoljeni uzrast 7–15 na grupe ulaza. Odaberi granice i objasni šta pokrivenost ne dokazuje.

### 5.5 Debugging Methodology

- [ ] Debugging Methodology
- [ ] Logging and Monitoring
- [ ] Performance Testing

**Vežba.** Za sporo učitavanje postavi hipotezu, izaberi zapis događaja i ponovljivo merenje.

- [ ] **Završna provera.** Napravi plan provere korpe za količine 0, 1, poslednji primerak i prekoračenje zaliha.

## 6. Data Structures and Algorithms — strukture podataka i algoritmi

Prioritet za prvi posao prema početnoj proceni je 9/10.

### 6.1 Time and Space Complexity

- [ ] Time and Space Complexity
- [ ] Big O Notation

**Vežba.** Prebroj operacije i dodatnu memoriju pri udvostručavanju imenika.

### 6.2 Arrays

- [ ] Arrays
- [ ] Linked Lists
- [ ] Stacks i Queues
- [ ] Hash Tables

**Vežba.** Ručno prati dodavanje i uklanjanje elemenata iz reda čekanja. Uporedi četiri strukture.

### 6.3 Trees

- [ ] Trees
- [ ] Binary Search Trees
- [ ] Heaps

**Vežba.** Nacrtaj stablo pretrage i red prioriteta za iste brojeve. Uporedi šta brzo pronalaze.

### 6.4 Graphs

- [ ] Graphs
- [ ] Recursion

**Vežba.** Nacrtaj mrežu stanica i prati rekurzivne pozive uz uslov zaustavljanja.

### 6.5 Sorting Algorithms

- [ ] Sorting Algorithms
- [ ] Searching Algorithms

**Vežba.** Sortiraj pet kartica dvema metodama pa uporedi linearnu i binarnu pretragu.

### 6.6 BFS i DFS

- [ ] BFS i DFS

**Vežba.** Na grafu sa ciklusom zapiši kojim redom obilaziš čvorove po širini i po dubini.

### 6.7 Greedy Algorithms

- [ ] Greedy Algorithms
- [ ] Dynamic Programming

**Vežba.** Na apoenima 1, 3 i 4 proveri pohlepni izbor za iznos 6. Napravi tabelu najboljih rezultata za manje iznose.

- [ ] **Završna provera.** Izaberi strukturu za proveru duplikata proizvoda i obrazloži vremensku i memorijsku cenu.

## 7. System Design — Projektovanje sistema

Prioritet za prvi posao prema početnoj proceni je 8/10.

### 7.1 Functional and Non-functional Requirements

- [ ] Functional and Non-functional Requirements
- [ ] Scalability

**Vežba.** Pretvori zahtev „raspored se brzo otvara” u merljiv cilj i definiši očekivano opterećenje.

### 7.2 Vertical and Horizontal Scaling

- [ ] Vertical and Horizontal Scaling
- [ ] Load Balancing
- [ ] Caching
- [ ] Content Delivery Networks

**Vežba.** Skiciraj rast portala za vesti. Označi gde se čuvaju kopije i kada zastarevaju.

### 7.3 Message Queues

- [ ] Message Queues
- [ ] Synchronous and Asynchronous Communication
- [ ] Stateless and Stateful Systems

**Vežba.** Uporedi direktnu obradu fotografije i red poslova. Prati gde ostaje stanje posle prekida.

### 7.4 Availability

- [ ] Availability
- [ ] Reliability
- [ ] Fault Tolerance
- [ ] Single Point of Failure

**Vežba.** Nacrtaj kvar jednog servera i navedi koje funkcije preživljavaju.

### 7.5 Rate Limiting

- [ ] Rate Limiting
- [ ] Idempotency

**Vežba.** Razlikuj ponovljenu uplatu od previše zahteva istog korisnika.

### 7.6 CAP Theorem

- [ ] CAP Theorem
- [ ] Eventual Consistency
- [ ] Distributed Systems

**Vežba.** Pri prekidu veze između dve lokacije objasni izbor između dostupnosti i konzistentnosti za raspored sedišta.

### 7.7 Capacity Estimation

- [ ] Capacity Estimation
- [ ] System Bottlenecks

**Vežba.** Proceni zahteve po sekundi iz broja poseta i traži prvo usko grlo merenjem.

- [ ] **Završna provera.** Proceni opterećenje knjižare tokom akcije i objasni zašto cena na kartici i stanje lagera mogu tražiti različite garancije.

## 8. Software Security — bezbednost softvera

Prioritet za prvi posao prema početnoj proceni je 8/10.

### 8.1 Authentication vs Authorization

- [ ] Authentication vs Authorization
- [ ] Role-Based Access Control
- [ ] Princip najmanjih privilegija

**Vežba.** Za školu napravi matricu dozvola učenika, nastavnika i sekretara.

### 8.2 Hashing vs Encryption

- [ ] Hashing vs Encryption
- [ ] Session Management
- [ ] Token-Based Authentication

**Vežba.** Nacrtaj životni vek prijave do odjave. Objasni koje podatke server mora moći da povrati.

### 8.3 OAuth 2.0

- [ ] OAuth 2.0

**Vežba.** Skiciraj kako kalendar dobija ograničen pristup tuđem servisu i kako se pristup opoziva.

### 8.4 SQL Injection prevention

- [ ] SQL Injection prevention
- [ ] XSS prevention
- [ ] CSRF protection

**Vežba.** Na formularu za komentare razdvoji zaštitu upita, prikaza teksta i slanja zahteva.

### 8.5 Input Validation

- [ ] Input Validation
- [ ] Secure Software Design

**Vežba.** Obeleži granice poverenja u prijavi za kurs i odredi šta server odbija.

- [ ] **Završna provera.** Objasni šta server proverava kada kupac zatraži tuđu porudžbinu. Koristi izmišljene podatke.

## 9. Operating Systems — operativni sistemi

Prioritet za prvi posao prema početnoj proceni je 8/10.

### 9.1 Kako funkcioniše operativni sistem

- [ ] Kako funkcioniše operativni sistem
- [ ] CPU i RAM

**Vežba.** Prati otvaranje dokumenta od diska preko memorije do procesora.

### 9.2 Processes and Threads

- [ ] Processes and Threads
- [ ] Concurrency vs Parallelism
- [ ] Synchronous vs Asynchronous Execution

**Vežba.** Na dve štampe dokumenata razlikuj preplitanje poslova od istovremenog izvršavanja.

### 9.3 Memory Management

- [ ] Memory Management
- [ ] Stack and Heap Memory
- [ ] Virtual Memory
- [ ] Garbage Collection

**Vežba.** Nacrtaj životni vek podataka pri pozivu funkcije i objasni kada memorija postaje dostupna za ponovnu upotrebu.

### 9.4 Race Conditions

- [ ] Race Conditions
- [ ] Mutex and Semaphore
- [ ] Deadlocks

**Vežba.** Prati dva radnika koji ažuriraju isti brojač. Nacrtaj raspored koji gubi izmenu i primer kružnog čekanja.

### 9.5 File Systems

- [ ] File Systems

**Vežba.** Objasni putanju, dozvole i ponašanje pri neuspelom čuvanju dokumenta.

- [ ] **Završna provera.** Prati dve istovremene izmene lagera i objasni granice zaštite unutar jednog procesa.

## 10. Software Engineering — softversko inženjerstvo

Prioritet za prvi posao prema početnoj proceni je 8/10.

### 10.1 Software Development Life Cycle

- [ ] Software Development Life Cycle
- [ ] Requirements Engineering
- [ ] Business Logic

**Vežba.** Od razgovora sa vlasnikom bioskopa dođi do proverljivog pravila otkazivanja.

### 10.2 Use Cases

- [ ] Use Cases
- [ ] User Stories
- [ ] Acceptance Criteria

**Vežba.** Napiši korisničku priču, glavni tok i kriterijume prihvatanja za zamenu karte.

### 10.3 UML Diagrams

- [ ] UML Diagrams
- [ ] Sequence Diagrams
- [ ] State Machines

**Vežba.** Nacrtaj razmenu poruka i dozvoljena stanja rezervacije. Pronađi zabranjen prelaz.

### 10.4 Agile, Scrum i Kanban

- [ ] Agile, Scrum i Kanban

**Vežba.** Organizuj nedelju rada malog tima i ograniči broj istovremenih zadataka.

### 10.5 Code Review

- [ ] Code Review
- [ ] Software Documentation
- [ ] Software Maintenance

**Vežba.** Pregledaj predlog izmene tarife. Napiši komentar, belešku za održavanje i proveru povratka.

### 10.6 Continuous Integration and Delivery

- [ ] Continuous Integration and Delivery

**Vežba.** Nacrtaj put izmene od predaje koda do isporuke i odredi kada proces staje.

- [ ] **Završna provera.** Pripremi zahtev za otkazivanje porudžbine, dijagram stanja i kriterijume prihvatanja.

## 11. Diskretna matematika za programere

Prioritet za prvi posao prema početnoj proceni je 7/10.

### 11.1 Matematička logika

- [ ] Matematička logika
- [ ] Boolean Algebra

**Vežba.** Napravi tabelu istinitosti za ulazak uz kartu i odgovarajući uzrast.

### 11.2 Teorija skupova

- [ ] Teorija skupova
- [ ] Relacije i funkcije

**Vežba.** Prikaži polaznike dva kursa skupovima i razlikuj relaciju od funkcije.

### 11.3 Kombinatorika

- [ ] Kombinatorika
- [ ] Teorija grafova

**Vežba.** Prebroj kombinacije putovanja i nacrtaj veze između stanica.

### 11.4 Matematička indukcija

- [ ] Matematička indukcija

**Vežba.** Dokaži formulu za zbir prvih n prirodnih brojeva osnovnim korakom i prelazom.

### 11.5 Osnove verovatnoće

- [ ] Osnove verovatnoće
- [ ] Osnove statistike

**Vežba.** Na deset izmišljenih vremena čekanja uporedi prosek i medijanu. Proceni verovatnoću čekanja preko pet minuta.

- [ ] **Završna provera.** Na uzorku porudžbina obrazloži kako ekstremna vrednost utiče na prosečan iznos i medijanu.

## Ispiti i ocenjivanje

- **Nedeljni test bez AI pomoći, 30–45 minuta.** Iz sećanja objasnim pojam (5–10 min), rešim novi scenario (20–25 min) i pronađem grešku ili odbranim odluku (5–10 min). Jedno pitanje obuhvata ranije gradivo.
- **Mesečni ispit, 60–90 minuta.** Zamenjuje poslednji nedeljni test. Za novi poslovni zahtev izdvojim pravila (10–15 min), nacrtam rešenje iz dve obrađene oblasti (30–45 min), zatim analiziram kvar i branim alternativu (20–30 min). Primer nakon baza i dizajna softvera je izmena termina na kursu kada je grupa puna.
- **Intervju posle oblasti.** Predstavim završnu proveru. Mentor menja jedan uslov i traži da objasnim šta ostaje isto, šta menjam i zašto. Odgovaram na jedno pitanje odjednom.

Svaka oblast ocene nosi 0–2 boda. Dva boda dobijam za potpuno i samostalno obrazložen rezultat, jedan za delimičan, nula za pogrešan ili izostavljen. Ocenjuju se tačnost, razumevanje, organizacija objašnjenja, rubni slučajevi i provera, kao i kvalitet specifičan za temu (npr. integritet podataka). Mentor obrazlaže svaki izgubljen bod. Bez dovoljno dokaza ocena je privremena. Ispod 8/10 prvo obnavljam najslabiji deo i rešavam drugačiji primer.

## Ponavljanje i dnevnik

Termine računam od prve lekcije. Dan 0 je početni pokušaj, dan 1 objašnjenje iz sećanja, dan 3 druga primena, dan 7 samostalni problem, dan 14 otkrivanje greške, dan 30 nov zahtev, dan 60 intervju sa rubnim slučajem. Test može zameniti dospelu proveru iste teme. Posle provere sam upisujem red u dnevnik.

| Datum | Tema ili ispit | Prva lekcija | Samostalno ili uz pomoć | Ocena /10 | Dokaz ili greška | Sledeća provera |
|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — |

### Oblasti za obnovu

| Tema | Šta još ne umem da objasnim | Nova vežba | Datum ponovne provere | Rezultat |
|---|---|---|---|---|
| — | — | — | — | — |

### Beleška za sledeću sesiju

- Poslednja proverena tema — još nema pokušaja.
- Dokaz samostalnog rada — još nije zabeležen.
- Dospelo ponavljanje — odrediti posle prve lekcije.
- Prva teorijska lekcija — 1.1, relacioni model na primeru učenika i kurseva. Pre crtanja dijagrama proveriti razumevanje reda i kolone.
- Praktični zadatak ostaje u fazi 0 iz ROADMAP.md. Radim samo jedan zadatak odjednom.
