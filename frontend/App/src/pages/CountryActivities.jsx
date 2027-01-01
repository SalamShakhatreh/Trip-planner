import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./CountryActivities.css";

const API_URL =
  import.meta.env.VITE_API_URL || "https://trip-planner-vyu6.onrender.com";

const categoryStyles = {
  Adventure: { icon: "⛰️", color: "#b45309" },
  Culture: { icon: "🏛️", color: "#7c3aed" },
  Nature: { icon: "🌿", color: "#15803d" },
  Food: { icon: "🍽️", color: "#be123c" },
  History: { icon: "🏺", color: "#92400e" },
  Entertainment: { icon: "🎭", color: "#1d4ed8" },
  Relaxation: { icon: "🌸", color: "#0f766e" },
};

const fallbackStyle = { icon: "✨", color: "#475569" };

const ActivitiesList = ({ countryName }) => {
  const navigate = useNavigate();
  const [activities, setActivities] = useState([]);
  const [category, setCategory] = useState("All");
  const [openId, setOpenId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    axios
      .get(`${API_URL}/api/activities?country=${encodeURIComponent(countryName)}`)
      .then((response) => {
        if (!cancelled) setActivities(response.data.activities || []);
      })
      .catch((requestError) => {
        if (!cancelled) {
          setError(
            requestError.response?.data?.message || "Failed to load activities",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [countryName]);

  if (loading) {
    return <div className="ca-status">Discovering experiences...</div>;
  }

  if (error) {
    return (
      <div className="ca-status">
        <p>{error}</p>
        <button type="button" className="ca-button" onClick={() => navigate(-1)}>
          Go back
        </button>
      </div>
    );
  }

  const categories = [...new Set(activities.map((item) => item.category))];
  const visible =
    category === "All"
      ? activities
      : activities.filter((item) => item.category === category);

  return (
    <main className="ca-page">
      <div className="ca-container">
        <button
          type="button"
          className="ca-back"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          ←
        </button>

        <header className="ca-header">
          <span className="ca-eyebrow">THINGS TO DO</span>
          <h1>Experiences in {countryName}</h1>
          <p>
            {activities.length} {activities.length === 1 ? "idea" : "ideas"} to
            build your days around.
          </p>
        </header>

        {categories.length > 1 && (
          <div className="ca-filters">
            {["All", ...categories].map((item) => (
              <button
                type="button"
                key={item}
                className={item === category ? "active" : ""}
                aria-pressed={item === category}
                onClick={() => setCategory(item)}
              >
                {item !== "All" && (
                  <span aria-hidden="true">
                    {(categoryStyles[item] || fallbackStyle).icon}
                  </span>
                )}
                {item}
              </button>
            ))}
          </div>
        )}

        {activities.length === 0 ? (
          <div className="ca-empty">
            <h2>No activities yet</h2>
            <p>We are preparing experiences for {countryName}.</p>
          </div>
        ) : (
          <div className="ca-grid">
            {visible.map((activity) => {
              const style = categoryStyles[activity.category] || fallbackStyle;
              const open = openId === activity._id;

              return (
                <article
                  className="ca-card"
                  key={activity._id}
                  style={{ "--accent": style.color }}
                >
                  <span className="ca-category">
                    <span aria-hidden="true">{style.icon}</span>
                    {activity.category}
                  </span>
                  <h2>{activity.name}</h2>
                  <p>{activity.description}</p>

                  {activity.highlights?.length > 0 && (
                    <div className="ca-tags">
                      {activity.highlights.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  )}

                  {activity.bestTimeToVisit && (
                    <p className="ca-time">
                      <span aria-hidden="true">☀️</span> Best time:{" "}
                      {activity.bestTimeToVisit}
                    </p>
                  )}

                  {activity.whatToExpect?.length > 0 && (
                    <>
                      <button
                        type="button"
                        className="ca-toggle"
                        aria-expanded={open}
                        onClick={() => setOpenId(open ? null : activity._id)}
                      >
                        {open ? "Hide details −" : "What to expect +"}
                      </button>
                      {open && (
                        <ul>
                          {activity.whatToExpect.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </article>
              );
            })}
          </div>
        )}

        <section className="ca-cta">
          <div>
            <h2>Turn these into a daily plan</h2>
            <p>Tell us your dates and budget for {countryName}.</p>
          </div>
          <Link to={`/plan-trip?destination=${encodeURIComponent(countryName)}`}>
            Plan a trip ✈
          </Link>
        </section>
      </div>
    </main>
  );
};

const CountryActivities = () => {
  const { countryName } = useParams();
  return <ActivitiesList key={countryName} countryName={countryName} />;
};

export default CountryActivities;
