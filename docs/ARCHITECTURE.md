# Arhitektura frontenda

[index.js](../src/index.js) učitava globalne stilove i postavlja BrowserRouter oko [App](../src/App.jsx). App drži NavBar i Footer izvan Routes. Stranice su u src/pages, a deljene komponente u src/components.

## Tokovi

- **Pretraga.** SearchBar preko NavBar poziva setter iz App. [Naslovna](../src/pages/Naslovna.jsx) za neprazan searchTerm poredi ceo upit sa pojedinačnim rečima naslova ili žanra bez razlikovanja veličine slova. [Knjige](../src/pages/Knjige.jsx) dobija sopstveni izbor knjiga bez tog upita.
- **Katalog.** [ProductPages](../src/pages/ProductPages/ProductPages.jsx) čuva currentPage, izvodi isečak niza i broj strana, prikazuje EmptyState za prazan niz i linkuje na /product/:id.
- **Lista želja.** App prosleđuje dodavanje na naslovnu i detalje, broj stavki u NavBar, a uklanjanje na /korpazelja. [Placanje](../src/pages/Placanje.jsx) sabira cene, prikazuje alert i prazni listu.
- **Početna bez upita.** [HeroSection](../src/components/HeroSection/HeroSection.jsx) bira promociju, HeroSectionSlide prikazuje sadržaj. Dva [BigSlide](../src/components/BigSlide/BigSlide.jsx) prikazuju preporuke. [useScreenType](../src/hooks/useScreenType.js) prati resize i uklanja listener. BigSlide prikazuje do jedne stavke ispod 500 px, dve od 500 do 749 i tri od 750. Strelice prikazuje samo kad ima dodatnih stavki.

Za ponašanje slajdera i razliku između JS i CSS granica vidi [odluke](DECISIONS.md).
