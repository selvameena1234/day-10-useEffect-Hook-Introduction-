import logo from './logo.svg';
import './App.css';

import React, { useState, useEffect } from "react";

function App() {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  useEffect(() => {
    console.log("Name changed:", name);
  }, [name]);

  useEffect(() => {
    console.log("Age changed:", age);
  }, [age]);

  return (
    <div>

      <input
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Enter Age"
        onChange={(e) => setAge(e.target.value)}
      />

    </div>
  );
}


export default App;
