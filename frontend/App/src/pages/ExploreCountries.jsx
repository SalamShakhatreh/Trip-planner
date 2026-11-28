
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./ExploreCountries.css";


const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://trip-planner-vyu6.onrender.com";

const ExploreCountries = () => {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/countries`);
        setCountries(response.data.countries || []);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load countries"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((country) =>
    country.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase())
  );

  if (loading) {
    return <p className="text-center">Loading countries...</p>;
  }

  if (error) {
    return <p className="text-center text-danger">{error}</p>;
  }

  return (
    <section className="container py-5 explore-countries-page">
      <button
        type="button"
        className="back-home"
        onClick={() => navigate(-1)}
        aria-label="Go back"
      >
        ←
      </button>

      <div className="section-heading text-center mb-5">
        <span className="eyebrow">EXPLORE THE WORLD</span>
        <h1>Discover Countries</h1>
        <p>
          Choose a country and discover the activities waiting for you.
        </p>
      </div>

      <div className="explore-country-search">
        <span className="explore-country-search-icon">⌕</span>

        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search for a country..."
          aria-label="Search countries"
        />

        {searchTerm && (
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      <div className="explore-country-results-info">
        Showing {filteredCountries.length} of {countries.length} countries
      </div>

      {filteredCountries.length === 0 ? (
        <div className="explore-country-empty">
          <span>⌕</span>
          <h3>No countries found</h3>
          <p>Try searching with another country name.</p>
          <button
            type="button"
            onClick={() => setSearchTerm("")}
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {filteredCountries.map((country) => (
            <div className="col-md-6 col-lg-4" key={country._id}>
              <div className="destination-card h-100">
                <img
                  src={country.image}
                  alt={country.name}
                  className="destination-image"
                />

                <div className="destination-content">
                  <h3>{country.name}</h3>
                  <p>{country.description}</p>

                  <div className="destination-footer">
                    <Link
                      to={`/countries/${encodeURIComponent(country.name)}`}
                    >
                      Explore →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ExploreCountries;
