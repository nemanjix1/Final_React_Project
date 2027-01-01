import React from 'react';
import '../stylespages/Placanje.scss';
import formatPrice from '../utils/formatPrice';

const Placanje = ({ wishList, clearWishList }) => {
  const totalCena = wishList.reduce((total, item) => total + item.cena, 0);

  const handlePayment = () => {
    alert('Platili ste!');
    clearWishList();

  };

  return (
    <div className="placanje-container">
      {wishList.length === 0 ? (
          <div className="korpa-levo">
          <h2>Proizvodi u korpi želja</h2>
          <p>Korpa je prazna</p>
          </div>
        
        ) : (<div className="korpa-levo">
           <h2>Proizvodi u korpi želja</h2>
          <ul>
            {wishList.map(item => (
              <li key={item.id}>
                <img src={item.image} alt={item.proizvod} />
                
                  <p>{item.proizvod}</p>
                  <p>{formatPrice(item.cena)}</p>
                
              </li>
            ))}
          </ul>
        </div>)}
    

      <div className="korpa-desno">
        <h2>Ukupno za plaćanje: <span>{formatPrice(totalCena)}</span></h2>
        <button onClick={handlePayment}>Plati</button>
      </div>
    </div>
  );
};

export default Placanje;
