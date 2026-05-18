import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../style.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    fetch("http://127.0.0.1:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.token) {
          localStorage.setItem("token", data.token);

          navigate("/admin");
          window.location.reload();
        } else {
          alert("Неверный логин или пароль");
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="container">
      <h1 className="title">Вход администратора</h1>

      <div className="form">
        <input
          className="input"
          type="text"
          placeholder="Логин"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="input"
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn login-btn" onClick={handleLogin}>
          Войти
        </button>
      </div>
    </div>
  );
}

export default Login;
