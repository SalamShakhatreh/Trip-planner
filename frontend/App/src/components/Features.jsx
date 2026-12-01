import "./Features.css";

const features = [
  {
    number: "01",
    eyebrow: "PLAN WITH CLARITY",
    icon: "◷",
    title: "A trip that respects your budget",
    description:
      "Build a day-by-day itinerary and keep your estimated spending in view, so your plans feel exciting and realistic.",
    detail: "Itinerary + estimated costs",
  },
  {
    number: "02",
    eyebrow: "KEEP YOUR FINDS",
    icon: "♡",
    title: "A collection of places you love",
    description:
      "Save destinations and places as you discover them, then keep your favourites together for the right trip.",
    detail: "Your saved places",
  },
  {
    number: "03",
    eyebrow: "MAKE IT YOURS",
    icon: "✧",
    title: "Memories with a sense of place",
    description:
      "Bring your travel photos together with the countries and cities where each memory happened.",
    detail: "Photos linked to places",
  },
];

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="features-intro">
          <span className="eyebrow">MORE THAN A PLACE TO MAKE PLANS</span>
          <h2>
            Make room for <span>the whole journey.</span>
          </h2>
          <p>
            From the first outline to the memories you bring home, keep the
            important parts of your travels connected in one place.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-card-top">
                <span className="feature-number">{feature.number}</span>
                <span className="feature-icon" aria-hidden="true">
                  {feature.icon}
                </span>
              </div>
              <span className="feature-card-eyebrow">{feature.eyebrow}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="feature-card-bottom">
                <span className="feature-card-line" />
                <span>{feature.detail}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
