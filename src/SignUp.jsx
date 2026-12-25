import { useState } from "react";
import "./SignUp.css";

function SignUp() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);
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
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error);
      localStorage.setItem("token", data.token);
      setSuccess(true);
      setForm({ name: "", email: "", password: "", confirm: "" });
    } catch {
      setError("Can't reach the server. Is it running?");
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
        {success && <p className="su-success">Account created successfully!</p>}

        <button type="submit" className="su-submit">Sign Up</button>
      </form>
    </div>
  );
}

export default SignUp;