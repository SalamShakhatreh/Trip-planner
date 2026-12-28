import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapEmbed } from "./TripParts";
import "./CityExtras.css";

const API_URL =
  import.meta.env.VITE_API_URL || "https://trip-planner-vyu6.onrender.com";

const weatherIcon = (code) => {
  if (code === 0) return "☀️";
  if (code <= 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code <= 48) return "🌫️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "❄️";
  if (code <= 82) return "🌦️";
  if (code <= 86) return "🌨️";
  return "⛈️";
};

export const CityWeather = ({ location }) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!location) return undefined;
    let cancelled = false;

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`,
    )
      .then((response) => response.json())
      .then((json) => {
        if (!cancelled && json.daily) setData(json);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [location]);

  if (!data) return null;

  return (
    <div className="cx-card cx-weather">
      <div className="cx-weather-now">
        <span aria-hidden="true">{weatherIcon(data.current.weather_code)}</span>
        <div>
          <small>Right now</small>
          <strong>{Math.round(data.current.temperature_2m)}°C</strong>
        </div>
      </div>
      <ul>
        {data.daily.time.map((day, index) => (
          <li key={day}>
            <small>
              {new Date(`${day}T00:00:00`).toLocaleDateString("en", {
                weekday: "short",
              })}
            </small>
            <span aria-hidden="true">{weatherIcon(data.daily.weather_code[index])}</span>
            <b>{Math.round(data.daily.temperature_2m_max[index])}°</b>
            <em>{Math.round(data.daily.temperature_2m_min[index])}°</em>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const CityMap = ({ location, name }) => {
  if (!location) return null;
  return (
    <div className="cx-card cx-map">
      <MapEmbed place={location} title={name} />
    </div>
  );
};

export const NearbyAttractions = ({ location, cityName }) => {
  const [items, setItems] = useState(null);

  useEffect(() => {
    if (!location) return undefined;
    let cancelled = false;

    const url =
      "https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=geosearch" +
      `&ggscoord=${location.latitude}|${location.longitude}&ggsradius=10000&ggslimit=12` +
      "&prop=pageimages|extracts&piprop=thumbnail&pithumbsize=600&exintro=1&explaintext=1&exsentences=2";

    fetch(url)
      .then((response) => response.json())
      .then((json) => {
        if (cancelled) return;
        const pages = Object.values(json.query?.pages || {})
          .filter((page) => page.thumbnail && page.extract)
          .sort((a, b) => a.index - b.index)
          .slice(0, 6);
        setItems(pages);
      })
      .catch(() => {
        if (!cancelled) setItems([]);
      });

    return () => {
      cancelled = true;
    };
  }, [location]);

  if (!items || items.length === 0) return null;

  return (
    <section className="cx-section">
      <span className="cx-eyebrow">NEARBY</span>
      <h2>Worth seeing around {cityName}</h2>
      <div className="cx-attractions">
        {items.map((item) => (
          <a
            key={item.pageid}
            href={`https://en.wikipedia.org/?curid=${item.pageid}`}
            target="_blank"
            rel="noreferrer"
            className="cx-attraction"
          >
            <img src={item.thumbnail.source} alt="" loading="lazy" />
            <div>
              <h3>{item.title}</h3>
              <p>{item.extract}</p>
            </div>
          </a>
        ))}
      </div>
      <p className="cx-credit">Suggestions from Wikipedia, based on distance from the city centre.</p>
    </section>
  );
};

export const OtherCities = ({ countryName, currentId }) => {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    if (!countryName) return undefined;
    let cancelled = false;

    fetch(`${API_URL}/api/destinations?country=${encodeURIComponent(countryName)}`)
      .then((response) => response.json())
      .then((json) => {
        if (cancelled) return;
        setCities((json.destinations || []).filter((item) => item._id !== currentId).slice(0, 4));
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [countryName, currentId]);

  if (cities.length === 0) return null;

  return (
    <section className="cx-section">
      <span className="cx-eyebrow">KEEP GOING</span>
      <h2>More cities in {countryName}</h2>
      <div className="cx-others">
        {cities.map((city) => (
          <Link key={city._id} to={`/destinations/${city._id}`} className="cx-other">
            <img src={city.image} alt="" loading="lazy" />
            <span>{city.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};
