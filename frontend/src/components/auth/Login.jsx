import React, { useState } from "react";
import { useAuth } from "../../authContext";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/gemini-svg-2.svg";
import { API_BASE_URL } from "../../config/api";
import "./Auth.css";

const EyeIcon = ({ open }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {open ? (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ) : (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    )}
  </svg>
);

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { setCurrentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Invalid email or password.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.userId);
      setCurrentUser(data.userId);
      navigate("/");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="auth-wrapper d-flex flex-column align-items-center justify-content-center px-3 py-4"
      data-bs-theme="dark"
    >
      <div className="auth-container">
        <div className="text-center mb-3">
          <img src={logo} alt="Logo" className="auth-logo mb-3" />
          <h1 className="h4 fw-light mb-1">Sign in</h1>
          <p className="text-secondary small mb-0">
            Welcome back! Enter your details to continue.
          </p>
        </div>

        <div className="card auth-card rounded-3 mb-3">
          <div className="card-body p-4">
            <form onSubmit={handleLogin} noValidate>
              {error && (
                <div
                  className="alert alert-danger py-2 px-3 small"
                  role="alert"
                >
                  {error}
                </div>
              )}

              <div className="mb-3">
                <label
                  htmlFor="login-email"
                  className="form-label small fw-medium"
                >
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  className="form-control auth-input"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                />
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label
                    htmlFor="login-password"
                    className="form-label small fw-medium mb-0"
                  >
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="small text-decoration-none"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="input-group">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    className="form-control auth-input"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-success auth-btn-success w-100 fw-semibold d-flex align-items-center justify-content-center gap-2"
                disabled={loading}
              >
                {loading && (
                  <span
                    className="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  />
                )}
                <span>{loading ? "Signing in..." : "Sign in"}</span>
              </button>
            </form>
          </div>
        </div>

        <div className="card auth-card-secondary rounded-3 text-center">
          <div className="card-body py-3 small">
            New here?{" "}
            <Link to="/signup" className="text-decoration-none fw-medium">
              Create an account
            </Link>
          </div>
        </div>

        <footer className="d-flex justify-content-center gap-3 mt-4 small text-secondary">
          <a href="#terms" className="text-secondary text-decoration-none">
            Terms
          </a>
          <a href="#privacy" className="text-secondary text-decoration-none">
            Privacy
          </a>
          <a href="#security" className="text-secondary text-decoration-none">
            Security
          </a>
        </footer>
      </div>
    </div>
  );
};

export default Login;
