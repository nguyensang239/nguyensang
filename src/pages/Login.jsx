import { useNavigate } from "react-router-dom";
import { useState } from "react";
import HeaderAuth from "../components/HeaderAuth";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email && password) {
      localStorage.setItem("isLogin", "true");
      navigate("/home");
    }
  };

  return (
    <>
      <HeaderAuth />

      <div className="login-container">
        <div className="login-image">
          <img src="/img/shop.jpg" alt="login" />
        </div>

        <div className="login-form">
          <form className="auth-form" onSubmit={handleLogin}>
            <h2>Log in to Exclusive</h2>
            <p>Enter your details below</p>

            <input
              type="email"
              placeholder="Email or Phone Number"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="login-actions">
              <button className="btn">Log in</button>
              <span className="forgot">Forgot Password?</span>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;