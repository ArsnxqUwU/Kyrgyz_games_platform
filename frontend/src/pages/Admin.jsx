import { useEffect, useState } from "react";

import "../style.css";

function Admin() {
  const [games, setGames] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState([]);
  const [ageCategory, setAgeCategory] = useState("");
  const [region, setRegion] = useState([]);
  const [playersCount, setPlayersCount] = useState("");
  const [rules, setRules] = useState("");
  const [history, setHistory] = useState("");
  const [inventory, setInventory] = useState("");

  const [image, setImage] = useState(null);
  const [gameImage, setGameImage] = useState("");

  const [editId, setEditId] = useState(null);

  const fetchGames = () => {
    fetch("http://127.0.0.1:5000/games")
      .then((res) => res.json())
      .then((data) => setGames(data));
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const uploadImage = async () => {
    if (!image) return "";

    const formData = new FormData();

    formData.append("image", image);

    const response = await fetch("http://127.0.0.1:5000/upload", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    return data.filename;
  };

  const addGame = async () => {
    const imageName = await uploadImage();

    fetch("http://127.0.0.1:5000/games", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        description,
        type: type.join(", "),
        age_category: ageCategory,
        region: region.join(", "),
        players_count: playersCount,
        rules,
        history,
        inventory,
        image: imageName,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        fetchGames();
      });
  };

  const deleteGame = (id) => {
    fetch(`http://127.0.0.1:5000/games/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        fetchGames();
      });
  };

  const startEdit = (game) => {
    setEditId(game.id);

    setName(game.name);

    setDescription(game.description);

    setType(game.type.split(", "));

    setAgeCategory(game.age_category);

    setRegion(game.region.split(", "));

    setPlayersCount(game.players_count);

    setRules(game.rules);

    setHistory(game.history);

    setInventory(game.inventory);

    setGameImage(game.image);

    // Скролл наверх

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const updateGame = async () => {
    let imageName = gameImage;

    if (image) {
      imageName = await uploadImage();
    }

    fetch(`http://127.0.0.1:5000/games/${editId}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        description,
        type: type.join(", "),
        age_category: ageCategory,
        region: region.join(", "),
        players_count: playersCount,
        rules,
        history,
        inventory,
        image: imageName,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        setEditId(null);

        fetchGames();
      });
  };

  const toggleType = (gameType) => {
    if (type.includes(gameType)) {
      setType(type.filter((item) => item !== gameType));
    } else {
      setType([...type, gameType]);
    }
  };

  const toggleRegion = (gameRegion) => {
    if (region.includes(gameRegion)) {
      setRegion(region.filter((item) => item !== gameRegion));
    } else {
      setRegion([...region, gameRegion]);
    }
  };

  const cancelEdit = () => {
    setEditId(null);

    setName("");

    setDescription("");

    setType([]);

    setAgeCategory("");

    setRegion([]);

    setPlayersCount("");

    setRules("");

    setHistory("");

    setInventory("");

    setImage(null);

    setGameImage("");
  };

  return (
    <div className="container">
      <h1 className="title">Админ панель</h1>

      <div className="form">
        <input
          className="input"
          type="text"
          placeholder="Название игры"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          className="input"
          placeholder="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="types-container">
          <h2>Тип игры</h2>

          {[
            "Настольная",
            "Подвижная",
            "Конная",
            "Интеллектуальная",
            "Борьба",
            "Стратегическая",
            "Командная",
            "Спортивная",
            "Детская",
            "Праздничная",
          ].map((gameType) => (
            <div
              key={gameType}
              className={
                type.includes(gameType) ? "type-card active" : "type-card"
              }
              onClick={() => toggleType(gameType)}
            >
              {gameType}
            </div>
          ))}
        </div>

        <div className="types-container">
          <h2>Регион</h2>

          {[
            "Чуй",
            "Ош",
            "Нарын",
            "Иссык-Куль",
            "Талас",
            "Джалал-Абад",
            "Баткен",
          ].map((gameRegion) => (
            <div
              key={gameRegion}
              className={
                region.includes(gameRegion) ? "type-card active" : "type-card"
              }
              onClick={() => toggleRegion(gameRegion)}
            >
              {gameRegion}
            </div>
          ))}
        </div>

        <input
          className="input"
          type="text"
          placeholder="Возраст"
          value={ageCategory}
          onChange={(e) => setAgeCategory(e.target.value)}
        />

        <input
          className="input"
          type="number"
          placeholder="Количество игроков"
          value={playersCount}
          onChange={(e) => setPlayersCount(e.target.value)}
        />

        <textarea
          className="input"
          placeholder="Правила"
          value={rules}
          onChange={(e) => setRules(e.target.value)}
        />

        <textarea
          className="input"
          placeholder="История"
          value={history}
          onChange={(e) => setHistory(e.target.value)}
        />

        <textarea
          className="input"
          placeholder="Инвентарь"
          value={inventory}
          onChange={(e) => setInventory(e.target.value)}
        />

        <input
          className="input"
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        {editId ? (
          <div className="card-buttons">
            <button className="btn edit-btn" onClick={updateGame}>
              Сохранить
            </button>

            <button className="btn delete-btn" onClick={cancelEdit}>
              Отмена
            </button>
          </div>
        ) : (
          <button className="btn" onClick={addGame}>
            Добавить
          </button>
        )}
      </div>

      <div className="games-grid">
        {games.map((game) => (
          <div className="game-card" key={game.id}>
            <img
              className="game-image"
              src={`http://127.0.0.1:5000/uploads/${game.image}`}
              alt={game.name}
            />

            <div className="game-content">
              <h2>{game.name}</h2>

              <div className="card-buttons">
                <button
                  className="btn delete-btn"
                  onClick={() => deleteGame(game.id)}
                >
                  Удалить
                </button>

                <button
                  className="btn edit-btn"
                  onClick={() => startEdit(game)}
                >
                  Редактировать
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
