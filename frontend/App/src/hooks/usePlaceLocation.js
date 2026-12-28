import { useEffect, useState } from "react";

export const usePlaceLocation = (name, country) => {
  const [place, setPlace] = useState(null);

  useEffect(() => {
    if (!name) return undefined;
    let cancelled = false;

    fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=5&language=en`,
    )
      .then((response) => response.json())
      .then((data) => {
        if (!cancelled && data.results?.length) {
          const match =
            data.results.find(
              (item) =>
                country &&
                item.country?.toLowerCase() === country.toLowerCase(),
            ) || data.results[0];
          const { latitude, longitude } = match;
          setPlace({ latitude, longitude });
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [name, country]);

  return place;
};

export default usePlaceLocation;
