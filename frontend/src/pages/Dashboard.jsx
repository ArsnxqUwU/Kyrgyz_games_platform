import { useEffect, useState } from "react";

import Statistics from "./Statistics";

import "../style.css";

function Dashboard() {

  const [games, setGames] = useState([]);

  useEffect(() => {

    fetch("http://127.0.0.1:5000/games")
      .then((res) => res.json())
      .then((data) => setGames(data))
      .catch((err) => console.error(err));

  }, []);

  return (
    <div className="container">

      <h1 className="title">
        Аналитика
      </h1>

      <Statistics games={games} />

    </div>
  );
}

export default Dashboard;