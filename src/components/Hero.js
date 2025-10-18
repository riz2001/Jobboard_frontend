import React, { useState } from "react";

function Hero({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(query); // triggers fetch in Home.js
  };

  return (
    <section style={styles.hero}>
      <h1>Find Your Dream Job</h1>
      <p>Search and discover jobs from top companies</p>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by job title or company..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Search</button>
      </form>
    </section>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    padding: "50px 20px",
    backgroundColor: "#f0f4f8",
  },
  input: {
    padding: "10px",
    width: "300px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginRight: "10px",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#3b82f6",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Hero;
