import { useState } from "react";
import "./SignUp.css";
import { apiFetch } from "./api";

function Login({ onAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      onAuth(await apiFetch("/api/auth/login", { body: { email, password } }));
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="su-card">
      <h2>Log in</h2>
      <p className="su-sub">Welcome back to MyStore.</p>
      <form onSubmit={handleSubmit} className="su-form">
        <label htmlFor="login-email">Email</label>
        <input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label htmlFor="login-password">Password</label>
        <input id="login-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        {error && <p className="su-error">{error}</p>}

        <button type="submit" className="su-submit" disabled={loading}>
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>
    </div>
  );
}

export default Login;
