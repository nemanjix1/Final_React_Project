BookDreams — plan razvoja i učenja
Cilj je funkcionalna internet knjižara sa sopstvenim katalogom i klubom čitalaca. Prvo završavam kupovinu od pretrage do potvrde porudžbine. Zatim biram dodatke koji donose najviše koristi čitaocima.
Kako koristim plan
- [Funkcionalnosti i ideje](FEATURES.md) povezuju korisničke ciljeve, prioritete, preduslove i tehnologije sa fazama. [Rečnik podataka](DATA_DICTIONARY.md) prati izvore podataka i predloge za backend.
- Počinjem od faze 0. Radim jednu stavku, proveravam rezultat i objašnjavam ga svojim rečima. Menjam - [ ] u - [x] tek posle provere. Prazno polje može označavati i postojeći kod koji tek treba proveriti.
- Redosled je predlog. Ako nešto već funkcioniše, zadržavam to i dodajem proveru. Kroz svaku fazu radim male izmene, pregled diff-a, odgovarajuće testove i jasne Git commit poruke.
- Projekat počinje u Reactu i SCSS-u. Za backend planiram Django, Django REST Framework i PostgreSQL u modularnom monolitu. Tehnologije uvodim kada mogu da objasnim problem koji rešavaju.
- Pravila mentorstva su u AGENTS.md. Zadatke ne prepuštam automatski Codexu.
Faza 0 — Obnavljanje Reacta i pregled projekta
- [ ] Prvi zadatak. Prati unos od SearchBar preko NavBar i App do Naslovna. Predvidi šta se dešava kada ukucaš „Sap“, „Sapiens“ i „Hari Poter“ na početnoj strani i na /knjige. Objasni ko čuva stanje i koja komponenta filtrira podatke. Za sada samo zapiši očekivane rezultate.
- [ ] Proveri package.json, ulazni HTML i src/index.js. Ako početni HTML nedostaje, reši pokretanje u posebnom koraku. Zabeleži postupak za pokretanje, build i testove. Uporedi rezultate sa predviđanjima iz prve vežbe.
- [ ] Ukloni ispis lozinki iz registrovanja. Proveri resetovanje polja pri prijavi, postojeće rute, prikaz 404 i početni test iz šablona.
- [ ] U App.jsx i Book.jsx obnovi props, state, event handlere i uslovni prikaz. Prati jedan proizvod od kartice do detalja kroz useParams i find.
- [x] U BigSlide.jsx objasni useEffect, resize listener, cleanup, prethodno stanje i kruženje indeksa. Proveri prazan niz, jednu knjigu i promenu širine.
- [ ] Primeni useToggle u vežbi Menu i objasni nezavisnost dva poziva. Potom proceni izdvajanje zajedničkog praćenja širine u BigSlide i NavBar.
- [ ] U ProductPages.jsx i Placanje.jsx obnovi map, slice, filter i reduce. Dodaj samostalno jednu malu funkciju, na primer dugme za brisanje pretrage ili prethodnu i sledeću stranicu.
Provera. Mogu da pokrenem projekat, pokažem tok podataka i samostalno objasnim jednu izmenu.
Faza 1 — Vizuelna pravila i organizacija SCSS-a
- [ ] Sačuvaj početne snimke ekrana i odaberi referencu za BookDreams. Definiši boje, kontrast, tipografiju, razmake, širinu sadržaja i oblike dugmadi.
- [ ] Vežbaj CSS promenljive, rem, clamp(), lokalne fontove i rezervne fontove. Proveri č, ć, š, ž i đ.
- [ ] Uvedi SCSS partials i @use. Razmotri @forward, mixins, maps i functions na konkretnim ponavljanjima. Prvo primeni na jednoj komponenti.
- [ ] Razdvoji globalna pravila i lokalne stilove. Ispitaj ponovljenu klasu .container, 100vh i globalni overflow-x pre uklanjanja pojedinačnih problema.
Faza 2 — Početna strana i responsive prikaz
- [ ] Sredi logo, navigaciju, pretragu, mobilni meni, nalog, listu želja i korpu. Proveri redosled fokusa i kontrole tastaturom.
- [ ] Prilagodi HeroSection visini sadržaja. Na telefonu proveri slaganje slike i teksta, čitljivost, poziv na akciju i kontrole slajdera.
- [ ] Ujednači Book i kartice kataloga. Vežbaj CSS Grid, minmax(), aspect-ratio i object-fit. Očuvaj cele korice i poravnaj cene i kod dugih naslova.
- [ ] Uredi footer. Planiraj sekcije za kategorije, nove naslove, popuste, bestselere i popularne autore. Svaku prikaži tek kad ima odgovarajuće podatke.
Provera. Uporedi sa referencom na 390, 768 i 1440 px, zatim menjaj širinu između tih vrednosti. Proveri da nema odsečenog sadržaja, deformisanih slika ili skrivenih kontrola.
Faza 3 — Katalog, pretraga i detalji proizvoda
- [ ] Omogući pretragu sa svake rute po delu naslova, više reči i autoru. Razlikuj prazne rezultate, učitavanje, grešku i nepostojeći proizvod.
- [ ] Uvedi filtere za žanr, autora, cenu, jezik i dostupnost. Poveži sortiranje i paginaciju sa URL-om preko useSearchParams. Nakon promene filtera vrati prvu stranicu.
- [ ] U ProductDetail prikaži autora, opis, ISBN, izdavača, povez, jezik, broj strana, cenu i dostupnost kada postoje. Razdvoji dugme za kupovinu od srca za čuvanje.
- [ ] Proveri vraćanje iz detalja u filtrirani katalog. Kasnije razmotri predloge pretrage, debounce, galeriju, prikaz liste i nedavno pregledane knjige.
Faza 4 — Model podataka i Django
- [ ] Nacrtaj veze između proizvoda, izdanja knjige, autora, kategorije, izdavača i zaliha. Razmisli kako predstaviti mange i poklone bez ISBN-a.
- [ ] Odvoji autora od naslova, iznos od valute i podatke o izdanju od prodajnih podataka. Dogovori jedinstven format ID-ja, cene, slike i ocene.
- [ ] Uvedi PostgreSQL, migracije, Django Admin i mali skup probnih proizvoda. Testiraj ograničenja poput nenegativne cene i količine.
Faza 5 — Sopstveni REST API
- [ ] Definiši ugovor za listu i detalje proizvoda. Zapiši primer odgovora, paginaciju, filtere, sortiranje i format grešaka.
- [ ] Uvedi DRF serializers, views, URL rute, validaciju i dozvole za izmene kataloga. Pokrij uspešne i neuspešne zahteve Django testovima.
Faza 6 — Povezivanje Reacta i API-ja
- [ ] Poveži prvo /knjige, zatim detalje i početnu. Postepeno zameni ProductData.jsx. Izbegni dvostruku paginaciju.
- [ ] Vežbaj fetch, async/await, otkazivanje zastarelih zahteva i ponovni pokušaj. Izdvoji servis ili custom hook kad se ista odgovornost ponavlja.
- [ ] Proveri spor odgovor, prekid veze, nepostojeći ID i string iz useParams naspram numeričkog ID-ja iz API-ja.
Faza 7 — Nalog i dozvole
- [ ] Poveži registraciju, prijavu, odjavu i obnovu stanja nakon učitavanja. Podeli odgovornost formulara i serverske validacije.
- [ ] Razlikuj gosta, kupca i zaposlenog. Testiraj sa dva naloga da tuđi privatni podaci ostaju nedostupni i pri direktnom API zahtevu.
Faza 8 — Lista želja i korpa
- [ ] Lista želja čuva jedinstvene proizvode. Korpa čuva količine. Omogući prebacivanje, uklanjanje, promenu količine i pražnjenje.
- [ ] Uporedi props i Context API na primeru brojača u navigaciji. Nauči useContext i probaj useReducer za operacije korpe. Objasni izbor pre uvođenja.
- [ ] Definiši ponašanje nakon osvežavanja, prijave i odjave. Proveri dvostruki klik, praznu korpu i promenu cene.
Faza 9 — Porudžbine, lager i probno plaćanje
- [ ] Napravi checkout sa adresom, dostavom i pregledom troškova. Server proverava količine, obračunava cenu i čuva cenu svake stavke u trenutku kupovine.
- [ ] Testiraj poslednji primerak pri istovremenoj kupovini, ponovljen zahtev i neuspeh usred transakcije. Potvrdu prikaži tek kada je porudžbina sačuvana.
- [ ] Dodaj istoriju i detalje sopstvenih porudžbina. Za demonstraciju jasno označi simulaciju ili testno okruženje plaćanja. Kasnije dodaj kupone i otkazivanje.
Prva verzija za demonstraciju. Kupac može da pronađe knjigu, prijavi se, doda dva primerka, završi probnu porudžbinu i pronađe je nakon ponovne prijave. Proveri i odbijenu kupovinu. Već sada možeš preći na objavljivanje iz faze 16.
Faza 10 — Spoljni katalog i zahtevi za nabavku
- [ ] Ispitaj Open Library ili Google Books za povremeno dopunjavanje podataka po ISBN-u. Proveri uslove korišćenja, ograničenja i dostupnost domaćih izdanja.
- [ ] Administrator pregleda predlog pre čuvanja. Sopstvena baza određuje ponudu, cene i lager. Prodavnica radi i kada spoljni servis ne odgovara.
- [ ] Ako naslov nedostaje, ponudi zahtev za nabavku. Prikaži zaposlenom tražene naslove i omogući obaveštavanje kupca.
Faza 11 — Administratorski dashboard u Reactu
Cilj. Zaposleni otvara pregled prodavnice, uočava problem i prelazi na odgovarajući proizvod, porudžbinu ili zahtev. Zadrži Django Admin za interno održavanje. Za React panel predložena je ruta /staff, a za podatke /api/staff/. Proveri postojeće rute pre izbora. Kupac ima zaseban profil.
11.1 — Uloge, navigacija i prva stranica
- [ ] Nacrtaj matricu dozvola za gosta, kupca, zaposlenog i administratora. Za svaki modul odredi ko sme da čita, menja, odobri ili arhivira zapis. Počni s najmanjim potrebnim pristupom.
- [ ] Skiciraj AdminLayout sa bočnom navigacijom, zaglavljem, izborom perioda i prikazom na telefonu. Uvedi ugnježdene rute, aktivnu stavku menija i razumljivu poruku kada pristup nije dozvoljen.
- [ ] Zaštiti svaku DRF operaciju na serveru. Testiraj direktno otvaranje stranice i direktne GET i POST zahteve sa različitim nalozima. Sakrivanje dugmeta je samo deo interfejsa.
- [ ] Napravi prvi mali tok. Za prag 5 i zalihe 0, 3 i 8, kartica „Mala zaliha“ prikazuje 2. Klik vodi na listu sa ista dva proizvoda. Posle dopune zalihe sa 3 na 7 ostaje jedan. Dogovori kako tretiraš tačno 5.
11.2 — Operativni ekrani
Modul	Šta zaposleni radi	Kako proveravam rezultat
Pregled	Bira period, vidi naplaćeni iznos, broj porudžbina, nove kupce i malu zalihu	Svaka kartica otvara odgovarajuću listu. Stanje zaliha ima oznaku „trenutno“
Proizvodi	Pretražuje, dodaje, menja i arhivira knjige, mange i poklone	Arhiviran proizvod ostaje u istoriji kupovine
Lager	Pregleda malu zalihu, evidentira dopunu ili korekciju sa razlogom	Nova količina je ista u katalogu i na panelu
Porudžbine	Filtrira po statusu, otvara detalje i menja dozvoljeni status	Kupac vidi promenu. Ponovljena akcija ne skida zalihu dvaput
Kupci	Pronalazi nalog i pregleda dozvoljenu istoriju kupovine	Nepotrebni privatni podaci su izostavljeni
Popusti	Kreira kupon, definiše trajanje, ograničenja i deaktivaciju	Server odbija istekao kupon i računa iznos kao na checkoutu
Nabavka	Grupisane zahteve iz faze 10 pretvara u listu prioriteta	Razlikuju se broj zahteva i broj različitih zainteresovanih kupaca
- [ ] Implementiraj proizvode i lager. Za promenu količine prikaži prethodno stanje, novo stanje i razlog. Proveri sukob dve izmene.
- [ ] Poveži porudžbine i kupce sa postojećim podacima. Definiši dozvoljene promene statusa i sačuvaj izvršioca, vreme i promenu.
- [ ] Poveži popuste sa obračunom iz faze 9 i nabavku sa fazom 10. Uvedi pretragu, paginaciju i povratak na prethodne filtere.
11.3 — Prodaja i analitika
- [ ] Definiši koji datum, valuta, status plaćanja i vremenska zona ulaze u izveštaj. Razlikuj broj kupljenih primeraka, broj porudžbina i broj različitih kupaca. Odvoji testne transakcije od stvarnih.
- [ ] U Djangu izračunaj mesečne iznose, najprodavanije knjige i autore po prodatim primercima. Za knjigu sa više autora zapiši pravilo brojanja. Proveri da spajanje tabela ne uvećava iznose.
- [ ] U Reactu prikaži trend prodaje kroz vreme, rang-listu knjiga i tabelu sa istim vrednostima. Isprobaj Recharts. Dodaj izbor perioda, učitavanje, grešku i prazan rezultat.
- [ ] Odvojeno prikaži najtraženije naslove kojih nema u ponudi. Ako pratiš pretrage bez rezultata, odvoji ih od eksplicitnih zahteva za nabavku i izbegni čuvanje ličnih podataka u upitima.
Provera obračuna. U istom mesecu postoje dve uplate od 2.000 i 3.000 RSD, otkazana neplaćena porudžbina od 1.500 RSD i delimičan povraćaj od 500 RSD. Očekuješ dve naplaćene porudžbine i 4.500 RSD posle povraćaja. Proveri zbir u API odgovoru, na kartici i grafikonu.
11.4 — Kasnije povezivanje moderacije
Ove dve stavke možeš ostaviti otvorene dok prelaziš na naredne faze.
- [ ] Posle faze 12 dodaj red za pregled prijavljenih recenzija. Ovlašćeni moderator može sakriti ili vratiti sadržaj uz obrazloženje i istoriju odluka.
- [ ] Posle faze 14 poveži grupe, prijavljene komentare, diskusije i događaje. Proveri granice pristupa privatnim grupama.
Demonstracija. Prijavi se kao zaposleni, pronađi malu zalihu, dopuni je, proveri katalog, promeni status porudžbine i objasni jedan mesečni izveštaj. Kao kupac proveri da vidiš svoju porudžbinu i da su administrativne operacije odbijene.
Faza 12 — Profil i recenzije
- [ ] Dodaj podešavanja profila, listu želja, sopstvene recenzije, ocene i obaveštenja o dostupnosti ili popustu. Proveri ko može uređivati svaki unos.
- [ ] Izračunaj prosečnu ocenu i broj recenzija. Prikaži posebno stanje kada još nema ocena.
- [ ] Vrati se na 11.4 i poveži moderaciju recenzija sa panelom.
Faza 13 — Preporuke
- [ ] Zameni izbor na osnovu ID-ja pravilima za slične knjige, istog autora i omiljene žanrove. Definiši predloge za novog korisnika.
- [ ] Na malom skupu podataka ručno predvidi redosled, objasni ga i napiši test. Proveri duplikate i prethodno pročitane naslove.
Faza 14 — Klub čitalaca i događaji
- [ ] Napravi ličnu biblioteku sa statusima „Želim da pročitam“, „Čitam“, „Pročitano“ i „Odustao sam“. Dodaj omiljene knjige, broj pročitanih strana, godišnji cilj i statistiku.
- [ ] Postepeno uvedi privatne i javne profile, praćenje, komentare i reakcije na recenzije. Proveri privatnost i moderiranje.
- [ ] Dodaj grupe, diskusije, glasanje za knjigu meseca, zajedničke izazove, kalendar događaja i prijave. Newsletter ostavi za kasnije.
- [ ] Vrati se na 11.4 i proveri moderaciju zajednice kroz naloge člana i moderatora.
Faza 15 — Opciono ažuriranje uživo
- [ ] Proceni da li je dovoljno povremeno osvežavanje preko HTTP-a. Za grupni čet prvo nacrtaj tok poruke, proveru članstva i čuvanje istorije.
- [ ] Ako postoji potreba, uvedi WebSocket, Django Channels i po potrebi Redis. Proveri prekid veze, ponovno povezivanje, duplikate i pristup privatnoj grupi. Prisustvo i obaveštenja uživo su dodatne opcije.
Faza 16 — Pokretanje, testovi i objavljivanje
- [ ] Objedini postojeće Django testove i React Testing Library provere. Dodaj Playwright scenario kupovine i vizuelnu proveru odabranih stranica.
- [ ] Nauči Docker na jednom servisu, zatim Docker Compose za potrebne servise. Dokumentuj konfiguraciju bez tajnih vrednosti, pokretanje, migracije i probne podatke.
- [ ] Podesi CI za testove i build. Proveri pokretanje iz sveže kopije, produkciona podešavanja, direktno otvaranje React ruta i oporavak baze.
Faza 17 — Portfolio i intervju
- [ ] Napiši README sa slikama, uputstvom, arhitekturom, API primerima, poznatim ograničenjima i linkom ka demonstraciji kad postoji.
- [ ] Pripremi demonstraciju uspešne i neuspešne kupovine. Objasni tri odluke i njihove alternative. Samostalno implementiraj malu izmenu bez AI pomoći.
React hookovi — vežbe kroz sve faze
Ovaj deo radim uporedo sa projektom. Prvo pokušavam da rešim problem sam. Ako mi je koncept nov, tražim kratku lekciju, primer van knjižare i vežbu. Obeležavam temu kada mogu da objasnim izbor, primenim ga u drugoj komponenti i navedem kada mi taj hook nije potreban.
Faza	Praktičan zadatak	Tema za učenje
0	Predvidi šta se menja u SearchBar i App nakon jednog slova. Objasni kako bi obrisao upit iz oba prikaza.	useState, props i mesto gde se čuva stanje
0, 2	U BigSlide prati dodavanje i uklanjanje resize listenera. Proveri ponašanje kada napustiš stranicu i vratiš se.	useEffect, zavisnosti i cleanup
2, 3	Posle brisanja pretrage vrati fokus u polje. Poveži oznake i polja u dve kopije forme.	useRef, useId
3	Otvori proizvod po ID-ju, sačuvaj filtere u adresi, pa proveri povratak kroz istoriju browsera.	React Router — useParams, useSearchParams, useLocation, useNavigate
6	Izdvoji kašnjenje pretrage i spreči da odgovor na stariji upit zameni noviji rezultat.	Custom hooks, useDebounce, useEffect
7, 8	Uskladi broj željenih knjiga u navigaciji i na stranici proizvoda. Objasni kada su dovoljni props.	Context API i useContext
8, 9	Dodaj, umanji i ukloni stavku korpe. Proveri poslednji primerak i praznu korpu. Izračunaj zbir iz stavki.	useReducer, zatim kombinacija sa useContext i useCart
11	Na većem skupu porudžbina izmeri vreme filtriranja i ponovna renderovanja grafikona. Zadrži jednostavnije rešenje ako nema dobitka.	useMemo i useCallback
11, 13	U odvojenoj vežbi zadrži brz unos dok se osvežava spor prikaz rezultata. Uporedi odloženi prikaz sa smanjenjem broja API zahteva.	Opciono — useDeferredValue i useTransition
14, 15	Pri promeni grupe proveri da stižu samo poruke nove grupe.	Ponovna primena efekata i custom hookova ako uvedem čet
Osnove računarstva i projektovanja sistema — lekcije uz postojeće faze
Radim jednu lekciju kada dođem do povezane stavke plana. Novi pojam prvo učim na primeru van knjižare. Zatim samostalno rešavam sličan problem u BookDreams i obrazlažem odluku. Za proveru mogu da koristim papir, dijagram, tabelu ili trag izvršavanja.

Algoritmi i strukture podataka
- [ ] Faza 0, posle vežbi sa nizovima. Na spisku učenika ručno pratim linearnu pretragu. Brojim poređenja za prvi, poslednji i odsutan element. Uvodim Big O, oznaku za rast potrebnog vremena ili memorije sa veličinom ulaza. Objašnjavam cenu provere duplikata u listi želja.
- [ ] Faza 3. Na uređenom imeniku upoređujem linearnu i binarnu pretragu, koja prepolovljava prostor pretrage. Objašnjavam zašto je redosled važan i da li isti postupak odgovara traženju dela naslova.
- [ ] Faza 8. Na evidenciji prisustva poredim niz, Set (skup jedinstvenih vrednosti) i Map (parovi ključa i vrednosti). Biram strukturu za listu želja i korpu. Proveravam ponovljen unos istog ID-ja i objašnjavam cenu u memoriji.

Database design — projektovanje baze podataka
- [ ] Faza 4. Na primeru kurseva i polaznika crtam ER dijagram, prikaz entiteta i njihovih veza. Obeležavam primarne i strane ključeve, veze jedan prema više i više prema više. Zatim samostalno modelujem knjigu sa više autora i više izdanja.
- [ ] Faza 4. U tabeli prijava na kurs pronalazim dupliranje i greške pri izmeni. Vežbam normalizaciju do treće normalne forme, raspoređivanje podataka prema njihovim zavisnostima. Za katalog biram obavezna polja i ograničenja jedinstvenosti.
- [ ] Faze 5 i 11. Na malim tabelama ručno predviđam rezultat SQL spajanja (JOIN) i grupisanja (GROUP BY). Proveravam da li izveštaj dvostruko broji prodaju knjige sa dva autora.
- [ ] Faza 9. Na rezervaciji poslednjeg sedišta pratim dve istovremene transakcije, grupe operacija koje zajedno uspevaju ili se poništavaju. Crtam redosled kupovine poslednjeg primerka i proveravam stanje posle prekida.
- [ ] Faza 11. Na primeru pretrage po šifri učim kako indeks ubrzava pronalaženje redova i koliko košta pri upisu. Čitam PostgreSQL plan izvršavanja upita pomoću EXPLAIN i proveravam predlog indeksa na stvarnom upitu kataloga.

Networking — računarske mreže
- [ ] Faza 5. Na otvaranju sajta škole pratim kako DNS pronalazi IP adresu, čemu služi port i kako TCP veza i TLS zaštita omogućavaju HTTPS u primeru sa HTTP/1.1. Crtam put zahteva do kataloga i nazad.
- [ ] Faza 6. U kartici Network u browseru čitam metod, adresu, zaglavlja, telo, status i trajanje zahteva. Razlikujem prekid veze, spor odgovor, HTTP grešku i uspešan odgovor sa praznom listom.
- [ ] Faza 7. Na dva lokalna sajta upoređujem poreklo stranice prema protokolu, hostu i portu. Objašnjavam kolačiće, sesije, CORS (pravila browsera za čitanje odgovora drugog porekla) i CSRF (podmetanje zahteva u ime korisnika). Razlikujem ih od serverske provere dozvola.

System design — projektovanje sistema
- [ ] Faza 5. Na primeru dostave obroka odvajam funkcionalne zahteve od zahteva za brzinu i pouzdanost. Crtam granice browsera, servera i baze za knjižaru. Objašnjavam ko proverava poslovna pravila.
- [ ] Faza 9. Na primeru prijave za događaj crtam dijagram redosleda poruka kada server sačuva zahtev, ali odgovor izostane. Objašnjavam idempotentnost, svojstvo da ponavljanje iste operacije ima isti efekat kao jedno izvršavanje. Predlažem proveru protiv duple porudžbine.
- [ ] Faza 11. Na primeru školskog portala procenjujem broj zahteva u sekundi u vreme najveće posete. Za dashboard biram šta bih merio pre optimizacije i kada je prihvatljiv privremeno zastareo podatak iz keša, privremene memorije za ponovnu upotrebu rezultata.
- [ ] Faza 16. Na primeru nedostupnog servisa pratim trag greške kroz zapise događaja i metrike. Za knjižaru skiciram kako razlikujem kvar aplikacije od kvara baze i kako proveravam oporavak iz rezervne kopije.

Provera bez koda. U nedeljni test uključujem jednu dospelu temu u okviru postojećih 30–45 minuta. Na novom primeru crtam ili računam, obrazlažem izbor, navodim jedan rubni slučaj i način provere. U fazi 17 samostalno branim jednu odluku iz svake oblasti.

Raspored ponavljanja za svaku temu
Dan od prve lekcije	Šta pokušavam bez gledanja prethodnog rešenja
0	Objasnim problem i uradim malu početnu vežbu.
1	Ponovim osnovni primer iz sećanja.
3	Primenim isti princip na drugoj komponenti.
7	Rešim zadatak bez unapred navedenog hooka.
14	Pronađem grešku ili pojednostavim staro rešenje.
30	Samostalno napravim malu novu funkcionalnost.
60	Objasnim odluku kao na intervjuu i odbranim je na rubnom slučaju.
Nedeljni test bez AI pomoći
Jednom nedeljno odvajam 30–45 minuta. Prvo odgovaram na kratka pitanja iz sećanja (5–10 min), zatim samostalno rešavam praktičan problem (20–25 min) i na kraju pronalazim grešku ili branim odluku (5–10 min). Posle predaje dobijam ocenu i povratnu informaciju. Cilj je 8/10 ili više. Test može zameniti dospelo ponavljanje ako proverava istu temu.
- [ ] Prva provera — objasni kako upit putuje od polja do rezultata i šta se dešava ako posle unosa pređeš sa početne strane na katalog.
- [ ] Posle prve lekcije upiši datum i sledeće ponavljanje.
- [ ] Posle sedam dana uradi prvi mešoviti test. Za svaki naredni test dodaj novi red u dnevnik.
Dnevnik vežbi i testova
Za novu sesiju upiši po jedan red za svaku proverenu temu. Zabeleži da li si radio samostalno ili uz pomoć. Prvi datum ostaje isti radi računanja sledećih termina.
Datum	Tema ili test	Prva lekcija	Samostalno ili uz pomoć	Ocena /10	Greška ili dokaz razumevanja	Sledeća provera
—	—	—	—	—	—	—
Beleška za sledeću sesiju
- Poslednja proverena celina — BigSlide. Pregledan je i prvi pokušaj pisanja custom hooka useToggle.
- Dokazi i preostale provere — [PROGRESS.md](PROGRESS.md).
- Mogu da objasnim zašto su broj vidljivih knjiga i indeksi izvedene vrednosti.
- Za obnovu — razlika između poziva funkcije i prosleđivanja reference.
- Sledeći korak — faza 0, primena useToggle u Menu.
