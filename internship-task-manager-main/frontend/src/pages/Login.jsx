import { useState, useEffect, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../auth/AuthContext";
import api from "../api/api";
import "../styles/auth.css";

export default function Login() {
  useEffect(() => {
    document.title = "Login - Task Manager";
  }, []);

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!email || !password) {
        setError("Email and password are required");
        setLoading(false);
        return;
      }

      const res = await api.post("/auth/login", {
        email: email.trim(),
        password
      });

      const authData = res.data?.data || res.data;
      const { token, user } = authData || {};

      if (!token || !user) {
        throw new Error("Login response is missing token or user data");
      }
      
      // Store in context and localStorage
      login(token, user);
      localStorage.setItem("userEmail", user.email || email.trim());

      navigate("/tasks");
    } catch (err) {
      console.error("Login error:", err);
      const errorMsg = err.response?.data?.message || "Invalid email or password";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-box">
      <h2>Login to Task Manager</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <div className="link">
        <p>Don't have an account? <Link to="/signup">Sign up here</Link></p>
      </div>
    </div>
  );
}
