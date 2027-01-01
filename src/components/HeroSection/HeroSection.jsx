import React from 'react';
import './HeroSection.scss';
import HeroSectionSlide from '../HeroSectionSlide/HeroSectionSlide';
import SlideData from '../../data/slideData'
import useSlider from '../../hooks/useSlider';
import SliderArrow from '../SliderArrow/SliderArrow'
const HeroSection = () => {
  const { currentIndex, goToPrevious, goToNext, goToIndex } = useSlider(SlideData.length);

  return (
    <div className="hero-container">
      <div className="heroSection">
        <div className="firstherosectionrow">
          <SliderArrow direction="left" onClick={goToPrevious} ariaLabel="Prethodni slajd" size="large"/>
         <div className="slides-container">
          {SlideData.map((slide,index)=>{
          const isActive=index===currentIndex
          return(
             <HeroSectionSlide key={slide.naslov}
              slide={slide}
              isActive={isActive} />
          );
         })}
         </div>
         
          <SliderArrow direction="right" onClick={goToNext} ariaLabel="Sledeci slajd" size="large"/>
        </div>

        <div className="circles">
          {SlideData.map((_, index) => {
            const isActive=currentIndex===index
            return (
            <button type="button"
              key={index}
              className={`circle ${isActive ? 'active' : ''}`}
              aria-current={isActive}
              onClick={() => goToIndex(index)}
              aria-label={`Prikazi slajd ${index+1}`}
            >
              {index + 1}
            </button>
          )})}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
