import { useState } from 'react';

function App() {
  const [sound, setSound] = useState(50);

  const increaseSound = () => {
    if (sound < 100) {
      setSound(prev => prev + 10);
    } else {
      setSound(100);
    }
  };

  const decreaseSound = () => {
    if (sound > 0) {
      setSound(prev => prev - 10);
    } else {
      setSound(0);
    }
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
      <button onClick={onIncrease}>Povecaj</button>
      <button onClick={onDecrease}>Smanji</button>
      <button onClick={onLowerToZer0}>Stavi na nulu</button>
    </>
  );
};

export default App;
