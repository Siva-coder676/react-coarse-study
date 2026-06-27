import { useEffect, useState } from 'react';
import './App.css';

function App() {


  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        console.log(data);
      } catch (err) {

      }



    }

    fetchUsers();

  }, []);



  return

  <div>

  </div>

}

export default App;