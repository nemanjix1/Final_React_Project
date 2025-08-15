// BigSlide.jsx
import React, { useState, useEffect } from 'react'
import Book from '../Book/Book'
import './BigSlide.scss'


const BigSlide = ({ items, title, addToWishList }) => {
  const [currInd, setCurrInd] = useState(0)
  const [screenType, setScreenType] = useState(getScreenType())

  function getScreenType() {
    if (window.innerWidth < 500) return 'mobile'
    if (window.innerWidth < 750) return 'tablet'
    return 'desktop'
  }

  useEffect(() => {
    const handleResize = () => setScreenType(getScreenType())
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const prevSlide = () => {
    setCurrInd(prev => (prev === 0 ? items.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setCurrInd(prev => (prev === items.length - 1 ? 0 : prev + 1))
  }

  const modIndex = (index) => (index + items.length) % items.length

  return (
    <div className="bigslide">
      <h3>{title}</h3>
      <div className="content">
        <i className="fas fa-arrow-left" onClick={prevSlide}></i>

        {screenType === 'mobile' && (
          <Book book={items[currInd]} addToWishList={addToWishList} />
        )}
        {screenType === 'tablet' && (
          <>
            <Book book={items[currInd]} addToWishList={addToWishList} />
            <Book book={items[modIndex(currInd + 1)]} addToWishList={addToWishList} />
          </>
        )}
        {screenType === 'desktop' && (
          <>
            <Book book={items[modIndex(currInd - 1)]} addToWishList={addToWishList} />
            <Book book={items[currInd]} addToWishList={addToWishList} />
            <Book book={items[modIndex(currInd + 1)]} addToWishList={addToWishList} />
          </>
        )}

        <i className="fas fa-arrow-right" onClick={nextSlide}></i>
      </div>
    </div>
  )
}

export default BigSlide
