import { useNavigate } from "react-router-dom";
import { useState } from "react";
import HeaderAuth from "../components/HeaderAuth";   // thêm dòng này


const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Đăng ký thành công!");
    navigate("/login"); // chuyển sang login
  };

  return (
    <>
      {/* HEADER */}
      <HeaderAuth />

      <div className="auth-container">
        <div className="auth-image">
          <img src="/img/register.png" alt="register" />
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Create an account</h2>
          <p>Enter your details below</p>

          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email or Phone Number"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn">
            Create Account
          </button>

          <button type="button" className="btn google">
            Sign up with Google
          </button>

          <p>
            Already have account?{" "}
            <span onClick={() => navigate("/login")}>Log in</span>
          </p>
        </form>
      </div>
    </>
  );
};

export default Register;