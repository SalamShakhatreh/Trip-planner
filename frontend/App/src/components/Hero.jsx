
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./HeroSearch.css";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://trip-planner-vyu6.onrender.com";

const Hero = () => {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [countryError, setCountryError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/countries`);
        setCountries(response.data.countries || []);
      } catch (error) {
        setCountryError("Countries are temporarily unavailable.");
      } finally {
        setLoadingCountries(false);
      }
    };

    fetchCountries();
  }, []);

  const filteredCountries = countries
    .filter((country) =>
      country.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
    )
    .slice(0, 5);

  const openCountry = (country) => {
    setSearchTerm(country.name);
    setShowSuggestions(false);

    navigate(`/countries/${encodeURIComponent(country.name)}`);
  };

  const handleSearch = (event) => {
    event.preventDefault();

    if (filteredCountries.length > 0) {
      openCountry(filteredCountries[0]);
    }
  };

  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 hero-content">
            <span className="eyebrow">
              YOUR JOURNEY, YOUR WAY
            </span>

            <h1>
              The world is yours
              <span> to explore.</span>
            </h1>

            <p className="hero-description">
              Discover amazing destinations, plan your activities,
              and create a trip that fits your budget and your
              travel style.
            </p>

            <div className="hero-search-wrapper">
              <form className="hero-search-form" onSubmit={handleSearch}>
                <span className="hero-search-icon">⌕</span>

                <input
                  type="text"
                  value={searchTerm}
                  placeholder="Where do you want to go?"
                  aria-label="Search for a country"
                  autoComplete="off"
                  onChange={(event) => {
                    setSearchTerm(event.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                />

                <button
                  type="submit"
                  disabled={
                    !searchTerm.trim() ||
                    filteredCountries.length === 0
                  }
                >
                  Search
                </button>
              </form>

              {showSuggestions && searchTerm.trim() && (
                <div className="hero-search-results">
                  {loadingCountries ? (
                    <p className="hero-search-message">
                      Loading countries...
                    </p>
                  ) : countryError ? (
                    <p className="hero-search-message">
                      {countryError}
                    </p>
                  ) : filteredCountries.length > 0 ? (
                    filteredCountries.map((country) => (
                      <button
                        type="button"
                        className="hero-search-result"
                        key={country._id}
                        onClick={() => openCountry(country)}
                      >
                        <span className="result-location-icon">📍</span>
                        <span>{country.name}</span>
                        <span className="result-arrow">→</span>
                      </button>
                    ))
                  ) : (
                    <p className="hero-search-message">
                      No countries found. Try another name.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="hero-actions">
              <Link
                to="/explore-countries"
                className="btn btn-primary-custom"
              >
                Explore Destinations <span>→</span>
              </Link>

              <a href="#features" className="text-link">
                Discover how it works
              </a>
            </div>

            <div className="hero-note">
              <span className="note-icon">✓</span>
              Your next adventure starts with a plan.
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-image-wrapper">
              <img
                className="hero-image"
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=90"
                alt="Beautiful mountain landscape"
              />

              <div className="floating-card">
                <span className="floating-icon">🧭</span>
                <div>
                  <strong>Your next adventure</strong>
                  <p>Make every day count.</p>
                </div>
              </div>

              <div className="image-label">
                <span>✦</span> Discover somewhere new
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
