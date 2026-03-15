import logo from './logo.svg';
import './App.css';

import React, { useState, useEffect } from "react";

function Timer() {

  const [time, setTime] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {
      setTime(prevTime => prevTime + 1);
    }, 1000);

    return () => {
      clearInterval(interval);
    };

  }, []);

  return <h2>Timer: {time}</h2>;
}

function App() {

  const [showTimer, setShowTimer] = useState(true);

  return (
    <div>

      <button onClick={() => setShowTimer(!showTimer)}>
        Show / Hide Timer
      </button>

      {showTimer && <Timer />}

    </div>
  );
}

export default App;
