import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={styles.header}>
      <h2 style={styles.logo}>JobBoard</h2>
      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/post-job" style={styles.button}>Post a Job</Link>
      </nav>
    </header>
  );
}

const styles = {
  header: { display: "flex", justifyContent: "space-between", padding: "15px 40px", backgroundColor: "#1e293b", color: "#fff" },
  logo: { margin: 0 },
  nav: { display: "flex", gap: "20px", alignItems: "center" },
  link: { color: "#fff", textDecoration: "none" },
  button: { backgroundColor: "#3b82f6", color: "#fff", padding: "8px 16px", borderRadius: "5px", textDecoration: "none" }
};

export default Header;
