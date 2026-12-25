# 0.3C — Type Coercion

**Type Coercion** je automatsko pretvaranje vrednosti iz jednog tipa u drugi. U JavaScriptu pravilo zavisi od operatora i tipova vrednosti sa obe strane.

## Kako jedna promena navodnika menja rezultat?

Zamisli da porediš brojeve soba. Isprobaj ovaj primer u konzoli browsera.

```js
const room = '10';
console.log(room < '8');
console.log(room < 8);
console.log(typeof room);
```

1. Navodnici znače da je `room` string, odnosno tekst.
2. Dva stringa se porede leksikografski, redom po UTF-16 kodnim jedinicama. Ovde je već prvi znak dovoljan. Znak `'1'` dolazi pre `'8'`, pa je rezultat `true`.
3. Kada je desno broj `8`, JavaScript za ovo poređenje pretvara `'10'` u broj `10`. Rezultat je `false`.
4. Operator `typeof` prikazuje tip vrednosti. Ispis je i dalje `string` jer poređenje nije promenilo sadržaj promenljive.

## Poređenje jednakosti

| Izraz | Rezultat | Razlog |
|---|---|---|
| `'6' === 6` | `false` | Stroga jednakost ne pretvara tipove. |
| `'6' == 6` | `true` | Kod ovog para tipova JavaScript pretvara string u broj. |
| `Number('6') === 6` | `true` | Sami smo zatražili pretvaranje u broj pre poređenja. |

Kad očekuješ da obe vrednosti imaju isti tip, koristi `===`. Ako ti je potrebna konverzija, napiši je izričito i proveri ulaz. Na primer, `Number('1300 din')` daje `NaN` jer tekst sadrži i oznaku valute.

## Gde se to pojavljuje u BookDreams?

U [ProductData.jsx](../../../src/ProductData.jsx) knjiga Sapiens ima `id: '6'`. U [Naslovna.jsx](../../../src/pages/Naslovna.jsx) metoda `filter()` proverava dva uslova.

```js
item.type === 'book' && item.id < 8
```

Prvi uslov strogo poredi tip proizvoda sa tekstom `'book'`. Ako je ispunjen, drugi poredi ID sa brojem. Za Sapiens se `'6' < 8` svodi na `6 < 8`. Oba uslova su ispunjena pa knjiga ulazi u rezultat.

[Samostalna vežba](vezba.md) · [Sve teme za obnovu](../README.md)
