# Prioriteti

## Aktivan · UI-01 · Faza 2 · Visok

Na uskom ekranu slika i tekst promocije dele širinu. Kupac treba da vidi celu poruku i dostupne kontrole. [HeroSectionSlide.scss](../src/components/HeroSectionSlide/HeroSectionSlide.scss) trenutno koristi dve širine od 50% i granice 900 i 600 px. [HeroSection.scss](../src/components/HeroSection/HeroSection.scss) ograničava visinu pomoću clamp i procenta za prvi red.

**Sledeći korak za Nemanju.** Predvidi ponašanje strelice pri prelasku mišem u režimu reduce. Objasni ulogu transition u odnosu na hover stilove.

**Provera posle implementacije.** Na 320 i 375 px proveri najduži naslov, opis, strelice i fokus bez odsecanja. Na 768 i 769 px proveri prelaz, a na 1200 px očuvan raspored u dve kolone. Prođi sve slajdove tastaturom.

## Čeka

1. **Faza 2 · srednji.** Proveriti oba slajdera sa tastaturom i ispraviti pristupačni naziv desne strelice u BigSlide („Sledeci proizvood“).
2. **Faza 3 · visok.** Proveriti delimične upite i više reči na naslovnoj i /knjige. Reprodukovati promenu upita dok je korisnik na drugoj stranici. ProductPages trenutno ne vraća currentPage na početak pri promeni rezultata.
3. **Faza 4 i dalje.** Modelovanje podataka počinje prema [planu](../ROADMAP.md). Preostale stavke ranijih faza ostaju otvorene dok se posebno ne provere.
