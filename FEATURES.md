# BookDreams — funkcionalnosti i ideje

[Plan učenja](ROADMAP.md) · [Aktivni zadatak](PROGRESS.md) · [Rečnik podataka](DATA_DICTIONARY.md)

## Šta prvo demonstriramo

Kupac pronalazi knjigu, prijavljuje se, dodaje dva primerka u korpu i završava probnu kupovinu. Posle ponovne prijave vidi porudžbinu. Ako nema dovoljno primeraka, dobija objašnjenje i stanje zaliha ostaje ispravno.

Prioriteti su predlog od 30.12.2026. **P1** podržava prvu demonstraciju, **P2** proširuje prodavnicu posle osnovnog toka, a **P3** je ideja za kasniju procenu. Broj faze pokazuje gde učimo temu. Potvrđene rezultate pratimo u planu. Ako deo već postoji, prvo proveravamo ponašanje.

## P1 · Pronalazak knjige i kupovina

| Oznaka i faza | Korisnički cilj i kriterijum uspeha | Preduslov | Šta vežbamo |
|---|---|---|---|
| UI-01 · 0–2 | Prelistavanje promocija i preporuka tastaturom. Indeksi su nezavisni, a za jednu knjigu nema suvišnih strelica. | Slajdovi i probni proizvodi | React, custom hooks, fokus, pristupačni nazivi |
| UI-02 · 1–2 | Na 390, 768 i 1440 px dostupni su logo, meni, pretraga, nalog, srce, korpa i footer. Duži naslov ne odseca cenu. | Zajednička pravila boja, razmaka i širine | SCSS moduli, Flexbox, Grid, responsive slike |
| KAT-01 · 2–3 | Sa početne se otvaraju kategorije, knjige, mange i pokloni. Prazne sekcije se preskaču. | Tipovi i kategorije proizvoda | Kartice, liste, React Router |
| KAT-02 · 3, 5–6 | Pretraga po naslovu i autoru radi sa svih ruta. Filteri žanra, jezika, cene i dostupnosti, sortiranje i stranica ostaju u URL-u pri povratku. | KAT-01, ugovor o parametrima API-ja | useSearchParams, paginacija, testovi pretrage |
| KAT-03 · 3–6 | Detalji prikazuju korice, autora, opis, cenu, lager i podatke izdanja kada postoje. Nepoznat ID ima svoj prikaz. | Stabilan ID i podaci o izdanju | useParams, relacije, validacija |
| API-01 · 4–6 | Katalog, detalji i početna učitavaju podatke sa servera. Sporiji stari odgovor ne prepisuje noviju pretragu. Greška nudi ponovni pokušaj. | Model proizvoda, autora, izdanja i zaliha | PostgreSQL, Django ORM, DRF, fetch, async/await, otkazivanje zahteva |
| NAL-01 · 7 | Kupac se registruje, prijavljuje i odjavljuje. Drugi nalog nema pristup njegovim privatnim podacima. | API-01 i korisničke uloge | Autentifikacija, dozvole, testovi sa dva naloga |
| KOR-01 · 8 | Srce čuva proizvod jednom. Korpa čuva količinu. Brojači prate prebacivanje, uklanjanje i pražnjenje. | KAT-03 i odluka o korpi gosta pri prijavi | Context API, useReducer, izvedene vrednosti |
| POR-01 · 9 | Kupac proverava adresu, dostavu i zbir. Server potvrđuje cenu i zalihe. Dva kupca ne mogu kupiti isti poslednji primerak. | KOR-01, NAL-01 i lager | Transakcije, ponovljeni zahtevi, probno plaćanje |
| POR-02 · 9 | Istorija prikazuje sopstvene porudžbine i cenu u trenutku kupovine. Neuspešna kupovina nema potvrdu uspeha. | POR-01 | Povezani zapisi i serverske provere pristupa |
| DEMO-01 · 16–17 | Iz sveže kopije pokrećemo uspešnu i odbijenu kupovinu. README opisuje pokretanje i ograničenja demonstracije. | POR-02 za ceo scenario. Pojedinačne provere radimo ranije. | React Testing Library, Django testovi, Playwright, Docker, CI |

## P2 · Proširenja po oblastima

| Oznaka i faza | Funkcionalnost i provera | Preduslov | Šta vežbamo |
|---|---|---|---|
| DOM-01 · 2, 6, 11 | Na početnoj se prikazuju nova izdanja, autor meseca, ponuda nedelje i obaveštenje o dostavi. Istekle promocije nestaju. | Datumi izdanja, urednički izbor, pravila popusta | Datumi, uslovni prikaz, uređivanje sadržaja |
| DOM-02 · 2, 11–14 | Bestseleri, preporuke, recenzije i događaji dobijaju zasebne sekcije tek kad postoje pouzdani podaci. | Izveštaji, objavljene recenzije, preporuke i kalendar | SQL agregacije, izbor i redosled sekcija |
| KAT-04 · 3, 6 | Predlozi pri kucanju, uklonjivi filteri, izdavač, mobilni panel, mreža ili lista i nedavno pregledano. Brisanje upita uklanja stare predloge. | KAT-02, API-01 | Debounce, lokalna istorija, localStorage |
| KAT-05 · 3, 6, 12 | Galerija sa zumiranjem, pregled stranica, deljenje, stara i nova cena i dostupnost po radnji. Izostaviti nedostupne opcije. | Slike, dozvoljeni odlomci, cenovnik i lager po lokaciji | Upravljanje fokusom, dijalozi, relacije |
| POR-03 · 9, 11 | Kupon, prag besplatne dostave, koraci kupovine, status i otkazivanje porudžbine. Iznosi na pregledu i serveru se slažu. | POR-01 i pravila za popuste i statuse | Obračun, validacija, dozvoljeni prelazi statusa |
| NAB-01 · 10 | Kupac traži naslov koji nedostaje. Zaposleni proverava predlog po ISBN-u. Prodavnica radi i kada spoljni katalog ne odgovara. | API-01 i evidencija zahteva | Spoljni API, obrada grešaka, uklanjanje duplikata |
| ADM-01 · 11 | Zaposleni sa pregleda otvara malu zalihu, evidentira dopunu i vidi istu količinu u katalogu. Kupac nema pristup izmeni. | Lager, uloge i dozvole | React panel, DRF, istorija izmena |
| ADM-02 · 11 | Panel podržava proizvode, autore, izdavače, porudžbine, kupce, promocije, kupone i nabavku. Grafikon i tabela daju isti zbir posle povraćaja. | ADM-01, POR-02, NAB-01 | SQL, Recharts, provera metrike na probnim podacima |
| PROF-01 · 7, 12 | Profil objedinjuje lične podatke, lozinku, adrese, podešavanja i obaveštenja o popustu ili dostupnosti. | NAL-01, KOR-01 | Obrasci, vlasništvo zapisa, podešavanja obaveštenja |
| REC-01 · 12 | Ocene i recenzije imaju broj i prosek. Proizvod bez ocena ima poseban prikaz. Moderator može obrazložiti i vratiti odluku. | NAL-01, KAT-03, zatim 11.4 | CRUD, agregacije, moderacija |
| PRE-01 · 13 | Slične knjige, drugi naslovi autora i lične preporuke bez duplikata. Novi korisnik dobija početni izbor. | Žanrovi, autori i dostupni signali interesovanja | Rangiranje, ručni proračun i test algoritma |
| BIB-01 · 14 | Lična biblioteka čuva police, omiljene knjige, napredak i godišnji cilj. Ponovni unos iste knjige ne uvećava zbir. | PROF-01 i stabilan identitet knjige | Modelovanje veza, statistika čitanja |
| KLUB-01 · 14 | Članovi prate čitaoce, diskutuju, reaguju, glasaju i prijavljuju se na događaje. Privatne grupe proveravaju članstvo. | Profili, grupe, moderacija iz 11.4 po uvođenju sadržaja | Dozvole, komentari, kalendar i izazovi |

## P3 · Ideje za kasniju procenu

| Oznaka i faza | Predlog | Šta prvo proveriti i šta učimo |
|---|---|---|
| UX-01 · 1–3 | Tamna tema, više jezika, navigaciona putanja i SEO | Proveriti kontrast i duge prevode. CSS promenljive, i18n i metapodaci. |
| UX-02 · 6 | Skeleton prikaz, kratka obaveštenja, modalni prozori i oporavak od greške prikaza | Proveriti sporu vezu i povratak fokusa. React Portals i Error Boundary. |
| UX-03 · 6, 16 | Odloženo učitavanje, beskonačna lista i offline katalog | Izmeriti učitavanje i uporediti sa paginacijom. Intersection Observer i Service Workers. Pri kupovini ponovo proveriti cenu i lager. |
| DOM-03 · 9, 14 | Odbrojavanje akcije, PDF dokument porudžbine i newsletter | Potrebni su rok akcije, sačuvana porudžbina ili prijava i odjava primaoca. Tajmeri i cleanup, PDF i slanje poruka. |
| BIB-02 · 14 | Prevlačenje knjiga između polica i bedževi | Najpre obezbediti istu radnju tastaturom i definisati kriterijume dodele. |
| LIVE-01 · 15 | Grupni čet i obaveštenja o zalihama, popustima, porudžbinama i odgovorima | Uporediti periodični HTTP sa WebSocket vezom. Po potrebi Django Channels i Redis. Proveriti ponovno povezivanje, pristup i duplikate. |

## Kako biramo sledeću stavku

Pratimo fazu iz plana i biramo jedan korisnički problem. Pre implementacije utvrđujemo ko vidi podatke, ko ih menja i šta server odbija. U rečnik unosimo nova polja i veze. Za proveru beležimo uobičajen slučaj, granicu i prethodno ponašanje. Opcione ideje mogu sačekati i posle objavljivanja prve verzije.
