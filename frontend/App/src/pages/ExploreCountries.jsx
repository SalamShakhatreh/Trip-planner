import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import "./ExploreCountries.css";

const API_URL =
  import.meta.env.VITE_API_URL || "https://trip-planner-vyu6.onrender.com";

const PLACEHOLDER = "/photos/placeholder.svg";

const regions = [
  "Middle East",
  "Europe",
  "Asia",
  "Africa",
  "Americas",
  "Oceania",
];

const sorts = [
  ["name", "A to Z"],
  ["popular", "Most destinations"],
];

const useDebounced = (value, delay = 200) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};

const useFallbackImage = () => (event) => {
  if (!event.currentTarget.src.endsWith(PLACEHOLDER)) {
    event.currentTarget.src = PLACEHOLDER;
  }
};

const Flag = ({ code }) => {
  const [hidden, setHidden] = useState(false);

  if (!code || hidden) return null;

  return (
    <img
      className="ex-flag"
      src={`https://flagcdn.com/w40/${code.toLowerCase()}.png`}
      alt=""
      width="22"
      height="16"
      onError={() => setHidden(true)}
    />
  );
};

const ExploreCountries = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [countries, setCountries] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  const query = searchParams.get("q") || "";
  const region = searchParams.get("region") || "";
  const sort = searchParams.get("sort") === "popular" ? "popular" : "name";

  const [searchInput, setSearchInput] = useState(query);
  const debouncedSearch = useDebounced(searchInput);
  const onImageError = useFallbackImage();

  const updateParams = useCallback(
    (changes) => {
      const next = new URLSearchParams(searchParams);
      Object.entries(changes).forEach(([key, value]) => {
        if (value) next.set(key, value);
        else next.delete(key);
      });
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  useEffect(() => {
    if (debouncedSearch.trim() !== query) {
      updateParams({ q: debouncedSearch.trim() });
    }
  }, [debouncedSearch, query, updateParams]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const countryResponse = await axios.get(`${API_URL}/api/countries`);
        if (cancelled) return;
        setCountries(countryResponse.data.countries || []);
        setError("");
        setLoading(false);

        const collected = [];
        let page = 1;
        let totalPages = 1;

        while (page <= totalPages) {
          const response = await axios.get(`${API_URL}/api/destinations`, {
            params: { limit: 100, page },
          });
          collected.push(...(response.data.destinations || []));
          totalPages = response.data.totalPages || 1;
          page += 1;
        }

        if (!cancelled) setDestinations(collected);
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || "Failed to load countries");
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [reload]);

  const citiesByCountry = useMemo(() => {
    const map = new Map();
    destinations.forEach((destination) => {
      const id = destination.country?._id;
      if (!id) return;
      if (!map.has(id)) map.set(id, []);
      map.get(id).push(destination);
    });
    return map;
  }, [destinations]);

  const regionCounts = useMemo(() => {
    const counts = {};
    countries.forEach((country) => {
      if (country.region) counts[country.region] = (counts[country.region] || 0) + 1;
    });
    return counts;
  }, [countries]);

  const term = query.trim().toLowerCase();

  const matchingCities = useMemo(() => {
    if (!term) return [];
    return destinations
      .filter((destination) => destination.name.toLowerCase().includes(term))
      .slice(0, 8);
  }, [destinations, term]);

  const visibleCountries = useMemo(() => {
    const list = countries.filter((country) => {
      if (region && country.region !== region) return false;
      if (!term) return true;
      if (country.name.toLowerCase().includes(term)) return true;
      return (citiesByCountry.get(country._id) || []).some((city) =>
        city.name.toLowerCase().includes(term),
      );
    });

    return [...list].sort((a, b) =>
      sort === "popular"
        ? (b.destinationCount || 0) - (a.destinationCount || 0) ||
          a.name.localeCompare(b.name)
        : a.name.localeCompare(b.name),
    );
  }, [countries, citiesByCountry, region, term, sort]);

  const retry = () => {
    setError("");
    setLoading(true);
    setReload((value) => value + 1);
  };

  const surprise = () => {
    const pool = visibleCountries.length ? visibleCountries : countries;
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    navigate(`/countries/${encodeURIComponent(pick.name)}`);
  };

  const clearAll = () => {
    setSearchInput("");
    setSearchParams({}, { replace: true });
  };

  const hasFilters = Boolean(term || region);

  return (
    <main className="ex-page">
      <div className="ex-container">
        <nav className="ex-topbar">
          <button
            type="button"
            className="ex-back"
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            ←
          </button>

          <button type="button" className="ex-surprise" onClick={surprise} disabled={!countries.length}>
            ✦ Surprise me
          </button>
        </nav>

        <header className="ex-hero">
          <span>EXPLORE THE WORLD</span>
          <h1>Where to next?</h1>
          <p>
            {countries.length > 0
              ? `${countries.length} countries and ${
                  destinations.length || "many"
                } destinations to inspire your next trip.`
              : "Browse countries and destinations to inspire your next trip."}
          </p>

          <div className="ex-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search a country or a city..."
              aria-label="Search countries and cities"
            />
            {searchInput && (
              <button type="button" onClick={() => setSearchInput("")} aria-label="Clear search">
                ×
              </button>
            )}
          </div>
        </header>

        <div className="ex-toolbar">
          <div className="ex-chips" role="tablist" aria-label="Filter by region">
            <button
              type="button"
              role="tab"
              aria-selected={!region}
              className={!region ? "active" : ""}
              onClick={() => updateParams({ region: "" })}
            >
              All <small>{countries.length}</small>
            </button>
            {regions
              .filter((name) => regionCounts[name])
              .map((name) => (
                <button
                  type="button"
                  role="tab"
                  key={name}
                  aria-selected={region === name}
                  className={region === name ? "active" : ""}
                  onClick={() => updateParams({ region: region === name ? "" : name })}
                >
                  {name} <small>{regionCounts[name]}</small>
                </button>
              ))}
          </div>

          <label className="ex-sort">
            <span>Sort</span>
            <select
              value={sort}
              onChange={(event) =>
                updateParams({ sort: event.target.value === "name" ? "" : event.target.value })
              }
            >
              {sorts.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {matchingCities.length > 0 && (
          <section className="ex-cities" aria-label="Matching cities">
            <h2>Cities matching “{query}”</h2>
            <div>
              {matchingCities.map((city) => (
                <Link to={`/destinations/${city._id}`} key={city._id}>
                  <img src={city.image} alt="" loading="lazy" onError={onImageError} />
                  <span>
                    <strong>{city.name}</strong>
                    <small>{city.country?.name}</small>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {error && (
          <div className="ex-state" role="alert">
            <h2>Couldn't load countries</h2>
            <p>{error}</p>
            <button type="button" className="ex-primary" onClick={retry}>
              Try again
            </button>
          </div>
        )}

        {loading && !error && (
          <div className="ex-grid" aria-busy="true">
            {Array.from({ length: 6 }).map((_, index) => (
              <div className="ex-card skeleton" key={index}>
                <div className="ex-card-media" />
                <div className="ex-card-body">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && (
          <>
            <p className="ex-count" role="status">
              {visibleCountries.length === countries.length
                ? `${countries.length} countries`
                : `${visibleCountries.length} of ${countries.length} countries`}
            </p>

            {visibleCountries.length === 0 ? (
              <div className="ex-state">
                <h2>No countries found</h2>
                <p>Try another name, or clear your filters.</p>
                {hasFilters && (
                  <button type="button" className="ex-primary" onClick={clearAll}>
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <div className="ex-grid">
                {visibleCountries.map((country) => {
                  const cities = citiesByCountry.get(country._id) || [];
                  const count = country.destinationCount ?? cities.length;

                  return (
                    <Link
                      className="ex-card"
                      to={`/countries/${encodeURIComponent(country.name)}`}
                      key={country._id}
                    >
                      <div className="ex-card-media">
                        <img
                          src={country.image}
                          alt=""
                          loading="lazy"
                          onError={onImageError}
                        />
                        {country.region && (
                          <span className="ex-tag">
                            <Flag code={country.code} />
                            {country.region}
                          </span>
                        )}
                      </div>

                      <div className="ex-card-body">
                        <h3>{country.name}</h3>
                        <p>{country.description}</p>
                        <div className="ex-card-foot">
                          <span>
                            {count} {count === 1 ? "destination" : "destinations"}
                          </span>
                          <strong>Explore →</strong>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default ExploreCountries;
