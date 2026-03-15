import logo from './logo.svg';
import './App.css';

import React, { useEffect } from "react";

function App(){

  useEffect(() => {
    console.log("Fetching Data...");
  }, []);

  return <h1>Check Console</h1>;
}

export default App;


