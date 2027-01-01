// BigSlide.jsx
import Book from '../Book/Book'
import './BigSlide.scss'
import useScreenType from '../../hooks/useScreenType'
import useSlider from '../../hooks/useSlider'
import SliderArrow from '../SliderArrow/SliderArrow'
  const booksPerScreen={
    smallMobile: 1,
    mobile:2,
    tablet:3,
    smallDesktop:4,
    desktop:5,
    largeDesktop:6

  };
const BigSlide = ({ items, title, addToWishList }) => {

  const screenType=useScreenType()
  const {currentIndex, goToPrevious, goToNext}=useSlider(items.length)

  const maxVisibleBooks=booksPerScreen[screenType] ?? 1;
  const visibleBooksCount=Math.min(maxVisibleBooks, items.length);
  const showArrows=items.length>visibleBooksCount;
  const offset=visibleBooksCount===3?1:0;
  const modIndex = (index) => (index + items.length) % items.length
  const visibleIndexes=Array.from({length: visibleBooksCount}, (_, index)=>modIndex(currentIndex+index-offset))
  if(items.length===0){
    return null
  }

  return (
    <div className="bigslide">
      <h3>{title}</h3>
      <div className="content">
        {showArrows && <SliderArrow direction="left" onClick={goToPrevious} ariaLabel="Prethodni proizvod"/>}
        {visibleIndexes.map(index=> (
          <Book key={items[index].id} 
          book={items[index]} 
          addToWishList={addToWishList}
          />
        ))
      }
        {showArrows && <SliderArrow direction="right" onClick={goToNext} ariaLabel="Sledeci proizvood"/>}
      </div>
    </div>
  )
}

export default BigSlide
