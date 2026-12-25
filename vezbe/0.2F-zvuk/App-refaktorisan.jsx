import { useState } from 'react';

function App() {
  const [sound, setSound] = useState(50);

  const increaseSound = () => {
    setSound(prev => Math.min(prev + 10, 100));
  };

  const decreaseSound = () => {
    setSound(prev => Math.max(prev - 10, 0));
  };

  const lowerSoundToZero = () => {
    setSound(0);
  };

  return (
    <>
      <Sound
        sound={sound}
        onIncrease={increaseSound}
        onDecrease={decreaseSound}
        onLowerToZer0={lowerSoundToZero}
      />
    </>
  );
}

const Sound = ({ sound, onIncrease, onDecrease, onLowerToZer0 }) => {
  return (
    <>
      <p>{sound}</p>
      <button onClick={onIncrease} disabled={sound === 100}>Povecaj</button>
      <button onClick={onDecrease} disabled={sound === 0}>Smanji</button>
      <button onClick={onLowerToZer0} disabled={sound === 0}>Stavi na nulu</button>
    </>
  );
};

export default App;
