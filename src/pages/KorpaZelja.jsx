// 

import React from 'react'
import { Link } from 'react-router-dom'
import '../stylespages/KorpaZelja.scss'
import formatPrice from '../utils/formatPrice'

const KorpaZelja = ({ wishList, removeFromWishList }) => {
  return (
    < >
      {wishList.length === 0 ? (
        <div className='korpa'>
          <h2>Vasa korpa je prazna</h2>
          <Link to='/'><button className='mainbutton'>Vrati nazad</button></Link>
        </div>
      ) : (
        <div className='korpa'>
          <h2>Vasa lista zelja je:</h2>
          <div className='korpazelja'>
            {wishList.map(item => (
              <div key={item.id} className='korpa-product' >
                <img src={item.image} alt={item.book} />
                <p>{item.proizvod}</p>
                <p>{formatPrice(item.cena)}</p>
                
                <button onClick={() => removeFromWishList(item.id)} className='dugmezabrisanje'>x</button>
              </div>
            ))}
          </div>
          <button className='mainbutton'><Link to='/placanje'>Nastavi na placanje</Link></button>
        </div>
      )}
    </>
  )
}

export default KorpaZelja
