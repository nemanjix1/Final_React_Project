# BookDreams · vodič za sesiju

BookDreams je edukativna internet knjižara. Nemanja piše kod i testove, mentor vodi pregled i proveru po [pravilima](../AGENTS.md). Trenutno radi React frontend sa lokalnim podacima. Django, DRF i PostgreSQL su u [planu](../ROADMAP.md).

## Šta otvoriti

| Potreba | Dokument |
|---|---|
| Nastavak rada i poslednje provere | [PROGRESS](PROGRESS.md) |
| Jedan aktivan zadatak i prioriteti | [TASKS](TASKS.md) |
| Tok podataka, komponente i stilovi | [ARCHITECTURE](ARCHITECTURE.md) |
| Podaci i ograničenja | [DATABASE](DATABASE.md) |
| Razlozi za postojeća rešenja | [DECISIONS](DECISIONS.md) |

Za ponavljanje pogledaj [mentorsku evidenciju](../PROGRESS.md). Za buduće funkcije pogledaj [scenarije](../FEATURES.md).

## Lokalni rad

[package.json](../package.json) definiše React 19, React Router 7, react-scripts 5, Sass, Font Awesome i Testing Library. Iz korena pokreni aplikaciju sa `npm start`, jednokratne testove sa `npm test -- --watchAll=false`, a produkcijski build sa `npm run build`. Testovi i build su odvojene provere.

Primer početka razgovora — „Pročitaj AGENTS.md i nastavi aktivan zadatak iz docs/TASKS.md. Prvo proveri moje razumevanje.“ Na kraju zabeleži samo nove rezultate i sledeći korak.
