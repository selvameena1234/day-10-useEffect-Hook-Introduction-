import logo from './logo.svg';
import './App.css';

import React, { useState, useEffect } from "react";

function App(){

  const [name, setName] = useState("");

  useEffect(() => {
    console.log("Input value:", name);
  }, [name]);

  return (
    <input
      placeholder="Enter Name"
      onChange={(e) => setName(e.target.value)}
    />
  );
}

export default App;
