import React, { useState } from 'react';
import './HeroSection.scss';
import HeroSectionSlide from '../HeroSectionSlide/HeroSectionSlide';
import Sea1 from '../../assets/images/sea1.jpg';
import BookDiscount from '../../assets/images/bookdiscount.jpg';
import WindsOfWinter from '../../assets/images/windsofwinter.jpg';
import Mange from '../../assets/images/mange.jpg';
import Sajam from '../../assets/images/sajam.jpg';

const slideData = [
  {
    image: Sea1,
    naslov: 'Vreme za more? Ponesite i knjigu',
    text: 'Provedite najbolje trenutke u godini na moru, uz kvalitetnu knjigu',
  },
  {
    image: BookDiscount,
    naslov: 'Ekstra popusti do 60%',
    text: 'Dobra knjiga nema cenu. Zato je preko 1000 naslova na neverovatnim popustima',
  },
  {
    image: WindsOfWinter,
    naslov: 'Uskoro u prodaji',
    text: 'Jedna od najiscekivanijih knjiga, nastavak sage po kojoj je snimljena jedna od najboljih serija Game of Thrones',
  },
  {
    image: Mange,
    naslov: 'Lufi, Goku, JoJo...Nikakav problem',
    text: 'Najnoviji prevodi mangi, najnoviji volumi manga na engleskom, uz ogroman izbor figurica po vasim omiljenim likovima',
  },
  {
    image: Sajam,
    naslov: 'Spremni za vreli oktobar?',
    text: 'Od 25 oktobra do 2 novembra, uz 50 novih naslova specijalno pripremljenih za vas. Dodjite i do naseg stenda',
  },
];

const HeroSection = () => {
  const [currInd, setCurrInd] = useState(0);

  const prevSlide = () => {
    setCurrInd((prev) => (prev === 0 ? slideData.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrInd((prev) => (prev === slideData.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="container">
      <div className="heroSection">
        <div className="firstherosectionrow">
          <i className="fas fa-arrow-left" onClick={prevSlide}></i>

          <HeroSectionSlide slide={slideData[currInd]} />

          <i className="fas fa-arrow-right" onClick={nextSlide}></i>
        </div>

        <div className="circles">
          {slideData.map((_, index) => (
            <div
              key={index}
              className={`circle ${currInd === index ? 'active' : ''}`}
              onClick={() => setCurrInd(index)}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
