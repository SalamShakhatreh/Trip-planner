import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link className="footer-brand" to="/" aria-label="Wanderly Trips home">
              <span className="footer-brand-mark" aria-hidden="true">✈</span>
              <span>Wanderly <strong>Trips</strong></span>
            </Link>
            <p>Discover new places, plan meaningful journeys, and keep every memory close.</p>
          </div>

          <div className="footer-links-group">
            <span className="footer-heading">Explore</span>
            <Link to="/explore-countries">Countries</Link>
            <Link to="/#features">Why Wanderly</Link>
          </div>

          <div className="footer-links-group">
            <span className="footer-heading">Your journey</span>
            <Link to="/plan-trip">Plan a trip</Link>
            <Link to="/my-trips">My trips</Link>
            <Link to="/profile">My profile</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Wanderly Trips. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
