import React, { useState, useEffect } from "react";
import "./dashboard.css";
import Navbar from "../Navbar";
import { API_BASE_URL } from "../../config/api";

const Dashboard = () => {
  const [repositories, setRepositories] = useState([]);
  const [suggestedRepositories, setSuggestedRepositories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loadingRepos, setLoadingRepos] = useState(true);
  const [loadingSuggested, setLoadingSuggested] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    const fetchRepositories = async () => {
      if (!userId) {
        setLoadingRepos(false);
        return;
      }

      try {
        setLoadingRepos(true);
        const response = await fetch(
          `${API_BASE_URL}/repo/user/${userId}`,
        );
        if (!response.ok) {
          throw new Error(`Failed to load repositories (${response.status})`);
        }
        const data = await response.json();
        setRepositories(
          Array.isArray(data.repositories) ? data.repositories : [],
        );
      } catch (err) {
        console.error("Error while fetching repositories:", err);
        setError("Could not load your repositories.");
      } finally {
        setLoadingRepos(false);
      }
    };

    const fetchSuggestedRepositories = async () => {
      try {
        setLoadingSuggested(true);
        const response = await fetch(`${API_BASE_URL}/repo/all`);
        if (!response.ok) {
          throw new Error(
            `Failed to load suggested repos (${response.status})`,
          );
        }
        const data = await response.json();
        const list = Array.isArray(data) ? data : data.repositories || [];
        setSuggestedRepositories(list);
      } catch (err) {
        console.error("Error while fetching suggested repositories:", err);
      } finally {
        setLoadingSuggested(false);
      }
    };

    fetchRepositories();
    fetchSuggestedRepositories();
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRepositories = normalizedQuery
    ? repositories.filter(
        (repo) =>
          repo.name?.toLowerCase().includes(normalizedQuery) ||
          repo.description?.toLowerCase().includes(normalizedQuery),
      )
    : repositories;

  const events = [
    { id: 1, title: "Tech Conference", date: "Dec 15" },
    { id: 2, title: "Developer Meetup", date: "Dec 25" },
    { id: 3, title: "React Summit", date: "Jan 5" },
  ];

  return (
    <div className="dashboard-wrapper min-vh-100" data-bs-theme="dark">
      <Navbar />

      <div className="container-xl py-4">
        <div className="row g-4 align-items-start">
          {/* Left Sidebar: Suggested Repositories */}
          <aside className="col-12 col-lg-3">
            <div className="card dashboard-card">
              <div className="card-header d-flex justify-content-between align-items-center bg-transparent border-secondary-subtle">
                <h3 className="h6 fw-semibold mb-0">Suggested Repositories</h3>
                <span className="badge rounded-pill text-bg-secondary">
                  {suggestedRepositories.length}
                </span>
              </div>
              <div className="card-body">
                {loadingSuggested ? (
                  <div className="d-flex align-items-center gap-2 text-secondary small">
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    />
                    <span>Loading suggestions...</span>
                  </div>
                ) : suggestedRepositories.length === 0 ? (
                  <p className="text-secondary small mb-0">
                    No suggested repositories yet.
                  </p>
                ) : (
                  <div className="d-flex flex-column gap-2">
                    {suggestedRepositories.map((repo) => (
                      <article
                        key={repo._id}
                        className="card dashboard-subcard p-3"
                      >
                        <h4 className="h6 fw-semibold text-info mb-1">
                          {repo.name}
                        </h4>
                        <p className="small text-secondary mb-0">
                          {repo.description || "No description provided."}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Center Column: Your Repositories */}
          <main className="col-12 col-lg-6">
            <div className="card dashboard-card">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                  <div>
                    <h2 className="h4 fw-semibold mb-1">Your Repositories</h2>
                    <p className="text-secondary small mb-0">
                      Manage and search your Nexora projects
                    </p>
                  </div>
                  <span className="badge rounded-pill text-bg-secondary">
                    {filteredRepositories.length}
                  </span>
                </div>

                <div className="input-group mb-3">
                  <input
                    type="text"
                    className="form-control dashboard-input"
                    value={searchQuery}
                    placeholder="Search repositories by name or description..."
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                    >
                      ×
                    </button>
                  )}
                </div>

                {error && (
                  <div
                    className="alert alert-danger py-2 px-3 small"
                    role="alert"
                  >
                    {error}
                  </div>
                )}

                {loadingRepos ? (
                  <div className="d-flex align-items-center gap-2 text-secondary small">
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    />
                    <span>Loading your repositories...</span>
                  </div>
                ) : filteredRepositories.length === 0 ? (
                  <p className="text-secondary small mb-0">
                    {searchQuery
                      ? `No repositories match "${searchQuery}".`
                      : "You don't have any repositories yet."}
                  </p>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {filteredRepositories.map((repo) => (
                      <article
                        key={repo._id}
                        className="card dashboard-subcard p-3"
                      >
                        <h4 className="h6 fw-semibold text-info mb-1">
                          {repo.name}
                        </h4>
                        <p className="small text-secondary mb-0">
                          {repo.description || "No description provided."}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </main>

          {/* Right Sidebar: Upcoming Events */}
          <aside className="col-12 col-lg-3">
            <div className="card dashboard-card">
              <div className="card-header bg-transparent border-secondary-subtle">
                <h3 className="h6 fw-semibold mb-0">Upcoming Events</h3>
              </div>
              <div className="card-body">
                <ul className="list-group list-group-flush">
                  {events.map((event) => (
                    <li
                      key={event.id}
                      className="list-group-item dashboard-event-item px-2 py-3 d-flex align-items-start gap-2"
                    >
                      <span className="dashboard-event-dot mt-2 flex-shrink-0" />
                      <div>
                        <div className="small fw-medium">{event.title}</div>
                        <small className="text-secondary">{event.date}</small>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
