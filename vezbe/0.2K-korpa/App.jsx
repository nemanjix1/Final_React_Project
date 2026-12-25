import { useState } from 'react';

function App() {
  const [quantity, setQuantity] = useState(1);
  const stock = 10;
  const pricePerArticle = 1500;
  const totalPrice = pricePerArticle * quantity;
  const remainingStock = stock - quantity;

  const increaseQuantity = () => {
    setQuantity(prev => Math.min(prev + 1, stock));
  };

  const decreaseQuantity = () => {
    setQuantity(prev => Math.max(prev - 1, 1));
  };

  return (
    <>
      <Cart
        quantity={quantity}
        stock={stock}
        remainingStock={remainingStock}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        pricePerArticle={pricePerArticle}
        totalPrice={totalPrice}
      />
    </>
  );
}

const Cart = ({
  quantity, stock, remainingStock, onIncrease, onDecrease, pricePerArticle, totalPrice
}) => {
  return (
    <>
      <p>Kolicina: {quantity}</p>
      <p>Cena po komadu:{pricePerArticle} </p>
      <p>Ukupno: {totalPrice}</p>
      <p>Mozete jos dodati: {remainingStock}</p>
      <button onClick={onIncrease} disabled={quantity === stock}>+</button>
      <button onClick={onDecrease} disabled={quantity === 1}>-</button>
    </>
  );
};

export default App;
