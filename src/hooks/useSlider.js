import {useState} from 'react';

const useSlider=(totalItems)=>{
  const [currentIndex, setCurrentIndex] = useState(0);
  const goToPrevious=()=>{
    if (totalItems<=1){
        return
    }

   setCurrentIndex(currentIndex =>
    currentIndex === 0 ? totalItems - 1 : currentIndex - 1
);
       
  }
   const goToNext=()=>{
    if (totalItems<=1){
        return
    }
    setCurrentIndex(currentIndex =>
    currentIndex === totalItems-1 ? 0 : currentIndex + 1
);
    
       
  }

  const goToIndex=(index)=>{
    if((!Number.isInteger(index))||(index<0)||(index>=totalItems)){
        return
    }
    
    setCurrentIndex(index)
    
  }

  return {currentIndex, goToPrevious,goToNext,goToIndex}
}




export default useSlider




