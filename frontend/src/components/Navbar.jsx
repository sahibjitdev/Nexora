import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./navbar.css";
import logo from "../assets/gemini-svg-2.svg"; // Adjust path if Navbar is in a subfolder

const Navbar = () => {
  const navigate = useNavigate();
  const isAuthenticated = Boolean(localStorage.getItem("userId"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/auth");
  };

  return (
    <nav
      className="navbar navbar-expand-md nexora-navbar sticky-top"
      data-bs-theme="dark"
    >
      <div className="container-xl">
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center gap-2 text-decoration-none py-0"
        >
          <img
            src={logo}
            alt="Nexora Logo"
            className="nexora-nav-logo rounded-circle"
          />
          <span className="fw-semibold fs-5 text-light tracking-tight">
            Nexora
          </span>
        </Link>

        <button
          className="navbar-toggler border-secondary-subtle"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nexoraNavbar"
          aria-controls="nexoraNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="nexoraNavbar">
          <ul className="navbar-nav ms-auto align-items-md-center gap-2 gap-md-3 mt-3 mt-md-0">
            <li className="nav-item">
              <NavLink
                to="/create"
                className={({ isActive }) =>
                  `btn btn-sm nexora-create-btn fw-semibold px-3 ${
                    isActive ? "active" : ""
                  }`
                }
              >
                + Create Repository
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `nav-link px-2 py-1 rounded ${
                    isActive
                      ? "text-light fw-semibold bg-secondary bg-opacity-25"
                      : "text-secondary"
                  }`
                }
              >
                Profile
              </NavLink>
            </li>

            {isAuthenticated && (
              <li className="nav-item">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn btn-sm btn-outline-secondary px-3"
                >
                  Sign out
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
