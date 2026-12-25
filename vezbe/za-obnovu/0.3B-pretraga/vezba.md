# 0.3B — Gde se čuva upit?

U [SearchBar.jsx](../../../src/components/SearchBar/SearchBar.jsx) i u [App.jsx](../../../src/App.jsx) postoji ista linija.

```jsx
const [searchTerm, setSearchTerm] = useState('');
```

Da li komponente imaju dva nezavisna stanja ili jedno zajedničko stanje zato što su imena ista? Objasni odgovor prateći oba poziva u `handleChange`.

[Lekcija za obnovu](lekcija.md) · [Sve teme](../README.md)
