import { Link } from "react-router-dom";
import "../style.css";
import { useNavigate } from "react-router-dom";


function Navbar({ isAuth, setIsAuth }) {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <h2>Кыргызские игры</h2>

      <div className="nav-links">
        <Link to="/">
          <button className="btn">Главная</button>
        </Link>

        <Link to="/dashboard">
          <button className="btn">Аналитика</button>
        </Link>

        {isAuth ? (
          <button
            className="btn logout-btn"
            onClick={() => {
              localStorage.removeItem("token");
              setIsAuth(false);
              navigate("/admin");
            }}
          >
            Админ панель
          </button>
        ) : (
          <Link to="/login">
            <button className="btn">Войти</button>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
