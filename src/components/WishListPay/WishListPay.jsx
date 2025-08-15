import React from 'react'
import {Link} from 'react-router-dom'
import './WishListPay.scss'

const WishListPay = ({wishListCount}) => {
  return (
       <div className="wishlistCart">
        <Link to='/korpazelja' ><i className="fas fa-heart"></i>({wishListCount}) </Link>
        <div className="lineBetween"></div>
        <Link to='/placanje'> <i className="fas fa-cart-shopping"></i></Link>
      </div>
  )
}

export default WishListPay
