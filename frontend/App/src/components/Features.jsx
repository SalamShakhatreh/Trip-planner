const features = [
  {
    number: "01",
    icon: "◷",
    title: "Keep your budget in view",
    description:
      "Shape a day-by-day itinerary while keeping your estimated travel costs visible as you plan.",
    detail: "Budget-aware itineraries",
  },
  {
    number: "02",
    icon: "♡",
    title: "Save places for later",
    description:
      "Collect destinations and places that catch your eye, then return to them when you are ready.",
    detail: "A personal shortlist",
  },
  {
    number: "03",
    icon: "✧",
    title: "Bring your travel memories together",
    description:
      "Keep your travel photos connected to the countries and cities behind each experience.",
    detail: "Your travel journal",
  },
];

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="features-intro">
          <span className="eyebrow">THOUGHTFUL TOOLS FOR EVERY JOURNEY</span>
          <h2>
            The little details make <span>the journey.</span>
          </h2>
          <p>
            Keep the practical details and the moments that matter together,
            from planning your spending to saving places and travel memories.
          </p>
        </div>

        <div className="row g-4 features-grid">
          {features.map((feature) => (
            <div className="col-md-6 col-lg-4" key={feature.number}>
              <article className="feature-card">
                <div className="feature-card-top">
                  <span className="feature-number">{feature.number}</span>
                  <span className="feature-icon" aria-hidden="true">
                    {feature.icon}
                  </span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-card-bottom">
                  <span>{feature.detail}</span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
