import React from 'react';
import './HeroSection.scss';
import HeroSectionSlide from '../HeroSectionSlide/HeroSectionSlide';
import SlideData from '../../data/slideData'
import useSlider from '../../hooks/useSlider';
const HeroSection = () => {
  const { currentIndex, goToPrevious, goToNext, goToIndex } = useSlider(SlideData.length);

  return (
    <div className="hero-container">
      <div className="heroSection">
        <div className="firstherosectionrow">
          <button type="button"
                  onClick={goToPrevious}
                  aria-label="prethodni slad">
            <i className="fas fa-arrow-left" ></i>
          </button>
          <HeroSectionSlide slide={SlideData[currentIndex]} />
          <button type="button"
                  onClick={goToNext}
                  aria-label="Sledeci slad">
            <i className="fas fa-arrow-right"></i>
          </button>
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
