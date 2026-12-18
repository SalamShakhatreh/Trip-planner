import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ItineraryView, MapEmbed } from "../components/TripParts";
import tripStyles from "../components/tripStyles";
import usePlaceLocation from "../hooks/usePlaceLocation";

const API_URL =
  import.meta.env.VITE_API_URL || "https://trip-planner-vyu6.onrender.com";

const SharedTrip = () => {
  const { shareId } = useParams();
  const [trip, setTrip] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/trips/shared/${shareId}`)
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Trip not found");
        setTrip(data.trip);
      })
      .catch((err) => setError(err.message));
  }, [shareId]);

  const placeName =
    trip?.destination?.name ||
    trip?.country?.name ||
    trip?.itinerary?.destination;
  const place = usePlaceLocation(placeName);

  return (
    <main className="trip-page">
      <style>{tripStyles}</style>
      <div className="trip-wrap">
        <div className="trip-top">
          <Link to="/">← Wanderly Trips</Link>
          <button type="button" className="trip-btn" onClick={() => window.print()}>
            Save as PDF
          </button>
        </div>

        {error && <div className="trip-error">{error}</div>}
        {!trip && !error && <p className="trip-muted">Loading trip...</p>}

        {trip && (
          <>
            <section className="trip-hero">
              <h1>{trip.title}</h1>
              <p>{placeName}</p>
              <div className="trip-facts">
                <div>
                  <small>START</small>
                  {trip.startDate
                    ? new Date(trip.startDate).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "—"}
                </div>
                <div>
                  <small>DURATION</small>
                  {trip.duration} days
                </div>
              </div>
            </section>

            <MapEmbed place={place} title={`Map of ${placeName}`} />

            <section className="trip-panel">
              <h2>Itinerary</h2>
              <ItineraryView itinerary={trip.itinerary} currency={trip.currency} />
            </section>

            <section className="trip-panel">
              <p className="trip-muted">
                Planned with Wanderly Trips.{" "}
                <Link to="/plan-trip">Plan your own trip →</Link>
              </p>
            </section>
          </>
        )}
      </div>
    </main>
  );
};

export default SharedTrip;
