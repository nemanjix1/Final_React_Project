import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(prev => prev + 1);
  };

  return (
    <>
      <Counter count={count} onIncrease={increaseCount} />
    </>
  );
}

const Counter = ({ count, onIncrease }) => {
  return (
    <>
      <p>{count}</p>
      <button onClick={onIncrease}>Povecaj</button>
    </>
  );
};

export default App;
