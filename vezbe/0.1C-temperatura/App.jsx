import { useState } from 'react';

const Temperature = () => {
  const [temp, setTemp] = useState(20);

  const increaseTemp = () => {
    setTemp(temp + 1);
  };

  const decreaseTemp = () => {
    setTemp(temp - 1);
  };

  const resetTemp = () => {
    setTemp(20);
  };

  return (
    <>
      <p>tempreratura: {temp}</p>
      <button onClick={increaseTemp}>Povecaj</button>
      <button onClick={decreaseTemp}>Smanji</button>
      <button onClick={resetTemp}>Reset</button>
    </>
  );
};

export default Temperature;
