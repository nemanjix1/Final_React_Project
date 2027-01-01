import './SliderArrow.scss'


const SliderArrow = ({direction, onClick, ariaLabel, size="medium"}) => {
  return (
    <button className={`slider-arrow slider-arrow--${size}`}
            type="button"
            onClick={onClick}
            aria-label={ariaLabel}
            >
              <i className={`fas fa-arrow-${direction}`}>
              </i>
    </button>
  )
}

export default SliderArrow
