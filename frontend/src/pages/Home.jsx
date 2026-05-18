import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import "../style.css";

function Home() {
  const [games, setGames] = useState([]);

  const [search, setSearch] = useState("");

  const [selectedRegion, setSelectedRegion] = useState("");

  const [selectedType, setSelectedType] = useState("");

  // Загрузка игр
  const fetchGames = () => {
    fetch("http://127.0.0.1:5000/games")
      .then((res) => res.json())
      .then((data) => setGames(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchGames();
  }, []);

  // Фильтрация
  const filteredGames = games.filter((game) => {
    const matchesSearch = game.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesRegion =
      selectedRegion === "" || game.region.includes(selectedRegion);

    const matchesType = selectedType === "" || game.type.includes(selectedType);

    return matchesSearch && matchesRegion && matchesType;
  });


  return (
    <div className="container">
      <h1 className="title">Кыргызские игры</h1>

      {/* Поиск и фильтрация */}

      <div className="form">
        <input
          className="input"
          type="text"
          placeholder="Поиск по названию..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="input"
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
        >
          <option value="">Все регионы</option>

          <option value="Чуй">Чуй</option>
          <option value="Ош">Ош</option>
          <option value="Нарын">Нарын</option>
          <option value="Иссык-Куль">Иссык-Куль</option>

          <option value="Талас">Талас</option>

          <option value="Джалал-Абад">Джалал-Абад</option>

          <option value="Баткен">Баткен</option>
        </select>

        <select
          className="input"
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          <option value="">Все типы</option>

          <option value="Настольная">Настольная</option>

          <option value="Подвижная">Подвижная</option>

          <option value="Конная">Конная</option>

          <option value="Интеллектуальная">Интеллектуальная</option>

          <option value="Борьба">Борьба</option>

          <option value="Стратегическая">Стратегическая</option>

          <option value="Командная">Командная</option>

          <option value="Спортивная">Спортивная</option>

          <option value="Детская">Детская</option>

          <option value="Праздничная">Праздничная</option>
        </select>
      </div>


      

      {/* Игры */}

      {filteredGames.length === 0 ? (
        <p>Нет данных</p>
      ) : (
        <div className="games-grid">
          {filteredGames.map((game) => (
            <div className="game-card" key={game.id}>
              <img
                className="game-image"
                src={`http://127.0.0.1:5000/uploads/${game.image}`}
                alt={game.name}
              />

              <div className="game-content">
                <h2>{game.name}</h2>

                <p>{game.description}</p>

                <div className="game-info">
                  <p>
                    <strong>Тип:</strong> {game.type}
                  </p>

                  <p>
                    <strong>Возраст:</strong> {game.age_category}
                  </p>

                  <p>
                    <strong>Регион:</strong> {game.region}
                  </p>

                  <p>
                    <strong>Игроков:</strong> {game.players_count}
                  </p>
                </div>

                <div className="card-buttons">
                  <Link to={`/games/${game.id}`}>
                    <button className="btn">Подробнее</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;

