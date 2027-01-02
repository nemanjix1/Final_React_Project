# BookDreams — napredak u učenju

## Nastavak sesije

**02.01.2027. · Faza 2** — [aktivan zadatak UI-02](docs/TASKS.md). Nemanja je tačno rasporedio desktop u dva reda, ali je napisao grid-templates-area. Pomoć je ispravka naziva svojstva i predlog naziva oblasti. Sledeći pokušaj je tablet u razgovoru. Ponavljanje 03.01. bez šablona, uključujući pravougaone oblasti i gap. Odložena provera otvorena.

**Faza 0 · 27.12.2026.** Nemanja piše sav kod. Samostalno je povezao [Menu i useToggle](vezbe/0.4A-useToggle/README.md). Privremeno 9/10, jedan bod manje za sintaksu zbog znaka | ispred const. Mentor je u memoriji bez tog znaka proverio početni prikaz i tri klika u jsdom. Odložena provera ostaje otvorena.

**Nastavak · 30.12.2026.** [Aktivan zadatak UI-01](docs/TASKS.md) · [Stanje koda i dokazi](docs/PROGRESS.md). Nemanja je povezao useSlider sa BigSlide, predvideo ponašanje strelica na 768 i 769 px i primenio mapu veličina. Za namespace je dobio smernicu, a za poziv mixina tačan zapis na zahtev. Poslednja ocena za refaktorisanje je 9/10 uz pomoć. Odložena provera 31.12. na drugom primeru treba da obuhvati samostalan poziv mixina sa @content.

Uz smernice za argument i poziv funkcije Nemanja je povezao useSlider sa HeroSection. U jsdom su prošli klikovi na svih pet kružića i prelazi preko obe granice. Posle refaktorisanja su provereni uzastopni pozivi i 33 provere za goToIndex. Za ponavljanje 31.12. samostalno objasniti razliku između trenutnog i izabranog indeksa i preimenovanje imenovanog importa.

Nemanja je uz plan koraka sam izdvojio pet slajdova i importe u src/data/slideData.js. Proverene putanje i JSX. U jsdom su potvrđeni izbor svih pet naslova i prelazi 1 → 5 → 1. Vizuelni prikaz nakon izdvajanja nije proveren. [Rečnik podataka](DATA_DICTIONARY.md) ažuriran.

Nemanja je uz pomoć oko zagrada izdvojio isActive unutar map callbacka i sam objasnio zašto je izvedena vrednost. Simulirani klikovi na svih pet dugmadi potvrdili su poklapanje active i aria-current. Za obnovu 31.12. objasniti scope parametra index i eksplicitni return na novom primeru.

Nemanja je izabrao pretragu za rast u NavBar. Uz smernice je izdvojio hero-container, ograničio globalni container na 1440px i primenio clamp na visinu. Posle primera za cover i contain sam dodao object-fit u HeroSectionSlide. Sass potvrđuje cover i dimenzije 50% × 100%. Desktop snimak pokazuje popunjenu polovinu slajda. Mobilni prikaz još nije proveren. Za obnovu 30.12. izabrati prikaz korica i obrazložiti izbor.

EmptyState — snimci za xyz123 potvrdili desktop, 375px i 320px pre prelaska na clamp. Posle isključivanja text-align ikonica je ostala centrirana. Nemanja je uz smernice sam napisao nesting, CSS promenljive, @use, rem i clamp. Sass kompajliranje potvrđeno. Promenu paddinga uočio pomoću pozadine, tačne vrednosti u Computed još nisu potvrđene. Kasnije ispraviti dijakritike u ProductPages.jsx.

Flexbox — samostalno objasnio zašto se kod manjka koristi shrink. Tačno rešio rast 300/400/300px. U završnom računu smanjivanja uz gap dobio 247/214/300px, zatim video postupak. Samostalna primena na navigaciji i odloženo znanje ostaju neprovereni. Obnova 30.12. — raspodela manjka u novom primeru i razlika između praznih rezultata i 404. [Teorija](vezbe/TEORIJA.md)

Prethodno je Nemanja uz pomoć oko JSX zagrada povezao EmptyState. Statičko renderovanje praznog niza dalo je ikonicu, naslov i opis bez linka i dugmeta. Sa jednim proizvodom prikazani su kartica, link i paginacija.

28.12.2026. Uz šablon za implicitni return Nemanja je završio filter i map sa spread operatorom. Node.js potvrdio cene 800 i 400, nove objekte i nepromenjen original. Kvalitet završnog rešenja 10/10. Odložena provera još nije rađena.

Nemanja je sam napisao spread na dva nivoa i posle povratne informacije zamenio storage sa ram. Završno rešenje 10/10. Node.js potvrdio vrednosti i odvojene reference. Obnova 29.12. — pitanje JS-4 bez pomoći.

Nemanja je uz smernice uklonio lokalno stanje i povezao polje sa stanjem iz App preko obe grane NavBar. U jsdom su na 900 → 600 → 900 px i polje i rezultati zadržali Sapiens. Posle vraćanja importa SearchBar.scss prošlo je svih sedam testova. Izgled još nije proveren. Za obnovu 29.12. predvideti ponašanje pri prelasku preko granice 750 px.

NavBar koristi useScreenType. Izolovana provera u jsdom sa zamenama za decu potvrđuje mobilni JSX na 400, 600 i 749 px, desktop na 750 i 1200 px, pa povratak na mobilni na 600 px. Ponoviti razliku između deljenja logike i stanja.

BigSlide je ranije povezan sa hookom uz podsetnik. Provera u jsdom sa pet knjiga na 499, 500, 749, 750 i 400 px dala je redom 1, 2, 2, 3 i 1 karticu.

**Dosadašnji dokazi.** Raniji build je prošao uz upozorenja. Poslednje pokretanje sedam testova pretrage i registracije je prošlo. Regresioni test proverava da uspeh nestane posle neuspešne validacije. BigSlide je zasebno proveren u jsdom za 0, 1, 2, 3 i 5 knjiga na šest širina. Tih 30 provera nije deo sačuvane test suite. Pregledan je snimak desktopa. Ostaju vizuelna provera užih ekrana i provera toka pretrage sa /knjige na početnu stranicu.

## Evidencija

Ocene iz razgovora su privremene ocene završnog koda. Nema samostalne odložene provere za ove teme. Crtica označava da nedostaje dokaz.

| Prva lekcija | Tema i dokaz | Kvalitet /10 | Samostalnost /10 i pomoć | Odložena provera /10 | Sledeća provera |
|---|---|---|---|---|---|
| 24.12.2026. | [Brojač](vezbe/0.2E-brojac/App.jsx) | 9 | —, smernice za callback | — | 25.12.2026. |
| 24.12.2026. | [Kontrola zvuka](vezbe/0.2F-zvuk/App-refaktorisan.jsx) | 9 | —, primer i dopuna izraza | — | 25.12.2026. |
| 24.12.2026. | [Korpa](vezbe/0.2K-korpa/App.jsx) | 9 | —, pomoć oko količine i cene | — | 25.12.2026. |
| 24.12.2026. | [Tok pretrage](vezbe/za-obnovu/0.3B-pretraga/lekcija.md) | — | —, praćenje uz pitanja | — | 25.12.2026. |
| 27.12.2026. | BigSlide, kruženje i prikaz bez dupliranja | 9, nedosledno uvlačenje JSX-a | —, pomoć oko indeksa i JSX-a | — | 28.12.2026. |
| 27.12.2026. | useToggle, pregled završnog pokušaja | 10 privremeno | —, primer useCounter i smernice za sintaksu | — | 28.12.2026. |

### Kako čitati ocene

- **Kvalitet** je zbir pet ocena od 0 do 2 prema AGENTS.md. Kod bez rezultata pokretanja dobija privremenu ocenu.
- **Samostalnost** se ocenjuje samo za korake koje je zadatak tražio. Za kompletan praktičan zadatak oceni razumevanje zahteva, plan, pisanje koda, proveru i obrazloženje. Dodeli po 2 boda za samostalan korak, 1 uz nagoveštaj i 0 ako je mentor dao rešenje. Ako korak nije posmatran, zabeleži pomoć bez ukupne ocene. Samostalno korišćenje dokumentacije je dozvoljeno osim na proveri iz sećanja.
- **Dugoročno znanje** dobija zasebnu ocenu kvaliteta na novom zadatku bez pomoći. Zabeleži datum i koliko je dana prošlo od prve lekcije. Čuvaj prvi datum i dodaj novi red za svaki pokušaj.

## Ritam ponavljanja i testova

Za teme od 27.12.2026. planirani datumi su 28.12. i 30.12.2026, zatim 03.01, 10.01, 26.01. i 25.02.2027. Na prvoj proveri tražiti da Nemanja sam objasni šta dele dva poziva istog hooka.

Za teme od 24.12.2026. termini su 25.12, 27.12, 31.12, 07.01, 23.01. i 22.02.2027. Biraj jednu vežbu po koraku. Jedan mešoviti test može pokriti više dospelih tema.

| Termin | Provera | Trajanje | Rezultat i dokaz | Sledeći korak |
|---|---|---|---|---|
| 31.12.2026. | Prvi nedeljni test bez AI pomoći | 30–45 min | Nije rađen | Prisećanje, samostalan problem, analiza greške |
| Četvrta nedelja | Mešoviti mesečni test umesto nedeljnog | 60–90 min | Nije rađen | Novi poslovni kontekst i odbrana odluke |

Ako imam tri sata, okvirno izdvajam 15 minuta za obnovu, 35 za teoriju, 25 za novu temu, 65 za programiranje, 25 za testiranje i 15 za pregled. Raspored prilagođavam dostupnom vremenu.

## Primer budućeg poslovnog zadatka

**BD-001 · Faza 3 · Visok prioritet.** Kupac pamti samo deo naslova i želi da pronađe knjigu iz kataloga. Prihvatanje zahteva da „Sap“ i „SAPIENS“ pronađu Sapiens, „Hari Poter“ pronađe oba odgovarajuća naslova, a nepostojeći pojam prikaže poruku o praznim rezultatima. Brisanje upita vraća katalog.

[Plan razvoja](ROADMAP.md) · [Teorija](COMPUTER_SCIENCE.md) · [Dnevnik grešaka](MISTAKES.md) · [Intervju](INTERVIEW.md)
