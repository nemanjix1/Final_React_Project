# Odluke potvrđene u kodu

| Odluka | Razlog i posledica |
|---|---|
| [useSlider](../src/hooks/useSlider.js) se poziva zasebno u svakom slajderu. | Delimo logiku kruženja. Svaki prikaz pamti svoj indeks pa pomeranje preporuka ne menja promociju. |
| [SliderArrow](../src/components/SliderArrow/SliderArrow.jsx) koristi button sa pristupačnim nazivom. | Dugme podržava tastaturu. Roditelj bira smer, radnju i veličinu. Hero koristi large, BigSlide podrazumevani medium. |
| Mapa veličina ostaje u [SliderArrow.scss](../src/components/SliderArrow/SliderArrow.scss). | Samo ovaj stil generiše modifikatore pomoću @each. Izdvajanje ima smisla kada još jedna komponenta zahteva istu skalu. |
| [mobile mixin](../src/styles/_mixins.scss) koristi [zajedničku granicu](../src/styles/_variables.scss). | Do uključivo 768 px ikonica ima 1rem. JS granice imaju drugu svrhu jer određuju broj prikazanih proizvoda. |

Planovi za backend su u [ROADMAP](../ROADMAP.md). Ovde dodaj novu odluku tek kada postoji dogovor ili dokaz u kodu.
