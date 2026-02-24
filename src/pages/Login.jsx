import { useState } from "react";
import { loginUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // TEMP MOCK LOGIN
    if (email === "admin@scms.com") {
      localStorage.setItem("token", "mock-token");
      localStorage.setItem("role", "ADMIN");
      navigate("/admin");
    } else if (email === "user@scms.com") {
      localStorage.setItem("token", "mock-token");
      localStorage.setItem("role", "USER");
      navigate("/dashboard");
    } else {
      alert("Use admin@scms.com or user@scms.com");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="primary">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
