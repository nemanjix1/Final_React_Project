// BigSlide.jsx
import React, { useState } from 'react'
import Book from '../Book/Book'
import './BigSlide.scss'
import useScreenType from '../../hooks/useScreenType'


const BigSlide = ({ items, title, addToWishList }) => {
  const [currInd, setCurrInd] = useState(0)
  const screenType=useScreenType()
  

  const maxVisibleBooks=screenType==='mobile' ? 1 : screenType==='tablet' ? 2 : 3;
  const visibleBooksCount=Math.min(maxVisibleBooks, items.length);
  const showArrows=items.length>visibleBooksCount;
  const offset=visibleBooksCount===3?1:0;
  const prevSlide = () => {
    setCurrInd(prev => (prev === 0 ? items.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setCurrInd(prev => (prev === items.length - 1 ? 0 : prev + 1))
  }

  const modIndex = (index) => (index + items.length) % items.length
  const visibleIndexes=Array.from({length: visibleBooksCount}, (_, index)=>modIndex(currInd+index-offset))
  if(items.length===0){
    return null
  }

  return (
    <div className="bigslide">
      <h3>{title}</h3>
      <div className="content">
        {showArrows && <i className="fas fa-arrow-left" onClick={prevSlide}></i>}
        {visibleIndexes.map(index=> (
          <Book key={items[index].id} 
          book={items[index]} 
          addToWishList={addToWishList}
          />
        ))
      }
        {showArrows && <i className="fas fa-arrow-right" onClick={nextSlide}></i>}
      </div>
    </div>
  )
}

export default BigSlide
