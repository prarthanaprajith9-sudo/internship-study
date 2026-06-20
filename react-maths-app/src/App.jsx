import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Counter App</h1>

      <h2>{count}</h2>

      <button onClick={increment} style={{ marginRight: "10px" }}>
        +
      </button>

      <button onClick={decrement}>
        -
      </button>
    </div>
  );
}

export default App;
