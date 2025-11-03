import { useState } from 'react';
import './Style.css';

function App() {
  const [count,setCount] = useState(0);
  const incrementHandler = ()=>{
    setCount(count+1)
  }
  const decrementHandler = ()=>{
    setCount(count-1)
  }
  const resetHandler = ()=>{
    setCount(0)
  }
  return (
    <div>
      <h1>Counter App</h1>
      <h2>{count}</h2>
      <div className="buttons">
        <button onClick={incrementHandler}>Increment</button>
        <button onClick={decrementHandler}>Decrement</button>
        <button onClick={resetHandler}>Reset</button>
      </div>
    </div>
  );
}

export default App;
