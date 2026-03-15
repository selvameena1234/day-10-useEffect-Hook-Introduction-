import logo from './logo.svg';
import './App.css';

import React, { useEffect, useState } from "react";

function Child(){

  useEffect(() => {

    console.log("Component Mounted");

    return () => {
      console.log("Component Unmounted");
    };

  }, []);

  return <h2>Child Component</h2>;
}

function App(){

  const [show, setShow] = useState(true);

  return (
    <div>

      <button onClick={() => setShow(!show)}>
        Toggle
      </button>

      {show && <Child />}

    </div>
  );
}

export default App;
