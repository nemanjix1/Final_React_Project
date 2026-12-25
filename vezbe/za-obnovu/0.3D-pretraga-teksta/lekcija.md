# 0.3D — Kako radi includes() nad tekstom i nizom?

Pre čitanja izraza pogledaj šta se nalazi levo od tačke. Od toga zavisi šta metoda traži.

## Pretraga bez razlikovanja velikih i malih slova

`toLowerCase()` vraća novi string sa malim slovima. Izvorni tekst ostaje isti. Pošto `includes()` razlikuje velika i mala slova, za pretragu možemo oba teksta pretvoriti u mala slova.

```js
const city = "Novi Sad";
const query = "NOV";

console.log(city.includes(query));                             // false
console.log(city.toLowerCase().includes(query.toLowerCase())); // true
```

## Ista metoda, drugačiji rezultat

```js
const text = "Hari Poter";
const words = ["Hari", "Poter"];

console.log(text.includes("Har"));  // true
console.log(words.includes("Har")); // false
```

- Kod stringa, `includes()` traži uzastopni niz znakova. Prva tri znaka teksta su upravo `"Har"`.
- Kod niza stringova, `includes()` traži ceo element jednak upitu. Prvi element je `"Hari"`, a drugi `"Poter"`.

| Upit | `text.includes(upit)` | `words.includes(upit)` |
|---|---|---|
| `"Har"` | true | false |
| `"Hari"` | true | true |
| `"Hari Poter"` | true | false |
| `"Poter"` | true | true |

## Veza sa BookDreams

U [Naslovna.jsx](../../../src/pages/Naslovna.jsx) filter za mange proverava `item.genre.toLowerCase().includes('fantasy')`. Žanr `"Dark Fantasy"` zadovoljava taj uslov. Da bi proizvod prošao ceo filter, mora imati i tip `'manga-strip'`.

U pretrazi naslova pre poziva `includes()` pojavljuje se još jedan korak, `split(' ')`. Njegov rezultat je tema sledeće vežbe.

[Vežba bez rešenja](vezba.md) · [Sve teme za obnovu](../README.md)
