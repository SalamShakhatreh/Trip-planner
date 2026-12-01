import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./HeroSearch.css";
import "./HeroLayout.css";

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
  const searchRef = useRef(null);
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

  useEffect(() => {
    const closeSuggestions = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("pointerdown", closeSuggestions);
    return () => {
      document.removeEventListener("pointerdown", closeSuggestions);
    };
  }, []);

  const filteredCountries = countries
    .filter((country) =>
      (country.name || "").toLowerCase().includes(searchTerm.trim().toLowerCase())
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
          <div className="hero-script">
            Discover the World <span>〰 ✈</span>
          </div>
          <h1>
            Find your
            <br />
            next <span>journey</span>
          </h1>
          <p className="hero-tagline">Explore. Plan. Travel.</p>
        </div>

        <div className="hero-search-wrapper" ref={searchRef}>
          <form className="hero-search-form" onSubmit={handleSearch}>
            <input
              type="text"
              value={searchTerm}
              placeholder="Search for a country..."
              aria-label="Search for a country"
              aria-autocomplete="list"
              aria-expanded={showSuggestions && Boolean(searchTerm.trim())}
              aria-controls="country-search-results"
              autoComplete="off"
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setShowSuggestions(false);
              }}
            />
            <button
              type="submit"
              aria-label="Search"
              disabled={!searchTerm.trim() || filteredCountries.length === 0}
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="10.8"
                  cy="10.8"
                  r="6.4"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="m15.5 15.5 4.1 4.1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {showSuggestions && searchTerm.trim() && (
              <div
                className="hero-search-results"
                id="country-search-results"
                role="listbox"
                aria-label="Matching countries"
              >
                {loadingCountries ? (
                  <p className="hero-search-message" role="status">
                    Loading countries...
                  </p>
                ) : countryError ? (
                  <p className="hero-search-message" role="status">
                    {countryError}
                  </p>
                ) : filteredCountries.length > 0 ? (
                  filteredCountries.map((country) => (
                    <button
                      type="button"
                      className="hero-search-result"
                      key={country._id}
                      role="option"
                      aria-selected="false"
                      onClick={() => openCountry(country)}
                    >
                      <span aria-hidden="true">⌖</span>
                      <span>{country.name}</span>
                      <span className="result-arrow" aria-hidden="true">
                        →
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="hero-search-message" role="status">
                    No countries found. Try another name.
                  </p>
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
                <strong>
                  <span aria-hidden="true">{place.icon}</span> {place.name}
                </strong>
                <small>{place.subtitle}</small>
              </span>
              <span className="hero-place-arrow" aria-hidden="true">
                ➜
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
