# Dnevnik grešaka

Početne beleške iz vežbi 24.12.2026. opisuju ranije pokušaje. Ispravka uz pomoć ostaje tema za samostalnu proveru. Pre ponavljanja izaberi jedan red i pokrij kolone sa objašnjenjem i proverom.

| Tema i simptom | Uzrok | Kako proveriti ispravku | Status |
|---|---|---|---|
| [Funkcije](vezbe/0.2D-save-button/SaveButton.jsx) — poziv tokom prikazivanja | Zagrade odmah pozivaju funkciju. Dugme tada dobija povratnu vrednost. | Uporedi broj ispisa pre klika i posle jednog klika. | Ispravljeno u vežbi |
| [Student](vezbe/0.2B-student/App.jsx) — oba studenta su položila | String "false" je neprazan i prolazi uslov. | Proveri tip i prikaz za obe boolean vrednosti. | Ispravljeno u vežbi |
| [Svetlo](vezbe/0.2C-svetlo/App.jsx) — prikaz ostaje isti | Dete je dobijalo fiksan prop iako se stanje menjalo. | Prati stanje roditelja i prop deteta kroz dva klika. | Ispravljeno u vežbi |
| [Zvuk](vezbe/0.2F-zvuk/README.md) — prekoračenje granice | Proveravala se samo vrednost pre povećanja. | Predvidi i proveri povećanje sa 95 i smanjenje sa 5. | Refaktorisano, pokretanje neprovereno |
| [Korpa](vezbe/0.2K-korpa/App.jsx) — jedan komad košta kao devet | Preostali lager je korišćen umesto izabrane količine. | Proveri iznos za 1, 3 i 10 komada, pa promeni lager. | Ispravljeno u kodu |
| [Pretraga](vezbe/za-obnovu/0.3B-pretraga/lekcija.md) — očekivanje da se istoimena stanja sama usklađuju | Svaki poziv useState pripada određenoj instanci komponente. | Na papiru prati oba stanja kada izostane jedan od dva poziva. | Za obnovu |
| [Tekst i nizovi](vezbe/za-obnovu/0.3D-pretraga-teksta/lekcija.md) — zabuna oko split i includes | Posle podele teksta proverava se pripadnost elementa nizu. | Uporedi deo reči, celu reč i izraz od dve reči. | Za samostalnu proveru |

## Nove beleške

**Ponovljena greška sa opsegom, 27.12.2026.** Kao kod useToggle, prerano zatvorena funkcija ostavila je deo koda izvan hooka. U useScreenType je to bio useEffect. Pri obnovi u editoru označi početnu zagradu hooka i pronađi njen par pre dodavanja return naredbe.

| Datum i zadatak | Očekivano i stvarno ponašanje | Hipoteza i dokaz uzroka | Ispravka | Provera da se greška ne vrati | Datum ponavljanja |
|---|---|---|---|---|---|
| 26.12.2026. Registracija | Posle neuspeha ostaje prethodni uspeh | Promena errors ne briše successMessage | Obrisati prethodni uspeh pri neuspehu | U istoj formi prvo uspeh, zatim greška bez poruke o uspehu | 29.12.2026. |
| 27.12.2026. BigSlide | Mešanje resize događaja sa ponovnim pokretanjem efekta | Osluškivač ostaje registrovan između renderovanja | Razlikovati registraciju, poziv funkcije i cleanup | Pratiti odlazak sa stranice i povratak | 28.12.2026. |
| 27.12.2026. useToggle | return izvan funkcije | Vitičasta zagrada prerano zatvorila hook | Vratiti objekat unutar hooka | Objasniti gde su dostupni isOpen i toggle | 28.12.2026. |

### Za obnovu · 29.12.2026.

- Kod `em` prvo odredi font deteta prema roditelju, zatim padding prema detetu. Za `rem` proveri font korena.
- Kod `border-box` za sadržaj oduzmi oba paddinga i obe ivice. Margine dodaj tek za ukupan zauzeti prostor.
- Kod `@use` kreni od fajla koji učitava modul. Za `max-width` proveri jedinicu i granicu u browseru.
- Kod rasta deli samo višak. Kod smanjivanja prvo oduzmi i sve razmake od dostupnog prostora. U poslednjoj vežbi 247 + 214 + 300 + 40 = 801px. Proveri i odnos gubitaka 1 prema 2.

[Napredak](PROGRESS.md) · [Teme za obnovu](vezbe/za-obnovu/README.md)
