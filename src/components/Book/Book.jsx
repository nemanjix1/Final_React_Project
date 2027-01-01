import React from 'react'
import {Link} from 'react-router-dom'
import './Book.scss'
import formatPrice from '../../utils/formatPrice'

const Book = ({book, addToWishList}) => {
  return (
 <Link to={`/product/${book.id}`} className="book-link">
  <div className="book">
    <img src={book.image} alt={book.proizvod} />
    <h4>{book.proizvod}</h4>
    <p>{formatPrice(book.cena)}</p>
    
  </div>
</Link>
  )
}

export default Book
