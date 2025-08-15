import React from 'react'
import {Link} from 'react-router-dom'
import './Book.scss'

const Book = ({book, addToWishList}) => {
  return (
 <Link to={`/product/${book.id}`} className="book-link">
  <div className="book">
    <img src={book.image} alt={book.proizvod} />
    <h4>{book.proizvod}</h4>
    <p>{book.cena} RSD</p>
    
  </div>
</Link>
  )
}

export default Book
