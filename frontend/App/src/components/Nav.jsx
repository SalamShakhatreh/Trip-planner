import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { faceUrl } from "../utils/images";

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
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/explore-countries">Explore</NavLink>
          <NavLink to="/plan-trip">Plan with AI ✨</NavLink>
          <NavLink to="/my-trips">My Trips</NavLink>
        </div>

        <div className="nav-actions">
          {user ? (
            <>
              <Link
                to="/profile"
                className="nav-profile-link"
                aria-label="My profile"
                title="My profile"
              >
                <span className="nav-avatar">
                  {user.profileImage || user.avatar ? (
                    <img src={faceUrl(user.profileImage || user.avatar, 80)} alt="" />
                  ) : (
                    (user.name || "U").charAt(0).toUpperCase()
                  )}
                </span>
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
