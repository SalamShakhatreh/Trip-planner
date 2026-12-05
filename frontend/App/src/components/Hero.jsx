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
    country: "Turkey",
  },
  {
    name: "Petra",
    subtitle: "The rose-red city",
    image: "/photos/Petra.jpg",
    country: "Jordan",
  },
  {
    name: "Santorini",
    subtitle: "Blue seas and sunsets",
    image: "/photos/Santorini.jpg",
    country: "Greece",
  },
];

const Hero = () => {
  const [countries, setCountries] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchError, setSearchError] = useState("");
  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSearchData = async () => {
      const [countryResult, destinationResult] = await Promise.allSettled([
        axios.get(`${API_URL}/api/countries`),
        axios.get(`${API_URL}/api/destinations?limit=100`),
      ]);

      if (countryResult.status === "fulfilled") {
        setCountries(countryResult.value.data.countries || []);
      }

      if (destinationResult.status === "fulfilled") {
        setDestinations(destinationResult.value.data.destinations || []);
      }

      if (
        countryResult.status === "rejected" &&
        destinationResult.status === "rejected"
      ) {
        setSearchError("Search is temporarily unavailable.");
      }

      setLoading(false);
    };

    fetchSearchData();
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

  const query = searchTerm.trim().toLowerCase();

  const results = [
    ...countries.map((item) => ({
      id: item._id,
      name: item.name,
      type: "Country",
      to: `/countries/${encodeURIComponent(item.name)}`,
    })),
    ...destinations.map((item) => ({
      id: item._id,
      name: item.name,
      type: "City",
      to: `/destinations/${item._id}`,
    })),
  ]
    .filter((item) => (item.name || "").toLowerCase().includes(query))
    .slice(0, 6);

  const featuredPlaces = featuredPlaceConfig.map((place) => {
    const match = destinations.find(
      (item) => item.name?.trim().toLowerCase() === place.name.toLowerCase()
    );

    return {
      ...place,
      to: match ? `/destinations/${match._id}` : `/countries/${place.country}`,
    };
  });

  const openResult = (result) => {
    setSearchTerm(result.name);
    setShowSuggestions(false);
    navigate(result.to);
  };

  const handleSearch = (event) => {
    event.preventDefault();

    if (!query) {
      inputRef.current?.focus();
      return;
    }

    if (results.length > 0) openResult(results[0]);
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
              ref={inputRef}
              placeholder="Search a country or city..."
              aria-label="Search a country or city"
              aria-autocomplete="list"
              aria-expanded={showSuggestions && Boolean(searchTerm.trim())}
              aria-controls="hero-search-results"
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
                id="hero-search-results"
                role="listbox"
                aria-label="Matching places"
              >
                {loading ? (
                  <p className="hero-search-message" role="status">
                    Loading places...
                  </p>
                ) : searchError ? (
                  <p className="hero-search-message" role="status">
                    {searchError}
                  </p>
                ) : results.length > 0 ? (
                  results.map((result) => (
                    <button
                      type="button"
                      className="hero-search-result"
                      key={result.id}
                      role="option"
                      aria-selected="false"
                      onClick={() => openResult(result)}
                    >
                      <span aria-hidden="true">⌖</span>
                      <span>{result.name}</span>
                      <small>{result.type}</small>
                      <span className="result-arrow" aria-hidden="true">
                        →
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="hero-search-message" role="status">
                    No places found. Try another name.
                  </p>
                )}
              </div>
            )}
          </form>
          <Link className="hero-ai-link" to="/plan-trip">
            ✨ Or let AI build your itinerary →
          </Link>
        </div>

        <div className="hero-featured-places">
          {featuredPlaces.map((place) => (
            <Link className="hero-place-card" to={place.to} key={place.name}>
              <img src={place.image} alt={place.name} />
              <span className="hero-place-shade" />
              <span className="hero-place-info">
                <strong>
                  <span aria-hidden="true">⌖</span> {place.name}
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
