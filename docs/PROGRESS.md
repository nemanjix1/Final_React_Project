# Stanje aplikacije · 30.12.2026.

**Nastavak rada** — [UI-01 u TASKS](TASKS.md). [Mentorska evidencija](../PROGRESS.md) čuva stepen pomoći i ponavljanja.

## Potvrđeno

- UI-01 · 31.12.2026. SliderArrow.scss se kompajlira. Chrome je nakon Tab fokusa na velikoj strelici pokazao plavi okvir od 3 px u oba režima i trajanje prelaza 0,3 s odnosno 0 s uz reduce.

- UI-01 · 31.12.2026. Chrome je za aktivni kružić i hover potvrdio scale(1.05) i prelaz 0,3 s u standardnom režimu. Uz reduce oba imaju transform none i prelaz 0 s. Aktivna boja ostaje plava.

- UI-01 · 30.12.2026. Grid preklapa pet slajdova. Na širinama 320, 375, 768, 769, 1200 i 1536 px izmeren je stabilan razmak do kružića od 15 px bez mobilnog minimuma visine. Posle dodavanja prefers-reduced-motion u Chromeu su provereni prelazi 1 → 2 → 1 na 320 i 1200 px. Trajanje je 0,5 s za no-preference i 0 s za reduce. Kontrole imaju zasebne stilove.

- Pregled koda potvrđuje lokalni katalog, pretragu na naslovnoj, paginaciju, detalje, listu želja i simulirano plaćanje. Registracija proverava unos na klijentu. Nema potvrde naloga sa servera.
- HeroSection i BigSlide koriste useSlider i SliderArrow. Sass je posle uvođenja mobile mixina generisao isti CSS kao raniji direktan media query. Nemanja je prijavio promenu veličine na mobilnoj granici pre zamene mixinom.
- Pokrenuto `npm.cmd test -- --watchAll=false --runInBand --no-cache`. Prošlo je 7/7 testova iz [App.test.js](../src/App.test.js), četiri za pretragu i tri za registraciju.

## Otvoreno

Testovi ne potvrđuju raspored, navigaciju tastaturom ni plaćanje. Mobilni prikaz svih promocija i novi produkcijski build nisu provereni u ovoj sesiji. Ograničenja pretrage i paginacije prati [red zadataka](TASKS.md).
