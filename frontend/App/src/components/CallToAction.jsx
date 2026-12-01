import { Link } from "react-router-dom";
import "./CallToAction.css";

const CallToAction = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <span className="cta-decoration cta-decoration-one" aria-hidden="true" />
          <span className="cta-decoration cta-decoration-two" aria-hidden="true" />

          <div className="cta-copy">
            <span className="eyebrow">YOUR NEXT ADVENTURE STARTS HERE</span>
            <h2>Somewhere new is waiting for you.</h2>
            <p>
              Turn your travel ideas into a journey that fits your time,
              budget, and style. Your next story starts with a plan.
            </p>
            <Link to="/plan-trip" className="cta-button">
              Plan Your Trip <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
