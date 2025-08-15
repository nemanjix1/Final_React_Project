import React from 'react';
import '../stylespages/Placanje.scss';

const Placanje = ({ wishList, clearWishList }) => {
  const totalCena = wishList.reduce((total, item) => {
    const cenaBroj = parseInt(item.cena, 10);
    return total + (isNaN(cenaBroj) ? 0 : cenaBroj);
  }, 0);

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
                  <p>{item.cena}</p>
                
              </li>
            ))}
          </ul>
        </div>)}
    

      <div className="korpa-desno">
        <h2>Ukupno za plaćanje: <span>{totalCena}</span> din</h2>
        <button onClick={handlePayment}>Plati</button>
      </div>
    </div>
  );
};

export default Placanje;
