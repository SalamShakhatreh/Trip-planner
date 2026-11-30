import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Nav = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="site-header">
      <nav className="home-navbar">
        <Link className="home-brand" to="/">
          <span className="home-brand-mark">✈</span>
          <span>Wanderly <strong>Trips</strong></span>
        </Link>

        <div className="navbar-links">
          <Link className="active" to="/">Home</Link>
          <Link to="/explore-countries">Explore</Link>
          <Link to="/plan-trip">Plan a Trip</Link>
          <Link to="/my-trips">My Trips</Link>
        </div>

        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/profile" className="nav-profile-link">
                <span className="nav-avatar">
                  {user.profileImage || user.avatar ? (
                    <img src={user.profileImage || user.avatar} alt="" />
                  ) : (
                    (user.name || "U").charAt(0).toUpperCase()
                  )}
                </span>
                <span>My Profile</span>
                <span className="nav-chevron">⌄</span>
              </Link>
              <button type="button" className="nav-logout" onClick={handleLogout}>
                Log Out <span>↪</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-login">Log In</Link>
              <Link to="/register" className="nav-logout">Sign Up <span>→</span></Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Nav;
