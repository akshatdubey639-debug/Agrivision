import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";

const Navbar = () => {
  const { logout, token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-yellow-200 font-bold"
      : "hover:text-green-200";

  const handleNavigation = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="bg-green-600 text-white px-4 py-4">
      <div className="flex items-center justify-between">
        {/* AgriVision Logo */}
        <Link to="/" className="text-2xl font-bold">
          🌱 AgriVision
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden text-2xl"
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>

        {/* Desktop Navigation */}
        <div className="hidden sm:flex flex-wrap gap-4 items-center">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/dashboard" className={navLinkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/disease" className={navLinkClass}>
            Disease
          </NavLink>

          <NavLink to="/weather" className={navLinkClass}>
            Weather
          </NavLink>

          <NavLink to="/mandi" className={navLinkClass}>
            Mandi
          </NavLink>

          <NavLink to="/profile" className={navLinkClass}>
            Profile
          </NavLink>

          {token ? (
            <button
              type="button"
              onClick={handleLogout}
              className="hover:text-green-200"
            >
              Logout
            </button>
          ) : (
            <>
              <NavLink to="/login" className={navLinkClass}>
                Login
              </NavLink>

              <NavLink to="/register" className={navLinkClass}>
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="sm:hidden flex flex-col gap-3 mt-4">
          <NavLink
            to="/"
            onClick={handleNavigation}
            className={navLinkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/dashboard"
            onClick={handleNavigation}
            className={navLinkClass}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/disease"
            onClick={handleNavigation}
            className={navLinkClass}
          >
            Disease
          </NavLink>

          <NavLink
            to="/weather"
            onClick={handleNavigation}
            className={navLinkClass}
          >
            Weather
          </NavLink>

          <NavLink
            to="/mandi"
            onClick={handleNavigation}
            className={navLinkClass}
          >
            Mandi
          </NavLink>

          <NavLink
            to="/profile"
            onClick={handleNavigation}
            className={navLinkClass}
          >
            Profile
          </NavLink>

          {token ? (
            <button
              type="button"
              onClick={handleLogout}
              className="text-left hover:text-green-200"
            >
              Logout
            </button>
          ) : (
            <>
              <NavLink
                to="/login"
                onClick={handleNavigation}
                className={navLinkClass}
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                onClick={handleNavigation}
                className={navLinkClass}
              >
                Register
              </NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
