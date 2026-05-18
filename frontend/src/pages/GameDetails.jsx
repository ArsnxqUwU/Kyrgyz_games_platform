import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import "../style.css";

function GameDetails() {
  const { id } = useParams();

  const [game, setGame] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:5000/games/${id}`)
      .then((res) => res.json())
      .then((data) => setGame(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!game) {
    return <div className="loading">Загрузка...</div>;
  }

  return (
    <div className="details-page">
      <div className="details-container">
        <div className="details-image-wrapper">
          <img
            className="details-image"
            src={`http://127.0.0.1:5000/uploads/${game.image}`}
            alt={game.name}
          />
        </div>

        <div className="details-content">
          <h1 className="details-title">{game.name}</h1>

          <p className="details-description">{game.description}</p>

          <div className="details-grid">
            <div className="details-card">
              <h3>Тип игры</h3>
              <p>{game.type}</p>
            </div>

            <div className="details-card">
              <h3>Возраст</h3>
              <p>{game.age_category}</p>
            </div>

            <div className="details-card">
              <h3>Регион</h3>
              <p>{game.region}</p>
            </div>

            <div className="details-card">
              <h3>Игроков</h3>
              <p>{game.players_count}</p>
            </div>
          </div>

          <div className="details-section">
            <h2>Правила игры</h2>
            <p>{game.rules}</p>
          </div>

          <div className="details-section">
            <h2>Историческая справка</h2>
            <p>{game.history}</p>
          </div>

          <div className="details-section">
            <h2>Инвентарь</h2>
            <p>{game.inventory}</p>
          </div>

          <Link to="/">
            <button className="back-btn">← Назад</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default GameDetails;
