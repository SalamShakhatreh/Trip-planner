import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./MyTrips.css";

const API_URL =
  import.meta.env.VITE_API_URL || "https://trip-planner-vyu6.onrender.com";

const filters = [
  ["all", "All"],
  ["planned", "Planned"],
  ["ongoing", "Ongoing"],
  ["completed", "Completed"],
];

const formatDate = (date) => {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const MyTrips = () => {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(Boolean(token));
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!token) return;

    let cancelled = false;

    fetch(`${API_URL}/api/trips?limit=100`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Failed to load your trips.");
        }
        if (!cancelled) setTrips(data.trips || []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Something went wrong.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  const counts = useMemo(() => {
    const result = { all: trips.length };
    trips.forEach((trip) => {
      result[trip.status] = (result[trip.status] || 0) + 1;
    });
    return result;
  }, [trips]);

  const visibleTrips = useMemo(
    () =>
      trips
        .filter((trip) => filter === "all" || trip.status === filter)
        .sort((a, b) => new Date(b.startDate) - new Date(a.startDate)),
    [trips, filter],
  );

  const getDestinationName = (trip) =>
    trip.destination?.name || trip.country?.name || "Unknown destination";

  const getImage = (trip) => trip.destination?.image || trip.country?.image || "";

  const errorMessage = !token ? "Please log in to view your trips." : error;

  return (
    <main className="mt-page">
      <div className="mt-container">
        <nav className="mt-topbar">
          <button
            type="button"
            className="mt-back"
            onClick={() => navigate("/")}
            aria-label="Back to home"
          >
            <span aria-hidden="true">←</span>
            <span className="mt-back-text">Home</span>
          </button>

          <button
            type="button"
            className="mt-new"
            onClick={() => navigate("/plan-trip")}
          >
            + New trip
          </button>
        </nav>

        <header className="mt-heading">
          <span>YOUR TRAVEL COLLECTION</span>
          <h1>My Trips</h1>
          <p>All your saved adventures in one place.</p>
        </header>

        {!loading && !errorMessage && trips.length > 0 && (
          <div className="mt-filters" role="tablist" aria-label="Filter trips">
            {filters.map(([key, label]) => (
              <button
                type="button"
                role="tab"
                aria-selected={filter === key}
                key={key}
                className={filter === key ? "active" : ""}
                onClick={() => setFilter(key)}
              >
                {label}
                <small>{counts[key] || 0}</small>
              </button>
            ))}
          </div>
        )}

        {loading && <div className="mt-message">Loading your trips...</div>}

        {!loading && errorMessage && (
          <div className="mt-error">{errorMessage}</div>
        )}

        {!loading && !errorMessage && trips.length === 0 && (
          <div className="mt-empty">
            <div className="mt-empty-icon" aria-hidden="true">✈</div>
            <h2>No trips yet</h2>
            <p>You haven't saved any trips. Start planning your next adventure.</p>
            <button type="button" className="mt-new" onClick={() => navigate("/plan-trip")}>
              Plan a trip
            </button>
          </div>
        )}

        {!loading && !errorMessage && trips.length > 0 && visibleTrips.length === 0 && (
          <div className="mt-message">No {filter} trips.</div>
        )}

        {!loading && !errorMessage && visibleTrips.length > 0 && (
          <div className="mt-grid">
            {visibleTrips.map((trip) => {
              const image = getImage(trip);

              return (
                <article className="mt-card" key={trip._id}>
                  <Link
                    to={`/trips/${trip._id}`}
                    className="mt-card-media"
                    aria-label={`Open ${trip.title}`}
                  >
                    {image && <img src={image} alt="" loading="lazy" />}
                    <span className={`mt-status ${trip.status}`}>{trip.status}</span>
                  </Link>

                  <div className="mt-card-body">
                    <h2>{trip.title}</h2>
                    <p className="mt-place">
                      <span aria-hidden="true">⌖</span> {getDestinationName(trip)}
                    </p>

                    <dl className="mt-facts">
                      <div>
                        <dt>Start</dt>
                        <dd>{formatDate(trip.startDate)}</dd>
                      </div>
                      <div>
                        <dt>Duration</dt>
                        <dd>{trip.duration} days</dd>
                      </div>
                      <div>
                        <dt>Travelers</dt>
                        <dd>{trip.numberOfPeople}</dd>
                      </div>
                      <div>
                        <dt>Budget</dt>
                        <dd>
                          {trip.budget.toLocaleString()} {trip.currency}
                        </dd>
                      </div>
                    </dl>

                    <Link className="mt-open" to={`/trips/${trip._id}`}>
                      Open trip <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default MyTrips;
