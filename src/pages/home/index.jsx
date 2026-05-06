import React from "react";
import "./style.css";
import axios from "axios";
import { useState, useRef } from "react";

function Home() {
  const [users, setUsers] = useState([]);

  const inputUser = useRef();

  let api_url = `https://api.github.com/search/users?q=${inputUser.current?.value}`;

  async function searchUser() {
    const data = await axios.get(api_url);
    setUsers(data.data.items);
    console.log(users);
  }

  return (
    <div className="app">
      <header>
        <h1>🔎 Buscar Usuário Github</h1>

        <div className="search-box">
          <input
            type="text"
            id="searchInput"
            ref={inputUser}
            placeholder="Buscar usuário..."
          />
          <button onClick={searchUser}>Buscar</button>
        </div>
      </header>

      <main id="results" className="results">
        {users.map((user) => (
          // lembrando que colocamos a key porque o react consegue identificar cada elemento da lista, e isso ajuda a melhorar a performance
          <div className="card" key={user.id}>
            <img src={user.avatar_url} alt={user.login} />
            <p>{user.login}</p>
            <a href={user.html_url} target="_blank" rel="noopener noreferrer">
              Ver Perfil
            </a>
          </div>
        ))}
      </main>
    </div>
  );
}

export default Home;
