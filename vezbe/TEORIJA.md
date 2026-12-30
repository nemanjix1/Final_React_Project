# BookDreams · Teorija za ponavljanje

**Faza 0.** Ovo je sažetak obrađenog gradiva. Za brzo ponavljanje izaberi jednu temu, predvidi rezultat primera i tek onda pročitaj objašnjenje.

[JavaScript](#js) · [React](#react) · [Stanje](#state) · [Pretraga](#search) · [Rutiranje](#routes) · [useEffect i cleanup](#effects) · [SCSS](#scss) · [Pokretanje](#build) · [Testiranje](#tests) · [Greške iz projekta](#debug)

<a id="js"></a>
## 1. JavaScript — od vrednosti do poziva funkcije

### Promenljive, tipovi i uslovi

- `const` sprečava novu dodelu istoj promenljivoj. Sadržaj objekta ili niza i dalje može da se menja. `let` dozvoljava novu dodelu. Obe deklaracije važe unutar bloka u kojem su napisane.
- `"20"` je string (tekst), `20` je number (broj), a `false` je boolean (logička vrednost). `undefined` često znači da vrednost nije dodeljena. `null` obično koristimo za namerno odsustvo vrednosti.
- Za logičke vrednosti `&&` zahteva oba uslova, `||` bar jedan, a `!` obrće istinitost. JavaScript preskače desnu stranu kada leva već određuje ishod. `??` daje rezervnu vrednost samo za `null` i `undefined`, pa čuva `0`.
- **Truthy i falsy** opisuju kako se vrednost ponaša u uslovu. `false`, `0`, `""`, `null`, `undefined` i `NaN` su falsy. Neprazan string `"false"`, prazan niz i prazan objekat su truthy.
- `if (uslov) { ... } else { ... }` bira blok naredbi. Ternarni izraz `uslov ? a : b` bira vrednost, pa ga možemo staviti u JSX.

### Funkcija, povratna vrednost i ispis

```js
function getPoints() {
  console.log(10);
  return 50;
}

const a = getPoints;
const b = getPoints();
console.log(a());
console.log(b);
```

| Korak | Šta se dešava | Novi ispis |
|---|---|---|
| `const a = getPoints` | Čuvamo referencu na funkciju. | Nema ispisa |
| `const b = getPoints()` | Funkcija se izvršava i vraća 50. | 10 |
| `console.log(a())` | Prvo se izvršava funkcija, zatim se ispisuje rezultat. | 10 pa 50 |
| `console.log(b)` | Čitamo sačuvani broj. | 50 |

`return` završava poziv funkcije i vraća vrednost pozivaocu. Naredbe odmah iza bezuslovnog `return` u istom bloku su nedostižne. Funkcija koja stigne do kraja bez povratne vrednosti vraća `undefined`, slično Pythonovom `None`. `console.log` služi za ispis, kao `print` u Pythonu. Poziv `b()` iz primera izazvao bi `TypeError` jer je `b` broj.

**Arrow function** je kraći zapis funkcije. Izraz iza strelice vraća se automatski. U bloku sa vitičastim zagradama sami pišemo `return`.

```js
const double = n => n * 2;
const triple = n => {
  return n * 3;
};
console.log(double(4), triple(4)); // 8 12
```

### Poređenje i automatska konverzija tipova

| Izraz | Rezultat | Razlog |
|---|---|---|
| `'6' === 6` | false | Stroga jednakost razlikuje tipove. |
| `'6' == 6` | true | U ovom slučaju string se pretvara u broj. |
| `'10' < 8` | false | Porede se brojevi 10 i 8. |
| `'10' < '8'` | true | Poređenje tekstova počinje znakovima 1 i 8. |
| `'5' + 1` | `'51'` | Operator + ovde spaja tekst. |

[Type Coercion — detaljna lekcija](za-obnovu/0.3C-type-coercion/lekcija.md). U katalogu proveri tip ID-ja. Za računanje cene praktičnije je držati iznos kao broj, a valutu dodati pri prikazu.

### Nizovi i tekst

Za `const n = [10, 20, 30]` važe sledeći primeri.

| Izraz | Rezultat | Namena |
|---|---|---|
| `n.map(x => x * 2)` | [20, 40, 60] | Transformiše svaki element. |
| `n.filter(x => x > 10)` | [20, 30] | Zadržava elemente koji prolaze uslov. |
| `n.find(x => x > 10)` | 20 | Prvi pogodak ili `undefined`. |
| `n.some(x => x > 10)` | true | Proverava postoji li bar jedan pogodak. |
| `n.slice(0, 2)` | [10, 20] | Izdvaja deo do isključive gornje granice. |
| `n.reduce((sum, x) => sum + x, 0)` | 60 | Počinje od 0 i sabira redom. |
| `n.includes(20)` | true | Proverava prisustvo elementa. |

Indeksi počinju od 0. `length` daje broj elemenata. Za stranicu broj 2 sa 8 proizvoda `slice(8, 16)` uzima proizvode od devetog do šesnaestog. `Math.ceil(17 / 8)` daje 3 stranice.

<a id="react"></a>
## 2. React — komponente, JSX i props

[Ulazni HTML](../public/index.html) sadrži element sa `id="root"`. [index.js](../src/index.js) pronalazi taj element, pravi React koren pomoću `createRoot` i prikazuje `App` unutar `BrowserRouter`. **DOM** je struktura elemenata stranice kojom upravlja browser. ID treba da bude jedinstven, a istu klasu može imati više elemenata.

Komponenta je ovde funkcija čije ime počinje velikim slovom i koja vraća opis prikaza. **JSX** omogućava da u JavaScriptu zapišemo elemente, a unutar `{}` umetnemo izraze.

```jsx
function Badge({ name, active }) {
  return <p>{name} — {active ? 'Na vezi' : 'Odsutan'}</p>;
}

export default function App() {
  return <Badge name="Ana" active={false} />;
}
```

- `App` je roditelj, `Badge` je dete. **Props** su ulazi komponente. Levo u `active={false}` stoji naziv prop-a, desno vrednost. `active="false"` bi bio neprazan string.
- `{ name, active }` u parametrima je **destructuring**, izdvajanje svojstava iz objekta. Bez njega bismo pisali `props.name` i `props.active`. U nizu `[count, setCount]` izdvajanje zavisi od pozicije.
- `export default` omogućava podrazumevani import poput `import Badge from './Badge'` ako taj fajl podrazumevano izvozi Badge. Za imenovani izvoz koristimo `import { useState } from 'react'`.
- Susedne JSX elemente u jednom izrazu grupišemo pomoću Fragmenta `<>...</>` ili HTML elementa kada nam treba omotač za raspored. Jednom elementu dodatni Fragment nije potreban.
- Koristimo `className`, `htmlFor`, `onClick`, zatvaramo oznake i pišemo komentare kao `{/* komentar */}` unutar JSX-a. Za prikaz liste kroz `map` biramo stabilan `key`, npr. ID proizvoda.

[Student](0.2B-student/README.md) · [Svetlo](0.2C-svetlo/README.md)

<a id="state"></a>
## 3. Stanje, funkcije i odgovornosti

**Hook** je funkcija poput `useState` kojom komponenta koristi React mogućnosti. `useState` i `useEffect` pozivamo na vrhu komponente ili sopstvenog hooka, van uslova i petlji.

```jsx
import { useState } from 'react';

function Score({ points, onAdd }) {
  return <button onClick={onAdd}>Poeni {points}</button>;
}

export default function Game() {
  const [points, setPoints] = useState(0);
  const addPoint = () => setPoints(prev => prev + 1);
  return <Score points={points} onAdd={addPoint} />;
}
```

1. `useState(0)` postavlja početak na 0. React pamti stanje instance dok ista komponenta ostaje na istom mestu u stablu sa istim ključem.
2. `onAdd={addPoint}` prosleđuje referencu. **Callback** je funkcija koju drugi deo programa može naknadno da pozove.
3. `onClick={onAdd}` povezuje funkciju sa klikom. `onClick={onAdd()}` bi je pozvao tokom renderovanja i mogao da izazove petlju ažuriranja.
4. Klik poziva funkciju. Setter traži ažuriranje stanja. Pri novom renderovanju React ponovo poziva komponentu, pa dete dobija novu vrednost. Browser ne učitava ceo dokument ponovo.
5. Lokalni `let points = 0` bi se ponovo inicijalizovao pri svakom renderovanju. Sama promena obične promenljive ne zakazuje renderovanje.

### Snapshot, batching i functional updater

**Snapshot** je vrednost stanja dostupna konkretnom renderovanju. **Batching** je grupisanje ažuriranja. U istom kliku `count` ostaje isti u toj funkciji. **Functional updater** dobija prethodni rezultat iz reda ažuriranja.

Za početni `count = 10` prati jedan klik.

| Zahtev | Vrednost u redu |
|---|---|
| `setCount(count + 5)` | 15 |
| `setCount(prev => prev * 2)` | 30 |
| `setCount(count + 1)` | 11, jer izraz koristi 10 iz tog renderovanja |

Setter vraća `undefined`. Izračunavanje nove vrednosti pripada updater funkciji. Ako handler klika ima parametar `e`, on prima događaj. Unutrašnji `prev` dobija stanje. Isto ime za oba parametra zaklanja spoljno ime i otežava čitanje.

### Kako odlučiti šta pamtiti?

| Primer korpe | Gde pripada | Zašto |
|---|---|---|
| Izabrana količina | State roditelja | Korisnik je menja i utiče na više delova prikaza. |
| Lager i jedinična cena | Konstante u ovoj vežbi | Zadati su unapred. U prodavnici ih određuje server. |
| Ukupna cena | Izvedena vrednost | Količina puta cena. |
| Koliko još može da doda | Izvedena vrednost | Lager umanjen za izabranu količinu. |

**Derived state** označava podatak izveden iz postojećih vrednosti. Jednostavan zbir ili proizvod izračunaj tokom renderovanja. Dodatno stanje bi moralo da se održava usklađenim.

**Immutability** znači da prethodno stanje ostaje netaknuto. Za dodavanje u niz koristi se novi niz `[...items, item]`, za uklanjanje `filter`, a za ažuriranje objekta kopija sa promenjenim svojstvom. Spread `...` pravi plitku kopiju.

**Clamping** ograničava vrednost. `Math.min(95 + 10, 100)` daje 100, a `Math.max(5 - 10, 0)` daje 0. `disabled` kontroliše dostupnost dugmeta. Uslov `volume === 100` sam ne sprečava skok sa 95 na 105. Čuvaj granicu na jednom mestu i koristi je u računanju i prikazu.

[Temperatura](0.1C-temperatura/README.md) · [SaveButton](0.2D-save-button/README.md) · [Brojač](0.2E-brojac/README.md) · [Zvuk pre i posle izmene](0.2F-zvuk/README.md) · [Korpa](0.2K-korpa/README.md)

<a id="search"></a>
## 4. Događaji i tok pretrage u BookDreams

**Event handler** je funkcija koja obrađuje događaj. Za tekstualno polje `onChange` reaguje na izmenu sadržaja. `e` je React objekat događaja, `e.target` element na kom je promena nastala, a `e.target.value` ceo trenutni tekst. Posle unosa N, i, š čita se `"N"`, `"Ni"`, `"Niš"`. Brisanje takođe menja vrednost.

**Controlled input** je polje čiju prikazanu vrednost određuje React preko `value`. Ako odgovarajuće stanje ostane prazno, React će posle unosa vratiti prazno polje.

```text
App prosleđuje setSearchTerm kao onSearch → NavBar → SearchBar
                                                        ↓
                                               handleChange(e)
                                               ↙             ↘
                                lokalni setSearchTerm       onSearch
                                          ↓                     ↓
                                  tekst u polju          stanje u App
                                                                ↓
                                                     Naslovna na ruti /
```

Isto ime u dve komponente ne povezuje njihova stanja. U [SearchBar.jsx](../src/components/SearchBar/SearchBar.jsx) dva poziva ručno usklađuju tekst. [NavBar](../src/components/NavBar/NavBar.jsx) samo prosleđuje funkciju. To je primer **prop drillinga**, prosleđivanja kroz posrednika. Jedan posrednik sam po sebi nije razlog za Context.

| Poziv nakon prvog unosa S | Polje | Upit u App |
|---|---|---|
| Samo lokalni setter | S | Prazan |
| Samo onSearch | Prazno | S |
| Oba | S | S |

**Single source of truth** znači da za istu informaciju postoji jedno merodavno mesto. Dva stanja mogu da se raziđu ako se ažurira samo jedno, recimo pri brisanju pretrage.

### Zašto „Sap“ ne nalazi „Sapiens“?

U [Naslovna.jsx](../src/pages/Naslovna.jsx) `toLowerCase()` svodi tekst na mala slova. `split(' ')` deli naslov i žanr po razmaku. Upit ostaje jedan string. `join('')` bi spojio elemente niza bez separatora.

```js
const title = 'Hari Poter';
const words = title.toLowerCase().split(' ');
console.log(words);                       // ['hari', 'poter']
console.log(title.includes('Har'));       // true
console.log(words.includes('har'));       // false
console.log(words.includes('hari'));      // true
console.log(words.includes('hari poter')); // false
```

`String.includes` pronalazi deo teksta. `Array.includes` traži ceo element. Razmak na početku ili kraju upita ostaje deo upita ako se ne ukloni. Kod filtera `return true` zadržava trenutni proizvod i nastavlja obradu sledećeg.

| Unos | Početna prema pročitanom kodu | Katalog /knjige |
|---|---|---|
| Sap | Nema poklapanja sa Sapiens | Lista ostaje ista |
| Sapiens | Pronalazi naslov | Lista ostaje ista |
| Hari Poter | Dve odvojene reči ne odgovaraju jednom elementu | Lista ostaje ista |
| FANTASY | Može da se poklopi sa žanrom zbog malih slova i operatora OR | Lista ostaje ista |

[Knjige.jsx](../src/pages/Knjige.jsx) dobija listu knjiga nezavisno od upita. Ako preko linka pređemo na početnu, [App](../src/App.jsx) ostaje montiran i predaje sačuvani upit početnoj. Osvežavanje celog dokumenta ponovo inicijalizuje stanje. Prazan upit vraća preporuke. Za prazan niz rezultata [ProductPages](../src/pages/ProductPages/ProductPages.jsx) trenutno koristi prikaz 404. Korisniku bi više pomogla posebna poruka za praznu pretragu.

[React događaji](za-obnovu/0.3A-dogadjaji/lekcija.md) · [Tok upita](za-obnovu/0.3B-pretraga/lekcija.md) · [Metode teksta](za-obnovu/0.3D-pretraga-teksta/lekcija.md)

<a id="routes"></a>
## 5. Rutiranje i efekti — uvod

**SPA** je aplikacija koja pri unutrašnjoj navigaciji menja prikaz u istom dokumentu. `BrowserRouter` koristi adresu i istoriju browsera. `Link` pokreće navigaciju, a `Routes` bira odgovarajuću rutu iz definicija `Route`.

U [Book.jsx](../src/components/Book/Book.jsx) link vodi na putanju poput `/product/6`. U ruti `/product/:id` deo `:id` je parametar. [ProductDetail.jsx](../src/pages/ProductDetail/ProductDetail.jsx) čita ga pomoću `useParams()` kao string i traži proizvod pomoću `find`. Ako proizvod ne postoji, **early return** odmah vraća poruku. Ako ID jednog dana postane broj, proveri tipove pre strogog poređenja.

<a id="effects"></a>
### 5.1. Kada mi treba useEffect?

`useEffect` sinhronizuje komponentu sa spoljnim sistemom, na primer naslovom kartice browsera, tajmerom ili mrežnom vezom. Pitaj se šta treba da pokrene radnju.

| Cilj | Gde ide logika | Zašto |
|---|---|---|
| Promeni temu na klik | `onClick` i setter | Korisnik je pokrenuo konkretnu radnju. |
| Obriši prethodnu poruku o uspehu posle neuspešne validacije | `handleSubmit` | Ishod već znamo pri slanju forme. Promena `errors` sama ne briše `successMessage`. |
| Izračunaj ukupnu cenu | Tokom renderovanja | Količina i cena već daju rezultat. |
| Uskladi naslov kartice sa brojačem | `useEffect` sa `[count]` | Naslov treba da prati prikazanu vrednost, bez obzira na to šta je promenilo brojač. |

```jsx
useEffect(() => {
  document.title = `Brojač: ${count}`
}, [count])
```

React prvo primeni prikaz, a zatim pokrene efekat. Prvi argument je funkcija koja obavlja posao. Drugi je niz zavisnosti (*dependency array*). Uključi sve reaktivne vrednosti koje efekat čita, kao što su props i stanje. Prazan niz odgovara efektu koji ne čita takve vrednosti.

### 5.2. Montiranje, ponovno renderovanje i demontiranje

- **Mount** — React dodaje komponentu u prikaz. Efekat se prvi put pokreće.
- **Re-render** — React ponovo poziva komponentu da izračuna prikaz. Ista komponenta na istom mestu zadržava stanje. Od zavisnosti zavisi da li će efekat ponovo raditi.
- **Unmount** — React uklanja komponentu. Ako je efekat vratio funkciju za čišćenje (*cleanup*), React je poziva.

U sledećim primerima brojimo samo renderovanja koja React primeni (*commit*). Zanemarujemo dodatnu razvojnu proveru u `StrictMode`, tokom koje možeš videti redosled `Start → Stop → Start` pri prvom montiranju.

| Drugi argument | Prvo montiranje | Promeni se samo count | Promeni se samo name |
|---|---|---|---|
| `[]` | da | ne | ne |
| `[count]` | da | da | ne |
| `[count, name]` | da | da | da |
| izostavljen | da | da | da |

**Prazan niz i izostavljen argument daju različito ponašanje.** Ako se promeni samo treće stanje, recimo `city`, od ova četiri efekta ponavlja se samo poslednji. Ako se i `count` i `name` promene u jednom primenjenom renderovanju, efekat sa obe zavisnosti pokreće se jednom.

### 5.3. Kako prebrojati izvršavanja efekta

Za efekat sa `[count]` prvo zabeleži jedno pokretanje pri montiranju. Za svaki zaseban klik izračunaj konačnu vrednost. React poredi svaku zavisnost sa prethodnom pomoću `Object.is`. Dodaj jedno pokretanje samo ako se vrednost promenila.

**Batching** znači da React grupiše ažuriranja. U jednom kliku `count` ostaje vrednost iz renderovanja koje je napravilo tu funkciju. Funkcionalni oblik `prev => ...` dobija prethodni rezultat iz reda ažuriranja.

Svaki red počinje novim montiranjem sa `count = 10`. Ukupan broj uključuje montiranje.

| Šta korisnik uradi | Tok računanja | Konačni count | Pokretanja efekta |
|---|---|---:|---:|
| Jedan klik, dvaput `setCount(count + 5)` | oba puta 10 + 5 | 15 | 2 |
| Jedan klik, dvaput `setCount(prev => prev + 5)` | 10 → 15 → 20 | 20 | 2 |
| Jedan klik, prvo dodaj 5 pa oduzmi 5 funkcionalno | 10 → 15 → 10 | 10 | 1 |
| Tri zasebna klika, svaki dodaje 1 | 10 → 11 → 12 → 13 | 13 | 4 |
| Dva zasebna klika, svaki postavlja 5 | 10 → 5 → 5 | 5 | 2 |

**Česta zamka.** Ako u jednom kliku redom pozoveš `setCount(count + 5)`, `setCount(prev => prev * 2)` i `setCount(count - 5)`, red daje 15, zatim 30, pa 5. Poslednji poziv računa 10 − 5. Sa `setCount(prev => prev - 5)` dobio bi 25. U oba slučaja efekat vidi samo konačnu promenu posle klika.

### 5.4. Cleanup — kojim redom React pokreće i zaustavlja efekat?

```jsx
useEffect(() => {
  console.log('Start', count)
  return () => {
    console.log('Stop', count)
  }
}, [count])
```

`return` ovde predaje Reactu funkciju za kasnije. Svaki cleanup pamti vrednosti iz pokretanja kojem pripada. Zato pri prelasku sa 0 na 1 prvo vidiš `Stop 0`, pa `Start 1`.

| Događaj | Dodatni ispis |
|---|---|
| Montiranje sa count = 0 | `Start 0` |
| Promena samo name | nema ispisa |
| count prelazi na 1 | `Stop 0` → `Start 1` |
| count prelazi na 2 | `Stop 1` → `Start 2` |
| Demontiranje | `Stop 2` |

Za efekat sa `[]` koji samo ispisuje `Start` i `Stop`, deset ponovnih renderovanja ne dodaje ispise. Otvoriš stranicu, napustiš je i ponovo otvoriš. Ako se komponenta zaista uklonila i ponovo montirala, redosled je `Start → Stop → Start`. Drugi `Stop` sledi tek pri sledećem demontiranju.

### 5.5. Primer sa tajmerom

```jsx
import { useEffect } from 'react'

export default function Timer() {
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Tik')
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return <p>Tajmer radi</p>
}
```

1. Pri montiranju `setInterval` traži od browsera da ponavlja funkciju približno svake sekunde. Vrednost `timer` je identifikator tajmera.
2. Efekat vraća funkciju koja zna koji tajmer treba zaustaviti. Poziv `clearInterval(timer)` čeka izvršavanje te funkcije.
3. Pri demontiranju React poziva cleanup. Bez njega bi stari tajmer nastavio da radi dok je isti dokument otvoren. Posle povratka na rutu radila bi dva tajmera.

**Veza sa projektom.** U [BigSlide.jsx](../src/components/BigSlide/BigSlide.jsx) efekat prijavljuje funkciju `handleResize` za događaj `resize`. Cleanup uklanja istu funkciju. Pri pregledu koda prati šta se pokreće pri montiranju, šta browser poziva pri promeni širine i šta se uklanja pri odlasku sa stranice.

Za kruženje kroz slajdove koristi se ostatak pri deljenju `%`. Posebno proveri praznu listu, jedan element i povratak na stranicu. Ove teme tek čekaju praktičnu proveru.

<a id="scss"></a>
## 6. CSS i SCSS — dosadašnji pregled

Sass prevodi SCSS u CSS koji browser primenjuje. **Nesting** je ugnježđavanje selektora. Unutar `.card` zapis `h2` cilja naslov u kartici, a `&:hover` samu karticu ispod pokazivača.

| Pojam | Šta treba zapamtiti |
|---|---|
| Box model | Kod `box-sizing: border-box` zadate dimenzije obuhvataju unutrašnji razmak i okvir. |
| Flexbox | `justify-content` raspoređuje po glavnoj osi, `align-items` po poprečnoj. `gap` zadaje razmak, `flex-wrap` omogućava prelamanje. |
| Grid | Organizuje redove i kolone. Dobar kandidat za katalog. |
| Responsive prikaz | Media queries menjaju pravila prema širini. Poredi isti sadržaj na istom zumiranju. |
| Jedinice | `rem` zavisi od veličine fonta korena. `vw` i `vh` zavise od prozora. Procenti zavise od svojstva i konteksta. |
| Slike | `object-fit: contain` čuva celu sliku u zadatom okviru. `cover` može odseći deo slike. |
| Pristupačnost | Proveri tastaturu, vidljiv fokus, naziv kontrole i kontrast. Klikabilna ikonica sama nema sva ponašanja dugmeta. |

U [index.scss](../src/index.scss) proveri globalni `overflow-x: hidden` pre zaključka zašto se sadržaj odseca. U DevTools privremeno isključi jedno pravilo i poredi prikaz na istoj širini. Snimci različitih širina ne dokazuju uzrok. Ciljne provere iz plana su 390, 768 i 1440 px.

**Pregled za narednu fazu.** `$promenljiva` se obrađuje tokom prevođenja SCSS-a, a CSS `var(--boja)` browser može razrešiti tokom prikaza. `@use` učitava modul, `@forward` izlaže njegove članove. `@mixin` grupiše pravila, `@include` ih primenjuje, a `@function` vraća vrednost. `@if` bira granu, `@for` ponavlja po brojevima, `@each` prolazi kroz listu ili mapu. Ta pravila generišu CSS pre korišćenja aplikacije.

<a id="build"></a>
## 7. Pokretanje i production build

Komande se pokreću iz direktorijuma sa [package.json](../package.json). Skripte ovog projekta koriste `react-scripts`.

| Komanda | Kada je koristim |
|---|---|
| `npm.cmd ci` | Čista instalacija prema package-lock.json. Ponovo kreira node_modules, pa je ne ponavljam pri svakom pokretanju. |
| `npm start` | Razvojni server. Zaustavljam ga sa Ctrl + C. |
| `npm run build` | Generiše optimizovane fajlove u build/. Izmene radim u izvornom kodu. |
| `npm test -- --watchAll=false` | Jedno pokretanje Jest testova bez čekanja na izmene. |

**Compiled with warnings** znači da je build nastao uz upozorenja. U poslatom rezultatu build je uspeo. ESLint proverava kod i prijavio je neiskorišćene importe i JSX komentar. `deprecated` označava zastarelu mogućnost. Bezbednosne nalaze iz npm izveštaja procenjujemo zasebno. `--force` može promeniti verzije uz nekompatibilne izmene.

Minifikacija smanjuje izlazni kod, a gzip kompresija smanjuje veličinu za prenos. Prijavljenih 210,91 kB je zbir tri navedena kompresovana JS i CSS fajla. Slike, fontovi i ostali zahtevi doprinose ukupnom prenosu.

<a id="tests"></a>
## 8. Frontend testiranje — Jest i React Testing Library

**Jest** pronalazi testove, izvršava ih i prijavljuje rezultate. **React Testing Library** prikazuje komponente u testnom DOM-u i omogućava da tražiš elemente kako ih korisnik prepoznaje. **jsdom** simulira deo browser okruženja. Za stvarni raspored stranice potreban je i vizuelni pregled u browseru.

### Primer van knjižare

```jsx
import { render, screen } from '@testing-library/react';
import { Link, MemoryRouter } from 'react-router-dom';

function Navigation() {
  return <Link to="/profile">Moj profil</Link>;
}

test('prikazuje link ka profilu', () => {
  render(
    <MemoryRouter>
      <Navigation />
    </MemoryRouter>
  );

  const link = screen.getByRole('link', { name: 'Moj profil' });
  expect(link).toBeInTheDocument();
});
```

1. `test` opisuje očekivano ponašanje. Funkcija koju mu prosleđujemo sadrži proveru.
2. `render` prikazuje komponentu u testnom okruženju. `MemoryRouter` daje linku kontekst rutiranja i čuva istoriju u memoriji. Početnu putanju možemo zadati preko `initialEntries`.
3. `screen` pruža metode za traženje elemenata. `getByRole` koristi semantičku ulogu, a `name` pristupačno ime, ovde tekst linka.
4. `expect` uvodi očekivanje. `toBeInTheDocument()` dolazi iz `jest-dom` i proverava prisustvo. Ovaj test sam po sebi ne dokazuje da klik otvara ispravnu stranicu.

### Kako odabrati upit

| Metoda | Kada je koristim |
|---|---|
| `getByRole` | Tražim dugme, link ili polje po ulozi. Obično polje `input type="search"` bez liste ima ulogu `searchbox`. |
| `getByLabelText` | Polje ima povezanu oznaku. |
| `getByText` | Pronalazim element po tekstu, recimo poruci o grešci. Za proveru vidljivosti postoji posebna provera `toBeVisible()`. |
| `getByPlaceholderText` | Tražim tekst u praznom polju. Placeholder nije zamena za oznaku. |
| `getByAltText` | Tražim sliku prema alternativnom tekstu. |

`getBy` očekuje tačno jedan pogodak i odmah prijavljuje grešku ako ih je nula ili više. `queryBy` vraća `null` kad nema pogotka, što je korisno za proveru odsustva. `findBy` čeka asinhrono pojavljivanje i koristi se sa `await`.

### Kako čitam test u tri koraka

1. **Arrange (priprema)** — otvori odgovarajuću rutu i pronađi polja.
2. **Act (radnja)** — simuliraj unos ili klik.
3. **Assert (provera)** — pomoću `expect` proveri posledicu koju korisnik očekuje. Sam klik može proći i kada dugme ništa ne radi.

U [App.test.js](../src/App.test.js) prikazujemo ceo App. Tako proveravamo saradnju komponenti, rutiranja i stanja. To je integracioni test. Provera jedne izdvojene funkcije bila bi jedinični test. Uspešna lokalna validacija ne dokazuje da je server napravio nalog.

### MemoryRouter i početna stranica

`MemoryRouter` čuva istoriju u memoriji testa. Bez zadate putanje počinje na `/`. Prop `initialEntries` prima niz adresa. Podrazumevano je aktivna poslednja. Prop `initialIndex` bira poziciju brojeći od nule.

```jsx
<MemoryRouter initialEntries={['/', '/students', '/teachers']} initialIndex={1}>
  <SchoolApp />
</MemoryRouter>
```

Školska aplikacija počinje na `/students`. Bez `initialIndex` prikazala bi `/teachers`. U BookDreams testu registracije dovoljna je jedna adresa, `/registrovanje`.

### Koliko elemenata očekujem?

| Upit | Nijedan | Jedan | Više |
|---|---|---|---|
| `getBy…` | greška | element | greška |
| `queryBy…` | `null` | element | greška |
| `getAllBy…` | greška | niz | niz |
| `queryAllBy…` | prazan niz | niz | niz |

Za očekivano prisustvo koristi `getBy…` zbog jasnije greške. Za odsustvo koristi `queryBy…` jer bi `getBy…` prekinuo test pre provere. Za rezultat koji stiže kasnije koristi `await screen.findBy…`. Upit vraća Promise, odnosno budući rezultat, i ima ograničeno vreme čekanja.

### Uloga, pristupačno ime i oznaka

- `getByRole('heading', { name: 'Raspored', level: 2 })` traži naslov nivoa h2. Uloga opisuje svrhu elementa. HTML oznaka `p` nije naziv uloge za traženje poruke.
- Kod dugmeta je pristupačno ime obično njegov tekst. Kod polja ga može dati povezana oznaka. Opcija `name` u upitu cilja to ime, a ne HTML atribut `name`.
- `<label htmlFor="city">Grad:</label>` povezuje se sa `<input id="city" />`. Klik na oznaku fokusira polje. Test ga pronalazi sa `screen.getByLabelText(/^Grad:$/i)` čak i ako se redosled promeni.
- `inputs[1]` je uvek drugi element, ali posle promene rasporeda to može biti drugo polje. Za lozinku koristi povezanu oznaku jer `input type="password"` nema podrazumevanu ulogu `textbox`.

### Regularni izrazi u upitima

| Izraz | Šta traži |
|---|---|
| `'Ime:'` | Tačan tekst uz razlikovanje veličine slova nakon uobičajene normalizacije razmaka. |
| `/Ime:/i` | Poklapa i „Ime:“ i „Prezime:“ jer traži deo teksta. Jednostruki upit tada prijavljuje više pogodaka. |
| `/^Ime:$/i` | Cela oznaka. Znak `^` označava početak, a `$` kraj. Dvotačka je deo oznake pa ide pre kraja. |
| `'/^Ime:$/i'` | Običan string koji uključuje kose crte i ostale znakove. |

Oznaka `i` zanemaruje veličinu slova. Slova `š` i `Š` se poklapaju, ali `s` i `š` ostaju različita. Obrazac možeš proveriti van Reacta pomoću `/^Ime:$/i.test('Prezime:')`. Rezultat je `false`.

### Simulacija unosa i provera rezultata

Projekat koristi `@testing-library/user-event` 13.5.0. U toj verziji koristimo podrazumevani import i direktne pozive. Primeri sa `userEvent.setup()` pripadaju novijem API-ju. U našoj verziji klik i unos bez odlaganja su sinhroni. Sama oznaka `async` ne dodaje čekanje.

```jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

test('dopunjava naziv grada', () => {
  render(<><label htmlFor="city">Grad:</label><input id="city" /></>)
  const city = screen.getByLabelText(/^Grad:$/i)
  userEvent.type(city, 'Novi')
  userEvent.type(city, ' Sad')
  expect(city).toHaveValue('Novi Sad')
})
```

Drugi unos dopisuje tekst kada je kursor na kraju. Za zamenu prvo isprazni polje pomoću `userEvent.clear(city)`. Za klik prosledi pronađeno dugme funkciji `userEvent.click`.

| Provera | Pitanje |
|---|---|
| `toHaveValue` | Koju vrednost ima polje? |
| `toHaveTextContent` | Koji tekst sadrži element? |
| `toBeInTheDocument()` | Da li je element u dokumentu? Tekst se zadaje u upitu. |
| `.not.toBeInTheDocument()` | Da li element izostaje? |

### Regresioni test — zašto je redosled važan

Regresioni test štiti od povratka već ispravljene greške. U [Registrovanje.jsx](../src/pages/Registrovanje.jsx) unos menja podatke kroz `onChange`. Klik na dugme za slanje pokreće `onSubmit` i validaciju. Stanja `errors` i `successMessage` su nezavisna. Promena jednog ne briše drugo.

| Radnja u istoj formi | Očekivana poruka | Šta time dokazujem |
|---|---|---|
| Pošaljem ispravne podatke | „Uspesna validacija“ | Poruka koju želim da uklonim zaista postoji. |
| Dopunim potvrdu šifre jednim znakom | Prethodni uspeh još može biti prikazan | Promenio sam unos, ali još nisam ponovo poslao formu. |
| Ponovo pošaljem formu | „Šifre se ne poklapaju“ bez poruke o uspehu | Nova greška se prikazuje i stara poruka nestaje. |

Ako odmah pošalješ različite šifre, poruka o uspehu je od početka prazna. Takav test prolazi čak i ako se raniji uspeh nikada ne briše. Zato u regresionom testu zadrži istu formu između dva klika i proveri oba ishoda.

Isto pravilo važi za pretragu. Provera vrednosti polja potvrđuje unos. Za proveru filtriranja izaberi naslov koji postoji pre pretrage, proveri da posle unosa nestaje i da traženi naslov ostaje. Inače test odsustva može proći i zbog pogrešno napisanog naslova.

<a id="debug"></a>
## 9. Debugging — kako smo čitali greške u BookDreams

Prvo pogledaj broj izvršenih testova. Zatim čitaj prvu konkretnu grešku i pronađi prvu relevantnu liniju svog koda u **stack trace** prikazu, spisku poziva koji su doveli do greške. Promeni jednu stvar i ponovi istu komandu.

| Poruka iz terminala | Šta smo utvrdili |
|---|---|
| `react-scripts is not recognized` | Nedostajale su lokalne zavisnosti. Posle instalacije proverili smo i ulazni HTML. |
| `Cannot find module 'react-router-dom'` | Node je pronalazio paket, Jest 27 nije. U ovom projektu `moduleNameMapper` preusmerava taj import na `react-router` u testovima. To je lokalno rešenje za korišćene izvoze. |
| `TextEncoder is not defined` | Router pri učitavanju koristi klasu za kodiranje teksta u UTF-8 bajtove. [setupTests.js](../src/setupTests.js) stavlja Node implementaciju iz `util` na raspolaganje pre testa. Ovakva dopuna okruženja je primer polyfilla. |
| `basename ... is null` | Test direktno prikazuje App i preskače index.js. Link nije imao Router kontekst. U testu je dodat MemoryRouter. |
| `Unable to find ... /learn react/i` | Renderovanje je stiglo do pretrage elementa. Test iz šablona traži tekst koji knjižara nema. |
| `Invalid DOM property class` | Zasebno upozorenje u [Footer.jsx](../src/components/Footer/Footer.jsx). JSX koristi className. |

**Kako razlikovati ishode.** `Test suite failed to run` uz `Tests: 0 total` u našim ispisima znači prekid tokom učitavanja. `1 failed, 1 total` znači da je test pokrenut i pao. Uspešan build ne garantuje prolazak testa.

### Greške koje smo pravili u testovima

- **Scope (oblast važenja)** — svaki test ima svoju funkciju. Promenljiva iz prethodnog testa nije dostupna u sledećem. U istom bloku ne možeš dvaput deklarisati isti `const`, ali sačuvano dugme možeš kliknuti dvaput.
- **Referenca na element** — promenljiva čuva pronađeni DOM element. Posle promene prikaza ne traži automatski novu poruku. Ponovi upit po tekstu koji sada očekuješ.
- **Suprotne provere** — posle neuspeha proveri prisustvo greške i odsustvo uspeha. Ako obe provere ciljaju isti tekst, međusobno se isključuju.
- **Pogrešan import ili verzija** — kada je `userEvent` nedefinisan proveri import. Ako objekat postoji, ali metoda nedostaje, proveri verziju paketa.

**Poslednja provera.** U [App.test.js](../src/App.test.js) prošlo je sedam testova. Četiri pokrivaju pretragu, a tri registraciju, uključujući prelazak sa uspešne na neuspešnu validaciju. Za ciljano ponavljanje koristi `npm test -- --watchAll=false -t "removes success message"`. Oznaka `skipped` tada znači da ostali testovi nisu pokrenuti.

## 10. Od slidera do sopstvenog hooka

**Lazy initialization** je odložena inicijalizacija. U izrazu `useState(getScreenType)` React dobija funkciju za određivanje početne vrednosti. Kod `useState(getScreenType())` JavaScript je poziva pri svakom renderovanju. Pri promeni veličine prozora želimo svežu vrednost, pa tada ponovo pozivamo funkciju.

**Izvedene vrednosti.** U BigSlide se pamte trenutni indeks i kategorija ekrana. Broj vidljivih knjiga je manja od dve vrednosti, kapaciteta ekrana i broja knjiga. Strelice su potrebne samo ako postoje dodatne knjige. Prazan niz obrađujemo posle svih hookova kako bi redosled poziva ostao isti.

**Kruženje.** Za pet knjiga i trenutni indeks 0 na desktopu, Array.from pravi tri pozicije. Pomeraj za jednu ulevo daje −1, 0, 1. Dodavanje dužine i ostatak pri deljenju vraćaju 4, 0, 1. Metoda map povezuje te indekse sa karticama. Stabilan key je ID knjige jer se mesto na ekranu menja.

**Custom hook** je funkcija čije ime počinje sa use i velikim slovom, poput [useToggle](0.4A-useToggle/README.md). Omogućava ponovnu upotrebu logike sa React hookovima. Svaki poziv useToggle dobija sopstveno stanje. Ako dva menija treba da prate isto stanje, zajednički roditelj može da pozove hook jednom i prosledi vrednosti deci.

**Povratna vrednost.** Hook vraća objekat unutar funkcije. Destructuring izdvaja njegova svojstva po imenu. Pri povezivanju sa klikom prosleđujemo referencu na funkciju. Zagrade iza njenog imena odmah bi je pozvale.

### Plitka kopija i ugnježdeni objekti

U kopiji `{ ...product }` svojstvo `specifications` i dalje pokazuje na isti objekat. Dodela nove cene menja samo kopiju, ali upis u zajednički objekat specifikacija vidi se i na originalu. Zato pri izmeni RAM-a kopiraj oba nivoa. Posle spread operatora navedi svojstvo čiju vrednost menjaš. Proveri novu vrednost, sačuvana svojstva i original. Poređenje pomoću `===` proverava identitet objekata.

## Za naredne sesije

- **DRY** — jedno poslovno pravilo održavaj na jednom mestu. **KISS** — biraj jednostavno rešenje koje zadovoljava zahtev. **YAGNI** — složenost dodaj tek kada postoji konkretna potreba.
- **Refaktorisanje** menja strukturu uz očuvanje ponašanja. Ako pri tome ispraviš rubni slučaj, posebno zabeleži i proveri tu promenu ponašanja.
- Za proveru izaberi običan slučaj, granicu i ranije ponašanje koje mora ostati ispravno. Vraćaj se temi 1, 3, 7, 14, 30 i 60 dana od prve lekcije.
- Napredni hookovi, asinhroni zahtevi, backend i infrastruktura ostaju u [planu razvoja](../ROADMAP.md). [Program računarstva](../COMPUTER_SCIENCE.md) vodi teorijske lekcije po oblastima.

[Vežbe](README.md) · [Teme za obnovu](za-obnovu/README.md) · [Dnevnik grešaka](../MISTAKES.md) · [Intervju](../INTERVIEW.md)

### Flexbox i tekst na uskom ekranu
U koloni sa horizontalnim pisanjem align-items centrira elemente kada je vrednost center. Nasleđeno text-align određuje poravnanje redova teksta. Prelom zavisi od dostupne širine i mesta za prelom.

## Od EmptyState do Flexbox rasporeda · 29.12.2026.

### Kako pratim jednu boju

1. Sass prevodi ugnežđeni selektor `.profile { h2 { color: var(--title, navy); } }` u pravilo za `.profile h2`. Ono obuhvata naslove na bilo kojoj dubini unutar profila.
2. `src/index.scss` učitava partial `src/styles/_variables.scss` pomoću `@use 'styles/variables';`. Putanja kreće iz direktorijuma fajla koji učitava modul. `./` označava trenutni direktorijum, a `../` roditeljski. Donja crta i ekstenzija mogu se izostaviti.
3. Sass obrađuje `$` promenljive pri kompajliranju. CSS promenljive iz `:root` ostaju u CSS-u. Kad je globalni stil učitan, komponenta može koristiti `var()` bez ponovnog `@use`.
4. Browser prvo traži vrednost na samom elementu. Obična CSS promenljiva inače se nasleđuje od roditelja. Ako `--title` nije definisana ni nasleđena, koristi se rezervna boja `navy`. Zato klasa teme na roditelju može promeniti boje potomaka.

U EmptyState naslov koristi `--color-text`, a opis i ikonica `--color-text-muted`. Zajedničko ime ima smisla kada vrednosti treba menjati zajedno. Razmak i veličina teksta mogu danas biti jednaki, a sutra se menjati nezavisno.

### Jedinice i prilagođavanje širini

| Zapis | Osnova | Primer |
|---|---|---|
| `px` | CSS piksel | Zoom menja prikaz i kada je font zadat u px. |
| `rem` | Font korenskog elementa | `1.75rem` je 28px uz koren 16px, a 35px uz 20px. |
| `em` za font | Font roditelja | Uz roditelja od 20px, `1.5em` daje 30px. |
| `em` za padding | Izračunati font samog elementa | Uz font od 30px, `2em` daje 60px po strani. |
| `vw` | Jedan procenat širine viewporta | Na širini 1000px, `5vw` je 50px. |

`@media (max-width: 480px)` uključuje i 480px. Kada važe dva jednako prioritetna pravila iste specifičnosti, kasnije pobeđuje. Kod desktop-first pristupa zato prvo pišemo širi prag, zatim uži. Vrednost `480` bez jedinice nije validna dužina za ovaj uslov.

`clamp(minimum, željena vrednost, maksimum)` ograničava željenu vrednost. U EmptyState vertikalni padding `clamp(2rem, 5vw, 5rem)` uz koren 16px iznosi 32px do širine 640px, zatim raste do 80px na 1600px i tu ostaje. Horizontalni padding je `1.25rem`. U DevTools izaberi element i u Computed uporedi `padding-top` na 400px i 1000px. Očekuješ 32px i 50px. Privremeni `outline` otkriva granice bez promene rasporeda.

### Box model i calc()

Redosled iznutra ka spolja je sadržaj, padding, border, margin. Pozadina se podrazumevano crta i ispod okvira. Margina ostaje providna.

Za širinu 300px, padding 20px, okvir 5px i marginu 15px sa svake strane računamo ovako.

| Model | Sadržaj | Širina sa horizontalnim marginama |
|---|---|---|
| `content-box` | 300px | 300 + 40 + 10 + 30 = 380px |
| `border-box` | 300 − 40 − 10 = 250px | 300 + 30 = 330px |

U jednom redu od četiri kartice postoje tri razmaka. Za `gap: 24px` širina jedne je `calc((100% - 72px) / 4)`. Na 1600px dobija se 382px. Oko `+` i `-` piši razmake. Deljenje ostaje unutar funkcije.

### Flexbox — postupak za računanje

`flex: 1 2 300px` znači `grow shrink basis`. Podrazumevano je `0 1 auto`. Kod horizontalnog pisanja `row` prati širinu, a `column` visinu. `flex-basis` određuje početnu veličinu po glavnoj osi. Za `auto` polazimo od odgovarajuće dimenzije, a ako je i ona `auto`, od sadržaja.

Za sledeće primere pretpostavljamo jedan red, bez margina, okvira, paddinga i ograničenja sadržaja. Zbir aktivnih faktora je bar 1.

1. Od širine roditelja oduzmi sve razmake i zbir početnih širina.
2. Višak deli prema faktorima `flex-grow`. Dodaj dobijene delove početnim širinama. Jednak rast daje jednak dodatak čak i kada su početne širine različite.
3. Za manjak izračunaj težinu svake kartice kao `flex-shrink × flex-basis` kada su baze zadate u pikselima. Gubitak je `manjak × težina / zbir težina`. Oduzmi gubitak od početne širine.
4. Faktor 0 isključuje karticu iz te raspodele. Ako su svi faktori smanjivanja nula, manjak ostaje. `nowrap` drži jedan red, a `wrap` dozvoljava prelamanje. Sadržaj i minimalne širine mogu ograničiti smanjivanje.
5. Proveri zbir konačnih širina i razmaka. Zaokruži tek na kraju.

**Primer rasta.** U 1000px baze 200, 200 i 300px ostavljaju 300px. Faktori 1, 2 i 0 daju dodatke 100, 200 i 0px. Rezultat je 300, 400 i 300px.

**Primer smanjivanja.** U 800px tri baze po 300px i dva razmaka po 20px stvaraju manjak od 140px. Faktori 1, 2 i 0 daju težine 300, 600 i 0. Prva gubi trećinu manjka, druga dve trećine. Provera je 253,33 + 206,67 + 300 + 40 = 800px.

**Različite baze.** Baze 200, 300 i 500px uz faktore smanjivanja 1, 2 i 1 daju težine 200, 600 i 500. Kada nedostaje 100px, prva gubi 100 × 200 / 1300 ≈ 15,38px.

### Fotografija u zadatom okviru · 29.12.2026.

Širina i visina određuju okvir elementa img. Svojstvo object-fit određuje kako se fotografija uklapa u taj okvir. I cover i contain čuvaju proporcije. Cover popunjava okvir i može odseći deo fotografije. Contain prikazuje celu fotografiju i može ostaviti prazan prostor. Podrazumevani fill može izobličiti sliku. Za pozadinske slike sličnu ulogu ima background-size.

Kod banera proveri šta ostaje vidljivo na uskom ekranu. Kod korica knjige proveri da li su vidljivi naslov i autor.
