import { Link } from "react-router-dom";

const features = [
  {
    number: "01",
    icon: "✦",
    title: "Discover places worth the journey",
    description:
      "Explore countries, discover cities, and find activities that make every trip your own.",
    detail: "Explore destinations",
    to: "/explore-countries",
  },
  {
    number: "02",
    icon: "⌁",
    title: "Plan every detail with ease",
    description:
      "Build your itinerary, organize each day, and keep your estimated travel budget in view.",
    detail: "Start planning",
    to: "/plan-trip",
  },
  {
    number: "03",
    icon: "♡",
    title: "Keep your travel memories",
    description:
      "Save places you love and keep the photos and experiences that inspire your next adventure.",
    detail: "Visit your profile",
    to: "/profile",
  },
];

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="features-intro">
          <span className="eyebrow">MORE THAN JUST A TRIP</span>
          <h2>
            Make every journey <span>your own.</span>
          </h2>
          <p>
            From the first spark of inspiration to the memories you bring home,
            everything you need for a better-planned adventure is in one place.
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
                <Link className="feature-card-bottom" to={feature.to}>
                  <span>{feature.detail}</span>
                  <span className="feature-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
