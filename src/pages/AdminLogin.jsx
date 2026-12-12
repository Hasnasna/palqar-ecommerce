
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo admin credentials
    if (
      email === "admin@zivo.com" &&
      password === "admin123"
    ) {
      localStorage.setItem("adminLoggedIn", "true");
      navigate("/admin");
    } else {
      setError("Invalid email or password!");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        <h1>ZIVO</h1>
        <span className="admin-label">ADMIN PORTAL</span>

        <h2>Welcome Back!</h2>
        <p>Login to manage your store.</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="admin-error">{error}</p>
          )}

          <button type="submit">
            Login to Dashboard
          </button>

        </form>

        <p className="admin-footer">
          ZIVO E-commerce Management
        </p>

      </div>
    </div>
  );
}

export default AdminLogin;
