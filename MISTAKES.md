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

| Datum i zadatak | Očekivano i stvarno ponašanje | Hipoteza i dokaz uzroka | Ispravka | Provera da se greška ne vrati | Datum ponavljanja |
|---|---|---|---|---|---|
| — | — | — | — | — | — |

[Napredak](PROGRESS.md) · [Teme za obnovu](vezbe/za-obnovu/README.md)
