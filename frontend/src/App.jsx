import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import GameDetails from "./pages/GameDetails";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const isAuth = !!localStorage.getItem("token");

  return (
    <BrowserRouter>
    <Navbar isAuth={isAuth} setIsAuth={() => {}} />
      <Routes>
        {/* Главная */}
        <Route path="/" element={<Home />} />

        {/* Подробнее */}
        <Route path="/games/:id" element={<GameDetails />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Admin */}
        <Route
          path="/admin"
          element={isAuth ? <Admin /> : <Navigate to="/login" />}
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
