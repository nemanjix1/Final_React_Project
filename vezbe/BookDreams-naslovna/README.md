# BookDreams · naslovna strana

Faza 2 · Zadrži postojeći izgled knjižare. U prikazima ispod dodata je samo probna sekcija „Istraži kategorije“ između slajdera i preporuka. Koristi postojeći Font Awesome, siv naslov i ljubičaste ikonice na svetloj tirkiznoj pozadini.

[Telefon · 375 px](bookdreams-375.png) · [Desktop · 1440 px](bookdreams-1440.png)

![BookDreams sa kategorijama na desktopu](bookdreams-1440.png)

## Plan stranice od vrha ka dnu

| Sekcija | Komponenta | Šta bi se menjalo |
|---|---|---|
| Zaglavlje | NavBar, SearchBar, Logo, Hamburger | Zadrži postojeće ponašanje i kasnije uskladi izgled. |
| Promocije | HeroSection, HeroSectionSlide | Sačuvaj kontrole tastaturom i podršku za smanjene animacije. |
| Istraži kategorije | CategoryGrid, CategoryCard | Nova mreža od šest kartica. |
| Preporuke redakcije | BigSlide, Book | Iskoristi postojeći prikaz proizvoda. |
| Knjiga nedelje | FeaturedBook | Prikaži jedan proizvod iz kataloga i link ka njegovim detaljima. |
| Mange i stripovi | BigSlide | Proveri izbor proizvoda i naziv sekcije. |
| Događaj meseca | EventSpotlight | Prikaži datum, mesto i najavu susreta sa piscem. |
| Podnožje | Footer | Zadrži proverene linkove i uskladi razmake. |

## Samostalna vežba · Istraži kategorije

Kupac želi da na početnoj brzo pregleda oblasti. Za prvi prolaz napravi vizuelni prikaz. Filtriranje po kategoriji ostaje za fazu 3. Izbegni dugmad bez akcije.

Predložene putanje i odgovornosti

- `src/data/categories.js` čuva šest probnih kategorija sa stabilnim ID-jem, nazivom i ikonicom. Nazive sa slike kasnije uskladi sa stvarnim vrednostima type i genre.
- `src/components/CategoryGrid/` sadrži sekciju sa naslovom i rasporedom kartica. CategoryCard prikazuje jednu kategoriju iz propsova.
- [Naslovna.jsx](../../src/pages/Naslovna.jsx) prikazuje sekciju između HeroSection i prvog BigSlide samo kada je pretraga prazna.

### Kako proveravaš rezultat

- [ ] Na 320 i 375 px vidiš dve kolone, na 768 px tri, na 1200 px šest.
- [ ] Duži naziv može da se prelomi bez odsecanja i horizontalnog skrola.
- [ ] Promeni redosled u podacima i proveri da kartice prate promenu bez ručnog premeštanja JSX-a.
- [ ] Unos „Sapiens“ prikazuje rezultate. Brisanje upita vraća kategorije i oba slajdera.
- [ ] Za pregled pripremi mobilni i desktop snimak i ukratko objasni izbor rasporeda.

## Ideje za kasnije

ReadingQuiz može da predloži knjigu na osnovu raspoloženja. RecentlyViewed može da vrati kupca na ranije otvorene naslove. Za BestSellers su potrebni podaci o prodaji, a za NewReleases datum izdanja. Do tada koristi jasno označen urednički izbor.
