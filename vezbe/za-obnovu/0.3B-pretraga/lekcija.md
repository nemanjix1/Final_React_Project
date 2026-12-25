# 0.3B — Zašto pretraga poziva dve funkcije sa istim tekstom?

U [SearchBar.jsx](../../../src/components/SearchBar/SearchBar.jsx) React poziva `handleChange` kada korisnik promeni tekst u polju.

```jsx
const handleChange = (e) => {
  setSearchTerm(e.target.value);
  onSearch(e.target.value);
};
```

Oba poziva dobijaju ceo trenutni tekst iz polja. Da bi razumeo šta menjaju, prati odakle dolazi svaka funkcija.

## Šta korisnik vidi na početnoj strani?

```text
             Korisnik ukuca „Sapiens“
                       ↓
             SearchBar.handleChange
              ↙                 ↘
  setSearchTerm(tekst)       onSearch(tekst)
           ↓                       ↓
  searchTerm u SearchBar      searchTerm u App
           ↓                       ↓
    value u polju          Naslovna filtrira proizvode
                                   ↓
                           Prikaz rezultata
```

1. **Tekst u polju.** Lokalni `setSearchTerm` ažurira stanje u `SearchBar`. Pri sledećem prikazu `value={searchTerm}` određuje tekst koji korisnik vidi u polju.
2. **Rezultati.** `onSearch` je callback, funkcija koju roditelj prosleđuje detetu da je pozove kada se unos promeni. Ovde ažurira stanje u `App`. Na ruti `/` komponenta [Naslovna](../../../src/pages/Naslovna.jsx) dobija upit kroz prop `searchTerm` i koristi ga za filtriranje.

## Kako funkcija stiže do polja?

- [App.jsx](../../../src/App.jsx) prosleđuje svoj setter, funkciju za promenu stanja, kroz `onSearch={setSearchTerm}`.
- [NavBar.jsx](../../../src/components/NavBar/NavBar.jsx) prima tu funkciju i prosleđuje je dalje kroz `onSearch={onSearch}`.
- `SearchBar` poziva primljenu funkciju tek kada se promeni unos. Prosleđuje joj tekst, a ne ceo objekat događaja.

[Obnovi e.target.value](../0.3A-dogadjaji/lekcija.md) · [Samostalna provera](vezba.md)
