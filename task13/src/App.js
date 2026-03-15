import logo from './logo.svg';
import './App.css';
import React, { useState } from "react";

function App(){

  const [users, setUsers] = useState([]);

  const fetchData = () => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));

  };

  return (
    <div>

      <button onClick={fetchData}>
        Fetch Users
      </button>

      <ul>

        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}

      </ul>

    </div>
  );
}

export default App;
