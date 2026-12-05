
import { Link } from "react-router-dom";
import "./Features.css";

const features = [
  {
    number: "01",
    label: "PLAN YOUR JOURNEY",
    location: "Istanbul, Türkiye",
    title: "Turn your travel ideas into a real journey.",
    description:
      "Create your itinerary, organise your days, and keep your estimated budget in sight.",
    action: "Start planning",
    to: "/plan-trip",
    image: "/photos/Istanbul.jpg",
    className: "feature-card-plan",
  },
  {
    number: "02",
    label: "DISCOVER THE WORLD",
    location: "Santorini, Greece",
    title: "Find places that make you want to explore.",
    description:
      "Explore countries and discover destinations for your next adventure.",
    action: "Explore countries",
    to: "/explore-countries",
    image: "/photos/Santorini.jpg",
    className: "feature-card-discover",
  },
  {
    number: "03",
    label: "KEEP YOUR MEMORIES",
    location: "Trabzon, Türkiye",
    title: "Every journey deserves to be remembered.",
    description:
      "Collect your travel photos and keep your favourite moments together.",
    action: "View travel photos",
    to: "/profile?section=photos",
    image: "/photos/Trabzon.jpg",
    className: "feature-card-memories",
  },
];

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="features-intro">
          <div className="features-intro-copy">
            <span className="eyebrow">
              MADE FOR YOUR NEXT ADVENTURE
            </span>

            <h2>
              More than a trip.
              <span> A whole journey.</span>
            </h2>
          </div>

          <p>
            Discover new places, plan your next adventure, and keep
            the memories that make every journey special.
          </p>
        </div>

       

        <div className="features-grid">
          {features.map((feature) => (
            <Link
              to={feature.to}
              className={`feature-card ${feature.className}`}
              key={feature.number}
              aria-label={`${feature.title} - ${feature.action}`}
            >
              <img
                src={feature.image}
                alt=""
                className="feature-card-image"
                loading="lazy"
              />

              <div className="feature-card-shade" />

              <div className="feature-card-header">
                <span className="feature-card-label">
                  {feature.label}
                </span>

                <span className="feature-card-number">
                  {feature.number}
                </span>
              </div>

              <div className="feature-card-content">
                <span className="feature-card-location">
                  <span aria-hidden="true">⌖</span>
                  {feature.location}
                </span>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <span className="feature-card-action">
                  {feature.action}

                  <span
                    className="feature-card-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
