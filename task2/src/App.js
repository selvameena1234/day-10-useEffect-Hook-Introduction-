import logo from './logo.svg';
import './App.css';

import React, { useEffect } from "react";

function App() {

  useEffect(() => {
    console.log("Component Mounted");
  });

  return <h1>Hello React</h1>;
}

export default App;


