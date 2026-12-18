export const MapEmbed = ({ place, title }) => {
  if (!place) return null;

  const { latitude, longitude } = place;
  const d = 0.12;
  const bbox = [longitude - d, latitude - d, longitude + d, latitude + d].join(",");

  return (
    <div className="trip-map">
      <iframe
        title={title}
        loading="lazy"
        src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`}
      />
      <a
        href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=12/${latitude}/${longitude}`}
        target="_blank"
        rel="noreferrer"
      >
        Open larger map ↗
      </a>
    </div>
  );
};

const periods = [
  ["Morning", "morning"],
  ["Afternoon", "afternoon"],
  ["Evening", "evening"],
];

export const ItineraryView = ({ itinerary, currency }) => {
  if (!itinerary || !Array.isArray(itinerary.days)) {
    return <p className="trip-muted">No itinerary saved for this trip.</p>;
  }

  const code = itinerary.currency || currency;

  return (
    <div className="trip-days">
      {itinerary.days.map((day, index) => (
        <article className="trip-day" key={index}>
          <header>
            <h3>Day {day.day || index + 1}</h3>
            {day.theme && <span>{day.theme}</span>}
          </header>

          {periods.map(([label, key]) =>
            day[key] ? (
              <div className="trip-period" key={key}>
                <small>{label}</small>
                <strong>{day[key].activity}</strong>
                <p>{day[key].description}</p>
                {day[key].estimatedCost !== undefined && (
                  <em>
                    {day[key].estimatedCost} {code}
                  </em>
                )}
              </div>
            ) : null,
          )}

          {day.dailyCost !== undefined && (
            <footer>
              Daily estimate: {day.dailyCost} {code}
            </footer>
          )}
        </article>
      ))}

      {Array.isArray(itinerary.tips) && itinerary.tips.length > 0 && (
        <div className="trip-tips">
          <h3>Travel tips</h3>
          <ul>
            {itinerary.tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {itinerary.disclaimer && (
        <p className="trip-muted">{itinerary.disclaimer}</p>
      )}
    </div>
  );
};
