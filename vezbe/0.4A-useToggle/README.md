# 0.4A — useToggle i Menu

## Nemanjin pokušaj od 27.12.2026.

Pokrenut sa komponentom Menu u simuliranom browser okruženju.

```js
import {useState} from 'react'

function useToggle(){
  const[isOpen,setIsOpen]=useState(false)

  const toggle=()=>{
    setIsOpen(prev=>!prev)
  }

return {isOpen,toggle}
}
export default useToggle
```

## Zadatak — Menu

Napiši u razgovoru komponentu Menu kao da je useToggle.js u istom folderu. Importuj hook i izdvoji isOpen i toggle iz objekta koji vraća. Dugme „Promeni stanje menija“ treba da poziva toggle. Koristi && za uslovni prikaz teksta „Meni je otvoren“. Izbegni dodatni useState.

Provera nakon pokušaja — na početku je tekst skriven, posle prvog klika se pojavljuje, a posle drugog nestaje.

### Predati pokušaj

```jsx
import useToggle from './useToggle'

function Menu(){
  |const {isOpen, toggle}=useToggle()
  return (
    <>
  <button onClick={toggle}>Promeni stanje menija</button>
  {isOpen && <p>Meni je otvoren</p>}
    </>
  )
}

export default Menu
```

U predatom tekstu znak | ispred const blokira parsiranje. U proveri samo u memoriji bez tog znaka, tekst je redom bio skriven, prikazan, skriven i prikazan nakon tri klika.
