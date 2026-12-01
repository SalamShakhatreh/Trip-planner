import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./HeroSearch.css";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://trip-planner-vyu6.onrender.com";

const featuredPlaces = [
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
  const [destinations, setDestinations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [countryError, setCountryError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const fetchCountries = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/countries`);
        if (isMounted) {
          setCountries(response.data.countries || []);
        }
      } catch (error) {
        if (isMounted) {
          setCountryError("Countries are temporarily unavailable.");
        }
      } finally {
        if (isMounted) {
          setLoadingCountries(false);
        }
      }
    };

    const fetchFeaturedDestinations = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/destinations`, {
          params: {
            country: "Turkey",
            limit: 100,
          },
        });

        if (isMounted) {
          setDestinations(response.data.destinations || []);
        }
      } catch (error) {
        if (isMounted) {
          setDestinations([]);
        }
      }
    };

    fetchCountries();
    fetchFeaturedDestinations();

    return () => {
      isMounted = false;
    };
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

  const getFeaturedDestination = (placeName) =>
    destinations.find(
      (destination) =>
        destination.name?.trim().toLowerCase() === placeName.toLowerCase()
    );

  const renderFeaturedPlace = (place) => {
    const destination = getFeaturedDestination(place.name);
    const cardContent = (
      <>
        <img src={place.image} alt={place.name} loading="lazy" />
        <span className="hero-place-shade" />
        <span className="hero-place-info">
          <strong>
            <span>{place.icon}</span> {place.name}
          </strong>
          <small>{place.subtitle}</small>
        </span>
        <span className="hero-place-arrow">➜</span>
      </>
    );

    if (!destination?._id) {
      return (
        <div
          className="hero-place-card"
          key={place.name}
          aria-disabled="true"
          title="Destination details are not available yet"
        >
          {cardContent}
        </div>
      );
    }

    return (
      <Link
        className="hero-place-card"
        to={`/destinations/${destination._id}`}
        key={place.name}
      >
        {cardContent}
      </Link>
    );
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

        <div className="hero-search-wrapper">
          <form className="hero-search-form" onSubmit={handleSearch}>
            <span className="hero-search-icon">⌕</span>
            <input
              type="text"
              value={searchTerm}
              placeholder="Search for destinations..."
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
              ⌕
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
                  <p className="hero-search-message">
                    No countries found. Try another name.
                  </p>
                )}
              </div>
            )}
          </form>
        </div>

        <div className="hero-featured-places">
          {featuredPlaces.map(renderFeaturedPlace)}
        </div>
      </div>
    </section>
  );
};

export default Hero;
