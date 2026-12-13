import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      <Link to="/" style={styles.logo}>
        🌱 AgriVision AI
      </Link>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>

        {user && (
          <>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            <Link to="/disease" style={styles.link}>Disease</Link>
            <Link to="/disease-history" style={styles.link}>History</Link>
            <Link to="/weather" style={styles.link}>Weather</Link>
            <Link to="/mandi" style={styles.link}>Mandi</Link>
            <Link to="/fertilizer" style={styles.link}>Fertilizer</Link>
            <Link to="/irrigation" style={styles.link}>Irrigation</Link>
            <Link to="/expenses" style={styles.link}>Expenses</Link>
            <Link to="/profile" style={styles.link}>Profile</Link>
          </>
        )}

        {!user ? (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        ) : (
          <button onClick={handleLogout} style={styles.button}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
    padding: "15px 25px",
    backgroundColor: "#237a3b",
  },
  logo: {
    color: "white",
    fontSize: "22px",
    fontWeight: "bold",
    textDecoration: "none",
  },
  links: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500",
  },
  button: {
    backgroundColor: "white",
    color: "#237a3b",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Navbar;
