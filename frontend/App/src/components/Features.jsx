import "./Features.css";

const features = [
  {
    number: "01",
    icon: "◷",
    title: "Plan within your budget",
    description:
      "Create a day-by-day itinerary and keep your estimated costs in sight.",
    detail: "Smart trip planning",
  },
  {
    number: "02",
    icon: "♡",
    title: "Keep favourite places close",
    description:
      "Save the destinations and places you discover, ready for your next trip.",
    detail: "Personal saved list",
  },
  {
    number: "03",
    icon: "✧",
    title: "Keep your memories together",
    description:
      "Organise travel photos around the countries and cities you have visited.",
    detail: "Travel photo journal",
  },
];

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="features-intro">
          <div className="features-intro-copy">
            <span className="eyebrow">MADE FOR THE WAY YOU TRAVEL</span>
            <h2>
              Every part of your journey, <span>in one place.</span>
            </h2>
          </div>
          <p>
            Plan thoughtfully, save the places that inspire you, and keep the
            memories that make every trip yours.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-card-top">
                <span className="feature-icon" aria-hidden="true">
                  {feature.icon}
                </span>
                <span className="feature-number">{feature.number}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="feature-card-bottom">
                <span>{feature.detail}</span>
                <span className="feature-card-line" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
