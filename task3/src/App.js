import logo from './logo.svg';
import './App.css';


import React, { useEffect } from "react";

function App() {

  useEffect(() => {
    console.log("Component mounted only once");
  }, []);

  return <h1>useEffect Example</h1>;
}

export default App;
