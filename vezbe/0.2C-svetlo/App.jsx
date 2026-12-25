import { useState } from 'react';

function LightBulb({ isOn }) {
  return (
    <p>{isOn ? "Svetlo je ukljuceno" : "Svetlo je iskljuceno"}</p>
  );
}

function App() {
  const [isOn, setIsOn] = useState(false);

  const changeLight = (prev) => {
    setIsOn(prev => !prev);
  };

  return (
    <>
      <LightBulb isOn={isOn} />
      <button onClick={changeLight}>Promeni stanje</button>
    </>
  );
}

export default App;
