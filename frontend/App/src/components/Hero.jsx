import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./HeroSearch.css";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://trip-planner-vyu6.onrender.com";

const featuredPlaceConfig = [
  {
    name: "Istanbul",
    subtitle: "Where East meets West",
    image: "/photos/Istanbul.jpg",
    icon: "⌖",
  },
  {
    name: "Trabzon",
    subtitle: "Nature, mountains & serenity",
    image: "/photos/Trabzon.jpg",
    icon: "⌖",
  },
  {
    name: "Cappadocia",
    subtitle: "A dream above the clouds",
    image: "/photos/Capadoccia.jpg",
    icon: "⌖",
  },
];

const Hero = () => {
  const [countries, setCountries] = useState([]);
  const [featuredPlaces, setFeaturedPlaces] = useState(
    featuredPlaceConfig.map((place) => ({ ...place, to: "/countries/Turkey" }))
  );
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

  useEffect(() => {
    const fetchFeaturedPlaces = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/destinations?country=Turkey&limit=100`
        );

        const destinations = response.data.destinations || [];
        const matchedPlaces = featuredPlaceConfig
          .map((place) => {
            const destination = destinations.find(
              (item) =>
                item.name?.trim().toLowerCase() ===
                place.name.trim().toLowerCase()
            );

            return destination
              ? { ...place, to: `/destinations/${destination._id}` }
              : null;
          })
          .filter(Boolean);

        setFeaturedPlaces(
          featuredPlaceConfig.map((place) =>
            matchedPlaces.find((item) => item.name === place.name) || {
              ...place,
              to: "/countries/Turkey",
            }
          )
        );
      } catch (error) {
        setFeaturedPlaces(
          featuredPlaceConfig.map((place) => ({
            ...place,
            to: "/countries/Turkey",
          }))
        );
      }
    };

    fetchFeaturedPlaces();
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
    if (filteredCountries.length > 0) openCountry(filteredCountries[0]);
  };

  return (
    <section className="hero-section" id="home">
      <div className="hero-backdrop" />
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-script">Discover the World <span>〰 ✈</span></div>
          <h1>Find your<br />next <span>journey</span></h1>
          <p className="hero-tagline">Explore. Plan. Travel.</p>
        </div>

        <div className="hero-search-wrapper">
          <form className="hero-search-form" onSubmit={handleSearch}>
            <input
              type="text"
              value={searchTerm}
              placeholder="Search for a country..."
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
              aria-label="Search"
              disabled={!searchTerm.trim() || filteredCountries.length === 0}
            >
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.4" stroke="currentColor" strokeWidth="2" />
                <path d="m15.5 15.5 4.1 4.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            {showSuggestions && searchTerm.trim() && (
              <div className="hero-search-results">
                {loadingCountries ? (
                  <p className="hero-search-message">Loading countries...</p>
                ) : countryError ? (
                  <p className="hero-search-message">{countryError}</p>
                ) : filteredCountries.length > 0 ? (
                  filteredCountries.map((country) => (
                    <button
                      type="button"
                      className="hero-search-result"
                      key={country._id}
                      onClick={() => openCountry(country)}
                    >
                      <span>⌖</span>
                      <span>{country.name}</span>
                      <span className="result-arrow">→</span>
                    </button>
                  ))
                ) : (
                  <p className="hero-search-message">No countries found. Try another name.</p>
                )}
              </div>
            )}
          </form>
        </div>

        <div className="hero-featured-places">
          {featuredPlaces.map((place) => (
            <Link className="hero-place-card" to={place.to} key={place.name}>
              <img src={place.image} alt={place.name} />
              <span className="hero-place-shade" />
              <span className="hero-place-info">
                <strong><span>{place.icon}</span> {place.name}</strong>
                <small>{place.subtitle}</small>
              </span>
              <span className="hero-place-arrow">➜</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
