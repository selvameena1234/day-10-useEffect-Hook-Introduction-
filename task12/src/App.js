import logo from './logo.svg';
import './App.css';
import React, { useEffect } from "react";

function App(){

  useEffect(() => {

    setTimeout(() => {
      console.log("Fetching API after delay...");
    }, 3000);

  }, []);

  return <h1>Check console after 3 seconds</h1>;
}

export default App;