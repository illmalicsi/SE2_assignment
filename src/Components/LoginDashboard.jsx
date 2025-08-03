import React, { useState } from "react";
import "./LoginDashboard.css";

const LoginDashboard = ({ onSwitchToSignUp, onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
        if (onLoginSuccess) onLoginSuccess();
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("Network error");
    }
    setLoading(false);
  };

  return (
    <div className="login-dashboard-container">
      <div className="login-card">
        <div className="login-logo">
          {/* Simple lock icon SVG */}
          <svg viewBox="0 0 24 24" fill="none">
            <rect
              x="5"
              y="11"
              width="14"
              height="8"
              rx="3"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M7 11V7a5 5 0 0 1 10 0v4"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>
        <h2>Login</h2>
        <div className="login-subtitle">
          Welcome back! Please enter your credentials to continue.
        </div>
        <form className="login-form" onSubmit={handleSubmit} autoComplete="off">
          <div className="login-form-input-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
              autoComplete="username"
            />
          </div>
          <div className="login-form-input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>
          <button
            type="submit"
            className="login-form-submit"
            disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        {error && <div className="login-feedback error">{error}</div>}
        {success && (
          <div className="login-feedback success">Login successful!</div>
        )}
        <div style={{ marginTop: 12, textAlign: "center" }}>
          Don&apos;t have an account?{" "}
          <button
            type="button"
            style={{
              color: "#6366f1",
              background: "none",
              border: "none",
              cursor: "pointer",
              textDecoration: "underline",
              fontSize: "1em",
            }}
            onClick={onSwitchToSignUp}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginDashboard;
