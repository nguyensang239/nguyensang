import { useNavigate } from "react-router-dom";
import "./Header.css";

const HeaderAuth = () => {

  const navigate = useNavigate();

  return (
    <header className="header">

      <div className="logo">Exclusive</div>

      <nav className="nav">

        <a onClick={() => navigate("/login")}>Home</a>

        <a>Contact</a>

        <a>About</a>

        <a onClick={() => navigate("/signup")}>Sign Up</a>

      </nav>

      <div className="header-right">

        <div className="search">
          <input placeholder="What are you looking for?" />
          <span>🔍</span>
        </div>

      </div>

    </header>
  );
};

export default HeaderAuth;