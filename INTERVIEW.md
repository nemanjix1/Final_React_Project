# Pitanja za tehnički intervju

Izaberi jedno pitanje iz obrađene oblasti. Odgovori svojim rečima, navedi konkretan primer i objasni jedan rubni slučaj. Mentor postavlja potpitanje tek posle tvog odgovora.

## JavaScript

- **JS-4.** Kada kopiraš proizvod pomoću spread operatora, zašto promena RAM-a može uticati na original i kako bi proverio koje reference dva proizvoda dele?

- **JS-1 · Osnovno.** Šta se dodeljuje promenljivoj u izrazima `const a = fn` i `const b = fn()` ako funkcija samo ispisuje poruku?
- **JS-2 · Srednje.** Zašto pretraga dela naslova može da prestane da radi posle podele teksta na reči?
- **JS-3 · Srednje.** Kako tip ID-ja utiče na poređenje sa granicom i na pronalaženje proizvoda po ID-ju?

## React

- **R-1 · Osnovno.** Kako utvrđuješ koja komponenta čuva stanje, a koja prima prop?
- **R-2 · Srednje.** Kada tri povećanja brojača u jednom kliku daju isti rezultat kao jedno povećanje?
- **R-3 · Srednje.** Koje podatke bi čuvao u stanju korpe i kako bi sprečio da prikazani zbir zastari?
- **R-4 · Napredno.** Kako bi omogućio brisanje upita iz dve komponente i proverio da se njihovi prikazi ne razilaze?

## Testiranje i pronalaženje grešaka

- **T-1 · Osnovno.** Kako bi proverio kontrolu zvuka ako postoji i unos pomoću tastature?
- **T-2 · Srednje.** Katalog ostaje isti posle unosa teksta. Kako bi otkrio na kom mestu prestaje tok podataka?

## Baze, mreže i projektovanje sistema

- **DB-1 · Osnovno.** Kako bi modelovao knjigu sa više autora i više izdanja?
- **NET-1 · Srednje.** Kako bi u browseru razlikovao prazan rezultat od HTTP greške i prekinute veze?
- **SYS-1 · Napredno.** Dva kupca istovremeno naručuju poslednji primerak. Gde bi proverio zalihu i kako bi dokazao da je prodat samo jednom?

## React hookovi

- **HOOK-1.** Šta dele dve komponente koje koriste isti custom hook i šta svaka pamti zasebno?
- **HOOK-2.** Zašto broj vidljivih knjiga možeš izračunati tokom renderovanja?

## Dnevnik odgovora

| Datum | Oznaka | Sažetak mog odgovora | Pomoć | Ocena i obrazloženje | Sledeća provera |
|---|---|---|---|---|---|
| 27.12.2026. | HOOK-2 | To su izvedene vrednosti. | Potpitanje o stanju slidera | 8/10. Nedostajalo je objašnjenje ponovnog računanja i rizika od nesinhronizovanih stanja. | 28.12.2026. |

[Napredak](PROGRESS.md) · [Dnevnik grešaka](MISTAKES.md)

- Kako na uskom ekranu razlikuješ centriranje elementa u Flexbox koloni od centriranja redova teksta u njemu?

### SCSS i Flexbox · 29.12.2026.

- Kako browser pronalazi CSS promenljivu ako je komponenta ne definiše? Kada se koristi fallback?
- Kako u DevTools proveravaš da li je `clamp()` dostigao minimum?
- Zašto dve kartice širine 50% uz `gap` mogu zahtevati smanjivanje i sa `border-box`?
- Kako tumačiš `flex: 1 2 300px` kada se promeni smer glavne ose?
- Zašto jednak `flex-shrink` može dati različite gubitke u pikselima? Kako proveravaš račun?
 
- Kako biraš između cover i contain za baner i korice knjige? Šta se menja ako je odnos stranica fotografije drugačiji od odnosa stranica okvira?
