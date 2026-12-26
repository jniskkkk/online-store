import { useState } from "react";
import "./SignUp.css";
import { apiFetch } from "./api";

function SignUp({ onAuth }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError("");

    try {
      const data = await apiFetch("/api/auth/register", {
        body: { name: form.name, email: form.email, password: form.password },
      });
      onAuth(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="su-card">
      <h2>Create your account</h2>
      <p className="su-sub">Join MyStore to save your favourites and orders.</p>
      <form onSubmit={handleSubmit} className="su-form">
        <label htmlFor="name">Full name</label>
        <input id="name" name="name" type="text" placeholder="Your name" value={form.name} onChange={handleChange} required />

        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />

        <label htmlFor="password">Password</label>
        <div className="su-password">
          <input id="password" name="password" type={showPassword ? "text" : "password"} placeholder="At least 8 characters" value={form.password} onChange={handleChange} required />
          <button type="button" className="su-toggle" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <label htmlFor="confirm">Confirm password</label>
        <input id="confirm" name="confirm" type={showPassword ? "text" : "password"} placeholder="Re-enter your password" value={form.confirm} onChange={handleChange} required />

        {error && <p className="su-error">{error}</p>}

        <button type="submit" className="su-submit">Sign Up</button>
      </form>
    </div>
  );
}

export default SignUp;