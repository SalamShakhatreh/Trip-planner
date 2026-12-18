import { useEffect, useState } from "react";

export const usePlaceLocation = (name) => {
  const [place, setPlace] = useState(null);

  useEffect(() => {
    if (!name) return undefined;
    let cancelled = false;

    fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en`,
    )
      .then((response) => response.json())
      .then((data) => {
        if (!cancelled && data.results?.length) {
          const { latitude, longitude } = data.results[0];
          setPlace({ latitude, longitude });
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [name]);

  return place;
};

export default usePlaceLocation;
