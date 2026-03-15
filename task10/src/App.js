import logo from './logo.svg';
import './App.css';
import React, { useState, useEffect } from "react";

function App(){

  const [count, setCount] = useState(0);

  useEffect(() => {

    if(count % 2 === 0){
      console.log("Counter is Even");
    }

  }, [count]);

  return (
    <div>

      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

    </div>
  );
}

export default App;
