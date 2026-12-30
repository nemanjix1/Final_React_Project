# BookDreams — rečnik podataka

Prvi pregled 30.12.2026. Rečnik prati put od postojećih JavaScript podataka do buduće baze i API-ja. Za model baze pogledaj fazu 4, a za dogovor o formatu API odgovora fazu 5 u [planu](ROADMAP.md).

**Zatečeno** označava ono što se vidi u kodu. **Predlog** označava odluku za kasniju proveru. Sve API putanje u ovom dokumentu su predlozi.

## 1. Promotivni slajdovi

**Zatečeno.** [slideData.js](src/data/slideData.js) izvozi niz `SlideData` sa pet objekata. [HeroSection.jsx](src/components/HeroSection/HeroSection.jsx) bira slajd prema indeksu. [HeroSectionSlide.jsx](src/components/HeroSectionSlide/HeroSectionSlide.jsx) prima jedan objekat kroz prop `slide`. U jsdom su provereni naslovi i aktivni kružići pri izboru svih pet slajdova i prelasku preko obe granice.

| Polje | Sadašnji tip | Namena i pravilo |
|---|---|---|
| `image` | import slike, u prikazu string | Izvor za `src`. U API odgovoru predvideti URL slike. |
| `naslov` | string | Naslov promocije. |
| `text` | string | Prateći tekst. Važne uslove ponude treba navesti ovde. |
| `objectPosition` | string | Položaj fotografije pri isecanju. Sada se koriste top, center i bottom. Bez vrednosti i drugih stilova slika je centrirana. |
| `alt` | string | Prazan string za dekorativnu sliku. Za informativnu preneti ono što okolni tekst izostavlja. |

**Predlog.** Za javni prikaz koristiti `GET /api/slides/`. Urednik menja sadržaj i redosled. Server proverava dozvolu za izmene i javno vraća samo objavljene slajdove. Uvesti stabilan `id` i zaseban redosled prikaza. Promena mesta u nizu ne sme promeniti identitet slajda.

**Ostaje u Reactu.** `currInd` je trenutni izbor posetioca. `isActive` i broj slajdova računaju se tokom prikaza. Pri prelasku na API proveriti i prazan niz pre čitanja aktivnog slajda.

## 2. Katalog proizvoda

**Zatečeno.** [ProductData.jsx](src/ProductData.jsx) ima 32 zapisa i 32 različita ID-ja. [ProductDetail.jsx](src/pages/ProductDetail/ProductDetail.jsx) koristi strogo poređenje ID-ja iz rute i proizvoda.

| Polje | Sadašnji oblik | Pitanje ili predlog za bazu |
|---|---|---|
| `id` | string, npr. `'6'` | Uskladiti tip sa parametrima rute. Broj 6 i string '6' nisu jednaki pri strogom poređenju. |
| `image` | import slike | Vraćati URL. Dogovoriti prikaz kada korice nedostaju. |
| `proizvod` | string | Naziv ponekad uključuje autora. Autore povezati sa delima, uz mogućnost više autora. |
| `opis` | tekst iz probnog niza | Zameniti probni tekst opisom konkretnog proizvoda. |
| `ocena` | tekst, npr. `'5'` | Odlučiti kako prikazati proizvod bez ocena. Prosek računati iz recenzija kada postoje. |
| `cena` | tekst, npr. `'1500 din'` | Čuvati nenegativan decimalni iznos i odvojenu valutu. Format za prikaz praviti na klijentu. |
| `type` | `book` ili `manga-strip` | Razjasniti gde pripadaju stripovi, figure i pokloni. |
| `genre` | string | Proveriti da li proizvod može pripadati većem broju žanrova i kategorija. |

**Predlog.** Javni katalog i detalji preko `GET /api/products/` i `GET /api/products/{id}/`. Ovlašćeni zaposleni uređuju katalog. Server odbija nedozvoljene izmene i negativne cene. Pre modelovanja razdvojiti delo, izdanje, prodajni proizvod i zalihu. Panelu zaposlenih trebaće ID proizvoda, raspoloživa količina i prag za malu zalihu.

## 3. Lista želja i pretraga

**Zatečeno.** [App.jsx](src/App.jsx) čuva oba podatka u lokalnom React stanju.

| Podatak | Oblik | Ponašanje |
|---|---|---|
| `wishList` | niz objekata proizvoda | Dodavanje proverava duplikate po ID-ju. Uklanjanje koristi ID. Broj stavki dobija se iz dužine niza. |
| `searchTerm` | string, početno prazan | Trenutni upit korisnika. Za pretragu kataloga može se poslati kao parametar zahteva. |

**Predlog.** Za trajnu listu povezati korisnika i proizvod. Par mora biti jedinstven i u bazi. Na `/api/me/wishlist/` server utvrđuje vlasnika iz prijavljenog korisnika i sprečava pristup tuđim stavkama. Otvoreno pitanje je kako sačuvati izbor gosta pri prijavi.

## Kako dopunjujemo rečnik

Za svaki novi skup zabeležiti izvor, korisnike podataka, tipove i značenje polja, identitet, veze, dozvole, validaciju, prazan slučaj i predloženu API putanju. Čuvati samo izmišljene primere. Pri promeni izvora ažurirati putanju i navesti šta je potvrđeno testom.
