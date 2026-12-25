# 0.3A — Kako React čita tekst iz polja

Ako u polju piše `An` i dopišem `a`, kako funkcija dobija ceo tekst `Ana`?

## Od događaja do teksta

Kada korisnik izmeni tekst, React poziva funkciju povezanu sa `onChange`. Takvu funkciju zovemo **event handler** (funkcija koja reaguje na događaj).

| Izraz | Šta predstavlja u ovom primeru |
|---|---|
| `e` | Objekat događaja koji React prosleđuje funkciji. Parametar možemo nazvati i `event`. |
| `e.target` | Element na kojem se dogodila promena, ovde polje `input`. |
| `e.target.value` | Ceo trenutni tekst polja u trenutku čitanja. |

| Radnja | Vrednost koju čita funkcija |
|---|---|
| U prazno polje upišem A | `"A"` |
| Dopisujem n | `"An"` |
| Dopisujem a | `"Ana"` |
| Obrišem poslednje slovo | `"An"` |
| Obeležim sve i obrišem | `""` |

## Kako radi [Username.jsx](Username.jsx)

1. `useState('')` postavlja početnu vrednost na prazan string.
2. `onChange={handleChange}` prosleđuje referencu na funkciju. React je poziva kad korisnik izmeni tekst.
3. `setUsername(e.target.value)` traži da React zapamti ceo novi tekst. Ručno dopisivanje teksta na prethodnu vrednost bi dupliralo deo unosa.
4. Pri sledećem renderovanju `value={username}` određuje sadržaj polja. To je **controlled input** (kontrolisano polje) jer React stanje određuje prikazanu vrednost.
5. Pozdrav u paragrafu koristi isto stanje, pa se menja zajedno sa poljem.

U [SearchBar.jsx](../../../src/components/SearchBar/SearchBar.jsx) potraži `handleChange`. Isti tekst iz polja prosleđuje se dvema funkcijama. Za razumevanje njihove uloge važno je razlikovati objekat događaja od teksta koji iz njega čitamo.

[Vežba bez rešenja](vezba.md) · [Teme za obnovu](../README.md)
