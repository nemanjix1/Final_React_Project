# Prioriteti

## Aktivan · UI-02 · Faza 2 · Visok

Navigacija treba da sačuva pretragu i dostupne kontrole pri promeni širine. [NavBar.jsx](../src/components/NavBar/NavBar.jsx) ima tri JSX grane. Predlog za [NavBar.scss](../src/components/NavBar/NavBar.scss) je jedan Grid sa pet neposrednih elemenata. Prvo Nemanja u razgovoru piše raspored za tablet. Nazivi oblasti su logo, search, registration, wishlist i menu.

- Iznad 1024 px četiri elementa u prvom redu, meni preko celog drugog.
- Od 769 do 1024 px registracija levo i lista želja desno, ispod logo, pretraga i meni.
- Do 768 px registracija i lista želja, zatim logo i meni, pa pretraga celom širinom.

Posle implementacije proveriti 375, 768, 769, 1024, 1025 i 1440 px, redosled fokusa, očuvanje unosa, otvaranje i zatvaranje menija, horizontalni skrol.

## Odložena provera · UI-01

Na uskom ekranu slika i tekst promocije dele širinu. Kupac treba da vidi celu poruku i dostupne kontrole. [HeroSectionSlide.scss](../src/components/HeroSectionSlide/HeroSectionSlide.scss) trenutno koristi dve širine od 50% i granice 900 i 600 px. [HeroSection.scss](../src/components/HeroSection/HeroSection.scss) ograničava visinu pomoću clamp i procenta za prvi red.

Ponavljanje uključuje ponašanje strelice pri prelasku mišem u režimu reduce.

**Provera posle implementacije.** Na 320 i 375 px proveri najduži naslov, opis, strelice i fokus bez odsecanja. Na 768 i 769 px proveri prelaz, a na 1200 px očuvan raspored u dve kolone. Prođi sve slajdove tastaturom.

## Čeka

Posle navigacije proveriti formatPrice automatizovanim testovima. Nove sekcije naslovne ostaju predlog.

1. **Faza 2 · srednji.** Proveriti oba slajdera sa tastaturom i ispraviti pristupačni naziv desne strelice u BigSlide („Sledeci proizvood“).
2. **Faza 3 · visok.** Proveriti delimične upite i više reči na naslovnoj i /knjige. Reprodukovati promenu upita dok je korisnik na drugoj stranici. ProductPages trenutno ne vraća currentPage na početak pri promeni rezultata.
3. **Faza 4 i dalje.** Modelovanje podataka počinje prema [planu](../ROADMAP.md). Preostale stavke ranijih faza ostaju otvorene dok se posebno ne provere.
