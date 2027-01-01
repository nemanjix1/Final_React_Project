# Podaci i ograničenja

Projekat trenutno nema serverske modele, migracije ni bazu. Veze u ovom pregledu postoje u JavaScript kodu. Detalji polja su u [rečniku](../DATA_DICTIONARY.md).

| Izvor | Veza i ograničenje |
|---|---|
| [ProductData](../src/ProductData.jsx) | Lokalni objekti sa tekstualnim id, proizvod, type, genre, opis, ocena, cena i slikom. ID povezuje karticu sa rutom detalja. Cena sadrži i oznaku valute. Placanje čita početni ceo broj pomoću parseInt. |
| [slideData](../src/data/slideData.js) | Pet promocija sa lokalnim slikama. Izbor ide po indeksu u nizu, bez stranog ključa ka proizvodu. |
| [App](../src/App.jsx) | wishList čuva objekte proizvoda u memoriji. Dodavanje proverava duplikate po id. Ponovno učitavanje gubi listu. |

## Planirano od faze 4

Django, PostgreSQL i kasnije REST API. Pre migracija treba odlučiti o identifikatorima, novčanom iznosu i valuti, odnosu korisnika i proizvoda i ograničenjima jedinstvenosti. Stvarne relacije i pravila brisanja dokumentovati uz modele i migracije.
