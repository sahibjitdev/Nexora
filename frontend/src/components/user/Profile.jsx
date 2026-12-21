import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./profile.css";
import Navbar from "../Navbar";
import HeatMapProfile from "./Heatmap";
import { useAuth } from "../../authContext";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

const Profile = () => {
  const navigate = useNavigate();
  const { setCurrentUser } = useAuth();

  const [activeTab, setActiveTab] = useState("overview");
  const [userDetails, setUserDetails] = useState({
    username: "username",
    email: "",
    repositories: [],
    followedUsers: [],
    starRepos: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserDetails = async () => {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE}/userProfile/${userId}`);
        setUserDetails((prev) => ({
          ...prev,
          ...response.data,
        }));
      } catch (err) {
        console.error("Cannot fetch user details:", err);
        setError("Could not load profile details.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setCurrentUser(null);
    navigate("/auth", { replace: true });
  };

  const followersCount = Array.isArray(userDetails.followedUsers)
    ? userDetails.followedUsers.length
    : 10;
  const starredRepos = Array.isArray(userDetails.starRepos)
    ? userDetails.starRepos
    : [];
  const initials = (userDetails.username || "N").slice(0, 2).toUpperCase();

  return (
    <div className="profile-wrapper min-vh-100" data-bs-theme="dark">
      <Navbar />

      <div className="border-bottom border-secondary-subtle bg-dark bg-opacity-50">
        <div className="container-xl">
          <ul className="nav nav-underline py-1" role="tablist">
            <li className="nav-item" role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "overview"}
                className={`nav-link px-3 ${
                  activeTab === "overview"
                    ? "active text-light"
                    : "text-secondary"
                }`}
                onClick={() => setActiveTab("overview")}
              >
                Overview
              </button>
            </li>

            <li className="nav-item" role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "starred"}
                className={`nav-link px-3 d-inline-flex align-items-center gap-2 ${
                  activeTab === "starred"
                    ? "active text-light"
                    : "text-secondary"
                }`}
                onClick={() => setActiveTab("starred")}
              >
                <span>Starred Repositories</span>
                <span className="badge rounded-pill text-bg-secondary">
                  {starredRepos.length}
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-xl py-4">
        {error && (
          <div className="alert alert-danger py-2 px-3 small mb-4" role="alert">
            {error}
          </div>
        )}

        <div className="row g-4 align-items-start">
          <aside className="col-12 col-md-4 col-lg-3">
            <div className="card profile-card p-4 text-center">
              <div className="profile-avatar mx-auto mb-3 d-flex align-items-center justify-content-center fw-bold fs-3">
                {initials}
              </div>

              <h3 className="h5 fw-semibold text-light mb-1">
                {loading ? "Loading..." : userDetails.username}
              </h3>
              {userDetails.email && (
                <p className="small text-secondary mb-3 text-break">
                  {userDetails.email}
                </p>
              )}

              <button
                type="button"
                className="btn btn-outline-secondary w-100 mb-3"
              >
                Follow
              </button>

              <div className="d-flex justify-content-center gap-3 small text-secondary border-top border-secondary-subtle pt-3">
                <span>
                  <strong className="text-light">{followersCount}</strong>{" "}
                  Followers
                </span>
                <span>·</span>
                <span>
                  <strong className="text-light">3</strong> Following
                </span>
              </div>
            </div>
          </aside>

          <main className="col-12 col-md-8 col-lg-9">
            {activeTab === "overview" ? (
              <div className="card profile-card p-4">
                <div className="mb-3">
                  <h4 className="h5 fw-semibold mb-1">Contribution Activity</h4>
                  <p className="small text-secondary mb-0">
                    Your Nexora commit &amp; activity heatmap
                  </p>
                </div>
                <div className="heat-map-section overflow-auto">
                  <HeatMapProfile />
                </div>
              </div>
            ) : (
              <div className="card profile-card p-4">
                <h4 className="h5 fw-semibold mb-3">Starred Repositories</h4>
                {starredRepos.length === 0 ? (
                  <p className="text-secondary small mb-0">
                    No starred repositories yet.
                  </p>
                ) : (
                  <div className="row g-3">
                    {starredRepos.map((repo, idx) => (
                      <div
                        key={repo._id || repo || idx}
                        className="col-12 col-xl-6"
                      >
                        <div className="card profile-subcard p-3 h-100">
                          <h5 className="h6 text-info mb-1">
                            {repo.name || String(repo)}
                          </h5>
                          <p className="small text-secondary mb-0">
                            {repo.description || "Starred on Nexora."}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>

      <button
        type="button"
        onClick={handleLogout}
        id="logout"
        className="btn btn-danger px-4 py-2 shadow"
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
