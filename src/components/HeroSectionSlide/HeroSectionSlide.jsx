
import React from 'react';


import './HeroSectionSlide.scss'



const HeroSectionSlide = ({slide}) => {
  return (
    <div className="herosectionslide">
      
       <img style={{objectPosition: slide.objectPosition}}
            src={slide.image}
            alt={slide.alt} />
      <div className='content1'>
        <h3>{slide.naslov}</h3>
        <p>{slide.text}</p>
      </div>
      </div>
   
  );
};

export default HeroSectionSlide;

